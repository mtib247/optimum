"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Icon from "../Icon";
import type { Slide } from "@/content/home";

type Props = {
  slides: Slide[];
  trust: readonly { icon: string; label: readonly [string, string] }[];
};

const INTERVAL = 6000;

export default function HeroSlider({ slides, trust }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  // Slides 2 and 3 load after the page has loaded, so the first photo gets the bandwidth.
  const [rest, setRest] = useState(false);

  useEffect(() => {
    const on = () => setRest(true);
    if (document.readyState === "complete") {
      const t = window.setTimeout(on, 0);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", on, { once: true });
    return () => window.removeEventListener("load", on);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const go = useCallback((n: number) => {
    setRest(true);
    setIndex((n + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, paused, reduced, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative overflow-hidden bg-ivory lg:h-380"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div className="frame lg:h-full">
        {/* Picture: on top on phones and tablets; right ~60% on desktop, fading into ivory on the left. */}
        <div className="relative h-[clamp(300px,78vw,520px)] overflow-hidden lg:absolute lg:bottom-0 lg:top-22 lg:left-430 lg:right-0 lg:h-auto">
          <div className="hero-settle absolute inset-0">
          {slides.map((s, i) => (i > 0 && !rest ? null : (
            <Image
              key={i}
              src={s.image}
              alt={i === index ? s.alt : ""}
              fill
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : "low"}
              quality={75}
              sizes="(min-width: 1024px) 60vw, 100vw"
              data-active={i === index}
              style={{ objectPosition: s.pos }}
              className={`hero-img object-cover ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          )))}
          </div>
          {/* fades: left edge into ivory on desktop, bottom edge into ivory on small screens */}
          <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-ivory)_0%,rgb(247_242_234/0.85)_9%,rgb(247_242_234/0.35)_22%,rgb(247_242_234/0)_36%)] lg:block" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-ivory)_0%,rgb(247_242_234/0)_28%)] lg:hidden" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-90 bg-[linear-gradient(180deg,rgb(247_242_234/0.55),rgb(247_242_234/0))] lg:h-30 lg:bg-[linear-gradient(180deg,var(--color-ivory),rgb(247_242_234/0))]" />

          {/* Arrows */}
          <ArrowButton side="left" onClick={() => go(index - 1)} />
          <ArrowButton side="right" onClick={() => go(index + 1)} />
        </div>

        {/* Text: all slides share one grid cell so the height never jumps. */}
        <div className="relative px-20 pb-32 pt-8 md:px-40 lg:absolute lg:left-55 lg:top-89 lg:w-400 lg:p-0">
          <div className="grid">
            {slides.map((s, i) => {
              const active = i === index;
              return (
                <div
                  key={i}
                  className={`hero-enter col-start-1 row-start-1 transition-[opacity,transform,visibility] duration-700 ease-[var(--ease-out)] ${
                    active ? "visible translate-y-0 opacity-100" : "invisible translate-y-6 opacity-0"
                  }`}
                  aria-hidden={!active}
                  inert={!active}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${slides.length}`}
                >
                  <p className="eyebrow fs-12 lg:fs-9">{s.eyebrow}</p>
                  <span aria-hidden="true" className="mt-8 block h-px w-86 bg-bronze/60 lg:mt-7" />
                  <SlideTitle active={active} title={s.title} />
                  <p className="mt-18 max-w-560 fs-16 leading-[1.5] text-body lg:mt-15 lg:max-w-330 lg:fs-12.5 lg:leading-[1.38]">{s.text}</p>
                  <div className="mt-24 flex flex-col gap-12 sm:flex-row lg:mt-14 lg:gap-15">
                    <Link href={s.primary.href} className="btn btn-dark h-48 px-22 fs-15 lg:h-28 lg:px-18 lg:fs-10.5">
                      {s.primary.label} <span className="arrow" aria-hidden="true">→</span>
                    </Link>
                    <Link href={s.secondary.href} className="btn btn-outline h-48 px-22 fs-15 lg:h-28 lg:px-18 lg:fs-10.5">
                      {s.secondary.label}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Trust row: same on every slide */}
          <ul className="hero-late mt-28 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-0 lg:mt-22 lg:flex lg:items-center">
            {trust.map((t, i) => (
              <li
                key={t.icon}
                className={`flex items-center gap-10 text-ink lg:gap-9 ${i > 0 ? "sm:border-l sm:border-bronze/35 sm:pl-14 lg:ml-14 lg:pl-14" : ""}`}
              >
                <Icon name={t.icon} className="size-22 shrink-0 text-ink lg:size-19" />
                <span className="fs-14 leading-[1.2] lg:fs-9.5">
                  {t.label[0]}
                  <br className="hidden sm:block" /> <span className="sm:hidden"> </span>
                  {t.label[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Dots */}
        <div className="absolute left-1/2 top-[calc(clamp(300px,78vw,520px)-40px)] flex -translate-x-1/2 lg:left-536 lg:top-350 lg:translate-x-0">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === index}
              className="group grid size-32 place-items-center lg:size-19"
            >
              {/* Active dot stretches into a bar that fills while the slide plays. */}
              <span
                className={`relative block h-8 overflow-hidden rounded-full border transition-[width,background-color,border-color] duration-300 ease-[var(--ease-out)] lg:h-6 ${
                  i === index ? "w-26 border-ink/60 bg-ink/15 lg:w-18" : "w-8 border-ink/40 bg-ink/15 group-hover:bg-ink/35 lg:w-6"
                }`}
              >
                {i === index && (
                  <span
                    key={`${index}-${paused}`}
                    className={`absolute inset-0 bg-ink/70 ${paused || reduced ? "" : "dot-fill"}`}
                    style={{ animationDuration: `${INTERVAL}ms` }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// Only the visible slide's title is the page's h1. A long line (slide 2) steps down
// on desktop so it stays on one line, clear of the photograph.
function SlideTitle({ active, title }: { active: boolean; title: readonly [string, string] }) {
  const Tag = active ? "h1" : "p";
  const long = Math.max(title[0].length, title[1].length) > 16;
  return (
    <Tag
      className={`mt-14 font-serif fs-42 font-semibold leading-[0.95] tracking-[-0.005em] text-ink md:fs-52 lg:mt-2 lg:whitespace-nowrap lg:leading-[0.875] ${
        long ? "lg:fs-44 lg:pt-12" : "lg:fs-56"
      }`}
    >
      {title[0]}
      <br />
      {title[1]}
    </Tag>
  );
}

function ArrowButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous slide" : "Next slide"}
      className={`absolute top-1/2 z-10 grid size-44 -translate-y-1/2 place-items-center rounded-full bg-[rgb(120_116_108/0.32)] text-white lg:backdrop-blur-[2px] transition-[background-color,transform] duration-200 hover:bg-[rgb(90_86_78/0.5)] active:scale-95 lg:size-24 ${
        side === "left" ? "left-12 lg:-left-418" : "right-12 lg:right-14"
      }`}
    >
      <Icon name={side === "left" ? "chevronLeft" : "chevronRight"} className="size-20 lg:size-14" strokeWidth={1.8} />
    </button>
  );
}
