import HeroSlider from "@/components/home/HeroSlider";
import { Care, Experience, FinalCta, Gallery, Injectables, LaserBand, Specialties } from "@/components/home/Sections";
import { hero } from "@/content/home";
import { site } from "@/content/site";

// schema.org MedicalClinic. Address, phone and hours are placeholders (see PLACEHOLDERS.md).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/hero-slide-1.jpg`,
  telephone: site.phone,
  email: site.email,
  medicalSpecialty: ["Dermatology", "PlasticSurgery"],
  address: { "@type": "PostalAddress", streetAddress: "Gulshan 2", addressLocality: "Dhaka", addressCountry: "BD" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "10:00",
      closes: "20:00",
    },
  ],
  sameAs: site.social.map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <HeroSlider slides={hero.slides} trust={hero.trust} />
      <Experience />
      <Specialties />
      <LaserBand />
      <Injectables />
      <Care />
      <Gallery />
      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
