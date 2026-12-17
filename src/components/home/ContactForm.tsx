"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/lib/site";

// The site has no server, so the form writes the email for the visitor and
// opens their mail app with it. Business enquiries go to Bitzsol, everything
// else to Lovebirds support. Topics are chips (a radio group), so the choice
// and where it goes are both visible.
const topics: { value: string; short: string; icon: IconName; to: string }[] = [
  { value: "Help with my account", short: "My account", icon: "person", to: site.supportEmail },
  { value: "Report a safety concern", short: "Safety concern", icon: "flag", to: site.supportEmail },
  { value: "Delete my account", short: "Delete account", icon: "block", to: site.supportEmail },
  { value: "Explore+ or payments", short: "Explore+ / payments", icon: "star", to: site.supportEmail },
  { value: "Business or partnership", short: "Business", icon: "mail", to: site.company.email },
];

const MAX = 1000;

const field =
  "mt-2 block w-full rounded-2xl border border-line bg-ink/60 px-4 py-3.5 text-cream placeholder:text-mute/60 transition-[border-color,box-shadow] duration-300 focus:border-gold focus:shadow-[0_0_0_4px_rgb(217_184_114/0.15)] focus:outline-none";

export function ContactForm() {
  const [opened, setOpened] = useState(false);
  const [topic, setTopic] = useState(topics[0]);
  const [len, setLen] = useState(0);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n— ${f.get("name")}\n${f.get("email")}`;
    window.location.href = `mailto:${topic.to}?subject=${encodeURIComponent(topic.value)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="relative h-full overflow-hidden rounded-[28px] border border-gold/20 bg-wine/55 p-7 sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-gold/10 blur-[70px]" />
      <h3 className="relative font-serif text-3xl font-semibold">Send us a message</h3>
      <p className="relative mt-1.5 text-[#d8cbc1]">Pick a topic, write a few lines, and your mail app opens with it ready.</p>

      <fieldset className="relative mt-7">
        <legend className="text-sm font-semibold">What is it about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((t) => {
            const on = t.value === topic.value;
            return (
              <label
                key={t.value}
                className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold ${
                  on ? "border-gold bg-gold font-semibold text-ink" : "border-gold/25 text-[#e3d8cf] hover:border-gold/60"
                }`}
              >
                <input type="radio" name="topic" value={t.value} checked={on} onChange={() => setTopic(t)} className="sr-only" />
                <Icon name={t.icon} className="size-4" strokeWidth={1.8} />
                {t.short}
              </label>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-mute">
          Goes to <span className="text-gold-hi">{topic.to}</span>
        </p>
      </fieldset>

      <div className="relative mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Your name
          <input name="name" required autoComplete="name" placeholder="Ayesha Khan" className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Your email
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
        </label>
      </div>
      <label className="relative mt-5 block text-sm font-semibold">
        <span className="flex items-center justify-between">
          Message
          <span aria-hidden="true" className="text-xs font-normal text-mute">
            {len} / {MAX}
          </span>
        </span>
        <textarea
          name="message"
          required
          rows={5}
          maxLength={MAX}
          onChange={(e) => setLen(e.target.value.length)}
          placeholder="Tell us how we can help."
          className={`${field} resize-y`}
        />
      </label>
      <p id="contact-note" className="relative mt-4 flex items-start gap-2 text-sm text-mute">
        <Icon name="lock" className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.8} />
        For an account question, use the email you signed up with.
      </p>
      <button type="submit" aria-describedby="contact-note" className="btn btn-gold foil-fill group relative mt-6 w-full gap-2 sm:w-auto">
        <Icon name="mail" className="size-[18px]" strokeWidth={1.8} />
        Write the email
        <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
      </button>
      <p role="status" className="relative mt-4 text-sm text-gold-hi">
        {opened ? `Your mail app should open now. If it does not, email ${topic.to} directly.` : ""}
      </p>
    </form>
  );
}
