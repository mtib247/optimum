import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, Section, SectionHead } from "@/components/page/Blocks";
import PriceTable from "@/components/page/PriceTable";
import { FinalCta } from "@/components/home/Sections";
import { prices } from "@/content/prices";

export const metadata: Metadata = {
  title: "Prices & Packages",
  description: "Starting prices for hair restoration, injectables, Korean skin boosters, laser and facials at Optimum Derma Clinics, Gulshan, plus the Bridal Glow Package.",
  alternates: { canonical: "/prices" },
};

export default function PricesPage() {
  const { consultation, packages } = prices;
  return (
    <>
      <PageHero
        eyebrow={prices.eyebrow}
        heading={prices.heading as [string, string]}
        intro={prices.intro}
        crumbs={[{ label: "Home", href: "/" }, { label: "Prices & Packages" }]}
        primary={{ label: "Book a Consultation", href: "/book" }}
        secondary={{ label: "View Packages", href: "#packages" }}
      />

      {/* Category quick links */}
      <nav aria-label="Price categories" className="sticky top-64 z-30 border-b border-bronze/15 bg-ivory/95 backdrop-blur-[8px]">
        <ul className="frame no-scrollbar flex gap-8 overflow-x-auto px-20 py-10 md:px-40 lg:gap-6 lg:px-55 lg:py-8">
          {[...prices.groups.map((g) => ({ id: g.id, label: g.title })), { id: "packages", label: "Packages" }].map((l) => (
            <li key={l.id} className="shrink-0">
              <a href={`#${l.id}`} className="inline-flex min-h-40 items-center rounded-full border border-bronze/30 px-14 fs-14 text-ink transition-colors hover:bg-cream-panel lg:min-h-0 lg:px-10 lg:py-4 lg:fs-9.5">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section labelledBy="consult-title">
        <div className="flex flex-col gap-16 rounded-[14px] border border-bronze/[0.18] bg-cream-card p-20 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between lg:rounded-[10px] lg:px-22 lg:py-16">
          <div>
            <h2 id="consult-title" className="font-serif fs-24 font-bold text-ink lg:fs-18">
              {consultation.name}
            </h2>
            <p className="mt-4 fs-15 text-body lg:fs-10">{consultation.detail}</p>
          </div>
          <div className="flex items-center gap-16">
            <span className="font-serif fs-28 font-bold text-ink lg:fs-22">{consultation.price}</span>
            <Link href="/book" className="btn btn-dark h-48 px-20 fs-15 lg:h-28 lg:px-16 lg:fs-10">
              Book <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-40 grid gap-40 lg:mt-36 lg:grid-cols-2 lg:gap-x-48 lg:gap-y-36">
          {prices.groups.map((g) => (
            <Reveal key={g.id}>
              <section id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-130">
                <div className="flex items-end justify-between gap-12 border-b border-ink/70 pb-8">
                  <h2 id={`${g.id}-title`} className="font-serif fs-26 font-semibold leading-[1.05] text-ink lg:fs-20">
                    {g.title}
                  </h2>
                  <Link href={g.service} className="arrow-link shrink-0 fs-14 font-medium text-ink lg:fs-9.5">
                    Details <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
                <PriceTable group={g} />
              </section>
            </Reveal>
          ))}
        </div>
        <p className="mt-28 fs-14 text-muted lg:mt-24 lg:fs-9.5">{prices.note}</p>
      </Section>

      <Section tone="cream" id="packages" labelledBy="pkg-title">
        <SectionHead eyebrow={packages.eyebrow} heading={packages.heading} id="pkg-title" />
        <div className="mt-28 grid gap-14 md:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {packages.items.map((p) => (
            <Reveal key={p.id}>
              <article
                id={p.id}
                className={`relative flex h-full scroll-mt-130 flex-col rounded-[14px] border p-20 shadow-[var(--shadow-card)] lg:rounded-[10px] lg:p-16 ${
                  p.badge ? "border-forest bg-forest text-ivory" : "border-bronze/[0.18] bg-cream-card"
                }`}
              >
                {p.badge && (
                  <span className="mb-10 self-start rounded-full bg-sand px-10 py-3 fs-11 font-medium uppercase tracking-[0.16em] text-ink lg:mb-8 lg:px-8 lg:py-2 lg:fs-7">
                    {p.badge}
                  </span>
                )}
                <h3 className={`font-serif fs-24 font-bold leading-[1.05] lg:fs-17 ${p.badge ? "text-sand-ivory" : "text-ink"}`}>{p.title}</h3>
                <p className={`mt-6 fs-15 leading-[1.45] lg:fs-10 ${p.badge ? "text-ivory/85" : "text-body"}`}>{p.lead}</p>
                <p className="mt-14 flex items-baseline gap-8 lg:mt-12">
                  <span className={`font-serif fs-30 font-bold lg:fs-24 ${p.badge ? "text-sand-ivory" : "text-ink"}`}>{p.price}</span>
                  <s className={`fs-14 lg:fs-9.5 ${p.badge ? "text-ivory/70" : "text-muted"}`}>
                    <span className="sr-only">Usual price </span>
                    {p.was}
                  </s>
                </p>
                <ul className={`mt-12 space-y-6 border-t pt-12 fs-15 lg:mt-10 lg:space-y-4 lg:pt-10 lg:fs-10 ${p.badge ? "border-white/20 text-ivory/90" : "border-bronze/15 text-body"}`}>
                  {p.includes.map((i) => (
                    <li key={i} className="flex gap-8 lg:gap-6">
                      <span aria-hidden="true" className={p.badge ? "text-sand" : "text-bronze-ink"}>
                        •
                      </span>
                      {i}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-18 lg:pt-14">
                  <Link href="/book" className={`btn h-48 w-full fs-15 lg:h-28 lg:fs-10 ${p.badge ? "btn-sand" : "btn-dark"}`}>
                    Book This Package <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
