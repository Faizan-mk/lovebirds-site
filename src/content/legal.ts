// The same wording as the app's Legal screen (src/i18n/en.json in the app,
// built to docs/legal/ by scripts/build-legal-pages.mjs). If the app's text
// changes, change it here too, so the website and the app never disagree.
// Section ids match the app's, so links such as #deleteAccount keep working.

export type LegalSection = { id: string; title: string; body: string[] };
export type LegalDoc = { title: string; updated: string; intro: string; sections: LegalSection[] };

const EMAIL = "supportlovebirds@gmail.com";

export const privacyPolicy: LegalDoc = {
  title: "Privacy policy",
  updated: "21 October 2026",
  intro:
    "Lovebirds is a matchmaking app for adults in Pakistan. This policy explains what we collect from you, why we need it, who else can see it, and how you get it deleted.",
  sections: [
    {
      id: "whoWeAre",
      title: "Who we are",
      body: [
        `Lovebirds ("we", "us") operates this app and is the data controller for the information described below. You can reach us at ${EMAIL} about anything in this policy, including a request to see or delete your data.`,
      ],
    },
    {
      id: "dataWeCollect",
      title: "What we collect",
      body: [
        "Account details: your email address and password (stored only as a salted hash — we never see it).",
        "Profile details: your name, date of birth, gender, city, bio, what you are looking for, and the matrimonial fields you choose to fill in (religion, sect, education, family background, readiness).",
        "Photos, video and voice: the profile photos you upload, and the video intro and voice intro if you add them.",
        "Verification selfie: the selfie taken during signup, used to check a real person is behind the profile. It is never shown on your profile or to other members.",
        `CNIC: your CNIC number and a photo of your CNIC card, both required at signup. When you take the card photo, the app reads the number printed on it on your phone (using Google ML Kit, which runs on the device and does not send the photo anywhere) and checks that it matches the number you typed. We also keep a one-way, keyed fingerprint (hash) of your CNIC number so that one CNIC can be used for only one account; the fingerprint cannot be turned back into the number. Your CNIC number and card photo are never shown to other members, and they cannot be changed after signup — email ${EMAIL} if they need correcting.`,
        "Location: only the city you select. We do not collect your device's location.",
        "Chat: the messages, voice notes, and photos you send in the app, and who you sent them to.",
        "Purchases: whether you have an Explore+ subscription, its plan and its renewal date. The payment itself is handled by Google Play; we never see your card details.",
        "Usage and device: when you last opened the app, who you liked, who you blocked, and what you reported — the record safety review runs on — and a push-notification token for your device.",
      ],
    },
    {
      id: "howWeUse",
      title: "Why we use it",
      body: [
        "To create and run your account, check that your CNIC photo matches your CNIC number and that each CNIC is used for only one account, show your profile to other members, suggest matches, deliver your messages and notifications, apply your daily like limit and Explore+ subscription, review reports and keep the community safe, and meet legal obligations.",
        "We do not sell your data. We do not use your photos, selfie, CNIC, or messages for advertising, and we do not use them to train machine-learning models.",
      ],
    },
    {
      id: "legalBasis",
      title: "Your consent",
      body: [
        "You give us your profile, photos, selfie, and CNIC voluntarily, to be matched. You can withdraw that consent at any time by deleting your account. We keep a small amount of data after deletion only where the law or a live safety investigation requires it — see Retention.",
      ],
    },
    {
      id: "sharing",
      title: "Who else sees it",
      body: [
        "Other members see your profile: name, age, city, photos, bio, and the profile fields you filled in. They do not see your email, password, CNIC, verification selfie, or exact location.",
        "We use these service providers to run the app. Each one processes data only on our instructions and only for the purpose listed:",
        "• Supabase — stores your account, profile, messages, and uploaded files.\n• RevenueCat — keeps track of your Explore+ subscription (your account ID and purchase status). Google Play handles the payment.\n• Expo and Google Firebase Cloud Messaging — deliver push notifications (your device's push token and the notification text).\n• Brevo or Resend — send the one-time verification codes to your email address.",
        "Google ML Kit reads the number on your CNIC photo on your phone only; nothing is sent to Google for it.",
        "We disclose data to law enforcement only where we are legally required to, or where it is necessary to investigate a credible threat to someone's safety.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: [
        "Your account data stays while your account is open. When you delete your account, your profile, photos, CNIC details, matches, and messages are deleted from our live systems, and encrypted backups roll off within 30 days.",
        "Two exceptions: records connected to an open safety report or an account we banned are kept for up to 12 months so the same person cannot immediately return; and records the law requires us to retain are kept for the period the law specifies.",
      ],
    },
    {
      id: "yourRights",
      title: "Your rights",
      body: [
        `You can see and correct most of your profile data at any time from Edit profile. Your CNIC number and CNIC photo are fixed after signup; email ${EMAIL} if they need correcting.`,
        `You can also ask us for a copy of your data, ask us to correct it, or object to a specific use, by emailing ${EMAIL}. We answer within 30 days.`,
      ],
    },
    {
      id: "deleteAccount",
      title: "Deleting your account",
      body: [
        "In the app: go to Settings → Privacy & safety → Delete account. It takes effect immediately and cannot be undone.",
        `Without the app: email ${EMAIL} from the email address you signed up with, with the subject "Delete my account". We confirm the request and delete the account within 7 days.`,
        'What is deleted: your account, profile, photos, video and voice intros, verification selfie, CNIC number, CNIC photo and CNIC fingerprint, matches, likes, and messages. Encrypted backups roll off within 30 days. The only records that may be kept are the ones listed under "How long we keep it".',
      ],
    },
    {
      id: "security",
      title: "How we protect it",
      body: [
        "Data is encrypted in transit. Passwords are hashed and never stored in readable form. Your CNIC photo and verification selfie live in a private storage bucket that only you and our review process can read. Profile photos, intros, voice notes, and the photos you send in chat are stored at long, unguessable web links so the app can show them; they are not listed or searchable, but anyone who has the exact link can open the file. Everything else is protected by row-level security rules on every table, so one account cannot read another's messages or documents.",
        "No system is perfectly secure. If a breach affects your data, we will tell you and the relevant authority as required by law.",
      ],
    },
    {
      id: "ageLimit",
      title: "Adults only",
      body: [
        `Lovebirds is for people aged 18 and over. We ask for your date of birth at signup and refuse accounts under 18. If we learn that an account belongs to a minor, we delete it and its data. If you believe a minor is using the app, email ${EMAIL}.`,
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "If we change this policy in a way that materially affects you, we will tell you in the app before the change takes effect. The date at the top is always the version you are reading.",
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [
        `Email ${EMAIL} with any privacy question, data request, or complaint. If you are not satisfied with our answer, you may complain to your local data-protection authority.`,
      ],
    },
  ],
};
