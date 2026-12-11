"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Short fade-and-rise when a block first enters the viewport (CSS in globals.css: [data-reveal]).
// Content is visible without JavaScript. Blocks already on screen at load never animate.
// No layout reads: the observer's first report says whether the block starts on screen.
export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let first = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          if (entry.isIntersecting) io.disconnect();
          else el.dataset.reveal = "wait";
          return;
        }
        if (entry.isIntersecting) {
          el.dataset.reveal = "in";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
