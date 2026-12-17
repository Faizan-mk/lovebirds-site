"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { navLinks, newTab, site } from "@/lib/site";

// Section ids the nav links point at, in page order.
const sectionIds = navLinks.filter((l) => l.href.startsWith("/#")).map((l) => l.href.slice(2));

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  // On scroll: shrink the bar, fill the gold progress line, and light the
  // link of the section that holds the middle of the screen.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
      if (!isHome) return setCurrent(null);
      const mid = window.innerHeight * 0.45;
      let found: string | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) found = id;
      }
      setCurrent(found);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  // Close the menu on navigation and with Escape; lock the page behind it.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !isHome || open;
  const isActive = (href: string) =>
    href.startsWith("/#") ? isHome && current === href.slice(2) : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,border-color,box-shadow] duration-500 ${
        solid ? `border-b border-line ${open ? "bg-ink" : "bg-ink/95"} py-2.5 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]` : "border-b border-transparent bg-[linear-gradient(180deg,rgb(14_6_8/0.72)_0%,rgb(14_6_8/0.35)_60%,rgb(14_6_8/0)_100%)] bg-origin-border py-5 lg:bg-none"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-8 lg:px-14">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                {...newTab(l.href)}
                aria-current={active ? (l.href.startsWith("/#") ? "location" : "page") : undefined}
                className={`group relative px-4 py-2.5 text-[15px] tracking-[0.01em] transition-colors duration-300 ${
                  active ? "text-gold-hi" : "text-[#d8cbc1] hover:text-gold-hi"
                }`}
              >
                {l.label}
                {/* Gold underline grows from the centre on hover and stays on the current section. */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-4 bottom-1 h-px origin-center bg-gold transition-transform duration-300 ease-out ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute bottom-[1px] left-1/2 size-[5px] -translate-x-1/2 rotate-45 bg-gold-hi transition-opacity duration-300 ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={site.playUrl}
            target="_blank"
            rel="noopener"
            className="btn btn-gold foil-fill !hidden !min-h-11 gap-2 !px-5 !text-sm lg:!inline-flex"
          >
            <Icon name="play" className="size-4" strokeWidth={1.8} />
            Get the app
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`relative grid size-11 place-items-center rounded-full border border-gold-hi/70 shadow-[0_4px_18px_-4px_rgba(0,0,0,0.7)] transition-colors lg:hidden ${open ? "bg-ink text-gold-hi" : "bg-gold text-ink hover:bg-gold-hi"}`}
          >
            {/* Two lines that turn into a cross. */}
            <span aria-hidden="true" className={`absolute h-[2px] w-5 rounded bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span aria-hidden="true" className={`absolute h-[2px] w-5 rounded bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>
      </div>

      {/* How far down the page you are. */}
      <span
        aria-hidden="true"
        className={`absolute bottom-[-1px] left-0 h-px w-full origin-left bg-gold shadow-[0_0_8px_var(--color-gold)] transition-opacity duration-300 ${solid && !open ? "opacity-100" : "opacity-0"}`}
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* Phone menu: slides down, links arrive one after another, Play button at the thumb. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-x-0 bottom-0 top-0 -z-10 flex flex-col justify-between overflow-y-auto overflow-x-hidden overscroll-contain bg-ink px-6 pb-10 pt-[86px] transition-[opacity,transform] duration-400 ease-out lg:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-32 top-24 size-[380px] rounded-full bg-maroon opacity-40 blur-[90px]" />
        </div>
        <nav aria-label="Mobile" className="flex flex-col">
          {navLinks.map((l, i) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                {...newTab(l.href)}
                onClick={() => setOpen(false)}
                aria-current={active ? "location" : undefined}
                style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                className={`flex items-center justify-between border-b border-line py-5 font-serif text-[34px] font-medium transition-[opacity,transform,color] duration-500 ${
                  open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
                } ${active ? "text-gold" : "text-cream"}`}
              >
                {l.label}
                <Icon name="arrow" className="size-5 text-gold" strokeWidth={1.6} />
              </Link>
            );
          })}
        </nav>
        <div
          style={{ transitionDelay: open ? "450ms" : "0ms" }}
          className={`mt-10 transition-[opacity,transform] duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          <a href={site.playUrl} target="_blank" rel="noopener" className="btn btn-gold foil-fill w-full gap-2 whitespace-nowrap !min-h-14 !px-5 text-base">
            <Icon name="play" className="size-5 shrink-0" strokeWidth={1.8} />
            Get it on Google Play
          </a>
          <a href={`mailto:${site.supportEmail}`} className="mt-5 block text-center text-sm text-mute transition-colors hover:text-gold-hi">
            {site.supportEmail}
          </a>
        </div>
      </div>
    </header>
  );
}
