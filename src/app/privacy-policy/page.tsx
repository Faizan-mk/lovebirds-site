import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { LegalBody } from "@/components/legal/LegalBody";
import { privacyPolicy as doc } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Lovebirds collects, why, who can see it, and how to delete your account and data.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title={doc.title}
        intro={doc.intro}
        meta={`Last updated ${doc.updated}`}
      />
      <LegalBody sections={doc.sections} label={doc.title} />
    </>
  );
}
