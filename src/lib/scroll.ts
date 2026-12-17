import type Lenis from "lenis";

// The smooth-scroll instance Motion creates, shared so any button can use it.
let current: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  current = l;
}

export function scrollToTop() {
  if (current) current.scrollTo(0);
  else window.scrollTo({ top: 0 });
}
