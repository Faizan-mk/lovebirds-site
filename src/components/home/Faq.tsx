import { SectionHead } from "./SectionHead";
import { FaqList } from "./FaqList";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

// Heading and a "still have a question" card on the left (sticky on desktop),
// the questions on the right.
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative px-4 pb-[clamp(96px,12vw,170px)] sm:px-8 lg:px-14">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-[20%] size-[480px] rounded-full bg-maroon opacity-40 blur-[90px]" />
      <div className="relative mx-auto grid max-w-[1292px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            id="faq-title"
            title="Questions families ask"
            text="The things parents and members ask us most, answered plainly."
          />
          <div data-reveal className="mt-10 rounded-[24px] border border-gold/20 bg-ink/60 p-7 text-center lg:text-left">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-gold/15 text-gold lg:mx-0">
              <Icon name="mail" className="size-[22px]" strokeWidth={1.6} />
            </span>
            <p className="mt-4 font-serif text-2xl font-semibold">Still have a question?</p>
            <p className="mt-1.5 leading-relaxed text-[#d8cbc1]">Write to us and a real person from the team will reply.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a href={`mailto:${site.supportEmail}`} className="btn btn-gold foil-fill !min-h-12 !text-sm">
                Email support
              </a>
              <a href="#contact" className="btn btn-ghost !min-h-12 !text-sm">
                Contact form
              </a>
            </div>
          </div>
        </div>

        <FaqList />
      </div>
    </section>
  );
}
