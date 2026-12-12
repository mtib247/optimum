// Thin line icons in the mockup's style. Stroke uses currentColor.
import type { SVGProps } from "react";

const paths: Record<string, React.ReactNode> = {
  diamond: (
    <>
      <path d="M6 4h12l3.5 5L12 20.5 2.5 9z" />
      <path d="M2.5 9h19M9 4l-2 5 5 11.5L17 9l-2-5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.8 4.5 5.6v5.6c0 4.6 3.2 8.4 7.5 10 4.3-1.6 7.5-5.4 7.5-10V5.6z" />
      <path d="m8.6 11.9 2.4 2.4 4.4-4.6" />
    </>
  ),
  people: (
    <>
      <circle cx="12" cy="7.6" r="3" />
      <path d="M6.2 19.5c.4-3.5 2.8-5.6 5.8-5.6s5.4 2.1 5.8 5.6" />
      <circle cx="5.4" cy="9.4" r="2.2" />
      <path d="M1.8 18c.3-2.6 1.6-4.1 3.8-4.4" />
      <circle cx="18.6" cy="9.4" r="2.2" />
      <path d="M22.2 18c-.3-2.6-1.6-4.1-3.8-4.4" />
    </>
  ),
  settings: (
    <>
      <circle cx="8" cy="8" r="2.6" />
      <circle cx="16.4" cy="9.6" r="2" />
      <circle cx="10.4" cy="16.4" r="3" />
      <path d="M10.4 9.6 10 13.4M10.4 8.6l4 .6M13.2 15l2-3.6" />
      <path d="M4 4.5 5.5 6M19.5 19.5 18 18M3.5 13h1.8M18.8 4.5l-1 1.6" />
    </>
  ),
  areas: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.5c-1.6 2-2.2 3.6-2.2 5.2 0 2.6 1.2 4.6 2.2 5.8 1-1.2 2.2-3.2 2.2-5.8 0-1.6-.6-3.2-2.2-5.2z" />
      <path d="M6.4 9.5c1.6.4 2.8 1.2 3.4 2.4M17.6 9.5c-1.6.4-2.8 1.2-3.4 2.4" />
    </>
  ),
  doctor: (
    <>
      <circle cx="12" cy="7.5" r="3.6" />
      <path d="M4.5 20.5c.6-4.4 3.6-7 7.5-7s6.9 2.6 7.5 7" />
      <path d="M9.4 14.2 12 17l2.6-2.8" />
    </>
  ),
  plan: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="1.6" />
      <path d="M9 4V2.8h6V4M8.5 10h7M8.5 13.5h7M8.5 17h4" />
    </>
  ),
  tech: (
    <>
      <path d="M14.5 3.5 20.5 9.5 17.8 12.2 11.8 6.2z" />
      <path d="M13.2 10.8 7.8 16.2" />
      <path d="M7.8 16.2c-1.2 1.2-2.9 1.2-3.9.2s-1-2.6.2-3.8l2.5-2.5 3.7 3.7" />
      <path d="M3.2 20.8 5 19" />
    </>
  ),
  "plan-person": (
    <>
      <circle cx="12" cy="7.6" r="3.6" />
      <path d="M4.5 20.5c.6-4.4 3.6-7 7.5-7s6.9 2.6 7.5 7" />
    </>
  ),
  "doctor-team": (
    <>
      <circle cx="12" cy="7.2" r="3.4" />
      <path d="M5 20.5c.5-4.2 3.3-6.7 7-6.7s6.5 2.5 7 6.7" />
      <path d="M9.6 14.2v3.2a1.4 1.4 0 1 1-1.6 0M14.4 14.2v2.6" />
      <circle cx="14.4" cy="17.6" r="1" />
    </>
  ),
  heart: (
    <>
      <path d="M12 20.5s-8.5-5.2-8.5-11a4.6 4.6 0 0 1 8.5-2.5 4.6 4.6 0 0 1 8.5 2.5c0 5.8-8.5 11-8.5 11z" />
      <path d="M7.5 11.5h2.3l1.2-2.2 2 4.4 1.3-2.2h2.2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z" fill="currentColor" stroke="none" />
      <circle cx="12" cy="9.8" r="2.3" fill="var(--color-footer-bg)" stroke="none" />
    </>
  ),
  phone: (
    <path
      d="M6.6 3.5h2.6l1.4 4-2 1.5a11 11 0 0 0 6.4 6.4l1.5-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"
    />
  ),
  mail: (
    <>
      <rect x="2.8" y="5" width="18.4" height="14" rx="1.6" fill="currentColor" stroke="none" />
      <path d="m3.5 6.2 8.5 6.6 8.5-6.6" stroke="var(--color-footer-bg)" />
    </>
  ),
  chevronLeft: <path d="m14.5 6-6 6 6 6" />,
  chevronRight: <path d="m9.5 6 6 6-6 6" />,
  chevronDown: <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />,
  arrowUp: <path d="M12 19V5m-6 6 6-6 6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  facebook: (
    <path
      d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5H17V4.3a20 20 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H8.2v3h2.6V21z"
      fill="currentColor"
      stroke="none"
    />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.6" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="3.9" strokeWidth="1.9" />
      <circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  youtube: (
    <>
      <path
        d="M21.6 7.6a2.6 2.6 0 0 0-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8C2 9.2 2 12 2 12s0 2.8.4 4.4a2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.4.4-4.4s0-2.8-.4-4.4z"
        fill="currentColor"
        stroke="none"
      />
      <path d="m10 15 5.2-3L10 9z" fill="var(--color-footer-bg)" stroke="none" />
    </>
  ),
  whatsapp: (
    <path
      d="M12 2.6a9.3 9.3 0 0 0-8 14.1L2.7 21.4l4.8-1.3A9.3 9.3 0 1 0 12 2.6zm0 17a7.7 7.7 0 0 1-3.9-1.1l-.3-.2-2.8.8.8-2.8-.2-.3A7.7 7.7 0 1 1 12 19.6zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.8 2.3 1 2.5.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3z"
      fill="currentColor"
      stroke="none"
    />
  ),
};

export type IconName = keyof typeof paths;

export default function Icon({ name, ...props }: { name: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
