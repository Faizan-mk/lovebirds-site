import { site } from "@/lib/site";

// Google's own badge colours, drawn inline so it stays sharp and costs no request.
export function PlayBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.playUrl}
      target="_blank"
      rel="noopener"
      aria-label="Get Lovebirds on Google Play"
      className={`group inline-flex min-h-[56px] items-center gap-3 rounded-2xl border border-gold/45 bg-black py-2.5 pl-4 pr-6 text-white transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-gold active:translate-y-0 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
        <path fill="#34A853" d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1z" />
        <path fill="#FBBC04" d="m17.2 15.4-3.4-3.4 3.4-3.4 4 2.3c.9.5.9 1.8 0 2.3z" />
        <path fill="#EA4335" d="M17.2 15.4 13.8 12 3.6 22.2c.3.2.8.2 1.2 0z" />
        <path fill="#4285F4" d="M17.2 8.6 4.8 1.8c-.4-.2-.9-.2-1.2 0L13.8 12z" />
      </svg>
      <span className="text-left leading-tight">
        <small className="block text-[11px] tracking-wide opacity-80">GET IT ON</small>
        <strong className="block text-lg font-semibold">Google Play</strong>
      </span>
    </a>
  );
}
