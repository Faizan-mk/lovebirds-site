import { SectionHead } from "./SectionHead";
import { Icon, type IconName } from "@/components/ui/Icon";
import { prices, site } from "@/lib/site";

// Rs 9,000 a year is Rs 750 a month; worked out here so it follows the price.
const yearlyNumber = Number(prices.yearly.replace(/[^\d]/g, ""));
const yearlyPerMonth = `Rs ${Math.round(yearlyNumber / 12).toLocaleString("en-PK")}`;

type Plan = {
  name: string;
  icon: IconName;
  price: string;
  note: string;
  badge?: string;
  list: string[];
  cta: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Free",
    icon: "heart",
    price: "Rs 0",
    note: "Always free",
    list: ["Create your profile and get verified", "Browse and filter profiles", "Match and chat, voice notes included", "A set number of likes each day"],
    cta: "Download free",
  },
  {
    name: "Explore+ monthly",
    icon: "star",
    price: prices.monthly,
    note: `per month, after a ${prices.trialDays}-day free trial`,
    badge: `${prices.trialDays} days free`,
    list: ["Unlimited daily likes", "See everyone who has liked you", "Rewind a profile you passed", "Your match score with every profile"],
    cta: "Start free trial",
  },
  {
    name: "Explore+ yearly",
    icon: "crown",
    price: prices.yearly,
    note: `per year, one payment · only ${yearlyPerMonth} a month`,
    badge: "Save 25%",
    list: ["Everything in monthly", "Twelve months for the price of nine", "Cancel any time in Google Play"],
    cta: "Choose yearly",
    featured: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative px-4 py-[clamp(96px,12vw,170px)] sm:px-8 lg:px-14">
      <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-[20%] size-[600px] rounded-full bg-maroon opacity-50 blur-[90px]" />
      <SectionHead
        center
        id="pricing-title"
        title={
          <>
            Free to join. <span className="foil">Explore+</span> when you want more.
          </>
        }
        text="Browsing, matching and chatting are free. Upgrade for unlimited likes and to see who already likes you."
      />

      <div data-reveal-group className="relative mx-auto mt-20 grid max-w-[1180px] items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
        {plans.map((p) => (
          <article
            key={p.name}
            data-tilt
            className={`group relative flex flex-col rounded-[30px] p-8 transition-[translate,box-shadow,border-color] duration-500 sm:p-9 ${
              p.featured
                ? "border border-gold/70 bg-[linear-gradient(160deg,rgb(217_184_114/0.2),rgb(92_20_38/0.65))] shadow-[0_40px_100px_-40px_rgb(217_184_114/0.5)] hover:-translate-y-2"
                : "border border-gold/10 bg-wine/50 hover:-translate-y-2 hover:border-gold/35"
            }`}
          >
            {p.featured && (
              <span data-pop className="foil-fill absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-extrabold text-[#1a0c06] shadow-[0_10px_30px_-10px_rgb(217_184_114/0.9)]">
                <Icon name="star" className="size-3.5" strokeWidth={2.2} />
                Best value
              </span>
            )}

            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-3">
                <span
                  className={`grid size-11 place-items-center rounded-full border transition-colors duration-500 ${
                    p.featured ? "border-gold bg-gold text-ink" : "border-gold/40 text-gold group-hover:border-gold"
                  }`}
                >
                  <Icon name={p.icon} className="size-5" strokeWidth={1.7} />
                </span>
                <h3 className="text-[15px] font-semibold text-cream">{p.name}</h3>
              </span>
              {p.badge && !p.featured && (
                <span className="rounded-full border border-gold/50 px-3 py-1 text-xs font-bold text-gold-hi">{p.badge}</span>
              )}
              {p.badge && p.featured && (
                <span className="rounded-full bg-ink/60 px-3 py-1 text-xs font-bold text-gold-hi">{p.badge}</span>
              )}
            </div>

            <p className={`mt-6 font-serif text-6xl font-medium leading-tight ${p.featured ? "foil" : ""}`}>{p.price}</p>
            <p className="mt-1 text-sm text-[#cbbdb2]">{p.note}</p>

            <span aria-hidden="true" className="my-7 block h-px bg-gold/15" />

            <ul className="grid flex-1 content-start gap-3.5 text-[#e3d8cf]">
              {p.list.map((i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                    <Icon name="check" className="size-3" strokeWidth={2.6} />
                  </span>
                  {i}
                </li>
              ))}
            </ul>

            <a
              href={site.playUrl}
              target="_blank"
              rel="noopener"
              className={`btn mt-10 w-full ${p.featured ? "btn-gold foil-fill" : "btn-ghost"}`}
            >
              {p.cta}
            </a>
          </article>
        ))}
      </div>

      <p className="relative mx-auto mt-12 flex max-w-[70ch] items-start justify-center gap-2 text-center text-sm leading-relaxed text-mute">
        <Icon name="lock" className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.8} />
        <span>
          Prices in Pakistani rupees as charged by Google Play. Subscriptions renew automatically until you cancel in Google Play →
          Subscriptions.
        </span>
      </p>
    </section>
  );
}
