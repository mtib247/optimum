"use client";

import { useState } from "react";

type Props = {
  whatsappHref: string;
  treatments: string[];
  times: string[];
  submit: string;
  privacy: string;
};

type Errors = Partial<Record<"name" | "phone" | "treatment", string>>;

const field =
  "mt-6 block w-full rounded-[10px] border border-bronze/30 bg-white/70 px-14 fs-16 text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted/70 focus:border-forest focus:ring-2 focus:ring-forest/15 aria-[invalid=true]:border-[#a33a2b] h-48 lg:mt-4 lg:h-32 lg:rounded-[7px] lg:px-10 lg:fs-11";
const label = "block fs-15 font-medium text-ink lg:fs-10";

// Builds a WhatsApp message to the clinic with the patient's details. Nothing is stored on a server.
export default function BookingForm({ whatsappHref, treatments, times, submit, privacy }: Props) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const next: Errors = {};
    if (!v("name")) next.name = "Please enter your name.";
    if (!/^[+\d][\d\s-]{7,}$/.test(v("phone"))) next.phone = "Please enter a phone number we can call or WhatsApp.";
    if (!v("treatment")) next.treatment = "Please choose what you would like help with.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    const lines = [
      "Hello Optimum Derma Clinics, I would like to book an appointment.",
      `Name: ${v("name")}`,
      `Phone: ${v("phone")}`,
      `Interested in: ${v("treatment")}`,
      v("date") && `Preferred date: ${v("date")}`,
      v("time") && `Preferred time: ${v("time")}`,
      v("message") && `Note: ${v("message")}`,
    ].filter(Boolean);
    window.open(`${whatsappHref}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-6 fs-14 text-[#a33a2b] lg:mt-4 lg:fs-9">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-18 sm:grid-cols-2 lg:gap-14">
      <div className="sm:col-span-2">
        <label htmlFor="name" className={label}>
          Full name
        </label>
        <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="phone" className={label}>
          Phone or WhatsApp number
        </label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+880" className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="treatment" className={label}>
          What would you like help with?
        </label>
        <select id="treatment" name="treatment" defaultValue="" className={field} aria-invalid={!!errors.treatment} aria-describedby={errors.treatment ? "treatment-error" : undefined}>
          <option value="" disabled>
            Choose one
          </option>
          {treatments.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {err("treatment")}
      </div>
      <div>
        <label htmlFor="date" className={label}>
          Preferred date <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="date" name="date" type="date" className={field} />
      </div>
      <div>
        <label htmlFor="time" className={label}>
          Preferred time <span className="font-normal text-muted">(optional)</span>
        </label>
        <select id="time" name="time" defaultValue="" className={field}>
          <option value="">Any time</option>
          {times.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>
          Anything we should know? <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={4} className={`${field} h-auto py-10 lg:h-auto lg:py-7`} />
      </div>
      <div className="flex flex-col gap-10 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="fs-14 text-muted lg:fs-9">{privacy}</p>
        <button type="submit" className="btn btn-dark h-52 px-26 fs-16 lg:h-32 lg:px-20 lg:fs-11">
          {submit} <span className="arrow" aria-hidden="true">→</span>
        </button>
      </div>
      <p role="status" className="fs-15 text-forest sm:col-span-2 lg:fs-10">
        {sent ? "WhatsApp opened with your details. Press send in WhatsApp to complete your request." : ""}
      </p>
    </form>
  );
}
