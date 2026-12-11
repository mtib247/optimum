import type { Metadata } from "next";
import Icon from "@/components/Icon";
import { PageHero } from "@/components/page/Blocks";
import BookingForm from "@/components/page/BookingForm";
import { book } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = { ...book.meta, alternates: { canonical: "/book" } };

export default function BookPage() {
  const contacts = [
    { icon: "pin", label: site.address },
    { icon: "phone", label: site.phone, href: site.phoneHref },
    { icon: "mail", label: site.email, href: `mailto:${site.email}` },
    { icon: "whatsapp", label: "Chat on WhatsApp", href: site.whatsappHref, external: true },
  ];
  return (
    <>
      <PageHero eyebrow={book.eyebrow} heading={book.heading as [string, string]} intro={book.intro} crumbs={[{ label: "Home", href: "/" }, { label: "Book an Appointment" }]} />

      <section aria-labelledby="form-title" className="bg-ivory py-48 lg:py-44">
        <div className="frame grid gap-28 px-20 md:px-40 lg:grid-cols-[1fr_calc(var(--spacing)*300)] lg:gap-36 lg:px-55">
          <div className="rounded-[14px] border border-bronze/[0.18] bg-cream-card p-20 shadow-[var(--shadow-card)] md:p-28 lg:rounded-[12px] lg:p-24">
            <h2 id="form-title" className="mb-20 font-serif fs-28 font-semibold text-ink lg:mb-16 lg:fs-22">
              {book.form.title}
            </h2>
            <BookingForm whatsappHref={site.whatsappHref} treatments={book.form.treatments} times={book.form.times} submit={book.form.submit} privacy={book.form.privacy} />
          </div>

          <aside className="space-y-24 lg:space-y-20">
            <div>
              <h2 className="font-serif fs-24 font-semibold text-ink lg:fs-18">{book.side.title}</h2>
              <ul className="mt-12 space-y-4 lg:mt-10 lg:space-y-4">
                {contacts.map((c) => (
                  <li key={c.icon} className="flex min-h-44 items-center gap-10 fs-15 text-ink lg:min-h-0 lg:gap-8 lg:fs-10.5" style={{ ["--color-footer-bg" as string]: "var(--color-ivory)" }}>
                    <Icon name={c.icon} className="size-18 shrink-0 text-bronze-ink lg:size-13" />
                    {c.href ? (
                      <a href={c.href} className="underline-offset-4 hover:underline" {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {c.label}
                        {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                      </a>
                    ) : (
                      <span>{c.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-bronze/20 pt-20 lg:pt-16">
              <h2 className="font-serif fs-24 font-semibold text-ink lg:fs-18">{book.side.hoursTitle}</h2>
              <dl className="mt-10 space-y-6 lg:mt-8 lg:space-y-4">
                {book.side.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-12 fs-15 lg:fs-10.5">
                    <dt className="text-body">{h.days}</dt>
                    <dd className="font-medium text-ink">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="border-t border-bronze/20 pt-20 lg:pt-16">
              <h2 className="font-serif fs-24 font-semibold text-ink lg:fs-18">{book.side.nextTitle}</h2>
              <ol className="mt-10 space-y-8 lg:mt-8 lg:space-y-6">
                {book.side.next.map((n, i) => (
                  <li key={n} className="flex gap-10 fs-15 leading-[1.45] text-body lg:gap-8 lg:fs-10.5">
                    <span className="font-serif fs-18 font-bold leading-none text-bronze-ink lg:fs-13">{i + 1}</span>
                    {n}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
