"use client";

import { useId, useState } from "react";
import { faqs } from "@/content/faq";

// One answer open at a time; each opens with a smooth height animation
// (grid rows 0fr to 1fr). Real buttons with aria-expanded, so the keyboard
// and screen readers work as with any disclosure.
export function FaqList() {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <ul data-reveal-group className="grid content-start gap-3 lg:pt-[52px]">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const btn = `${base}-q${i}`;
        const panel = `${base}-a${i}`;
        return (
          <li
            key={f.q}
            className={`rounded-[22px] border transition-colors duration-500 ${
              isOpen ? "border-gold/50 bg-wine" : "border-gold/10 bg-wine/40 hover:border-gold/30"
            }`}
          >
            <h3>
              <button
                id={btn}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-center justify-between gap-5 px-6 py-5 text-left sm:px-7"
              >
                <span className={`font-serif text-[22px] font-semibold leading-snug transition-colors sm:text-[24px] ${isOpen ? "text-gold-hi" : "group-hover:text-gold-hi"}`}>
                  {f.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                    isOpen ? "rotate-45 border-gold bg-gold text-ink" : "border-gold/40 text-gold group-hover:border-gold"
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panel}
              role="region"
              aria-labelledby={btn}
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="max-w-[68ch] px-6 pb-6 leading-[1.75] text-[#d8cbc1] sm:px-7">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
