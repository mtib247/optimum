// Homepage sections 3 to 9. Sizes are in mockup pixels (1 unit = 1px at 1024 wide).
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import { LogoMark } from "../Logo";
import Reveal from "../Reveal";
import { care, cta, experience, gallery, injectables, laser, specialties, type Specialty } from "@/content/home";

function ArrowLink({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <Link href={href} className={`arrow-link inline-flex items-center gap-[0.4em] font-medium text-ink ${className}`}>
      {label} <span className="arrow" aria-hidden="true">→</span>
    </Link>
  );
}

/* 3. The Optimum Experience */
export function Experience() {
  return (
    <section aria-labelledby="exp-title" className="bg-ivory pt-8 lg:h-195 lg:pt-9">
      <Reveal className="frame grid gap-28 lg:grid-cols-[calc(var(--spacing)*512)_1fr] lg:gap-0">
        <div className="wipe relative mx-20 aspect-[512/300] overflow-hidden rounded-[12px] md:mx-40 lg:mx-0 lg:aspect-auto lg:h-172 lg:rounded-l-none lg:rounded-r-[6px]">
          <Image src={experience.image} alt={experience.alt} fill quality={75} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="px-20 md:px-40 lg:pl-42 lg:pr-0 lg:pt-14">
          <p className="eyebrow fs-12 lg:fs-8.5">{experience.eyebrow}</p>
          <h2 id="exp-title" className="mt-10 font-serif fs-34 font-semibold leading-[1] text-forest lg:mt-7 lg:fs-31 lg:leading-[0.95]">
            {experience.title[0]} <br className="hidden lg:block" />
            {experience.title[1]}
          </h2>
          <p className="mt-14 max-w-560 fs-16 leading-[1.55] text-body lg:mt-11 lg:max-w-405 lg:fs-10.5 lg:leading-[1.48]">{experience.text}</p>
          <ArrowLink href={experience.link.href} label={experience.link.label} className="mt-14 min-h-44 fs-15 lg:mt-6 lg:min-h-0 lg:fs-10" />
        </div>
      </Reveal>
    </section>
  );
}

