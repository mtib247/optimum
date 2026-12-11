import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Faq, PageHero, Section, SectionHead, StepList } from "@/components/page/Blocks";
import PriceTable from "@/components/page/PriceTable";
import { FinalCta } from "@/components/home/Sections";
import { getService, services, steps } from "@/content/services";
import { prices } from "@/content/prices";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.title, description: `${s.intro.split(". ")[0]}.`, alternates: { canonical: `/services/${s.slug}` } };
}

// Only the laser photo is large enough for a hero. The other pages use the green hero until full-size photos arrive.
const heroImages: Record<string, string> = { "laser-lifting": "/images/laser-band.png" };

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const group = prices.groups.find((g) => g.service === `/services/${s.slug}`);

  return (
    <>
      <PageHero
        eyebrow={s.eyebrow}
        heading={s.heading}
        intro={s.intro}
        image={heroImages[s.slug]}
        imageAlt={s.imageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Treatments", href: "/services" }, { label: s.title }]}
        primary={{ label: "Book a Consultation", href: "/book" }}
        secondary={group ? { label: "See Prices", href: `/prices#${group.id}` } : undefined}
      />

      <Section labelledBy="who-title">
        <Reveal className="grid gap-24 lg:grid-cols-[calc(var(--spacing)*330)_1fr] lg:gap-60">
          <SectionHead eyebrow="Is It Right for You?" heading={s.forWho.title + "."} id="who-title" />
          <ul className="grid gap-12 sm:grid-cols-2 lg:gap-x-24 lg:gap-y-12 lg:pt-14">
            {s.forWho.points.map((p) => (
              <li key={p} className="flex items-start gap-10 fs-16 leading-[1.45] text-ink lg:gap-8 lg:fs-11.5">
                <Icon name="shield" className="mt-2 size-20 shrink-0 text-bronze-ink lg:mt-1 lg:size-14" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section tone="cream" labelledBy="treat-title">
        <SectionHead eyebrow="Treatments" heading={`${s.title} at Optimum.`} id="treat-title" />
        <div className="mt-28 grid gap-14 md:grid-cols-2 lg:mt-24">
          {s.treatments.map((t) => (
            <Reveal key={t.id}>
              <article id={t.id} className="h-full scroll-mt-90 rounded-[14px] border border-bronze/[0.18] bg-cream-card p-20 shadow-[var(--shadow-card)] target:ring-2 target:ring-bronze/50 lg:rounded-[10px] lg:p-18">
                <h3 className="font-serif fs-24 font-bold leading-[1.05] text-ink lg:fs-18">{t.name}</h3>
                <span aria-hidden="true" className="mt-10 block h-px w-28 bg-bronze/70 lg:mt-8" />
                <p className="mt-10 fs-15 leading-[1.55] text-body lg:mt-8 lg:fs-10.5 lg:leading-[1.5]">{t.text}</p>
                <dl className="mt-16 grid grid-cols-3 gap-10 border-t border-bronze/15 pt-12 lg:mt-14 lg:gap-8 lg:pt-10">
                  {(
                    [
                      ["Sessions", t.facts.sessions],
                      ["Downtime", t.facts.downtime],
                      ["Results", t.facts.results],
                    ] as const
                  ).map(([k, v]) => (
                    <div key={k}>
                      <dt className="eyebrow fs-10 text-bronze-ink lg:fs-7">{k}</dt>
                      <dd className="mt-4 fs-13 leading-[1.35] text-ink lg:mt-3 lg:fs-9">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="steps-title">
        <SectionHead eyebrow="Your Journey" heading="How It Works." id="steps-title" />
        <Reveal className="mt-28 lg:mt-24">
          <StepList items={steps} />
        </Reveal>
      </Section>

      {group && (
        <Section tone="cream" labelledBy="price-title">
          <div className="grid gap-24 lg:grid-cols-[calc(var(--spacing)*330)_1fr] lg:gap-60">
            <div>
              <SectionHead eyebrow="Prices" heading="Starting Prices." text="Confirmed in writing at your consultation, before any treatment." id="price-title" />
              <Link href={`/prices#${group.id}`} className="btn btn-outline mt-20 h-48 px-22 fs-15 lg:mt-16 lg:h-26 lg:px-14 lg:fs-10">
                All Prices & Packages <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
            <Reveal>
              <PriceTable group={group} linkRows={false} />
            </Reveal>
          </div>
        </Section>
      )}

      <Section labelledBy="faq-title">
        <div className="grid gap-24 lg:grid-cols-[calc(var(--spacing)*330)_1fr] lg:gap-60">
          <SectionHead eyebrow="Questions" heading="Frequently Asked." id="faq-title" />
          <Faq items={s.faqs} />
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
