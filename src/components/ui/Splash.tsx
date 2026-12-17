"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { images } from "@/assets/images";

const WORD = "LOVEBIRDS";
// Must match the .splash animation in globals.css: it starts leaving at
// 1.9s and is gone 0.85s later.
const LEAVE_AT_MS = 1500;
const GONE_AT_MS = 2200;

// Shown on every full page load (first visit and reload). Everything, the
// exit included, runs in CSS from first paint, so it never waits for the
// page or for script and cannot get stuck. Script only reads the CSS clock to
// tell Motion.tsx when to start the hero ("lb:splash-done") and then removes
// the element.
function elapsed(el: HTMLElement | null) {
  const t = el?.getAnimations?.()[0]?.currentTime;
  return typeof t === "number" ? t : 0;
}

export function Splash() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const finish = () => {
      (window as unknown as { __lbSplashDone?: boolean }).__lbSplashDone = true;
      window.dispatchEvent(new Event("lb:splash-done"));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGone(true);
      finish();
      return;
    }
    const now = elapsed(document.querySelector<HTMLElement>(".splash"));
    const t1 = window.setTimeout(finish, Math.max(0, LEAVE_AT_MS - now));
    const t2 = window.setTimeout(() => setGone(true), Math.max(0, GONE_AT_MS - now));
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div aria-hidden="true" className="splash fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-ink">
      <div className="absolute left-1/2 top-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-maroon/60 blur-[120px]" />
      <div className="relative flex flex-col items-center">
        {/* The mark, with a gold ring drawing itself around it. */}
        <div className="relative grid size-[128px] place-items-center">
          <svg viewBox="0 0 128 128" className="absolute inset-0 size-full -rotate-90">
            <circle cx="64" cy="64" r="60" fill="none" stroke="rgb(217 184 114 / 0.15)" strokeWidth="1.5" />
            <circle className="splash-ring" cx="64" cy="64" r="60" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <Image src={images.logoMark} alt="" width={68} height={68} priority className="splash-mark" />
        </div>

        <p className="mt-8 flex font-royal text-[clamp(28px,6vw,44px)] font-semibold tracking-[0.22em] text-gold-hi">
          {WORD.split("").map((ch, i) => (
            <span key={i} className="splash-letter" style={{ animationDelay: `${200 + i * 40}ms` }}>
              {ch}
            </span>
          ))}
        </p>
        <p className="splash-tag mt-3 font-serif text-lg italic text-[#d8cbc1]">Rishta, with trust</p>

        <span className="mt-8 block h-px w-40 overflow-hidden bg-gold/15">
          <span className="splash-bar block h-full w-full origin-left bg-gold" />
        </span>
      </div>
    </div>
  );
}
