"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "./Icons";

/** Front-end only: wire `onSubmit` to your ESP (Klaviyo, Mailchimp, Resend…) when ready. */
export default function Newsletter({ tone = "light", cta = "Join the circle" }: { tone?: "light" | "dark"; cta?: string }) {
  const id = useId();
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(true);
  };

  const dark = tone === "dark";

  if (done) {
    return (
      <p role="status" className={`flex items-center gap-3 text-[15px] ${dark ? "text-ivory" : "text-ink"}`}>
        <span className={`grid size-8 place-items-center rounded-full ${dark ? "bg-ivory text-ink" : "bg-ink text-ivory"}`}>
          <Check className="size-4" />
        </span>
        Welcome to the circle. We&rsquo;ll write when there&rsquo;s something worth slowing down for.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-[460px]">
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div
        className={`flex h-[54px] items-center rounded-full border pl-5 pr-1.5 transition-colors duration-200 focus-within:border-current ${
          dark ? "border-ivory/30 bg-ivory/5 text-ivory" : "border-ink/15 bg-white text-ink"
        }`}
      >
        <input
          id={id}
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className={`min-w-0 flex-1 bg-transparent text-[15px] outline-none ${dark ? "placeholder:text-ivory/55" : "placeholder:text-olive/80"}`}
        />
        <button type="submit" className={`btn h-[42px] shrink-0 px-5 text-[14px] ${dark ? "bg-ivory text-ink" : "bg-ink text-ivory"}`}>
          {cta}
          <span className="btn-arrow">
            <ArrowRight className="size-4" />
          </span>
        </button>
      </div>
    </form>
  );
}
