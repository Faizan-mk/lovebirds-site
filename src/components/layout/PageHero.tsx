// The opening of an inner page such as the privacy policy: a plain title,
// one sentence and the date, the way a policy page is usually set.
export function PageHero({ title, intro, meta }: { title: string; intro: string; meta?: string }) {
  return (
    <section className="mx-auto max-w-[1292px] px-4 pb-10 pt-32 sm:px-8 sm:pb-12 sm:pt-40 lg:px-14">
      <div className="border-b border-line pb-10 sm:pb-12">
        <h1 className="font-serif text-[clamp(40px,5vw,64px)] font-medium leading-[1.05]">{title}</h1>
        <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-[#e4d8ce]">{intro}</p>
        {meta && <p className="mt-4 text-sm text-mute">{meta}</p>}
      </div>
    </section>
  );
}
