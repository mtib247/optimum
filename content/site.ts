// Site-wide content: navigation, contact details, footer.
// Every value marked PLACEHOLDER is listed in PLACEHOLDERS.md.

export type NavChild = { label: string; href: string; description: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const site = {
  name: "Optimum Derma Clinics",
  tagline: "Laser • Aesthetics • Dermatology",
  url: "https://optimumderma.com.bd", // PLACEHOLDER: final domain
  title: "Optimum Derma Clinics | Korean Aesthetic & Hair Clinic in Gulshan, Dhaka",
  description:
    "Korean aesthetic and hair clinic in Gulshan, Dhaka. Dermatologist-led care, Korean treatment protocols and authentic products imported directly from Korea.",
  address: "Gulshan 2, Dhaka, Bangladesh", // PLACEHOLDER
  phone: "+880 1XXX-XXXXXX", // PLACEHOLDER
  phoneHref: "tel:+8801XXXXXXXXX", // PLACEHOLDER
  email: "hello@optimumderma.com.bd", // PLACEHOLDER
  whatsappHref: "https://wa.me/880XXXXXXXXXX", // PLACEHOLDER
  social: [
    { label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" }, // PLACEHOLDER
    { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" }, // PLACEHOLDER
    { label: "YouTube", href: "https://www.youtube.com/", icon: "youtube" }, // PLACEHOLDER
  ] as const,
};

export const nav: { items: NavItem[]; book: { label: string; href: string } } = {
  items: [
    { label: "Home", href: "/" },
    {
      label: "About",
      href: "/about",
      children: [
        { label: "About Us", href: "/about", description: "Our clinic, our standards and our story." },
        { label: "Our Doctors", href: "/doctors", description: "Meet the dermatologists who plan your care." },
      ],
    },
    {
      label: "Services",
      href: "/services",
      children: [
        { label: "All Treatments", href: "/services", description: "Every treatment we offer, in one place." },
        { label: "Hair Restoration", href: "/services/hair-restoration", description: "Regrowth programmes for women and men." },
        {
          label: "Injectables & Korean Skin Boosters",
          href: "/services/injectables-skin-boosters",
          description: "Botox, fillers, PDRN and exosome boosters.",
        },
        { label: "Laser & Lifting", href: "/services/laser-lifting", description: "Laser hair removal, HIFU and pigmentation care." },
        { label: "Facials & Skin Care", href: "/services/facials-skin-care", description: "HydraFacial, glass-skin facials and medical skin care." },
      ],
    },
    { label: "Results", href: "/results" },
    { label: "Prices", href: "/prices" },
  ],
  book: { label: "Book Appointment", href: "/book" },
};

export const footer = {
  links: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About Us", href: "/about" },
    { label: "Results", href: "/results" },
    { label: "Prices", href: "/prices" },
    { label: "Contact", href: "/book" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" }, // PLACEHOLDER page
    { label: "Terms & Conditions", href: "/terms" }, // PLACEHOLDER page
  ],
  rights: "Optimum Derma Clinics. All rights reserved.",
};
