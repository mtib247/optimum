import type { Metadata } from "next";
import Image from "next/image";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { PageHero, Section, SectionHead } from "@/components/page/Blocks";
import { FinalCta } from "@/components/home/Sections";
import { about } from "@/content/pages";

export const metadata: Metadata = { ...about.meta, alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        heading={about.heading as [string, string]}
        intro={about.intro}
        image={about.image}
        imageAlt={about.imageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        primary={{ label: "Meet Our Doctors", href: "/doctors" }}
        secondary={{ label: "Book a Consultation", href: "/book" }}
      />

      <Section labelledBy="story-title">
        <Reveal className="grid gap-24 lg:grid-cols-[calc(var(--spacing)*330)_1fr] lg:gap-60">
          <SectionHead eyebrow={about.story.eyebrow} heading={about.story.heading} id="story-title" />
          <div className="space-y-14 fs-16 leading-[1.6] text-body lg:space-y-10 lg:pt-18 lg:fs-11.5 lg:leading-[1.6]">
            {about.story.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section tone="cream" labelledBy="promise-title">
        <SectionHead eyebrow={about.promises.eyebrow} heading={about.promises.heading} id="promise-title" />
        <Reveal stagger className="mt-28 grid gap-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {about.promises.items.map((p) => (
            <div key={p.title} className="rounded-[12px] border border-bronze/[0.18] bg-cream-card p-20 shadow-[var(--shadow-card)] lg:rounded-[10px] lg:p-16">
              <Icon name={p.icon} className="size-30 text-bronze-ink lg:size-22" />
              <h3 className="mt-12 font-serif fs-21 font-bold leading-[1.1] text-ink lg:mt-10 lg:fs-15">{p.title}</h3>
              <p className="mt-6 fs-15 leading-[1.5] text-body lg:fs-10 lg:leading-[1.45]">{p.text}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section id="clinic" labelledBy="clinic-title">
        <div className="grid gap-24 lg:grid-cols-[calc(var(--spacing)*300)_1fr] lg:items-center lg:gap-40">
          <SectionHead eyebrow={about.clinic.eyebrow} heading={about.clinic.heading} text={about.clinic.text} id="clinic-title" />
          <Reveal className="grid grid-cols-2 gap-10 lg:gap-8">
            {about.clinic.images.map((img, i) => (
              <div key={img.src} style={{ transitionDelay: `${i * 120}ms` }} className="wipe relative aspect-[3/2] overflow-hidden rounded-[10px] lg:rounded-[8px]">
                <Image src={img.src} alt={img.alt} fill quality={75} sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
