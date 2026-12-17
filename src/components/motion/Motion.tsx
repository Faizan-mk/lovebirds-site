"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { setLenis } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/*
 * All page motion in one place, driven by data attributes so the sections
 * stay plain server components:
 *   data-reveal            rises in once as it enters the screen
 *   data-reveal-group      its direct children rise in one after another
 *   data-parallax="8"      drifts by that many % while scrolled past
 *   data-hero-*            the home hero's opening sequence
 *   data-steps / data-score  home only
 * Everything is visible without script; animations only start from hidden.
 * With reduced motion, nothing moves and nothing is hidden.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Still show the final match score.
      document.querySelectorAll<HTMLElement>("[data-score]").forEach((el) => setScore(el, Number(el.dataset.score)));
      return;
    }

    const lenis = new Lenis({ anchors: { offset: -90 } });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Pointer listeners added below, removed again on cleanup.
    const offs: (() => void)[] = [];

    const ctx = gsap.context(() => {
      // Hero opening
      const hero = document.querySelector("[data-hero]");
      if (hero) {
        // Held until the splash screen has gone, then played.
        const heroTl = gsap
          .timeline({ paused: true, defaults: { ease: "power4.out" } })
          .from("[data-hero-img]", { scale: 1.12, transformOrigin: "50% 0%", duration: 2.6, ease: "power2.out" }, 0)
          .from("[data-hero-welcome]", { x: -30, autoAlpha: 0, duration: 1 }, 0.3)
          .from("[data-hero-word]", { yPercent: 110, duration: 1.1, stagger: 0.06 }, 0.4)
          .from("[data-hero-copy] > *", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.12 }, 0.95)
          .from("[data-hero-trust] > *", { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 1.2)
          .from("[data-hero-float]", { y: 40, scale: 0.9, autoAlpha: 0, duration: 1, stagger: 0.25, ease: "back.out(1.6)" }, 1.4);
        const playHero = () => heroTl.play();
        if ((window as unknown as { __lbSplashDone?: boolean }).__lbSplashDone) playHero();
        else window.addEventListener("lb:splash-done", playHero, { once: true });
        // The cards then drift gently, each at its own pace.
        gsap.utils.toArray<HTMLElement>("[data-hero-float]").forEach((el, i) => {
          gsap.to(el, { y: i ? 12 : -12, duration: 3 + i * 0.6, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 2.4 });
        });
        gsap.to("[data-hero-img]", {
          yPercent: 8,
          scale: 1.05,
          transformOrigin: "50% 0%",
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
      }


      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 28, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.from(group.children, {
          y: 28,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax) || 8;
        gsap.fromTo(el, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } });
      });

      // Steps: one at a time, the circle fills with gold, its words rise,
      // then the thread runs on to the next circle.
      const stepsList = document.querySelector<HTMLElement>("[data-steps]");
      if (stepsList) {
        const items = gsap.utils.toArray<HTMLElement>("[data-step]", stepsList);
        const gold = getComputedStyle(document.documentElement).getPropertyValue("--color-gold-hi").trim() || "#f1dca0";
        // On a wide screen all four sit in one row, so they play as one sequence.
        // On a phone they stack down the page, so each one plays as it scrolls in.
        const wide = window.matchMedia("(min-width: 1024px)").matches;
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
        items.forEach((item, i) => {
          const own = wide ? tl : gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
          if (!wide) ScrollTrigger.create({ trigger: item, start: "top 80%", once: true, onEnter: () => own.play() });
          const dot = item.querySelector("[data-step-dot]");
          const num = item.querySelector("[data-step-num]");
          const text = item.querySelector("[data-step-text]");
          const line = item.querySelector<HTMLElement>("[data-step-line]");
          gsap.set(dot, { scale: 0, autoAlpha: 0 });
          gsap.set(num, { color: gold });
          gsap.set(text, { y: 22, autoAlpha: 0 });
          if (line) gsap.set(line, { "--p": 0 });
          own.to(dot, { scale: 1, autoAlpha: 1, duration: 0.4, ease: "back.out(1.8)" }, i === 0 || !wide ? 0 : ">-0.1")
            .to(num, { color: "#0e0608", duration: 0.2 }, "<0.12")
            .to(text, { y: 0, autoAlpha: 1, duration: 0.5 }, "<");
          if (line) own.to(line, { "--p": 1, duration: 0.45, ease: "power1.inOut" }, "<0.1");
        });
        if (wide) ScrollTrigger.create({ trigger: stepsList, start: "top 72%", once: true, onEnter: () => tl.play() });
      }

      document.querySelectorAll<HTMLElement>("[data-score]").forEach((el) => {
        const target = Number(el.dataset.score);
        const state = { v: 0 };
        // The reasons behind the number arrive one by one as it counts up.
        const reasons = el.parentElement?.querySelectorAll("[data-score-reason]") ?? [];
        setScore(el, 0);
        gsap.set(reasons, { y: 12, autoAlpha: 0 });
        ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(state, { v: target, duration: 1.6, ease: "power2.out", onUpdate: () => setScore(el, state.v) });
            gsap.to(reasons, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.35, delay: 0.4, ease: "back.out(1.7)" });
          },
        });
      });

      // Final invitation: the two app cards rise in, then drift gently.
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => {
        gsap.from(el, { y: 80, autoAlpha: 0, duration: 1.1, delay: i * 0.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
        gsap.to(el, { y: i ? 14 : -14, duration: 3.2 + i * 0.7, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 1.3 });
      });

      // Safety quote: word by word, like it is being said.
      const quoteWords = gsap.utils.toArray<HTMLElement>("[data-quote-word]");
      if (quoteWords.length) {
        gsap.from(quoteWords, {
          y: 18,
          autoAlpha: 0,
          filter: "blur(6px)",
          duration: 0.7,
          stagger: 0.07,
          ease: "power2.out",
          scrollTrigger: { trigger: quoteWords[0].parentElement, start: "top 80%", once: true },
        });
      }

      // Features: light the one at the middle of the screen.
      gsap.utils.toArray<HTMLElement>("[data-feature]").forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 45%", toggleClass: "is-on" });
      });

      // Section dividers: the two rules draw out from the diamond, which turns into place.
      gsap.utils.toArray<SVGElement>("[data-ornament]").forEach((svg) => {
        const lines = svg.querySelectorAll("[data-orn-line]");
        const gem = svg.querySelector("[data-orn-gem]");
        const dots = svg.querySelectorAll("circle");
        const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: "top 90%", once: true } });
        tl.fromTo(lines, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0)
          .from(gem, { scale: 0, rotate: -135, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(2)" }, 0.1)
          .from(dots, { scale: 0, transformOrigin: "50% 50%", duration: 0.4, stagger: 0.08, ease: "back.out(3)" }, 0.45);
      });

      // Section titles: wiped up from under a line, like a page being turned.
      gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0% -10% 100% -10%)" },
          { clipPath: "inset(-20% -10% -25% -10%)", duration: 1.2, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 88%", once: true } },
        );
      });

      // The feature photo opens like a curtain and settles.
      gsap.utils.toArray<HTMLElement>("[data-wipe]").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.4, ease: "power4.inOut" });
        if (img) tl.from(img, { scale: 1.3, duration: 2, ease: "power3.out" }, 0);
      });

      // Pricing: the "Best value" ribbon pops on.
      gsap.utils.toArray<HTMLElement>("[data-pop]").forEach((el) => {
        gsap.from(el, { scale: 0, rotate: -10, duration: 0.8, delay: 0.5, ease: "back.out(2.4)", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });

      // The footer's name rises letter by letter.
      gsap.utils.toArray<HTMLElement>("[data-wordmark]").forEach((el) => {
        gsap.from(el.querySelectorAll("[data-wordmark-letter]"), {
          yPercent: 110,
          rotate: 6,
          duration: 1,
          stagger: 0.06,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        });
      });

      // Cards lean toward the pointer (mouse only, not touch).
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((el) => {
          const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" });
          const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });
          gsap.set(el, { transformPerspective: 900 });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 7);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 7);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          offs.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });
      }
    });

    // Web fonts and late images change the page height after the triggers are
    // measured; re-measure so nothing waits for a scroll position that moved.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      offs.forEach((off) => off());
      ctx.revert();
      gsap.ticker.remove(tick);
      setLenis(null);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}

function setScore(el: HTMLElement, v: number) {
  el.style.setProperty("--p", `${v}%`);
  const n = el.querySelector("[data-score-n]");
  if (n) n.textContent = `${Math.round(v)}%`;
}
