"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

/** Round button in the bottom-right corner. Appears after one screen of scrolling and glides back to the top. */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-16 right-16 z-30 grid size-52 place-items-center rounded-full border border-sand/30 bg-forest text-sand-ivory shadow-[0_8px_24px_rgb(33_32_29/0.25)] transition-[opacity,transform,visibility] duration-250 ease-[var(--ease-out)] active:scale-95 lg:bottom-10 lg:right-11 lg:size-34 ${
        show ? "visible translate-y-0 opacity-100" : "invisible translate-y-8 opacity-0"
      } [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-2`}
    >
      <Icon name="arrowUp" className="size-22 lg:size-15" />
    </button>
  );
}
