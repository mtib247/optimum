// Shared layout for the Privacy Policy and Terms & Conditions pages.
import Reveal from "../Reveal";
import { PageHero, Section } from "./Blocks";
import { site } from "@/content/site";
import type { LegalDoc } from "@/content/legal";

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero eyebrow={doc.eyebrow} heading={doc.heading} intro={doc.intro} crumbs={[{ label: "Home", href: "/" }, { label: doc.meta.title }]} />

      <Section labelledBy="legal-updated">
        <div className="mx-auto max-w-720 lg:max-w-560">
          <p id="legal-updated" className="eyebrow fs-12 text-bronze-ink lg:fs-8.5">
            Last updated {doc.updated}
          </p>
          <Reveal stagger className="mt-20 divide-y divide-bronze/20 border-y border-bronze/20 lg:mt-16">
            {doc.blocks.map((b) => (
              <div key={b.heading} className="py-24 lg:py-18">
                <h2 className="font-serif fs-26 font-semibold leading-[1.1] text-ink lg:fs-19">{b.heading}</h2>
                {b.list && (
                  <ul className="mt-12 space-y-8 fs-16 leading-[1.6] text-body lg:mt-10 lg:space-y-6 lg:fs-11.5">
                    {b.list.map((item) => (
                      <li key={item} className="flex gap-10">
                        <span aria-hidden="true" className="mt-[0.7em] size-5 shrink-0 rounded-full bg-bronze lg:size-4" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {b.paragraphs?.map((p) => (
                  <p key={p.slice(0, 24)} className="mt-12 fs-16 leading-[1.6] text-body lg:mt-10 lg:fs-11.5">
                    {p}
                  </p>
                ))}
              </div>
            ))}
            <div className="py-24 lg:py-18">
              <h2 className="font-serif fs-26 font-semibold leading-[1.1] text-ink lg:fs-19">Contact Us</h2>
              <p className="mt-12 fs-16 leading-[1.6] text-body lg:mt-10 lg:fs-11.5">
                Questions about this page? Email{" "}
                <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-4 hover:text-bronze-ink">
                  {site.email}
                </a>
                , call{" "}
                <a href={site.phoneHref} className="text-ink underline underline-offset-4 hover:text-bronze-ink">
                  {site.phone}
                </a>{" "}
                or visit us in {site.address.split(",")[0]}, Dhaka.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
