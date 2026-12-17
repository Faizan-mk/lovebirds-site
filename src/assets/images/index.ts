// Every picture the site uses, imported once here. Components import from
// "@/assets/images", so a file can be renamed or swapped in one place.
// Next.js gives each import its url, width and height at build time.

import logoMark from "./logo-mark.png";
import coupleWide from "./couple-wide-2400.webp";
import coupleWideSmall from "./couple-wide-1280.webp";
import couplePortrait from "./couple-portrait.webp";
import groomNecklace from "./groom-necklace-1200.webp";
import brideLaceHands from "./bride-lace-hands-2000.webp";
import promoRishta from "./promo-rishta.webp";
import promoPerfectRishta from "./promo-perfect-rishta.webp";
import promoLikesYou from "./promo-likes-you.webp";
import promoChat from "./promo-chat.webp";
import promoVerified from "./promo-verified.webp";

// The app's Play Store cards, shown in the "in your pocket" section.
export const promoCards = [
  { src: promoRishta, title: "Friends and rishta, one app", text: "Quick sign up, CNIC verified members, and your privacy kept safe.", alt: "Lovebirds: friends and rishta in one app. CNIC verified, quick sign up, safe and private." },
  { src: promoPerfectRishta, title: "Find your perfect rishta", text: "Like or pass on verified photo profiles, and rewind a pass you regret.", alt: "Find your perfect rishta: like or pass, rewind a pass, CNIC verified photo profiles." },
  { src: promoLikesYou, title: "See who likes you", text: "Smart filters, new members, and unlimited likes with Explore+.", alt: "See who likes you: smart filters, new members, unlimited likes with Explore+." },
  { src: promoChat, title: "Private conversations", text: "Chat only with your matches. Send voice notes and photos, block or report anytime.", alt: "Private conversations: chat only with matches, voice notes, share photos, block and report." },
  { src: promoVerified, title: "Safe and verified", text: "Every profile is checked with a CNIC and a live selfie.", alt: "Safe and verified: every profile is checked with CNIC and a selfie, email verified." },
];

export const images = {
  logoMark,
  coupleWide,
  coupleWideSmall,
  couplePortrait,
  groomNecklace,
  brideLaceHands,
};
