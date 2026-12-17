// One place for every fact the site repeats: links, emails, prices.
// Change a value here and every page picks it up.

export const site = {
  name: "Lovebirds",
  url: "https://lovebirds.digital",
  description:
    "Lovebirds is a rishta app for Pakistan. Every member is verified by a live selfie and CNIC, photos stay private until you match, and families are welcome.",
  playUrl: "https://play.google.com/store/apps/details?id=com.rishtaandrang.app",
  supportEmail: "supportlovebirds@gmail.com",
  company: {
    name: "Bitzsol Digital (SMC-PVT) Ltd",
    website: "https://bitzsol.com",
    email: "hello@bitzsol.com",
    phones: [
      { label: "+92 303 2798007", href: "tel:+923032798007" },
      { label: "+92 329 5076130", href: "tel:+923295076130" },
    ],
    linkedin: "https://pk.linkedin.com/company/bitzsol",
    instagram: "https://www.instagram.com/bitzsoldigital",
  },
};

// What Google Play actually charges in Pakistan (it rounds the 999 / 8,990
// set in Play Console up to whole hundreds). Keep in step with the app's
// ExplorePlusScreen fallback prices.
export const prices = {
  monthly: "Rs 1,000",
  yearly: "Rs 9,000",
  trialDays: 7,
};

// One landing page: every nav link jumps to a section of it.
export const navLinks = [
  { href: "/#features", label: "Why Lovebirds" },
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Explore+" },
  { href: "/#contact", label: "Contact" },
];

// The privacy policy always opens in a new tab, so the landing page stays open.
export const newTab = (href: string) =>
  href.startsWith("/privacy-policy") ? { target: "_blank", rel: "noopener" } : {};
