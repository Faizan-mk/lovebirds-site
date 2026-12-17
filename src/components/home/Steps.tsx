import { SectionHead } from "./SectionHead";

const steps = [
  { n: "I", title: "Create your account", text: "Sign up with your email and a 6-digit code." },
  { n: "II", title: "Add your photos", text: "Two to four photos, each showing your face." },
  { n: "III", title: "Get verified", text: "One live selfie and a photo of your CNIC." },
  { n: "IV", title: "Meet your match", text: "Like, match, and start talking." },
];

// Four steps joined by a gold thread. On scroll the first circle fills with
// gold, its words rise, the thread runs on to the next circle, and so on
// (Motion.tsx, data-steps). Without script or with reduced motion everything
// shows filled. Phones stack the steps down a vertical thread.
export function Steps() {
  return (
    <section id="how" aria-labelledby="how-title" className="px-4 pb-[clamp(96px,12vw,170px)] sm:px-8 lg:px-14">
      <SectionHead center id="how-title" title="Four steps to your first salaam" />
      <ol data-steps className="mx-auto mt-16 grid max-w-[560px] gap-y-10 lg:mt-20 lg:max-w-[1292px] lg:grid-cols-4 lg:gap-x-6">
        {steps.map((s, i) => (
          <li key={s.n} data-step className="relative grid grid-cols-[64px_1fr] items-start gap-x-5 lg:block lg:text-center">
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[31.5px] top-16 h-[calc(100%-64px+40px)] w-px bg-line lg:left-[calc(50%+32px)] lg:top-[31.5px] lg:h-px lg:w-[calc(100%+24px-64px)]"
              >
                <span data-step-line className="step-line block size-full bg-gold shadow-[0_0_10px_var(--color-gold)]" />
              </span>
            )}
            <span className="relative grid size-16 place-items-center rounded-full border border-gold bg-ink lg:mx-auto">
              <span data-step-dot aria-hidden="true" className="absolute inset-0 rounded-full bg-gold shadow-[0_0_24px_rgba(217,184,114,0.45)]" />
              <span data-step-num className="relative font-royal text-xl text-ink">
                {s.n}
              </span>
            </span>
            <div data-step-text className="pt-3 lg:pt-0">
              <h3 className="font-serif text-[26px] font-semibold leading-tight lg:mt-6">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-[#d8cbc1] lg:mx-auto lg:max-w-[26ch]">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
