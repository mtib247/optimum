// Content for About, Doctors, Results and Book pages.

export const about = {
  meta: { title: "About Us", description: "A Korean-inspired dermatology and aesthetic clinic in Gulshan, Dhaka. Dermatologist-led care, Korean protocols and genuine imported products." },
  eyebrow: "About Optimum",
  heading: ["Korean Standards.", "Care in Gulshan."],
  intro:
    "Optimum Derma Clinics brings the protocols and products of Seoul's leading skin clinics to Dhaka, with every treatment planned and supervised by a dermatologist.",
  image: "/images/experience-interior.png",
  imageAlt: "A calm consultation room in soft beige with flowers on the table",
  story: {
    eyebrow: "Our Story",
    heading: "Why We Opened Optimum.",
    paragraphs: [
      "Patients in Dhaka told us the same things again and again. They could not tell whether a product was genuine. They were treated by staff who were not doctors. And nobody explained what a course would cost before it started.",
      "We built Optimum to fix exactly that. Every treatment follows a Korean protocol. Every product is imported directly from Korea, and we show you the sealed product and its batch number before we use it. Every plan begins with a dermatologist, and every price is agreed in writing before the first session.",
    ],
  },
  promises: {
    eyebrow: "The Optimum Standard",
    heading: "Four Promises at Every Visit.",
    items: [
      { icon: "doctor-team", title: "Dermatologist-led", text: "A BMDC-registered doctor assesses you and plans your care. Injections are only ever given by a doctor." },
      { icon: "shield", title: "Genuine Korean products", text: "Imported directly from Korea. You see the sealed product and batch number before every injection." },
      { icon: "tech", title: "Korean protocols", text: "Devices, settings and techniques follow the methods used in Seoul, adapted for South Asian skin." },
      { icon: "plan", title: "Written plans and prices", text: "You leave your consultation with a written plan, the number of sessions and the full price." },
    ],
  },
  clinic: {
    eyebrow: "The Clinic",
    heading: "A Calm Space in Gulshan.",
    text: "Private treatment rooms, a quiet lounge and a team that takes time to explain. Come for your consultation and see it for yourself.",
    images: [
      { src: "/images/gallery-clinic-1.png", alt: "Bright clinic reception with soft seating" },
      { src: "/images/gallery-clinic-2.png", alt: "Reception desk in warm wood and marble" },
      { src: "/images/gallery-clinic-3.png", alt: "Quiet waiting corner with armchairs" },
      { src: "/images/gallery-clinic-4.png", alt: "Clean treatment room with a cabinet and mirror" },
    ],
  },
};

// PLACEHOLDER: replace every doctor below with real names, photos, qualifications and BMDC numbers before launch.
export const doctors = {
  meta: { title: "Our Doctors", description: "Meet the dermatologists and aesthetic doctors who plan and deliver your care at Optimum Derma Clinics, Gulshan." },
  eyebrow: "Our Doctors",
  heading: ["The Doctors Behind", "Your Treatment."],
  intro:
    "Every plan at Optimum is made by a dermatologist, and every injection is given by a doctor. Here is the team who will look after you.",
  team: [
    {
      name: "Doctor name",
      role: "Lead Consultant Dermatologist",
      qualifications: "Qualifications to be added",
      reg: "BMDC reg. no. to be added",
      focus: ["Hair restoration", "Pigmentation", "Treatment planning"],
      bio: "Short biography to be added: training, years in practice and the treatments this doctor leads.",
    },
    {
      name: "Doctor name",
      role: "Aesthetic Physician",
      qualifications: "Qualifications to be added",
      reg: "BMDC reg. no. to be added",
      focus: ["Injectables", "Korean skin boosters", "V-line"],
      bio: "Short biography to be added: training in Korean injectable techniques and areas of special interest.",
    },
    {
      name: "Doctor name",
      role: "Dermatologist",
      qualifications: "Qualifications to be added",
      reg: "BMDC reg. no. to be added",
      focus: ["Laser", "Acne and scarring", "Medical facials"],
      bio: "Short biography to be added: laser training and experience treating South Asian skin.",
    },
  ],
  approach: {
    eyebrow: "How We Work",
    heading: "Doctor-Led From Start to Finish.",
    items: [
      { title: "Assessed by a dermatologist", text: "Your first visit is always with a doctor, never a sales consultant." },
      { title: "Treated by a doctor", text: "Every injection is given by a doctor. Therapists only deliver facials and laser under a doctor's plan." },
      { title: "Reviewed by the same team", text: "The doctor who plans your care checks your progress at each review." },
    ],
  },
};

