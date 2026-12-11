import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { PageHero, Section, SectionHead, StepList } from "@/components/page/Blocks";
import { FinalCta } from "@/components/home/Sections";
import { services, servicesIndex, steps } from "@/content/services";

export const metadata: Metadata = {
  title: "All Treatments",
  description: "Hair restoration, injectables and Korean skin boosters, laser and lifting, and medical facials at Optimum Derma Clinics, Gulshan.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesIndex.eyebrow}
        heading={servicesIndex.heading as [string, string]}
        intro={servicesIndex.intro}
        image={servicesIndex.image}
        imageAlt={servicesIndex.imageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "All Treatments" }]}
        primary={{ label: "Book a Consultation", href: "/book" }}
        secondary={{ label: "See Prices", href: "/prices" }}
      />

      <Section labelledBy="cats-title">
        <h2 id="cats-title" className="sr-only">
          Treatment areas
        </h2>
        <div className="grid gap-16 md:grid-cols-2 lg:gap-14">
          {services.map((s) => (
            <Reveal key={s.slug}>
              <article className="flex h-full flex-col overflow-hidden rounded-[14px] border border-bronze/[0.18] bg-cream-card shadow-[var(--shadow-card)]">
                {s.image && (
                  <div className="wipe relative h-150 overflow-hidden lg:h-90">
                    <Image src={s.image} alt={s.imageAlt ?? ""} fill quality={75} sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                  </div>
                )}
                <div className="frost relative -mt-12 flex flex-1 flex-col rounded-t-[12px] p-20 lg:rounded-t-[10px] lg:p-18">
                  <h3 className="font-serif fs-26 font-bold leading-[1.05] text-ink lg:fs-20">
                    <Link href={`/services/${s.slug}`} className="hover:underline">
                      {s.title}
                    </Link>
                  </h3>
                  <span aria-hidden="true" className="mt-10 block h-px w-28 bg-bronze/70 lg:mt-8" />
                  <p className="mt-10 fs-15 leading-[1.5] text-body lg:mt-8 lg:fs-10.5">{s.intro}</p>
                  <ul className="mt-14 flex flex-wrap gap-6 lg:mt-12 lg:gap-5">
                    {s.treatments.map((t) => (
                      <li key={t.id}>
                        <Link
                          href={`/services/${s.slug}#${t.id}`}
                          className="inline-flex min-h-36 items-center rounded-full border border-bronze/30 px-12 fs-14 text-ink transition-colors hover:bg-cream-panel lg:min-h-0 lg:px-9 lg:py-3 lg:fs-9"
                        >
                          {t.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="arrow-link mt-auto inline-flex items-center gap-[0.4em] pt-18 fs-15 font-medium text-ink lg:pt-14 lg:fs-10.5">
                    Explore {s.title} <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="cream" labelledBy="steps-title">
        <SectionHead eyebrow="Your Journey" heading={servicesIndex.stepsTitle} id="steps-title" />
        <Reveal className="mt-28 lg:mt-24">
          <StepList items={steps} />
        </Reveal>
      </Section>

      <FinalCta />
    </>
  );
}
