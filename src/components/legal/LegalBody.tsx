import type { LegalSection } from "@/content/legal";
import { site } from "@/lib/site";

// Turns the support email inside legal text into a mail link.
function withLinks(text: string) {
  const parts = text.split(site.supportEmail);
  return parts.flatMap((p, i) =>
    i === 0
      ? [p]
      : [
          <a key={i} href={`mailto:${site.supportEmail}`}>
            {site.supportEmail}
          </a>,
          p,
        ],
  );
}

// Long legal text: a sticky contents list beside numbered sections.
export function LegalBody({ sections, label }: { sections: LegalSection[]; label: string }) {
  return (
    <div className="mx-auto grid max-w-[1292px] gap-12 px-4 pb-10 sm:px-8 lg:grid-cols-[280px_1fr] lg:gap-20 lg:px-14">
      <nav aria-label={`${label} contents`} className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="font-serif text-2xl font-semibold text-gold-hi">On this page</h2>
        <ol className="mt-4 grid gap-0.5 text-[15px]">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="flex gap-3 rounded-lg py-1.5 text-mute transition-colors hover:text-gold-hi">
                <span className="w-5 shrink-0 text-gold/70">{i + 1}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="prose-royal max-w-[72ch]">
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
            <h2 id={`${s.id}-h`} className="font-serif text-[34px] font-semibold leading-tight">
              <span className="mr-3 text-gold">{i + 1}.</span>
              {s.title}
            </h2>
            {s.body.map((p, j) => (
              <p key={j}>{withLinks(p)}</p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
