import { images } from "@/assets/images";
import Image from "next/image";
import { SectionHead } from "./SectionHead";
import { Icon, type IconName } from "@/components/ui/Icon";

const features: { icon: IconName; title: string; tag: string; text: string }[] = [
  {
    icon: "person",
    title: "Real people only",
    tag: "Selfie + CNIC",
    text: "A live selfie proves each member is real, and their CNIC must match the name and date of birth on their profile. One CNIC, one account.",
  },
  {
    icon: "lock",
    title: "Private photos",
    tag: "Blur until matched",
    text: "Turn on blur and nobody sees your pictures until you have both said yes. Pause your profile whenever you like.",
  },
  {
    icon: "family",
    title: "Family friendly",
    tag: "Share with family",
    text: "Religion, sect, education and family background sit on every profile: what parents want to know, up front. Share a profile with them in one tap.",
  },
  {
    icon: "mic",
    title: "Voice notes and stories",
    tag: "Your own voice",
    text: "Say salaam in your own voice, add a voice or video intro, and share stories only the people you choose can see.",
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="relative px-4 pb-[clamp(96px,12vw,170px)] pt-20 sm:px-8 lg:px-14">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-[10%] size-[520px] rounded-full bg-maroon opacity-50 blur-[90px]" />
      <div className="relative mx-auto max-w-[1292px]">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <SectionHead id="features-title" title="Built for rishtas, not for swiping" />
          <p data-reveal className="mx-auto max-w-[44ch] text-center text-lg leading-relaxed text-[#d8cbc1] lg:mx-0 lg:justify-self-end lg:pb-2 lg:text-left">
            Every feature answers the question families ask first: <span className="whitespace-nowrap font-serif text-2xl italic text-gold-hi">can we trust this?</span>
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <figure data-wipe className="relative overflow-hidden rounded-[28px] lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5]">
              <Image
                data-parallax="6"
                src={images.groomNecklace}
                alt="A groom places a gold necklace on his bride, her dupatta stitched with gold"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="scale-110 object-cover"
              />
            </div>
            {/* A thin gold frame inside the picture, like a shaadi card. */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[20px] border border-gold/45" />
            <span className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-ink/85 py-2 pl-2 pr-4 text-[13px] font-semibold text-cream">
              <span className="grid size-7 place-items-center rounded-full bg-gold text-ink">
                <Icon name="check" className="size-4" strokeWidth={2.4} />
              </span>
              CNIC verified
            </span>
            <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgb(14_6_8/0.9))] p-6 pt-16 font-serif text-2xl italic text-gold-hi">
              Trust first. Then everything else.
            </figcaption>
          </figure>

          {/* The feature at the middle of the screen lights up as you scroll (Motion.tsx, data-feature). */}
          <ul data-reveal-group className="grid gap-4">
            {features.map((f) => (
              <li
                key={f.title}
                data-feature
                data-tilt
                className="feature group relative flex gap-5 overflow-hidden rounded-[24px] border border-transparent bg-wine/50 p-7 transition-colors duration-500 hover:border-gold/40 hover:bg-wine sm:p-8"
              >
                <span aria-hidden="true" className="feature-bar absolute inset-y-6 left-0 w-[3px] origin-center scale-y-0 rounded-full bg-gold transition-transform duration-500 group-hover:scale-y-100" />
                <span className="feature-icon grid size-14 shrink-0 place-items-center rounded-2xl border border-gold/40 text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                  <Icon name={f.icon} className="size-[26px]" strokeWidth={1.5} />
                </span>
                <span>
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-serif text-[30px] font-semibold leading-tight">{f.title}</h3>
                    <span className="rounded-full border border-gold/30 px-2.5 py-0.5 text-xs text-gold-hi">{f.tag}</span>
                  </span>
                  <p className="mt-2 leading-relaxed text-[#d8cbc1]">{f.text}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* The match score: the one thing a visitor watches move. */}
        <div
          data-reveal
          className="mt-6 grid items-center gap-10 rounded-[28px] bg-[linear-gradient(135deg,rgb(92_20_38/0.8),rgb(22_10_13/0.9))] p-8 sm:p-12 md:grid-cols-[1.3fr_1fr]"
        >
          <div>
            <span className="grid size-14 place-items-center rounded-2xl border border-gold/40 text-gold">
              <Icon name="heart" className="size-[26px]" strokeWidth={1.4} />
            </span>
            <h3 className="mt-6 font-serif text-[clamp(30px,3.4vw,44px)] font-semibold leading-tight">A match score that explains itself</h3>
            <p className="mt-3 max-w-[52ch] leading-relaxed text-mute">
              Lovebirds compares your values, city plans, sect and how ready you both are, then shows the reasons behind the
              number. Included with Explore+.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Example reasons">
              {["Both settling in Lahore", "Same sect", "Ready this year"].map((r) => (
                <li key={r} data-score-reason className="flex items-center gap-1.5 rounded-full border border-gold/30 bg-ink/40 py-2 pl-2.5 pr-3.5 text-[13px] text-gold-hi">
                  <Icon name="check" className="size-3.5 text-gold" strokeWidth={2.4} />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div
            data-score="84"
            role="img"
            aria-label="Example match score: 84 percent"
            className="grid size-[220px] place-items-center justify-self-center rounded-full shadow-[0_0_60px_-10px_rgb(217_184_114/0.45)] bg-[conic-gradient(var(--color-gold)_0_var(--p,84%),rgb(217_184_114/0.12)_0)]"
          >
            <div className="grid size-[184px] place-items-center rounded-full bg-night text-center">
              <span>
                <b data-score-n className="block font-serif text-6xl font-medium leading-none">
                  84%
                </b>
                <small className="text-mute">match</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
