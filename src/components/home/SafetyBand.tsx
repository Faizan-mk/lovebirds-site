import { images } from "@/assets/images";
import Image from "next/image";
import Link from "next/link";
import { Ornament } from "@/components/ui/Ornament";
import { Icon, type IconName } from "@/components/ui/Icon";

// One sentence per line on wider screens.
const QUOTE = ["A good rishta is not found in a hurry.", "It is found with trust."];

const points: { icon: IconName; title: string; text: string }[] = [
  { icon: "flag", title: "Report in two taps", text: "From any profile, chat or story. Profiles that collect reports are hidden while we review them." },
  { icon: "block", title: "Block for good", text: "A blocked member can no longer see you or message you." },
  { icon: "shield", title: "Adults only", text: "Date of birth and CNIC are checked. Under-18 accounts are refused." },
];

// A quiet band over the lace photograph: the quote arrives word by word
// (Motion.tsx, data-quote-word), then the three ways members stay safe.
export function SafetyBand() {
  return (
    <section aria-labelledby="safety-title" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          data-parallax="8"
          src={images.brideLaceHands}
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_45%,rgb(14_6_8/0.68),rgb(14_6_8/0.96))]" />
        <div aria-hidden="true" className="absolute left-1/2 top-[18%] size-[520px] -translate-x-1/2 rounded-full bg-maroon/50 blur-[110px]" />
      </div>

      <div className="mx-auto flex min-h-[80svh] max-w-[1292px] flex-col items-center justify-center px-4 py-[clamp(88px,10vw,140px)] text-center sm:px-8">
        <span aria-hidden="true" className="font-serif text-[120px] leading-[0.6] text-gold/70">&ldquo;</span>
        <blockquote className="mt-2 max-w-[40ch] font-serif text-[clamp(26px,3vw,40px)] italic leading-[1.25] text-gold-hi">
          {QUOTE.map((line, l) => (
            <span key={l} className="sm:block">
              {line.split(" ").map((w, i) => (
                <span key={i} data-quote-word className="inline-block">
                  {w}&nbsp;
                </span>
              ))}
            </span>
          ))}
        </blockquote>
        <Ornament className="mx-auto mt-8" />

        <div data-reveal-group className="mt-14 w-full">
          <h2 id="safety-title" className="font-serif text-[clamp(34px,4vw,56px)] font-medium leading-tight">
            Your safety comes first
          </h2>
          <p className="mx-auto mt-3 max-w-[52ch] text-lg leading-relaxed text-[#d8cbc1]">
            Every member is checked, and you stay in control of who reaches you.
          </p>
        </div>

        <ul data-reveal-group className="mt-12 grid w-full gap-4 text-left md:grid-cols-3">
          {points.map((p) => (
            <li
              key={p.title}
              data-tilt
              className="group relative overflow-hidden rounded-[22px] border border-gold/15 bg-ink/75 p-7 transition-[translate,border-color] duration-500 hover:-translate-y-1.5 hover:border-gold/45"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <span className="grid size-12 place-items-center rounded-full border border-gold/40 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                <Icon name={p.icon} className="size-[22px]" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 font-serif text-2xl font-semibold">{p.title}</h3>
              <p className="mt-1.5 leading-relaxed text-[#d8cbc1]">{p.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/privacy-policy/" target="_blank" rel="noopener" className="btn btn-ghost group mx-auto mt-10 flex w-fit gap-2">
          Read our Privacy &amp; Safety policy
          <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}
