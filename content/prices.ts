// INDICATIVE PRICES (placeholder). Typical Gulshan / Dhaka market rates in Bangladeshi taka,
// set from public Dhaka price reports in December 2026. Replace with the clinic's real prices before launch.

export type PriceRow = { name: string; detail?: string; price: string; href?: string };
export type PriceGroup = { id: string; title: string; service: string; rows: PriceRow[] };

export const prices = {
  eyebrow: "Prices & Packages",
  heading: ["Clear Prices.", "No Surprises."],
  intro:
    "Starting prices for every treatment. Your exact price depends on the area and number of sessions, and is confirmed in writing at your consultation before anything begins.",
  note: "Prices are in Bangladeshi taka (Tk). “From” prices are for the smallest area or single session.",
  consultation: { name: "Dermatologist consultation", detail: "Deducted if you start treatment the same day", price: "Tk 1,500" },
  groups: [
    {
      id: "injectables",
      title: "Injectables & Korean Skin Boosters",
      service: "/services/injectables-skin-boosters",
      rows: [
        { name: "Botox (Anti-Wrinkle)", detail: "One area", price: "from Tk 12,000", href: "#botox" },
        { name: "Botox (Anti-Wrinkle)", detail: "Three areas: forehead, frown, crow's feet", price: "from Tk 30,000", href: "#botox" },
        { name: "Dermal Fillers", detail: "Per 1 ml", price: "from Tk 25,000", href: "#dermal-fillers" },
        { name: "Lip Enhancement", detail: "Per 1 ml", price: "from Tk 25,000", href: "#lips" },
        { name: "V-Line Jaw Slimming", price: "from Tk 30,000", href: "#v-line" },
        { name: "Under-Eye Rejuvenation", price: "from Tk 28,000", href: "#under-eye" },
        { name: "Korean Skin Boosters", detail: "Per session", price: "from Tk 18,000", href: "#skin-boosters" },
        { name: "PDRN & Polynucleotide", detail: "Per session", price: "from Tk 20,000", href: "#pdrn" },
        { name: "Exosome Therapy", detail: "Per session", price: "from Tk 15,000", href: "#exosome" },
      ],
    },
    {
      id: "laser",
      title: "Laser & Lifting",
      service: "/services/laser-lifting",
      rows: [
        { name: "Laser Hair Removal", detail: "Upper lip or chin, per session", price: "from Tk 2,500", href: "#laser-hair-removal" },
        { name: "Laser Hair Removal", detail: "Underarms, per session", price: "from Tk 4,000", href: "#laser-hair-removal" },
        { name: "Laser Hair Removal", detail: "Half legs or full arms, per session", price: "from Tk 7,500", href: "#laser-hair-removal" },
        { name: "Laser Hair Removal", detail: "Full body, per session", price: "from Tk 18,000", href: "#laser-hair-removal" },
        { name: "HIFU Lift", detail: "Full face and neck", price: "from Tk 25,000", href: "#hifu" },
        { name: "Pigmentation Laser", detail: "Full face, per session", price: "from Tk 6,000", href: "#pigmentation" },
        { name: "Carbon Laser Peel", detail: "Per session", price: "from Tk 5,000", href: "#carbon-peel" },
      ],
    },
    {
      id: "facials",
      title: "Facials & Skin Care",
      service: "/services/facials-skin-care",
      rows: [
        { name: "HydraFacial", price: "from Tk 6,000", href: "#hydrafacial" },
        { name: "Glass-Skin Facial", price: "from Tk 7,000", href: "#glass-skin-facial" },
        { name: "Medical Acne Facial", price: "from Tk 4,500", href: "#acne-facial" },
        { name: "Chemical Peel", price: "from Tk 4,000", href: "#chemical-peel" },
        { name: "Microneedling", detail: "Full face", price: "from Tk 8,000", href: "#microneedling" },
      ],
    },
    {
      id: "hair",
      title: "Hair Restoration",
      service: "/services/hair-restoration",
      rows: [
        { name: "Scalp Analysis", detail: "With a dermatologist", price: "Tk 2,000", href: "#scalp-analysis" },
        { name: "PRP Scalp Therapy", detail: "Per session", price: "from Tk 6,000", href: "#prp" },
        { name: "Exosome Scalp Therapy", detail: "Per session", price: "from Tk 10,000", href: "#exosome" },
        { name: "Hair Regrowth Programme", detail: "6 months, all sessions included", price: "Tk 52,000", href: "#regrowth-programme" },
      ],
    },
  ] satisfies PriceGroup[],
  packages: {
    eyebrow: "Packages",
    heading: "Packages That Save You More.",
    items: [
      {
        id: "bridal",
        badge: "Signature",
        title: "Bridal Glow Package",
        lead: "Skin and hair prepared for your wedding day, over 8 weeks.",
        price: "Tk 45,000",
        was: "Tk 57,000",
        includes: [
          "Dermatologist skin and scalp plan",
          "3 Glass-Skin Facials",
          "1 Korean Skin Booster session",
          "2 PRP scalp sessions for shine and thickness",
          "HydraFacial 3 days before the wedding",
        ],
      },
      {
        id: "glass-skin",
        title: "Glass Skin Programme",
        lead: "The Seoul glow: a full course of Korean skin boosters.",
        price: "Tk 48,000",
        was: "Tk 60,000",
        includes: ["3 Korean Skin Booster sessions", "1 HydraFacial", "Korean home care starter kit", "Review at 8 weeks"],
      },
      {
        id: "laser-course",
        title: "Laser Hair Removal Course",
        lead: "6 underarm sessions, pay for 5. Other areas priced at consultation.",
        price: "Tk 20,000",
        was: "Tk 24,000",
        includes: ["6 underarm sessions", "Dermatologist skin-type assessment", "Cooling and aftercare at every visit"],
      },
      {
        id: "hair-programme",
        title: "Hair Regrowth Programme",
        lead: "Six months of PRP and exosome therapy for women and men.",
        price: "Tk 52,000",
        was: "Tk 68,000",
        includes: ["Scalp analysis and blood test review", "6 PRP sessions", "3 Exosome scalp sessions", "Progress photos at every review"],
      },
    ],
  },
};
