"use client";

import { useEffect, useRef } from "react";

// Gold dust drifting up through the hero, like the glitter on a shaadi card.
// Stops when the hero is off screen or the tab is hidden; off for reduced motion.
export function GoldDust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const count = window.innerWidth < 640 ? 35 : 70;
    const dust = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.8,
      v: 0.0004 + Math.random() * 0.0009,
      t: Math.random() * 6.28,
    }));
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;

    const size = () => {
      const d = Math.min(window.devicePixelRatio, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * d;
      cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of dust) {
        p.y -= p.v;
        p.t += 0.03;
        if (p.y < -0.02) {
          p.y = 1.02;
          p.x = Math.random();
        }
        const a = 0.35 + Math.sin(p.t) * 0.3;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r * 3, 0, 6.28);
        ctx.fillStyle = `rgba(217,184,114,${a * 0.18})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, 6.28);
        ctx.fillStyle = `rgba(244,221,176,${a})`;
        ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    size();
    io.observe(cv);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
