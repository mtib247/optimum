// Service categories and their treatments. Used by /services, the 4 service pages and /prices.
// Treatment ids match the anchors the homepage tiles link to (e.g. /services/injectables-skin-boosters#botox).

export type Treatment = {
  id: string;
  name: string;
  text: string;
  facts: { sessions: string; downtime: string; results: string };
  image?: string;
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  eyebrow: string;
  heading: [string, string];
  intro: string;
  image?: string;
  imageAlt?: string;
  forWho: { title: string; points: string[] };
  treatments: Treatment[];
  faqs: { q: string; a: string }[];
};

export const steps = [
  { title: "Consultation", text: "A dermatologist examines your skin or scalp and listens to what you want to change." },
  { title: "Your plan", text: "You get a written plan: treatments, number of sessions, expected results and the full price." },
  { title: "Treatment", text: "Korean protocols and genuine Korean products. We show you the product and batch number first." },
  { title: "Review", text: "We check your progress at every visit and adjust the plan if your skin needs something different." },
];

export const services: Service[] = [
  {
    slug: "hair-restoration",
    title: "Hair Restoration",
    short: "Regrowth programmes for women and men.",
    eyebrow: "Hair Restoration for Women & Men",
    heading: ["Thicker, Healthier Hair.", "Naturally."],
    intro:
      "Hair loss has a cause, and the plan should treat it. Every programme starts with a scalp analysis by a dermatologist, then combines PRP, Korean exosome serums and scalp care in a structured course.",
    image: "/images/card-hair-restoration.png",
    imageAlt: "A man with full, healthy hair",
    forWho: {
      title: "Who it helps",
      points: [
        "Thinning at the crown or hairline in men",
        "Widening parting and diffuse thinning in women",
        "Hair shedding after illness, stress or pregnancy",
        "Anyone who wants to protect the hair they have",
      ],
    },
    treatments: [
      {
        id: "scalp-analysis",
        name: "Scalp Analysis",
        text: "A magnified look at your scalp and follicles, a review of your history, and blood tests where needed. It tells us why the hair is thinning and which treatment suits you.",
        facts: { sessions: "1 visit", downtime: "None", results: "Your written plan" },
      },
      {
        id: "prp",
        name: "PRP Scalp Therapy",
        text: "Platelet-rich plasma from your own blood is injected into the thinning areas to support the follicles and lengthen the growth phase.",
        facts: { sessions: "4 to 6, monthly", downtime: "Mild tenderness for a day", results: "From about 3 months" },
      },
      {
        id: "exosome",
        name: "Exosome Scalp Therapy",
        text: "Korean exosome serums delivered into the scalp with microneedling to calm inflammation and support regrowth. Often combined with PRP.",
        facts: { sessions: "4 to 6, every 2 to 4 weeks", downtime: "Redness for a few hours", results: "From about 3 months" },
      },
      {
        id: "regrowth-programme",
        name: "Hair Regrowth Programme",
        text: "Our full six-month course: PRP and exosome sessions, a home care routine and progress photos at every review, all planned by a dermatologist.",
        facts: { sessions: "6 months", downtime: "Minimal", results: "Reviewed every visit" },
      },
    ],
    faqs: [
      { q: "Does PRP hurt?", a: "We numb the scalp first. Most patients feel pressure and mild stinging for a few minutes." },
      { q: "When will I see results?", a: "Shedding usually slows first. New growth tends to show from about three months, and the full result after six." },
      { q: "Is it suitable for women?", a: "Yes. Female pattern thinning and shedding respond well, and the plan is adjusted to the cause we find." },
      { q: "Will I need ongoing sessions?", a: "Most people keep results with a maintenance session every four to six months." },
    ],
  },
  {
    slug: "injectables-skin-boosters",
    title: "Injectables & Korean Skin Boosters",
    short: "Botox, fillers, PDRN and exosome boosters.",
    eyebrow: "Injectables & Korean Skin Boosters",
    heading: ["Subtle Enhancements.", "Refined Results."],
    intro:
      "Every injectable treatment is performed by a doctor using genuine, traceable products imported directly from Korea. We show you the product and its batch number before every injection.",
    image: "/images/card-injectables-boosters.png",
    imageAlt: "A doctor gives a fine skin booster injection to the cheek",
    forWho: {
      title: "Who it helps",
      points: [
        "Fine lines on the forehead, frown and around the eyes",
        "Loss of volume in the cheeks, lips or under the eyes",
        "Dull, dehydrated or tired-looking skin",
        "A heavier jawline you would like to soften",
      ],
    },
    treatments: [
      {
        id: "botox",
        name: "Botox (Anti-Wrinkle)",
        text: "Relaxes the muscles that cause expression lines on the forehead, between the brows and around the eyes, for a rested, natural look.",
        facts: { sessions: "1, repeat every 3 to 4 months", downtime: "None", results: "3 to 14 days" },
        image: "/images/tile-botox.png",
      },
      {
        id: "dermal-fillers",
        name: "Dermal Fillers",
        text: "Hyaluronic acid filler restores lost volume and shape to the cheeks, chin and temples. Results are soft and can be adjusted.",
        facts: { sessions: "1", downtime: "Possible swelling for 1 to 3 days", results: "Immediate, lasts 9 to 18 months" },
        image: "/images/tile-dermal-fillers.png",
      },
      {
        id: "lips",
        name: "Lip Enhancement",
        text: "Gentle definition and hydration for the lips, built up in small amounts so the result stays in proportion with your face.",
        facts: { sessions: "1", downtime: "Swelling for 1 to 3 days", results: "Immediate, lasts 6 to 12 months" },
        image: "/images/tile-lip-enhancement.png",
      },
      {
        id: "v-line",
        name: "V-Line Jaw Slimming",
        text: "Anti-wrinkle injections into the jaw muscle slim a square lower face over a few weeks, the classic Korean V-line treatment.",
        facts: { sessions: "1, repeat every 4 to 6 months", downtime: "None", results: "2 to 6 weeks" },
        image: "/images/tile-vline-jaw-slimming.png",
      },
      {
        id: "under-eye",
        name: "Under-Eye Rejuvenation",
        text: "A light filler or booster for hollows and dark circles under the eyes, chosen after we check what is causing the shadow.",
        facts: { sessions: "1 to 3", downtime: "Possible bruising for a few days", results: "2 to 4 weeks" },
        image: "/images/tile-under-eye.png",
      },
      {
        id: "skin-boosters",
        name: "Korean Skin Boosters",
        text: "Micro-injections of hydrating hyaluronic acid across the face for the dewy, even glass-skin finish Seoul clinics are known for.",
        facts: { sessions: "3, every 3 to 4 weeks", downtime: "Small bumps for a day", results: "After the 2nd session" },
        image: "/images/tile-korean-skin-boosters.png",
      },
      {
        id: "pdrn",
        name: "PDRN & Polynucleotide",
        text: "Regenerative boosters that support repair, elasticity and skin quality, useful for thin, sensitive or acne-scarred skin.",
        facts: { sessions: "3, every 2 to 4 weeks", downtime: "Small bumps for a day", results: "4 to 8 weeks" },
        image: "/images/tile-pdrn-polynucleotide.png",
      },
      {
        id: "exosome",
        name: "Exosome Therapy",
        text: "Korean exosome serum applied with microneedling to calm redness, refine texture and restore glow.",
        facts: { sessions: "3 to 5, every 2 to 3 weeks", downtime: "Redness for a few hours", results: "After 2 to 3 sessions" },
        image: "/images/tile-exosome.png",
      },
    ],
    faqs: [
      { q: "Will I look 'done'?", a: "No. We plan small amounts and review after two weeks. The aim is that people notice you look well, not that you had treatment." },
      { q: "How do I know the product is genuine?", a: "We show you the sealed product and its batch number before every injection, and record it in your notes." },
      { q: "Who performs the injections?", a: "Always a doctor. Never a therapist or beautician." },
      { q: "Can fillers be reversed?", a: "Hyaluronic acid fillers can be dissolved if needed, which is one reason we use them." },
    ],
  },
  {
    slug: "laser-lifting",
    title: "Laser & Lifting",
    short: "Laser hair removal, HIFU and pigmentation care.",
    eyebrow: "Laser & Lifting",
    heading: ["Smooth Skin,", "Lifted Contours."],
    intro:
      "Laser settings chosen for South Asian skin, planned by a dermatologist and delivered as a structured course. Plus non-surgical lifting and pigmentation care.",
    image: "/images/laser-band.png",
    imageAlt: "A laser handpiece gliding over the skin of a leg",
    forWho: {
      title: "Who it helps",
      points: [
        "Unwanted hair on the face or body",
        "Early sagging along the jaw and cheeks",
        "Melasma, sun spots and uneven tone",
        "Large pores and dull texture",
      ],
    },
    treatments: [
      {
        id: "laser-hair-removal",
        name: "Laser Hair Removal",
        text: "Long-term hair reduction with a laser suited to brown skin. Face, underarms, arms, legs or full body, as a 6-session course.",
        facts: { sessions: "6 to 8, every 4 to 6 weeks", downtime: "None", results: "Visible after 2 to 3 sessions" },
      },
      {
        id: "hifu",
        name: "HIFU Lift",
        text: "Focused ultrasound tightens the deeper layers of the skin to lift the jawline, cheeks and brows without surgery.",
        facts: { sessions: "1, repeat yearly", downtime: "None", results: "Builds over 2 to 3 months" },
      },
      {
        id: "pigmentation",
        name: "Pigmentation Laser",
        text: "Targets melasma, sun spots and uneven tone with gentle settings that respect darker skin and avoid rebound marks.",
        facts: { sessions: "4 to 6, every 2 to 4 weeks", downtime: "Mild redness", results: "Gradual, from session 2" },
      },
      {
        id: "carbon-peel",
        name: "Carbon Laser Peel",
        text: "A quick laser facial that deep-cleans pores, controls oil and brightens the skin. Ideal before an event.",
        facts: { sessions: "1 or a course of 4", downtime: "None", results: "Immediate glow" },
      },
    ],
    faqs: [
      { q: "Is laser safe for brown skin?", a: "Yes, with the right laser and settings. A dermatologist assesses your skin type and sets every treatment." },
      { q: "How many sessions do I need?", a: "Most areas need 6 to 8 sessions, because hair grows in cycles and each session treats the hairs in their growth phase." },
      { q: "Does it hurt?", a: "Most people describe a warm snap. We use cooling throughout." },
      { q: "When will I see a HIFU result?", a: "Some lift shows straight away, and the result builds over two to three months as new collagen forms." },
    ],
  },
  {
    slug: "facials-skin-care",
    title: "Facials & Skin Care",
    short: "HydraFacial, glass-skin facials and medical skin care.",
    eyebrow: "Facials & Skin Care",
    heading: ["Healthy Skin,", "Every Day."],
    intro:
      "Medical facials and peels that treat the skin rather than just pamper it, chosen after a skin analysis and paired with a Korean home care routine.",
    image: "/images/card-facials-skincare.png",
    imageAlt: "A woman with radiant skin resting during a facial",
    forWho: {
      title: "Who it helps",
      points: [
        "Dull, dehydrated or tired skin",
        "Breakouts, blackheads and oily skin",
        "Acne marks and uneven texture",
        "Anyone preparing for a wedding or event",
      ],
    },
    treatments: [
      {
        id: "hydrafacial",
        name: "HydraFacial",
        text: "Cleanses, exfoliates, extracts and hydrates in one session. Comfortable, with no downtime, and the skin glows straight away.",
        facts: { sessions: "1, or monthly", downtime: "None", results: "Immediate" },
      },
      {
        id: "glass-skin-facial",
        name: "Glass-Skin Facial",
        text: "Our signature Korean facial: gentle exfoliation, ampoule infusion and LED for clear, luminous, even skin.",
        facts: { sessions: "1, or a course of 4", downtime: "None", results: "Immediate" },
      },
      {
        id: "acne-facial",
        name: "Medical Acne Facial",
        text: "Deep cleansing, extraction and calming treatment for active acne, planned alongside any medication your doctor prescribes.",
        facts: { sessions: "4 to 6, every 2 weeks", downtime: "Mild redness", results: "From 4 weeks" },
      },
      {
        id: "chemical-peel",
        name: "Chemical Peel",
        text: "Medical-grade peels matched to your skin to fade marks, refine pores and even the tone.",
        facts: { sessions: "3 to 6, every 2 to 4 weeks", downtime: "Light flaking for 2 to 5 days", results: "From session 2" },
      },
      {
        id: "microneedling",
        name: "Microneedling",
        text: "Controlled micro-channels stimulate collagen to soften acne scars, pores and fine lines.",
        facts: { sessions: "3 to 6, monthly", downtime: "Redness for 1 to 2 days", results: "Builds over 3 months" },
      },
    ],
    faqs: [
      { q: "How is this different from a salon facial?", a: "Every facial is chosen after a skin analysis and supervised by a dermatologist, with medical-grade products." },
      { q: "Can I have a facial before an event?", a: "Yes. A HydraFacial or glass-skin facial 2 to 5 days before gives the best glow with no downtime." },
      { q: "Do you sell home care?", a: "Yes. We recommend a short Korean routine to match your treatment, using genuine imported products." },
      { q: "Is a peel safe for darker skin?", a: "Yes, when the peel and strength are chosen for your skin type. We start gently and build up." },
    ],
  },
];

export const servicesIndex = {
  eyebrow: "All Treatments",
  heading: ["Treatments Planned", "Around Your Skin."],
  intro:
    "Four areas of care, one standard: a dermatologist's assessment, Korean protocols and genuine products imported directly from Korea.",
  image: "/images/hero-slide-1.png",
  imageAlt: "A doctor treats a relaxed patient's face with a handheld laser device",
  stepsTitle: "How Every Treatment Works",
};

export const getService = (slug: string) => services.find((s) => s.slug === slug);
