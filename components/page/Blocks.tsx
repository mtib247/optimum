// Shared blocks for inner pages. Same unit system as the homepage: 1 unit = 1 mockup px at 1024 wide.
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "../Icon";

type Crumb = { label: string; href?: string };
type Btn = { label: string; href: string };

export function PageHero({
  eyebrow,
  heading,
  intro,
  crumbs,
  image,
  imageAlt = "",
  primary,
  secondary,
  children,
}: {
  eyebrow: string;
  heading: readonly [string, string];
  intro: string;
  crumbs: Crumb[];
  image?: string;
  imageAlt?: string;
  primary?: Btn;
  secondary?: Btn;
  children?: ReactNode;
}) {
  const dark = !image;
  return (
    <section className={`relative overflow-hidden ${dark ? "bg-forest" : "bg-ivory"}`}>
      <div className={`frame ${image ? "lg:min-h-310" : ""}`}>
        {image ? (
          <div className="relative mt-64 h-[clamp(220px,58vw,420px)] overflow-hidden lg:absolute lg:inset-y-0 lg:left-470 lg:right-0 lg:mt-0 lg:h-auto">
            <div className="hero-settle absolute inset-0">
              <Image src={image} alt={imageAlt} fill preload quality={75} sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
            <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-ivory)_0%,rgb(247_242_234/0.8)_10%,rgb(247_242_234/0.2)_30%,rgb(247_242_234/0)_45%)] lg:block" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-ivory)_0%,rgb(247_242_234/0)_30%)] lg:hidden" />
          </div>
        ) : (
          <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[75%] lg:left-560 lg:w-auto">
            <Image src="/images/cta-leaves.jpg" alt="" fill sizes="45vw" className="object-cover opacity-50 lg:opacity-80" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-forest)_0%,rgb(56_70_56/0.5)_35%,rgb(56_70_56/0.15)_70%)]" />
          </div>
        )}
        <div
          className={`hero-enter relative px-20 md:px-40 lg:px-0 ${
            image ? "pb-40 pt-4 lg:ml-55 lg:w-420 lg:px-0 lg:pb-40 lg:pt-86" : "pb-48 pt-108 lg:ml-55 lg:w-520 lg:pb-44 lg:pt-96"
          }`}
        >
          <Breadcrumbs crumbs={crumbs} dark={dark} />
          <p className={`eyebrow mt-14 fs-12 lg:mt-10 lg:fs-9 ${dark ? "text-sand" : ""}`}>{eyebrow}</p>
          <span aria-hidden="true" className={`mt-8 block h-px w-86 lg:mt-7 ${dark ? "bg-sand/50" : "bg-bronze/60"}`} />
          <h1 className={`mt-14 font-serif fs-40 font-semibold leading-[0.98] md:fs-48 lg:mt-6 lg:fs-44 lg:leading-[0.92] ${dark ? "text-sand-ivory" : "text-ink"}`}>
            {heading[0]}
            <br />
            {heading[1]}
          </h1>
          <p className={`mt-16 max-w-560 fs-16 leading-[1.55] lg:mt-14 lg:max-w-380 lg:fs-12 lg:leading-[1.45] ${dark ? "text-ivory/90" : "text-body"}`}>{intro}</p>
          {(primary || secondary) && (
            <div className="mt-24 flex flex-col gap-12 sm:flex-row lg:mt-18 lg:gap-14">
              {primary && (
                <Link href={primary.href} className={`btn h-48 px-22 fs-15 lg:h-28 lg:px-18 lg:fs-10.5 ${dark ? "btn-sand" : "btn-dark"}`}>
                  {primary.label} <span className="arrow" aria-hidden="true">→</span>
                </Link>
              )}
              {secondary && (
                <Link
                  href={secondary.href}
                  className={`btn h-48 px-22 fs-15 lg:h-28 lg:px-18 lg:fs-10.5 ${dark ? "border border-sand/60 text-sand-ivory hover:bg-white/5" : "btn-outline"}`}
                >
                  {secondary.label}
                </Link>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

function Breadcrumbs({ crumbs, dark }: { crumbs: Crumb[]; dark: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-6 fs-13 lg:fs-8.5 ${dark ? "text-ivory/75" : "text-muted"}`}>
        {crumbs.map((c, i) => (
          <li key={c.label} className="flex items-center gap-6">
            {i > 0 && <span aria-hidden="true">/</span>}
            {c.href ? (
              <Link href={c.href} className="underline-offset-4 hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-ivory" : "text-ink"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHead({
  eyebrow,
  heading,
  text,
  id,
  center = false,
}: {
  eyebrow?: string;
  heading: string;
  text?: string;
  id?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-640 text-center lg:max-w-520" : "max-w-640 lg:max-w-520"}>
      {eyebrow && <p className="eyebrow fs-12 text-bronze-ink lg:fs-8.5">{eyebrow}</p>}
      <h2 id={id} className="mt-8 font-serif fs-32 font-semibold leading-[1.02] text-ink lg:mt-6 lg:fs-28">
        {heading}
      </h2>
      {text && <p className="mt-12 fs-16 leading-[1.55] text-body lg:mt-10 lg:fs-11.5 lg:leading-[1.5]">{text}</p>}
    </div>
  );
}

/** Standard section wrapper with the homepage's side margins. */
export function Section({
  children,
  className = "",
  tone = "ivory",
  labelledBy,
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "ivory" | "cream" | "forest";
  labelledBy?: string;
  id?: string;
}) {
  const bg = tone === "cream" ? "bg-cream-panel" : tone === "forest" ? "bg-forest" : "bg-ivory";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${bg} scroll-mt-80 py-56 lg:py-48`}>
      <div className={`frame px-20 md:px-40 lg:px-55 ${className}`}>{children}</div>
    </section>
  );
}

export function Faq({ items, id = "faq-title" }: { items: { q: string; a: string }[]; id?: string }) {
  return (
    <div className="divide-y divide-bronze/20 border-y border-bronze/20">
      {items.map((f) => (
        <details key={f.q} className="group" name={id}>
          <summary className="flex min-h-56 cursor-pointer list-none items-center justify-between gap-16 py-12 font-serif fs-20 font-semibold text-ink lg:min-h-0 lg:py-12 lg:fs-15 [&::-webkit-details-marker]:hidden">
            {f.q}
            <Icon name="chevronDown" className="size-20 shrink-0 text-bronze-ink transition-transform duration-200 group-open:rotate-180 lg:size-14" />
          </summary>
          <p className="pb-16 pr-24 fs-16 leading-[1.55] text-body lg:pb-14 lg:fs-11 lg:leading-[1.5]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function StepList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-14">
      {items.map((s, i) => (
        <li key={s.title} className="rounded-[12px] border border-bronze/[0.18] bg-cream-card p-20 shadow-[var(--shadow-card)] lg:rounded-[10px] lg:p-16">
          <span className="font-serif fs-30 font-semibold leading-none text-bronze-ink lg:fs-24">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-10 font-serif fs-21 font-bold leading-[1.1] text-ink lg:mt-8 lg:fs-15">{s.title}</h3>
          <p className="mt-6 fs-15 leading-[1.5] text-body lg:fs-10 lg:leading-[1.45]">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