/* 4. Signature specialties: five cards */
function SpecialtyCard({ card }: { card: Specialty }) {
  return (
    <Link
      href={card.link.href}
      className="lift group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-bronze/[0.18] bg-cream-card shadow-[var(--shadow-card)]"
    >
      <div className="relative h-150 shrink-0 overflow-hidden md:h-130 lg:h-77">
        {card.image ? (
          <Image src={card.image} alt={card.alt} fill quality={75} sizes="(min-width: 1024px) 18vw, (min-width: 768px) 33vw, 80vw" className="zoom object-cover" />
        ) : (
          // Fallback for a card without a photo: soft ivory with the bronze leaf.
          <div className="zoom absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_40%,#fbf7f0_0%,#efe4d4_100%)]">
            <LogoMark className="size-54 opacity-80 lg:size-34" />
          </div>
        )}
        {card.badge && (
          <span className="absolute left-10 top-10 rounded-full bg-bronze px-9 py-3 fs-11 font-medium uppercase tracking-[0.18em] text-white lg:left-8 lg:top-8 lg:px-7 lg:py-2 lg:fs-7">
            {card.badge}
          </span>
        )}
      </div>
      <div className="frost relative -mt-12 flex flex-1 flex-col items-center rounded-t-[12px] px-16 pb-16 pt-16 text-center lg:rounded-t-[10px] lg:px-8 lg:pb-9 lg:pt-9">
        <h3 className="font-serif fs-22 font-bold leading-[1.05] text-ink lg:fs-15 lg:leading-[0.96]">{card.title}</h3>
        <span aria-hidden="true" className="mt-8 block h-px w-28 shrink-0 bg-bronze/70 lg:mt-5" />
        <p className="mt-8 fs-15 leading-[1.4] text-body lg:mt-5 lg:fs-9.5 lg:leading-[1.3]">{card.text}</p>
        <span className="mt-auto inline-flex items-center gap-[0.4em] pt-12 fs-15 font-medium text-ink lg:pt-5 lg:fs-9.5">
          {card.link.label} <span className="arrow" aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

export function Specialties() {
  return (
    <section aria-labelledby="spec-title" className="bg-ivory pb-48 pt-40 lg:h-218 lg:p-0">
      <div className="frame lg:h-full lg:border-t lg:border-bronze/15">
        <h2 id="spec-title" className="eyebrow flex items-center justify-center gap-12 px-20 fs-12 text-ink lg:h-29 lg:pt-1 lg:fs-9">
          <span aria-hidden="true" className="h-px w-16 bg-ink/70 lg:w-14" />
          {specialties.eyebrow}
          <span aria-hidden="true" className="h-px w-16 bg-ink/70 lg:w-14" />
        </h2>
        <Reveal stagger className="no-scrollbar mt-20 flex snap-x snap-mandatory scroll-px-20 gap-14 overflow-x-auto px-20 pb-12 pt-4 md:grid md:grid-cols-6 md:gap-16 md:overflow-visible md:px-40 lg:mx-38 lg:mt-1 lg:grid-cols-5 lg:px-0 lg:pb-0 lg:pt-0">
          {specialties.cards.map((c, i) => (
            <div
              key={c.title}
              className={`w-[78%] shrink-0 snap-start md:w-auto md:col-span-2 ${i === 3 ? "md:col-start-2" : ""} lg:col-span-1 lg:col-start-auto lg:h-169`}
            >
              <SpecialtyCard card={c} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* 5. Laser hair removal band */
export function LaserBand() {
  return (
    <section aria-labelledby="laser-title" className="overflow-hidden bg-forest lg:h-225">
      <div className="frame flex flex-col lg:block lg:h-full">
        <Reveal className="wipe relative h-[clamp(240px,60vw,420px)] overflow-hidden lg:absolute lg:inset-y-0 lg:left-520 lg:right-0 lg:h-auto">
          <Image src={laser.image} alt={laser.alt} fill quality={75} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-left" />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-forest)_0%,rgb(56_70_56/0.55)_14%,rgb(56_70_56/0)_38%)] lg:block"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-forest)_0%,rgb(56_70_56/0)_35%)] lg:hidden" />
        </Reveal>
        <Reveal className="relative px-20 pb-48 pt-12 md:px-40 lg:absolute lg:left-49 lg:top-21 lg:p-0">
          <h2 id="laser-title" className="font-serif fs-34 font-semibold leading-[1] text-sand-ivory lg:fs-30 lg:leading-[0.99]">
            {laser.title[0]} <br className="hidden lg:block" />
            {laser.title[1]}
          </h2>
          <p className="mt-14 max-w-560 fs-16 leading-[1.55] text-ivory/90 lg:mt-12 lg:max-w-380 lg:fs-11.5 lg:leading-[1.4]">{laser.text}</p>
          <ul className="mt-22 grid grid-cols-2 gap-10 md:grid-cols-4 lg:mt-13 lg:flex lg:gap-10">
            {laser.chips.map((c) => (
              <li
                key={c.icon}
                className="flex min-h-60 items-center gap-10 rounded-[10px] border border-white/[0.18] bg-white/[0.06] px-12 py-10 text-ivory lg:backdrop-blur-[8px] lg:h-45 lg:min-h-0 lg:w-auto lg:gap-9 lg:px-13 lg:py-0 lg:pr-16"
              >
                <Icon name={c.icon} className="size-24 shrink-0 text-sand-ivory/90 lg:size-19" />
                <span className="fs-14 leading-[1.2] lg:fs-9.5">
                  {c.label[0]}
                  <br />
                  {c.label[1]}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-22 flex flex-col gap-12 sm:flex-row sm:items-center lg:mt-14 lg:gap-18">
            <Link href={laser.button.href} className="btn btn-sand h-48 px-22 fs-15 lg:h-25 lg:px-16 lg:fs-9.5">
              {laser.button.label} <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <p className="fs-14 text-ivory/80 lg:fs-9">{laser.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* 6. Injectables and skin boosters */
export function Injectables() {
  return (
    <section aria-labelledby="inj-title" className="bg-ivory py-48 lg:h-162 lg:py-0">
      <div className="frame flex flex-col gap-28 px-20 md:px-40 lg:block lg:h-full lg:px-0">
        <Reveal className="lg:absolute lg:left-52 lg:top-24 lg:w-262">
          <h2 id="inj-title" className="font-serif fs-34 font-semibold leading-[1] text-ink lg:fs-25.5 lg:leading-[1]">
            {injectables.title[0]}
            <br />
            {injectables.title[1]}
          </h2>
          <p className="mt-14 max-w-560 fs-16 leading-[1.55] text-body lg:mt-9 lg:fs-10.5 lg:leading-[1.38]">{injectables.text}</p>
          <Link href={injectables.button.href} className="btn btn-outline mt-18 h-48 px-22 fs-15 lg:mt-10 lg:h-20 lg:px-11 lg:fs-9.5">
            {injectables.button.label} <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </Reveal>
        <Reveal stagger className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:absolute lg:left-332 lg:right-49 lg:top-13 lg:gap-x-11 lg:gap-y-9">
          {injectables.tiles.map((t) => (
            <Link
              key={t.label}
              href={t.href}
              className="lift lift-sm group relative block h-120 overflow-hidden rounded-[10px] border border-bronze/15 bg-cream-card shadow-[0_6px_18px_rgb(56_70_56/0.06)] md:h-110 lg:h-64"
            >
              <Image src={t.image} alt={t.alt} fill quality={75} sizes="(min-width: 1024px) 15vw, (min-width: 768px) 25vw, 50vw" style={{ objectPosition: t.pos }} className="zoom object-cover" />
              <span className="frost absolute inset-x-0 bottom-0 grid min-h-36 place-items-center px-6 py-4 text-center fs-13 font-medium leading-[1.15] text-ink lg:min-h-20 lg:py-3 lg:fs-8.5">
                {t.label}
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* 7. Care that goes beyond expectations */
export function Care() {
  return (
    <section aria-labelledby="care-title" className="bg-cream-panel py-48 lg:h-82 lg:py-0">
      <Reveal className="frame px-20 md:px-40 lg:h-full lg:px-0">
        <h2 id="care-title" className="text-center font-serif fs-30 font-semibold leading-[1.05] text-ink lg:absolute lg:left-100 lg:top-12 lg:w-664 lg:fs-23.5">
          {care.title}
        </h2>
        <ul className="mt-28 grid grid-cols-2 gap-x-14 gap-y-24 lg:absolute lg:left-100 lg:top-46 lg:mt-0 lg:flex lg:w-708">
          {care.features.map((f, i) => (
            <li key={f.title} className={`flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-10 lg:flex-1 lg:justify-center lg:gap-11 ${i > 0 ? "lg:border-l lg:border-bronze/25" : ""}`}>
              <Icon name={f.icon} className="size-28 shrink-0 text-ink lg:size-20" />
              <span>
                <span className="block fs-15 font-medium leading-[1.2] text-ink lg:fs-8.5">{f.title}</span>
                <span className="mt-2 block fs-14 leading-[1.3] text-muted lg:mt-1 lg:fs-7">{f.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-28 flex justify-center lg:absolute lg:left-850 lg:top-28 lg:mt-0">
          <Link href={care.button.href} className="btn btn-dark h-48 px-24 fs-15 lg:h-26 lg:w-132 lg:px-0 lg:fs-9.5">
            {care.button.label} <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* 8. Gallery strip */
export function Gallery() {
  return (
    <section aria-label="Our clinic and team" className="bg-ivory py-8 lg:h-106 lg:py-0 lg:pt-5">
      <Reveal stagger className="frame">
        <ul className="no-scrollbar flex snap-x snap-mandatory scroll-px-20 gap-8 overflow-x-auto px-20 md:scroll-px-40 md:px-40 lg:gap-0 lg:overflow-visible lg:px-8">
          {gallery.map((g, i) => {
            const style = { "--w": g.width } as React.CSSProperties;
            const gap = i === 0 ? "" : g.kind === "card" || gallery[i - 1].kind === "card" ? "lg:ml-7" : "lg:ml-2";
            return (
              <li
                key={i}
                style={style}
                className={`h-200 shrink-0 snap-start md:h-180 lg:h-93 lg:w-[calc(var(--spacing)*var(--w))] ${gap} ${
                  g.kind === "card" ? "w-220 md:w-210" : "w-[calc(var(--w)*1.55px)]"
                }`}
              >
                {g.kind === "image" ? (
                  <div className="relative h-full overflow-hidden rounded-[6px]">
                    <Image src={g.image} alt={g.alt} fill quality={75} sizes="(min-width: 1024px) 15vw, 240px" className="object-cover" />
                  </div>
                ) : (
                  <Link
                    href={g.link.href}
                    className="lift lift-sm group flex h-full flex-col rounded-[10px] border border-bronze/[0.18] bg-cream-card/80 px-18 py-16 shadow-[var(--shadow-card)] lg:rounded-[6px] lg:px-14 lg:py-10"
                  >
                    <h3 className="font-serif fs-24 font-semibold leading-[1] text-ink lg:fs-18.5 lg:leading-[0.92]">
                      {g.title[0]}
                      <br />
                      {g.title[1]}
                    </h3>
                    <p className="mt-10 fs-14 leading-[1.35] text-body lg:mt-7 lg:fs-8 lg:leading-[1.4]">{g.text}</p>
                    <span className="mt-auto inline-flex items-center gap-[0.4em] fs-14 font-medium text-ink lg:fs-8.5">
                      {g.link.label} <span className="arrow" aria-hidden="true">→</span>
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

/* 9. Final call to action */
export function FinalCta({ content = cta }: { content?: { image: string; title: string; text: string; button: { label: string; href: string } } }) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-forest lg:h-62">
      <div className="frame lg:h-full">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[70%] lg:left-660 lg:w-auto">
          <Image src={content.image} alt="" fill quality={75} sizes="(min-width: 1024px) 36vw, 70vw" className="object-cover object-left opacity-60 lg:opacity-100" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-forest)_0%,rgb(56_70_56/0.4)_30%,rgb(56_70_56/0)_60%)]" />
        </div>
        <Reveal className="relative flex flex-col gap-18 px-20 py-44 md:px-40 lg:h-full lg:flex-row lg:items-center lg:gap-0 lg:px-0 lg:py-0">
          <div className="lg:ml-49 lg:w-447">
            <h2 id="cta-title" className="font-serif fs-30 font-semibold leading-[1.05] text-ivory lg:fs-24.5 lg:leading-[1]">
              {content.title}
            </h2>
            <p className="mt-8 fs-16 leading-[1.5] text-ivory/90 lg:mt-5 lg:fs-10.5 lg:leading-[1.3]">{content.text}</p>
          </div>
          <Link href={content.button.href} className="btn btn-sand h-48 self-start px-24 fs-15 lg:h-27 lg:self-center lg:px-17 lg:fs-10">
            {content.button.label} <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
