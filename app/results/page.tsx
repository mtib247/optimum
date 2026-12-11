import type { Metadata } from "next";
import { LogoMark } from "@/components/Logo";
import Reveal from "@/components/Reveal";
import { PageHero, Section, SectionHead } from "@/components/page/Blocks";
import { FinalCta } from "@/components/home/Sections";
import { results } from "@/content/pages";

export const metadata: Metadata = { ...results.meta, alternates: { canonical: "/results" } };

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow={results.eyebrow}
        heading={results.heading as [string, string]}
        intro={results.intro}
        crumbs={[{ label: "Home", href: "/" }, { label: "Results" }]}
        primary={{ label: "Book a Consultation", href: "/book" }}
      />

      <Section labelledBy="gallery-title">
        <SectionHead heading={results.galleryTitle} text={results.galleryNote} id="gallery-title" />
        {/* PLACEHOLDER slots: replace with consented before/after patient photos. */}
        <Reveal stagger className="mt-28 grid gap-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {results.slots.map((s) => (
            <figure key={s} className="overflow-hidden rounded-[14px] border border-bronze/[0.18] bg-cream-card shadow-[var(--shadow-card)] lg:rounded-[10px]">
              <div className="grid aspect-[16/10] grid-cols-2">
                {["Before", "After"].map((label, i) => (
                  <div
                    key={label}
                    className={`relative grid place-items-center ${i === 0 ? "bg-[#efe6d8]" : "border-l border-white/70 bg-[#f5eee3]"}`}
                  >
                    <LogoMark className="size-34 opacity-40 lg:size-24" />
                    <span className="absolute left-10 top-10 rounded-full bg-ivory/90 px-8 py-2 fs-11 font-medium uppercase tracking-[0.14em] text-ink lg:left-8 lg:top-8 lg:fs-7">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
              <figcaption className="flex items-center justify-between px-16 py-12 lg:px-12 lg:py-9">
                <span className="font-serif fs-19 font-bold text-ink lg:fs-14">{s}</span>
                <span className="fs-13 text-muted lg:fs-8.5">Coming soon</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </Section>

      <Section tone="cream" labelledBy="expect-title">
        <SectionHead eyebrow={results.expect.eyebrow} heading={results.expect.heading} text={results.expect.note} id="expect-title" />
        <Reveal className="mt-28 overflow-x-auto lg:mt-24">
          <table className="w-full min-w-520 border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/70">
                {["Treatment", "Results show", "Results last"].map((h) => (
                  <th key={h} scope="col" className="eyebrow pb-10 pr-12 fs-11 text-bronze-ink lg:pb-8 lg:fs-8">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-bronze/15">
              {results.expect.rows.map((r) => (
                <tr key={r.treatment}>
                  <th scope="row" className="py-12 pr-12 font-serif fs-18 font-bold text-ink lg:py-9 lg:fs-13">
                    {r.treatment}
                  </th>
                  <td className="py-12 pr-12 fs-15 text-body lg:py-9 lg:fs-10.5">{r.shows}</td>
                  <td className="py-12 fs-15 text-body lg:py-9 lg:fs-10.5">{r.lasts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Section>

      <FinalCta />
    </>
  );
}
