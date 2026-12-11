import type { Metadata } from "next";
import { LogoMark } from "@/components/Logo";
import Reveal from "@/components/Reveal";
import { PageHero, Section, SectionHead } from "@/components/page/Blocks";
import { FinalCta } from "@/components/home/Sections";
import { doctors } from "@/content/pages";

export const metadata: Metadata = { ...doctors.meta, alternates: { canonical: "/doctors" } };

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow={doctors.eyebrow}
        heading={doctors.heading as [string, string]}
        intro={doctors.intro}
        crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Our Doctors" }]}
        primary={{ label: "Book a Consultation", href: "/book" }}
      />

      <Section labelledBy="team-title">
        <h2 id="team-title" className="sr-only">
          Our medical team
        </h2>
        <Reveal stagger className="grid gap-16 md:grid-cols-3 lg:gap-14">
          {doctors.team.map((d, i) => (
            <article key={i} className="overflow-hidden rounded-[14px] border border-bronze/[0.18] bg-cream-card shadow-[var(--shadow-card)]">
              {/* PLACEHOLDER portrait: replace with the doctor's real photo */}
              <div className="grid aspect-[4/3] place-items-center bg-[radial-gradient(circle_at_50%_40%,#fbf7f0_0%,#ecdfcc_100%)]">
                <div className="flex flex-col items-center gap-8 text-muted">
                  <LogoMark className="size-56 opacity-70 lg:size-40" />
                  <span className="fs-13 lg:fs-8.5">Photo to be added</span>
                </div>
              </div>
              <div className="frost relative -mt-12 rounded-t-[12px] p-20 lg:rounded-t-[10px] lg:p-16">
                <h3 className="font-serif fs-24 font-bold leading-[1.05] text-ink lg:fs-18">{d.name}</h3>
                <p className="mt-4 fs-15 font-medium text-bronze-ink lg:fs-10">{d.role}</p>
                <span aria-hidden="true" className="mt-10 block h-px w-28 bg-bronze/70 lg:mt-8" />
                <p className="mt-10 fs-14 text-body lg:mt-8 lg:fs-9.5">{d.qualifications}</p>
                <p className="fs-14 text-body lg:fs-9.5">{d.reg}</p>
                <p className="mt-10 fs-15 leading-[1.5] text-body lg:mt-8 lg:fs-10 lg:leading-[1.45]">{d.bio}</p>
                <ul className="mt-14 flex flex-wrap gap-6 lg:mt-10 lg:gap-5">
                  {d.focus.map((f) => (
                    <li key={f} className="rounded-full border border-bronze/30 px-10 py-4 fs-13 text-ink lg:px-8 lg:py-2 lg:fs-8.5">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </Reveal>
      </Section>

      <Section tone="cream" labelledBy="approach-title">
        <SectionHead eyebrow={doctors.approach.eyebrow} heading={doctors.approach.heading} id="approach-title" />
        <Reveal stagger className="mt-28 grid gap-14 md:grid-cols-3 lg:mt-24">
          {doctors.approach.items.map((a, i) => (
            <div key={a.title} className="border-t border-bronze/40 pt-14 lg:pt-12">
              <span className="font-serif fs-26 font-semibold text-bronze-ink lg:fs-20">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-serif fs-21 font-bold text-ink lg:fs-15">{a.title}</h3>
              <p className="mt-6 fs-15 leading-[1.5] text-body lg:fs-10.5 lg:leading-[1.45]">{a.text}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      <FinalCta />
    </>
  );
}
