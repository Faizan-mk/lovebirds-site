import { SectionHead } from "./SectionHead";
import { ContactForm } from "./ContactForm";
import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/lib/site";

function Row({ icon, label, href, text, external }: { icon: IconName; label: string; href: string; text: string; external?: boolean }) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
        className="group flex items-center gap-4 rounded-2xl px-3 py-3 -mx-3 transition-colors duration-300 hover:bg-gold/[0.06] hover:text-gold-hi"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold/40 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
          <Icon name={icon} className="size-5" />
        </span>
        <span className="min-w-0">
          <small className="block text-xs text-mute">{label}</small>
          <span className="block text-[15px] font-semibold [overflow-wrap:anywhere] sm:text-base">{text}</span>
        </span>
        <Icon name="arrow" className="ml-auto hidden size-4 shrink-0 -translate-x-1 sm:block text-gold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" strokeWidth={2} />
      </a>
    </li>
  );
}

export function Contact() {
  const c = site.company;
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-4 pb-[clamp(96px,12vw,170px)] sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1292px]">
        <SectionHead
          id="contact-title"
          title="We are here to help"
          text="A question about your account, a safety concern, or a business enquiry: write to us and a real person answers."
        />

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div data-reveal-group className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 lg:grid-rows-[auto_1fr]">
            <div className="rounded-[28px] border border-gold/15 bg-night p-6 sm:p-9">
              <span className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-gold-hi">
                <Icon name="heart" className="size-3.5" strokeWidth={2} />
                For members
              </span>
              <h3 className="mt-4 font-serif text-3xl font-semibold">Member support</h3>
              <p className="mt-2 leading-relaxed text-mute">Account help, reports, data requests and account deletion.</p>
              <ul className="mt-4">
                <Row icon="mail" label="Email" href={`mailto:${site.supportEmail}`} text={site.supportEmail} />
              </ul>
            </div>
            <div className="rounded-[28px] border border-gold/15 bg-night p-6 sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-gold-hi">
                  <Icon name="star" className="size-3.5" strokeWidth={2} />
                  Business
                </span>
              <div className="flex gap-2">
                {[
                  { icon: "linkedin" as const, href: c.linkedin, label: "Bitzsol on LinkedIn" },
                  { icon: "instagram" as const, href: c.instagram, label: "Bitzsol on Instagram (@bitzsoldigital)" },
                ].map((s) => (
                  <a
                    key={s.icon}
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-full border border-gold/40 text-gold transition-[background-color,color,transform] duration-300 hover:-translate-y-1 hover:bg-gold hover:text-ink"
                  >
                    <Icon name={s.icon} className="size-[18px]" />
                  </a>
                ))}
              </div>
              </div>
              <h3 className="mt-4 font-serif text-3xl font-semibold">The team behind Lovebirds</h3>
              <p className="mt-2 leading-relaxed text-mute">
                Lovebirds is built by {c.name}. Reach them for business and partnerships.
              </p>
              <ul className="mt-4">
                <Row icon="mail" label="Email" href={`mailto:${c.email}`} text={c.email} />
                {c.phones.map((p) => (
                  <Row key={p.href} icon="phone" label="Phone" href={p.href} text={p.label} />
                ))}
              </ul>
            </div>
          </div>

          <div data-reveal className="h-full">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
