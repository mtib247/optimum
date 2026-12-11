// Homepage content. Components read from here; no copy is hard-coded in them.

export type Link = { label: string; href: string };

export type Slide = {
  image: string;
  /** Focus point of the photo in the wide hero frame (CSS object-position). */
  pos: string;
  alt: string;
  eyebrow: string;
  title: [string, string];
  text: string;
  primary: Link;
  secondary: Link;
};

export const hero = {
  slides: [
    {
      image: "/images/hero-slide-1.jpg",
      pos: "50% 30%",
      alt: "A woman with clear, glowing skin touches her jawline",
      eyebrow: "Korean Dermatology & Aesthetic Medicine",
      title: ["Advanced Care.", "Beautifully You."],
      text: "Korean treatment protocols, authentic products imported directly from Korea, and dermatologist-led care in the heart of Gulshan.",
      primary: { label: "Explore Treatments", href: "/services" },
      secondary: { label: "Book an Appointment", href: "/book" },
    },
    {
      image: "/images/hero-slide-2.jpg",
      pos: "60% 30%",
      alt: "A woman with long, thick, glossy hair",
      eyebrow: "Hair Restoration for Women & Men",
      title: ["Thicker, Healthier Hair.", "Naturally."],
      text: "Our hair regrowth programme combines PRP, Korean exosome serums and scalp care, planned and reviewed by a dermatologist.",
      primary: { label: "Explore Hair Treatments", href: "/services/hair-restoration" },
      secondary: { label: "Book a Scalp Analysis", href: "/book" },
    },
    {
      image: "/images/hero-slide-3.jpg",
      pos: "50% 24%",
      alt: "A woman with dewy, glass-like skin and small flowers in her hair",
      eyebrow: "Korean Skin Boosters",
      title: ["The Secret to", "Glass Skin."],
      text: "PDRN, polynucleotide and exosome boosters that restore hydration, glow and skin quality, the way Seoul clinics do it.",
      primary: { label: "Explore Skin Boosters", href: "/services/injectables-skin-boosters" },
      secondary: { label: "Book a Consultation", href: "/book" },
    },
  ] satisfies Slide[],
  trust: [
    { icon: "diamond", label: ["Korean Treatment", "Protocols"] },
    { icon: "shield", label: ["Authentic Korean", "Products"] },
    { icon: "people", label: ["Dermatologist-Led", "Care"] },
  ] as const,
};

export const experience = {
  image: "/images/experience-interior.jpg",
  alt: "A bright, minimal clinic lobby with a small indoor tree",
  eyebrow: "The Optimum Experience",
  title: ["Where Korean Science Meets", "Aesthetic Excellence."],
  text: "Every treatment at Optimum follows a Korean protocol, uses genuine products imported directly from Korea, and begins with a dermatologist's assessment. We show you the product and batch number before every injection.",
  link: { label: "About Us", href: "/about" },
};

export type Specialty = {
  image: string | null;
  alt: string;
  title: string;
  text: string;
  link: Link;
  badge?: string;
};

export const specialties = {
  eyebrow: "Our Signature Specialties",
  cards: [
    {
      image: "/images/card-laser-lifting.jpg",
      alt: "A doctor treats a relaxed patient's face with a handheld device",
      title: "Laser & Lifting",
      text: "Laser hair removal, HIFU lift and pigmentation care.",
      link: { label: "Explore Treatments", href: "/services/laser-lifting" },
    },
    {
      image: "/images/card-injectables-boosters.jpg",
      alt: "A doctor's gloved hand at a smiling patient's cheek",
      title: "Injectables & Skin Boosters",
      text: "Botox, fillers and Korean boosters for a natural look.",
      link: { label: "Explore Treatments", href: "/services/injectables-skin-boosters" },
    },
    {
      image: "/images/card-facials-skincare.jpg",
      alt: "A woman resting with her eyes closed during a facial",
      title: "Facials & Skin Care",
      text: "HydraFacial, glass-skin facials and medical skin care.",
      link: { label: "Explore Treatments", href: "/services/facials-skin-care" },
    },
    {
      image: "/images/card-hair-restoration.jpg",
      alt: "A scalp treatment being applied at a basin",
      title: "Hair Restoration",
      text: "Regrowth programmes for women and men.",
      link: { label: "Explore Treatments", href: "/services/hair-restoration" },
    },
    {
      image: "/images/card-bridal-glow.jpg",
      alt: "A bride in red and gold with soft, radiant makeup",
      title: "Bridal Glow Package",
      text: "Skin and hair prepared for your wedding day.",
      link: { label: "View Package", href: "/prices#bridal" },
      badge: "Package",
    },
  ] satisfies Specialty[],
};

