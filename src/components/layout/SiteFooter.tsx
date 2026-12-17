import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { PlayBadge } from "@/components/ui/PlayBadge";
import { Icon } from "@/components/ui/Icon";
import { newTab, site } from "@/lib/site";

const columns = [
  {
    title: "Lovebirds",
    links: [
      { href: "/#features", label: "Why Lovebirds" },
      { href: "/#how", label: "How it works" },
      { href: "/#pricing", label: "Explore+ pricing" },
      { href: "/#faq", label: "Questions" },
    ],
  },
  {
    title: "Privacy & Safety",
    links: [
      { href: "/privacy-policy/", label: "Privacy & Safety" },
      { href: "/privacy-policy/#deleteAccount", label: "Delete your account" },
      { href: "/privacy-policy/#yourRights", label: "Your rights" },
      { href: "/#contact", label: "Contact us" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-night">
      {/* Gold edge with a diamond at its centre. */}
      <div aria-hidden="true" className="relative h-px bg-[linear-gradient(90deg,transparent,var(--color-gold)_50%,transparent)] opacity-60">
        <span className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-gold bg-night" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 size-[420px] rounded-full bg-maroon opacity-40 blur-[100px]" />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-12 px-4 py-16 sm:px-8 md:grid-cols-[1fr_1fr_1.4fr] lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-14">
        <div className="col-span-2 flex flex-col items-center text-center md:col-span-3 md:items-start md:text-left lg:col-span-1">
          <Logo size="lg" />
          <p className="mt-5 max-w-[34ch] leading-relaxed text-mute">
            The rishta app where every member is verified and your family is welcome.
          </p>
          <PlayBadge className="mt-7" />
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-serif text-2xl font-semibold text-gold-hi">{col.title}</h2>
            <ul className="mt-4 space-y-1">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    {...newTab(l.href)}
                    className="group inline-flex items-center gap-2 py-1.5 text-[#cbbdb2] transition-colors duration-300 hover:text-gold-hi"
                  >
                    <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold opacity-0 transition-all duration-300 -ml-3.5 group-hover:ml-0 group-hover:opacity-100" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 md:col-span-1">
          <h2 className="font-serif text-2xl font-semibold text-gold-hi">Talk to us</h2>
          <ul className="mt-4 space-y-1 text-[#cbbdb2]">
            <li>
              <a href={`mailto:${site.supportEmail}`} className="flex items-center gap-3 break-all py-1.5 transition-colors hover:text-gold-hi">
                <Icon name="mail" className="size-4 shrink-0 text-gold" strokeWidth={1.8} />
                {site.supportEmail}
              </a>
            </li>
            {site.company.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="flex items-center gap-3 py-1.5 transition-colors hover:text-gold-hi">
                  <Icon name="phone" className="size-4 shrink-0 text-gold" strokeWidth={1.8} />
                  {p.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/#contact" className="group mt-2 inline-flex items-center gap-2 py-1.5 font-semibold text-gold transition-colors hover:text-gold-hi">
                Send us a message
                <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* The name, once more, across the full width. */}
      <p aria-hidden="true" data-wordmark className="pointer-events-none flex select-none justify-center overflow-hidden pb-[0.06em] pt-[0.12em] font-royal text-[clamp(56px,15vw,240px)] leading-[0.8] tracking-[0.06em] opacity-[0.14]">
        {"LOVEBIRDS".split("").map((l, i) => (
          <span key={i} data-wordmark-letter className="foil inline-block">
            {l}
          </span>
        ))}
      </p>

      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center gap-3 border-t border-line px-4 pb-24 pt-7 text-center text-sm text-mute sm:flex-row sm:pb-7 sm:pr-28 sm:text-left sm:items-center sm:justify-between sm:px-8 sm:pr-28 lg:px-14 lg:pr-28">
        <p>© {new Date().getFullYear()} Lovebirds. For adults 18 and over, in Pakistan.</p>
        <p>
          Built by{" "}
          <a href={site.company.website} target="_blank" rel="noopener" className="text-cream underline-offset-4 hover:text-gold-hi hover:underline">
            Bitzsol Digital
          </a>
        </p>
      </div>
    </footer>
  );
}
