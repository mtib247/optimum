"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";
import type { NavItem } from "@/content/site";

type Props = { items: NavItem[]; book: { label: string; href: string } };

export default function Header({ items, book }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null); // desktop dropdown
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  // Transparent only over the homepage hero; solid ivory on inner pages.
  const solid = pathname !== "/" || scrolled || mobile;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? "border-bronze/20 bg-[rgb(247_242_234/0.85)] backdrop-blur-[12px]"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="frame flex h-64 items-center justify-between px-20 lg:h-64 lg:px-0">
        <Link href="/" className="fs-12 shrink-0 rounded-md sm:fs-14 lg:ml-49 lg:fs-16">
          <Logo />
        </Link>

        {/* Desktop menu */}
        <nav aria-label="Main" className="hidden lg:absolute lg:left-500 lg:block">
          <ul className="flex items-center gap-24">
            {items.map((item) =>
              item.children ? (
                <Dropdown key={item.label} item={item} open={open === item.label} setOpen={setOpen} pathname={pathname} />
              ) : (
                <li key={item.label}>
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="nav-link fs-10.5 font-medium text-ink">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-8">
          <Link href={book.href} className="btn btn-dark h-40 px-16 fs-14 lg:mr-34 lg:h-30 lg:px-17 lg:fs-10.5">
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">{book.label}</span> <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            className="grid size-44 place-items-center rounded-full text-ink lg:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            onClick={() => setMobile((v) => !v)}
          >
            <Icon name={mobile ? "close" : "menu"} className="size-24" />
          </button>
        </div>
      </div>

      <style>{`
        .nav-link { position: relative; display: inline-flex; align-items: center; gap: 3px; padding: 6px 0; }
        .nav-link::after { content: ""; position: absolute; left: 0; right: 0; bottom: 2px; height: 1px; background: var(--color-bronze);
          transform: scaleX(0); transform-origin: left; transition: transform 250ms var(--ease-out); }
        @media (hover: hover) and (pointer: fine) { .nav-link:hover::after { transform: scaleX(1); } }
        .nav-link[aria-expanded="true"]::after, .nav-link[aria-current="page"]::after, .nav-link[data-active="true"]::after { transform: scaleX(1); }
      `}</style>
    </header>
    {/* Outside the header: its backdrop-filter would trap this fixed panel inside the 64px bar. */}
    <MobileMenu open={mobile} items={items} book={book} close={() => setMobile(false)} />
    </>
  );
}

function Dropdown({
  item,
  open,
  setOpen,
  pathname,
}: {
  item: NavItem;
  open: boolean;
  setOpen: (v: string | null) => void;
  pathname: string;
}) {
  const active = item.children!.some((c) => pathname === c.href);
  const id = useId();
  const ref = useRef<HTMLLIElement>(null);
  const timer = useRef<number | undefined>(undefined);

  // Close when focus or a click leaves the menu.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, setOpen]);

  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    setOpen(item.label);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    timer.current = window.setTimeout(() => setOpen(null), 140);
  };

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={hoverOpen}
      onPointerLeave={hoverClose}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(null);
      }}
    >
      <button
        type="button"
        data-active={active}
        className="nav-link fs-10.5 font-medium text-ink"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(open ? null : item.label)}
      >
        {item.label}
        <Icon name="chevronDown" className={`size-10 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={id}
        className={`frost absolute left-1/2 top-full mt-8 w-250 origin-top -translate-x-1/2 rounded-[14px] border border-bronze/20 p-6 shadow-[var(--shadow-panel)] transition-[opacity,transform,visibility] duration-200 ease-[var(--ease-out)] ${
          open ? "visible scale-100 opacity-100" : "invisible scale-[0.97] opacity-0"
        }`}
      >
        <ul>
          {item.children!.map((c) => (
            <li key={c.href + c.label}>
              <Link
                href={c.href}
                className="block rounded-[10px] px-12 py-8 transition-colors duration-150 hover:bg-cream-panel/70 focus-visible:bg-cream-panel/70"
                onClick={() => setOpen(null)}
              >
                <span className="block fs-11 font-medium text-ink">{c.label}</span>
                <span className="mt-2 block fs-9.5 leading-[1.35] text-muted">{c.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MobileMenu({
  open,
  items,
  book,
  close,
}: {
  open: boolean;
  items: NavItem[];
  book: Props["book"];
  close: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div
      id="mobile-menu"
      className={`fixed inset-x-0 bottom-0 top-64 z-40 overflow-y-auto bg-ivory px-20 pb-40 pt-12 transition-[opacity,visibility] duration-250 lg:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
      inert={!open}
    >
      <nav aria-label="Mobile">
        <ul className="divide-y divide-bronze/15 border-y border-bronze/15">
          {items.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    className="flex min-h-56 w-full items-center justify-between font-serif fs-26 font-semibold text-ink"
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                  >
                    {item.label}
                    <Icon name="chevronDown" className={`size-20 transition-transform duration-200 ${expanded === item.label ? "rotate-180" : ""}`} />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ${expanded === item.label ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    inert={expanded !== item.label}
                  >
                    <ul className="overflow-hidden">
                      {item.children.map((c) => (
                        <li key={c.href + c.label}>
                          <Link href={c.href} onClick={close} className="flex min-h-44 flex-col justify-center py-6 pl-12">
                            <span className="fs-16 font-medium text-ink">{c.label}</span>
                            <span className="fs-14 text-muted">{c.description}</span>
                          </Link>
                        </li>
                      ))}
                      <li aria-hidden="true" className="h-10" />
                    </ul>
                  </div>
                </>
              ) : (
                <Link href={item.href} onClick={close} className="flex min-h-56 items-center font-serif fs-26 font-semibold text-ink">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <Link href={book.href} onClick={close} className="btn btn-dark mt-28 h-52 w-full fs-16">
        {book.label} <span className="arrow" aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
