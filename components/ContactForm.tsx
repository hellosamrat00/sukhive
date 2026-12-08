"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "./Icons";

const INTERESTS = ["Early access", "Tea", "Yoga", "Botanicals", "Crystals", "Custom jewellery", "Experiences", "Partnership"];

const field =
  "peer w-full border-0 border-b border-ivory/20 bg-transparent pb-3 pt-6 text-[17px] text-ivory outline-none transition-colors placeholder:text-transparent focus:border-gold";
const floatLabel =
  "pointer-events-none absolute left-0 top-6 origin-left text-[15px] text-ivory/55 transition-all duration-300 ease-soft peer-focus:top-0 peer-focus:scale-[0.8] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-[0.8]";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [name, setName] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setName(String(data.name).trim().split(" ")[0]);
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-[520px] flex-col items-center justify-center rounded-[32px] bg-ivory/5 p-10 text-center ring-1 ring-ivory/10 backdrop-blur-md">
        <svg viewBox="0 0 96 96" className="success-check size-24" aria-hidden="true">
          <circle cx="48" cy="48" r="44" fill="none" stroke="#B89458" strokeWidth="3" pathLength="1" />
          <path d="M30 49l12 12 25-26" fill="none" stroke="#F7F4EE" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
        </svg>
        <h2 className="success-fade mt-8 font-serif text-[40px] font-light leading-[1.05]">Thank you{name ? `, ${name}` : ""}.</h2>
        <p className="success-fade mt-4 max-w-[34ch] text-[16px] leading-[1.7] text-ivory/75">
          Your details are with us. We&rsquo;ll be in touch before our first collection launches.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[32px] bg-ivory/5 p-6 ring-1 ring-ivory/10 backdrop-blur-md md:p-10" noValidate={false}>
      <div className="grid gap-8 md:grid-cols-2">
        <label className="relative block">
          <input name="name" required maxLength={100} autoComplete="name" placeholder="Name" className={field} />
          <span className={floatLabel}>Your name *</span>
        </label>
        <label className="relative block">
          <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="Email" className={field} />
          <span className={floatLabel}>Email *</span>
        </label>
        <label className="relative block">
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="Phone" className={field} />
          <span className={floatLabel}>Phone (optional)</span>
        </label>
        <label className="block">
          <span className="block text-[12px] text-ivory/55">I&rsquo;m interested in</span>
          <select name="interest" defaultValue={INTERESTS[0]} className="mt-1.5 w-full border-0 border-b border-ivory/20 bg-transparent pb-3 pt-1.5 text-[17px] text-ivory outline-none focus:border-gold">
            {INTERESTS.map((i) => (
              <option key={i} className="bg-ink">
                {i}
              </option>
            ))}
          </select>
        </label>
        <label className="relative block md:col-span-2">
          <textarea name="message" rows={4} maxLength={4000} placeholder="Message" className={`${field} resize-none`} />
          <span className={floatLabel}>Message (optional)</span>
        </label>
        {/* Honeypot for bots: hidden from people and screen readers */}
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>

      <div className="mt-10 flex flex-col-reverse items-start justify-between gap-5 sm:flex-row sm:items-center">
        <p className="text-[13px] text-ivory/50">We only use your details to contact you about Sukhive.</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn group h-[56px] bg-ivory pl-7 pr-2 text-[15px] text-ink hover:bg-white disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send"}
          <span className="grid size-11 place-items-center rounded-full bg-ink text-ivory transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight className="size-4" />
          </span>
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-5 text-[14px] text-[#E3A98F]">
          {error}
        </p>
      )}
    </form>
  );
}