export const results = {
  meta: { title: "Results", description: "Real patient results from Optimum Derma Clinics, and what to expect from each treatment and how long results last." },
  eyebrow: "Results",
  heading: ["Real Results,", "Honestly Shown."],
  intro:
    "We will only ever show photos of our own patients, taken with their written consent and without filters. Our gallery is being built as our first patients complete their courses.",
  galleryTitle: "Before & After Gallery",
  galleryNote: "Patient photos coming soon. Every photo will be shared with written consent and without retouching.",
  slots: ["Hair Restoration", "Korean Skin Boosters", "Laser Hair Removal", "Pigmentation Laser", "Lip Enhancement", "Acne & Scarring"],
  expect: {
    eyebrow: "What to Expect",
    heading: "When Results Show, and How Long They Last.",
    note: "Typical timings. Everyone's skin is different, and your doctor will tell you what to expect for you.",
    rows: [
      { treatment: "Botox (Anti-Wrinkle)", shows: "3 to 14 days", lasts: "3 to 4 months" },
      { treatment: "Dermal Fillers", shows: "Immediately", lasts: "9 to 18 months" },
      { treatment: "Korean Skin Boosters", shows: "After the 2nd session", lasts: "6 to 9 months after a course" },
      { treatment: "PDRN & Polynucleotide", shows: "4 to 8 weeks", lasts: "6 to 12 months after a course" },
      { treatment: "Laser Hair Removal", shows: "After 2 to 3 sessions", lasts: "Long-term reduction, yearly top-up" },
      { treatment: "HIFU Lift", shows: "Builds over 2 to 3 months", lasts: "About 12 months" },
      { treatment: "PRP Scalp Therapy", shows: "From about 3 months", lasts: "Maintained with a session every 4 to 6 months" },
      { treatment: "HydraFacial", shows: "Immediately", lasts: "2 to 4 weeks" },
    ],
  },
};

export const book = {
  meta: { title: "Book an Appointment", description: "Book a consultation or treatment at Optimum Derma Clinics in Gulshan, Dhaka. Send your request on WhatsApp and we will confirm your time." },
  eyebrow: "Book an Appointment",
  heading: ["Book Your", "Consultation."],
  intro:
    "Tell us what you would like help with and when suits you. Your request opens in WhatsApp, and our team confirms your time.",
  form: {
    title: "Your details",
    treatments: [
      "Consultation (not sure yet)",
      "Hair Restoration",
      "Injectables & Korean Skin Boosters",
      "Laser & Lifting",
      "Facials & Skin Care",
      "Bridal Glow Package",
    ],
    times: ["Morning (10am to 1pm)", "Afternoon (1pm to 5pm)", "Evening (5pm to 8pm)"],
    submit: "Send on WhatsApp",
    privacy: "We only use your details to arrange your appointment.",
  },
  side: {
    title: "Visit us",
    hoursTitle: "Opening hours",
    hours: [
      { days: "Saturday to Thursday", time: "10am to 8pm" }, // PLACEHOLDER
      { days: "Friday", time: "Closed" }, // PLACEHOLDER
    ],
    nextTitle: "What happens next",
    next: [
      "We confirm your appointment on WhatsApp.",
      "Your dermatologist assesses your skin or scalp.",
      "You get a written plan and price before any treatment.",
    ],
  },
};