export const laser = {
  image: "/images/laser-band.jpg",
  alt: "A laser handpiece gliding over the skin of a leg",
  title: ["Experience a New Standard", "in Laser Hair Removal."],
  text: "Laser hair reduction with settings chosen for South Asian skin, planned by a dermatologist and delivered as a structured course.",
  chips: [
    { icon: "settings", label: ["Suited to", "Brown Skin"] },
    { icon: "areas", label: ["Face & Body", "Areas"] },
    { icon: "doctor", label: ["Doctor", "Assessment"] },
    { icon: "plan", label: ["6-Session", "Course"] },
  ] as const,
  button: { label: "Explore Laser Treatments", href: "/services/laser-lifting" },
  note: "Results vary by individual.",
};

const inj = "/services/injectables-skin-boosters";
export const injectables = {
  title: ["Subtle Enhancements.", "Refined Results."],
  text: "From anti-wrinkle injections to Korean skin boosters, every injectable treatment is performed by a doctor using genuine, traceable products.",
  button: { label: "View All Treatments", href: inj },
  tiles: [
    { image: "/images/tile-dermal-fillers.jpg", label: "Dermal Fillers", href: `${inj}#dermal-fillers`, pos: "50% 40%", alt: "A doctor prepares a filler treatment at the chin" },
    { image: "/images/tile-botox.jpg", label: "Botox (Anti-Wrinkle)", href: `${inj}#botox`, pos: "50% 32%", alt: "An anti-wrinkle injection near the eye" },
    { image: "/images/tile-korean-skin-boosters.jpg", label: "Korean Skin Boosters", href: `${inj}#skin-boosters`, pos: "50% 50%", alt: "A doctor draws a skin booster from a vial" },
    { image: "/images/tile-pdrn-polynucleotide.jpg", label: "PDRN & Polynucleotide", href: `${inj}#pdrn`, pos: "50% 55%", alt: "A regenerative serum bottle among white flowers" },
    { image: "/images/tile-lip-enhancement.jpg", label: "Lip Enhancement", href: `${inj}#lips`, pos: "45% 35%", alt: "A lip enhancement with a fine cannula" },
    { image: "/images/tile-vline-jaw-slimming.jpg", label: "V-Line Jaw Slimming", href: `${inj}#v-line`, pos: "45% 45%", alt: "A woman's profile with a defined jawline" },
    { image: "/images/tile-under-eye.jpg", label: "Under-Eye Rejuvenation", href: `${inj}#under-eye`, pos: "50% 38%", alt: "A fingertip applying care under the eye" },
    { image: "/images/tile-exosome.jpg", label: "Exosome Therapy", href: `${inj}#exosome`, pos: "50% 62%", alt: "A glass dropper with a clear serum" },
  ],
};

export const care = {
  title: "Care That Goes Beyond Expectations.",
  features: [
    { icon: "tech", title: "Korean Technology", text: "Korean devices and protocols." },
    { icon: "plan-person", title: "Personalised Plans", text: "Built after your skin or scalp analysis." },
    { icon: "doctor-team", title: "Dermatologist-Led", text: "BMDC-registered doctors." },
    { icon: "heart", title: "Patient-First Approach", text: "Your comfort, our priority." },
  ] as const,
  button: { label: "Book a Consultation", href: "/book" },
};

export type GalleryItem =
  | { kind: "image"; image: string; alt: string; width: number }
  | { kind: "card"; title: [string, string]; text: string; link: Link; width: number };

// width = tile width in mockup pixels at 1024.
export const gallery: GalleryItem[] = [
  { kind: "image", image: "/images/gallery-clinic-1.jpg", alt: "A bright, white reception with glass doors", width: 140 },
  { kind: "image", image: "/images/gallery-clinic-2.jpg", alt: "A reception desk with shelves of skin care", width: 153 },
  { kind: "image", image: "/images/gallery-clinic-3.jpg", alt: "A quiet hallway with shelves of skin care", width: 143 },
  {
    kind: "card",
    title: ["Our Clinic", "Experience"],
    text: "Step into a calm, Korean-inspired clinic in Gulshan.",
    link: { label: "View Gallery", href: "/about#clinic" },
    width: 141,
  },
  { kind: "image", image: "/images/gallery-clinic-4.jpg", alt: "A calm treatment room with a marble wall", width: 136 },
  // PLACEHOLDER: replace with the real doctor's photo before launch. Patients will assume this is our doctor.
  { kind: "image", image: "/images/gallery-doctor-PLACEHOLDER.png", alt: "A doctor in a white coat", width: 98 },
  {
    kind: "card",
    title: ["Meet Our", "Medical Team"],
    text: "Dermatologists and aesthetic doctors by your side.",
    link: { label: "Learn More", href: "/doctors" },
    width: 163,
  },
];

export const cta = {
  image: "/images/cta-leaves.jpg",
  title: "Your Journey to Better Skin Starts Here.",
  text: "Take the first step with a skin or scalp analysis at our Gulshan clinic.",
  button: { label: "Book Your Consultation", href: "/book" },
};
