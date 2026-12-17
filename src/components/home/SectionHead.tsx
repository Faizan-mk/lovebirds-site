import { Ornament } from "@/components/ui/Ornament";

export function SectionHead({
  title,
  text,
  center = false,
  id,
}: {
  title: React.ReactNode;
  text?: string;
  center?: boolean;
  id?: string;
}) {
  return (
    <div data-reveal-group className={`relative z-10 max-w-[780px] ${center ? "mx-auto text-center" : "mx-auto text-center lg:mx-0 lg:text-left"}`}>
      <Ornament className={`mb-6 ${center ? "mx-auto" : "mx-auto lg:mx-0"}`} />
      <h2 data-mask id={id} className="font-serif text-[clamp(40px,5vw,72px)] font-medium leading-[1.02] text-balance">
        {title}
      </h2>
      {text && <p className={`mt-5 max-w-[56ch] text-lg leading-relaxed text-mute ${center ? "mx-auto" : "mx-auto lg:mx-0"}`}>{text}</p>}
    </div>
  );
}
