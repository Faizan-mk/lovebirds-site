"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { promoCards } from "@/assets/images";
import { Icon } from "@/components/ui/Icon";

// The app's Play Store cards as a fan: one card straight in the middle, its
// neighbours tilted either side, the rest peeking from the edges. It turns by
// itself every few seconds and stops while you hover, focus or use it.
// Arrows, dots, swipe, or tap a side card. A caption names the middle card.

const n = promoCards.length;
const AUTOPLAY_MS = 4500;

// Where each card sits, by its distance from the middle one. The spread,
// size and fade come from CSS variables on the stage, so a phone can keep
// the side cards tucked behind the middle one and a desktop can fan them out.
const placeFor = (d: number) => {
  const s = Math.sign(d);
  switch (d) {
    case 0:
      return { transform: "translateX(-50%) translateY(0) rotate(0deg) scale(1)", zIndex: 30, opacity: 1 };
    case -1:
    case 1:
      return {
        transform: `translateX(calc(-50% + ${s} * var(--near-x))) translateY(var(--near-y)) rotate(${s * 8}deg) scale(var(--near-s))`,
        zIndex: 20,
        opacity: "var(--near-o)",
      };
    default:
      return {
        transform: `translateX(calc(-50% + ${s} * var(--far-x))) translateY(80px) rotate(${s * 13}deg) scale(0.78)`,
        zIndex: 10,
        opacity: "var(--far-o)",
      };
  }
};

export function PromoCarousel() {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const [userTook, setUserTook] = useState(false);
  const startX = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  const go = useCallback((dir: number) => setActive((a) => (a + dir + n) % n), []);
  // A person's own move stops the autoplay for good: they are in charge now.
  const userGo = (dir: number) => {
    setUserTook(true);
    go(dir);
  };
  const userSet = (i: number) => {
    setUserTook(true);
    setActive(i);
  };

  // Signed distance from the middle card, wrapping round: -2 … 2.
  const offset = (i: number) => ((i - active + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);

  // Only turn while on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || userTook || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [paused, userTook, inView, go]);

  const arrow =
    "grid size-12 place-items-center rounded-full border border-gold/50 text-gold-hi transition hover:border-gold hover:bg-gold/10 active:scale-95";
  const card = promoCards[active];

  return (
    <div
      ref={rootRef}
      className="mx-auto mt-10 max-w-[1000px] px-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="relative h-[clamp(360px,108vw,460px)] touch-pan-y select-none pt-2 [--far-o:0] [--far-x:100%] [--near-o:0.55] [--near-s:0.82] [--near-x:52%] [--near-y:26px] sm:h-[480px] sm:pt-0 sm:[--far-o:0.4] sm:[--far-x:122%] sm:[--near-o:0.95] sm:[--near-s:0.9] sm:[--near-x:68%] sm:[--near-y:36px] lg:h-[500px]"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 40) userGo(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Screens from the Lovebirds app"
      >
        {/* Warm gold light behind the middle card. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[8%] -z-0 h-[70%] w-[min(70vw,420px)] -translate-x-1/2 rounded-full bg-gold/25 blur-[90px]"
        />
        {promoCards.map((c, i) => {
          const d = offset(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => d !== 0 && userGo(d)}
              tabIndex={d === 0 ? -1 : 0}
              aria-label={d === 0 ? `Screen ${i + 1}: ${c.title}` : `Show screen ${i + 1}: ${c.title}`}
              aria-hidden={Math.abs(d) > 1 ? true : undefined}
              className={`group absolute left-1/2 top-2 w-[54vw] max-w-[250px] sm:top-0 transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                d === 0 ? "cursor-default" : "cursor-pointer hover:!opacity-100"
              }`}
              style={placeFor(d)}
            >
              {/* Inner layer: its own gentle drift, kept apart from the fan position above. */}
              <span className={`relative block ${d === 0 ? "promo-float" : Math.abs(d) === 1 ? "promo-sway" : ""}`} style={{ animationDelay: `${i * -1.3}s` }}>
              <Image
                src={c.src}
                alt={d === 0 ? c.alt : ""}
                draggable={false}
                sizes="(max-width: 640px) 54vw, 250px"
                className={`pointer-events-none h-auto w-full rounded-[26px] ring-1 transition-shadow duration-700 ${
                  d === 0
                    ? "shadow-[0_50px_100px_-30px_rgb(0_0_0/0.9),0_0_0_6px_rgb(217_184_114/0.12)] ring-gold/60"
                    : "shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ring-gold/25"
                }`}
              />
              {d === 0 && <span aria-hidden="true" className="promo-shine" />}
              </span>
            </button>
          );
        })}
      </div>

      {/* Caption for the middle card. */}
      <div className="relative z-40 mx-auto mt-6 max-w-[520px] text-center" aria-hidden="true">
        <p key={active} className="animate-[caption-in_0.6s_ease-out] font-serif text-[28px] font-semibold leading-tight text-gold-hi">
          {card.title}
        </p>
        <p key={`t${active}`} className="mt-2 min-h-[3.2em] animate-[caption-in_0.6s_ease-out_0.08s_both] leading-relaxed text-[#d8cbc1]">
          {card.text}
        </p>
      </div>

      <div className="relative z-40 mt-4 flex items-center justify-center gap-5">
        <button type="button" onClick={() => userGo(-1)} aria-label="Previous screen" className={arrow}>
          <Icon name="arrow" className="size-5 rotate-180" strokeWidth={2} />
        </button>
        <div className="flex items-center">
          {promoCards.map((c, i) => (
            <button
              key={i}
              type="button"
              onClick={() => userSet(i)}
              aria-label={`Screen ${i + 1}: ${c.title}`}
              aria-current={i === active ? "true" : undefined}
              className="grid h-8 place-items-center px-1"
            >
              <span className={`block h-2 rounded-full transition-all duration-500 ${i === active ? "w-7 bg-gold" : "w-2 bg-gold/30 hover:bg-gold/60"}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => userGo(1)} aria-label="Next screen" className={arrow}>
          <Icon name="arrow" className="size-5" strokeWidth={2} />
        </button>
      </div>
      <p className="sr-only" aria-live={userTook ? "polite" : "off"}>
        Screen {active + 1} of {n}: {card.title}. {card.text}
      </p>
    </div>
  );
}
