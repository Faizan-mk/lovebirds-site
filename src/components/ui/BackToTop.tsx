"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { scrollToTop } from "@/lib/scroll";

// A gold arrow in the corner once the visitor has scrolled a screen or more.
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`foil-fill fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full text-[#1a0c06] shadow-[0_14px_40px_-14px_rgb(217_184_114/0.8)] transition-[opacity,transform] duration-300 hover:-translate-y-1 active:scale-95 sm:bottom-8 sm:right-8 sm:size-14 ${
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <Icon name="arrow" className="size-5 -rotate-90" strokeWidth={2.2} />
    </button>
  );
}
