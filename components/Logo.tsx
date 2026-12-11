// Logo rebuilt from reference/logo-reference.png: a thin bronze ring with a leaf, then the wordmark.
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="18.2" fill="none" stroke="var(--color-bronze)" strokeWidth="1.6" />
      {/* leaf: a slim almond leaning right, with a centre vein running into a short stem */}
      <path d="M22.6 8.6c-5.6 3.4-8 9.4-6.2 15.6.5 1.7 1.4 3.2 2.4 4.4 4.6-3.4 6.8-8.6 5.8-14.2-.4-2.2-1.1-4.1-2-5.8z" fill="var(--color-bronze)" />
      <path d="M22.4 10.4c-1.4 5.2-2.4 11-3.4 18.4" fill="none" stroke="var(--color-ivory)" strokeWidth="0.7" strokeLinecap="round" />
      <path d="M19 28.4c-.6 1.6-1.4 2.6-2.2 3.4" fill="none" stroke="var(--color-bronze)" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ className = "", tagline = true }: { className?: string; tagline?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-[0.32em] text-ink ${className}`}>
      <LogoMark className="h-[2.35em] w-[2.35em] shrink-0" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="font-serif text-[1.22em] font-semibold tracking-[0.11em]">OPTIMUM</span>
        <span className="mt-[0.18em] font-serif text-[0.74em] font-semibold tracking-[0.12em]">DERMA CLINICS</span>
        {tagline && <span className="mt-[0.45em] whitespace-nowrap text-[0.4em] tracking-[0.02em] text-body">Laser • Aesthetics • Dermatology</span>}
      </span>
    </span>
  );
}
