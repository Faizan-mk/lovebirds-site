// The diamond-and-rule divider from a shaadi card. Used once per section head.
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg data-ornament viewBox="0 0 150 18" fill="none" stroke="currentColor" aria-hidden="true" className={`h-[18px] w-[150px] text-gold ${className}`}>
      <path data-orn-line pathLength={1} d="M56 9H0M94 9h56" />
      <path data-orn-gem d="M75 1l8 8-8 8-8-8z" />
      <circle cx="62" cy="9" r="1.5" fill="currentColor" />
      <circle cx="88" cy="9" r="1.5" fill="currentColor" />
    </svg>
  );
}
