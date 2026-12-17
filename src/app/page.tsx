import { Hero } from "@/components/home/Hero";
import { AppShowcase } from "@/components/home/AppShowcase";
import { Features } from "@/components/home/Features";
import { Steps } from "@/components/home/Steps";
import { SafetyBand } from "@/components/home/SafetyBand";
import { Pricing } from "@/components/home/Pricing";
import { Faq } from "@/components/home/Faq";
import { Contact } from "@/components/home/Contact";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AppShowcase />
      <Features />
      <Steps />
      <SafetyBand />
      <Pricing />
      <Faq />
      <Contact />
      <FinalCta />
    </>
  );
}
