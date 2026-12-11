import Link from "next/link";
import { cacheLife } from "next/cache";
import { Suspense } from "react";
import Logo from "./Logo";
import Icon from "./Icon";
import { footer, site } from "@/content/site";

// Current year, cached for a day so the page stays static.
async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  const contacts = [
    { icon: "pin", label: site.address, href: undefined },
    { icon: "phone", label: site.phone, href: site.phoneHref },
    { icon: "mail", label: site.email, href: `mailto:${site.email}` },
  ];
  return (
    <footer className="bg-footer-bg">
      <div className="frame px-20 md:px-40 lg:px-0">
        <div className="flex flex-col gap-28 py-40 lg:h-63 lg:flex-row lg:items-center lg:gap-0 lg:py-0 lg:pt-1">
          <Link href="/" className="fs-14 shrink-0 self-start rounded-md lg:ml-49 lg:self-auto lg:fs-13">
            <Logo />
          </Link>

          <nav aria-label="Footer" className="lg:ml-40 lg:shrink-0">
            <ul className="grid grid-cols-2 gap-x-20 sm:flex sm:flex-wrap lg:flex-nowrap lg:gap-x-13">
              {footer.links.map((l, i) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className={`flex min-h-44 items-center whitespace-nowrap fs-15 text-ink underline-offset-4 hover:underline lg:min-h-0 lg:fs-8 ${
                      i === 0 ? "lg:underline lg:decoration-bronze/60" : ""
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <span aria-hidden="true" className="hidden h-22 w-px bg-ink/40 lg:ml-20 lg:block" />

          <ul className="flex flex-col gap-6 lg:ml-20 lg:flex-row lg:gap-18">
            {contacts.map((c) => (
              <li key={c.icon} className="flex min-h-44 items-center gap-10 whitespace-nowrap fs-15 text-ink lg:min-h-0 lg:gap-6 lg:fs-8">
                <Icon name={c.icon} className="size-18 shrink-0 lg:size-11" />
                {c.href ? (
                  <a href={c.href} className="hover:underline">
                    {c.label}
                  </a>
                ) : (
                  <span>{c.label}</span>
                )}
              </li>
            ))}
          </ul>

          <ul className="flex gap-8 lg:ml-auto lg:mr-48 lg:gap-6">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={`${s.label} (opens in a new tab)`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-44 place-items-center rounded-full text-ink transition-colors hover:text-bronze-ink lg:size-22"
                >
                  <Icon name={s.icon} className="size-22 lg:size-13" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-10 border-t border-ink/15 py-20 pb-96 sm:flex-row sm:items-center sm:justify-between lg:mx-0 lg:h-43 lg:py-0 lg:pb-0">
          <p className="fs-14 text-body lg:ml-49 lg:fs-7.5">
            ©{" "}
            <Suspense fallback={null}>
              <Year />
            </Suspense>{" "}
            {footer.rights}
          </p>
          <ul className="flex items-center gap-10 fs-14 text-body lg:mr-49 lg:gap-8 lg:fs-7.5">
            {footer.legal.map((l, i) => (
              <li key={l.label} className="flex items-center gap-10 lg:gap-8">
                {i > 0 && <span aria-hidden="true">|</span>}
                <Link href={l.href} className="flex min-h-44 items-center hover:underline lg:min-h-0">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="fixed bottom-16 right-16 z-40 grid size-56 place-items-center rounded-full bg-[#2f8a4e] text-white shadow-[0_8px_24px_rgb(33_32_29/0.25)] transition-transform duration-200 ease-[var(--ease-out)] hover:scale-105 active:scale-95 lg:bottom-10 lg:right-11 lg:size-37"
    >
      <span aria-hidden="true" className="absolute inset-0 rounded-full ring-2 ring-white/80 ring-inset" />
      <Icon name="whatsapp" className="size-30 lg:size-21" />
    </a>
  );
}
