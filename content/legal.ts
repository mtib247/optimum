// Privacy Policy and Terms & Conditions.
// PLACEHOLDER: a plain-English draft. The clinic and a Bangladeshi lawyer must review it before launch (see PLACEHOLDERS.md).

export type LegalBlock = { heading: string; paragraphs?: string[]; list?: string[] };
export type LegalDoc = {
  meta: { title: string; description: string };
  eyebrow: string;
  heading: [string, string];
  intro: string;
  updated: string;
  blocks: LegalBlock[];
};

export const privacy: LegalDoc = {
  meta: {
    title: "Privacy Policy",
    description: "How Optimum Derma Clinics in Gulshan, Dhaka collects, uses and protects your personal and medical information.",
  },
  eyebrow: "Privacy Policy",
  heading: ["Your Details,", "Kept Private."],
  intro: "What we collect when you book or visit, why we need it, and how you can see, correct or remove it.",
  updated: "12 December 2026",
  blocks: [
    {
      heading: "What We Collect",
      list: [
        "Contact details: your name, phone number, WhatsApp number and email address.",
        "Booking details: the treatment you ask about and the date and time you prefer.",
        "Medical details: your skin and hair history, medicines, allergies and consultation notes.",
        "Treatment photos: taken only to track your progress, and only with your permission.",
        "Payment records: what you paid and when. We do not store card numbers.",
      ],
    },
    {
      heading: "Why We Use It",
      list: [
        "To arrange, confirm and remind you about appointments.",
        "To plan safe treatment and keep an accurate medical record.",
        "To follow up on your aftercare and results.",
        "To meet our legal and professional duties as a medical clinic.",
      ],
      paragraphs: ["We never sell your details. We only send offers if you ask us to, and you can stop them at any time."],
    },
    {
      heading: "Photos and Results",
      paragraphs: [
        "Your treatment photos stay in your private record. We show a photo on our website or social media only with your separate written consent. You can withdraw that consent at any time, and we will remove the photo from our channels.",
      ],
    },
    {
      heading: "Who We Share It With",
      list: [
        "WhatsApp, which carries the booking messages you send us.",
        "Our website host, which serves this site and records basic, anonymous visit data.",
        "A laboratory or specialist, only when your care needs it and you agree.",
        "Authorities, only when the law requires it.",
      ],
    },
    {
      heading: "This Website",
      paragraphs: [
        "The booking form on this site does not store anything. It opens WhatsApp with your request filled in, and nothing is sent until you press send there.",
        "We measure page speed with anonymous data that does not identify you and uses no advertising cookies.",
      ],
    },
    {
      heading: "How Long We Keep It",
      paragraphs: [
        "We keep medical records for as long as the law and medical guidance require. Booking messages that did not lead to a visit are deleted within 12 months.",
      ],
    },
    {
      heading: "Your Choices",
      list: [
        "Ask for a copy of the details we hold about you.",
        "Ask us to correct anything that is wrong.",
        "Ask us to delete details we no longer need to keep.",
        "Withdraw consent for photos or offers at any time.",
      ],
    },
    {
      heading: "Changes to This Policy",
      paragraphs: ["If we change this policy, we will update it here and change the date at the top of the page."],
    },
  ],
};

export const terms: LegalDoc = {
  meta: {
    title: "Terms & Conditions",
    description: "The terms for booking, consultations, treatments, prices and use of the Optimum Derma Clinics website in Gulshan, Dhaka.",
  },
  eyebrow: "Terms & Conditions",
  heading: ["Clear Terms,", "Before We Start."],
  intro: "The simple rules for booking, treatment, prices and using this website. Please read them before your first visit.",
  updated: "12 December 2026",
  blocks: [
    {
      heading: "Booking and Appointments",
      list: [
        "A request sent through this website or WhatsApp is not confirmed until we reply with a date and time.",
        "Please arrive 10 minutes early so your first consultation is not rushed.",
        "If you need to change or cancel, please tell us at least 24 hours before your appointment.",
      ],
    },
    {
      heading: "Consultations and Treatment",
      list: [
        "Every treatment starts with a consultation with a dermatologist.",
        "The doctor may decide a treatment is not safe or suitable for you. In that case we will explain why and suggest other options.",
        "Please tell us your full medical history, medicines, allergies, pregnancy and recent treatments. Leaving them out can put your safety at risk.",
        "You will be asked to sign a consent form before any procedure.",
      ],
    },
    {
      heading: "Prices and Payment",
      list: [
        "Prices on this website are a guide and can change.",
        "Your final price is set at your consultation and agreed in writing before your first session.",
        "Payment is due on the day of each session, unless your written plan says otherwise.",
      ],
    },
    {
      heading: "Results",
      paragraphs: [
        "Every skin and body responds differently. We will explain the result you can reasonably expect, but we cannot promise a specific outcome. Following your aftercare instructions makes a real difference to your result.",
      ],
    },
    {
      heading: "Products",
      paragraphs: [
        "We use products imported directly from Korea. We show you the sealed product and its batch number before we use it on you.",
      ],
    },
    {
      heading: "This Website",
      list: [
        "The information on this site is general and is not medical advice for you.",
        "The text, design and logo on this site belong to Optimum Derma Clinics and may not be copied without permission.",
      ],
    },
    {
      heading: "Law",
      paragraphs: ["These terms are governed by the laws of Bangladesh, and the courts of Dhaka will hear any dispute."],
    },
    {
      heading: "Changes to These Terms",
      paragraphs: ["We may update these terms. The date at the top of the page shows the latest version."],
    },
  ],
};
