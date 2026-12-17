import { images } from "@/assets/images";
import { GoldDust } from "./GoldDust";
import { PlayBadge } from "@/components/ui/PlayBadge";
import { Icon, type IconName } from "@/components/ui/Icon";

const HEADLINE = "Find the one your family will love too.";
const FOIL_WORD = "family";

const trust: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Selfie + CNIC", text: "Every member verified" },
  { icon: "lock", title: "Blur until matched", text: "Your photos, your call" },
  { icon: "family", title: "Family friendly", text: "What parents ask, up front" },
  { icon: "chat", title: "English · Roman · اردو", text: "Use it in your language" },
];

export function Hero() {
  return (
    <section data-hero className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* Wide couple on desktop, the portrait crop on phones. */}
      {/* The photo is clipped to its own box, so the zoom and parallax never push it past the dark fade. */}
      <div className="absolute inset-x-0 top-0 -z-20 h-[62svh] overflow-hidden sm:inset-0 sm:h-full">
      <picture>
        <source media="(max-width: 640px)" srcSet={images.couplePortrait.src} />
        <source media="(max-width: 1400px)" srcSet={images.coupleWideSmall.src} />
        <img
          data-hero-img
          src={images.coupleWide.src}
          alt="A smiling bride and groom in traditional Pakistani wedding clothes"
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-[50%_0%] will-change-transform sm:object-[62%_30%]"
        />
      </picture>
      </div>
      {/* Scrim: dark where the words sit, clear over the couple. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[calc(62svh+2px)] bg-[linear-gradient(180deg,rgb(14_6_8/0.7)_0%,transparent_14%,transparent_42%,rgb(14_6_8/0.88)_78%,#0e0608_100%)] sm:inset-0 sm:h-auto sm:bg-[linear-gradient(90deg,rgb(14_6_8/0.94)_0%,rgb(14_6_8/0.7)_32%,rgb(14_6_8/0.08)_60%,rgb(14_6_8/0.25)_100%),linear-gradient(0deg,#0e0608_0%,transparent_30%),linear-gradient(180deg,rgb(14_6_8/0.6)_0%,transparent_18%)]"
      />
      <GoldDust />

      {/* Two small cards from the app, floating beside the couple (desktop). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 hidden lg:block">
        <div data-hero-float className="absolute right-[7%] top-[27%] flex items-center gap-3 rounded-2xl border border-gold/30 bg-ink/90 py-3 pl-3 pr-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
          <span className="grid size-10 place-items-center rounded-full bg-gold/15 text-gold">
            <Icon name="shield" className="size-5" strokeWidth={1.6} />
          </span>
          <span className="text-[13px] leading-snug text-mute">
            <b className="block text-[15px] font-semibold text-cream">Verified profile</b>
            Selfie and CNIC checked
          </span>
        </div>
        <div data-hero-float className="absolute right-[13%] top-[58%] flex items-center gap-3 rounded-2xl border border-gold/30 bg-ink/90 py-3 pl-3 pr-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
          <span className="grid size-10 place-items-center rounded-full bg-rose text-cream">
            <Icon name="heart" className="size-5" strokeWidth={1.6} />
          </span>
          <span className="text-[13px] leading-snug text-mute">
            <b className="block font-serif text-lg font-semibold italic text-gold-hi">It&apos;s a match</b>
            Now you can say salaam
          </span>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-4 pb-8 pt-[53svh] sm:justify-center sm:px-8 sm:pb-40 sm:pt-32 lg:px-14">
        <div className="max-w-[820px] text-center sm:text-left">
          <p data-hero-welcome className="flex items-center justify-center gap-3.5 font-serif text-2xl italic text-gold sm:justify-start">
            <span aria-hidden="true" className="block h-px w-12 bg-gold" />
            Khush aamdeed
            <span aria-hidden="true" className="block h-px w-12 bg-gold sm:hidden" />
          </p>
          <h1 className="mt-4 font-serif text-[clamp(46px,7.2vw,118px)] font-medium leading-[0.98] tracking-[-0.01em] text-balance">
            {HEADLINE.split(" ").map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top">
                <span data-hero-word className={`inline-block ${w === FOIL_WORD ? "foil" : ""}`}>
                  {w}
                </span>
                {" "}
              </span>
            ))}
          </h1>
          <div data-hero-copy>
            <p className="mx-auto mt-6 max-w-[46ch] text-lg sm:mx-0 leading-relaxed text-[#e4d8ce]">
              Lovebirds is the rishta app for Pakistan where every member is verified by a live selfie and CNIC, your photos
              stay private until you match, and your family is welcome at every step.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:justify-start">
              <PlayBadge />
              <a href="#app" className="btn btn-ghost !min-h-[56px]">
                See the app
              </a>
            </div>
            <p className="mt-4 text-sm text-mute">Free to join · Android · For adults 18+</p>
          </div>
        </div>
      </div>

      <ul
        data-hero-trust
        aria-label="Why members trust Lovebirds"
        className="relative mx-4 mb-6 grid grid-cols-1 overflow-hidden rounded-[20px] border border-line bg-night/[0.93] sm:absolute sm:inset-x-8 sm:bottom-8 sm:m-0 sm:grid-cols-2 lg:inset-x-14 lg:mx-auto lg:max-w-[1292px] lg:grid-cols-4"
      >
        {trust.map((t) => (
          <li key={t.title} className="group flex items-center gap-3.5 border-line px-6 py-5 transition-colors duration-300 hover:bg-gold/[0.06] text-[13px] leading-snug text-mute [&:not(:first-child)]:border-t sm:[&:nth-child(2)]:border-l sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(4)]:border-l lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/35 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold/10">
              <Icon name={t.icon} className="size-[22px]" strokeWidth={1.5} />
            </span>
            <span>
              <b className="block text-[15px] font-semibold text-cream">{t.title}</b>
              {t.text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
