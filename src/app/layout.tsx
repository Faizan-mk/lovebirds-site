import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Motion } from "@/components/motion/Motion";
import { BackToTop } from "@/components/ui/BackToTop";
import { Splash } from "@/components/ui/Splash";
import { site } from "@/lib/site";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-cinzel", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-jakarta", display: "swap" });

// Basic page titles only; SEO work comes later.
export const metadata: Metadata = {
  title: { default: "Lovebirds: verified rishta app for Pakistan", template: "%s · Lovebirds" },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#0e0608",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK" className={`${cinzel.variable} ${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <Splash />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <BackToTop />
        <Motion />
      </body>
    </html>
  );
}
