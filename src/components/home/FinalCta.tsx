import Image from "next/image";
import { promoCards } from "@/assets/images";
import { PlayBadge } from "@/components/ui/PlayBadge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { GoldDust } from "./GoldDust";

const promises: { icon: IconName; text: string }[] = [
  { icon: "heart", text: "Free to join" },
  { icon: "shield", text: "CNIC verified members" },
  { icon: "lock", text: "For adults 18+" },
];

// The closing invitation: the words and the Play button on one side, two of
// the app's own cards floating on the other (Motion.tsx, data-float).
export function FinalCta() {
  const [front, back] = [promoCards[1], promoCards[4]];
  return (
    <section
      id="get"
      aria-labelledby="get-title"
      className="relative isolate mx-2 overflow-hidden rounded-[44px] border border-gold/25 bg-[radial-gradient(80%_90%_at_85%_50%,rgb(122_31_53/0.55),transparent_70%),radial-gradient(60%_80%_at_10%_100%,rgb(92_20_38/0.6),transparent_70%)] bg-wine sm:mx-5"
    >
      <GoldDust />
      <div aria-hidden="true" className="pointer-events-none absolute right-[12%] top-1/2 -z-10 size-[460px] -translate-y-1/2 rounded-full bg-gold/20 blur-[110px]" />

      <div className="mx-auto grid max-w-[1292px] items-center gap-6 px-6 py-[clamp(64px,8vw,110px)] sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:px-14">
        <div data-reveal-group className="text-center lg:text-left">
          <h2 id="get-title" className="font-serif text-[clamp(40px,4.8vw,72px)] font-medium leading-[1.02]">
            <span className="sm:whitespace-nowrap">Your rishta could be</span>{" "}
            <span className="foil block whitespace-nowrap">one salaam away.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[44ch] text-lg leading-relaxed text-[#e4d8ce] lg:mx-0">
            Download Lovebirds free on Google Play, build your profile, and say your first salaam.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <PlayBadge />
            <a href="#how" className="btn btn-ghost group !min-h-[56px] gap-2">
              How it works
              <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-[#d8cbc1] lg:justify-start">
            {promises.map((p) => (
              <li key={p.text} className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-full bg-gold/15 text-gold">
                  <Icon name={p.icon} className="size-3.5" strokeWidth={2} />
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        </div>

        {/* Two app cards, tilted and drifting. */}
        <div aria-hidden="true" className="relative mx-auto mt-6 h-[400px] w-full max-w-[440px] sm:h-[460px] lg:mt-0 lg:h-[520px]">
          <div data-float="1" className="absolute right-[4%] top-[2%] w-[48%] rotate-[9deg]">
            <Image
              src={back.src}
              alt=""
              sizes="220px"
              className="h-auto w-full rounded-[22px] opacity-80 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ring-1 ring-gold/30"
            />
          </div>
          <div data-float="0" className="absolute left-[8%] top-[10%] w-[54%] -rotate-[6deg]">
            <Image
              src={front.src}
              alt=""
              sizes="240px"
              className="h-auto w-full rounded-[24px] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.95),0_0_0_6px_rgb(217_184_114/0.12)] ring-1 ring-gold/60"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
