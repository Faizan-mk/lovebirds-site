import { SectionHead } from "./SectionHead";
import { PromoCarousel } from "./PromoCarousel";

// The app's own Play Store cards, fanned out and turning by themselves.
export function AppShowcase() {
  return (
    <section
      id="app"
      aria-labelledby="app-title"
      className="relative overflow-hidden bg-[radial-gradient(70%_60%_at_50%_60%,rgb(92_20_38/0.55),transparent_70%)] pb-20 pt-[clamp(80px,9vw,130px)]"
    >
      <div className="px-4 sm:px-8 lg:px-14">
        <SectionHead
          center
          id="app-title"
          title={
            <>
              Everything a rishta needs, <span className="foil">in your pocket</span>
            </>
          }
          text="Browse verified profiles, see who likes you, and talk only with the people you match."
        />
      </div>
      <div data-reveal>
        <PromoCarousel />
      </div>
    </section>
  );
}
