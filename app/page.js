"use client";

import { useState } from "react";

const verticals = [
  { name: "Chai", tone: "red" },
  { name: "Yoga", tone: "blue" },
  { name: "Botanicals", tone: "red" },
  { name: "Crystals", tone: "blue" },
  { name: "Custom jewellery", tone: "red" },
];

function Mark() {
  return (
    <svg
      className="mark"
      viewBox="0 0 400 500"
      role="img"
      aria-label="Sukhive mark: an S formed from a blue and a red flame"
    >
      <defs>
        <linearGradient id="blueFill" x1="60" y1="0" x2="230" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1e8fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#1e8fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="redFill" x1="340" y1="0" x2="170" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff2a1f" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff2a1f" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sLine" x1="150" y1="170" x2="250" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1e8fff" />
          <stop offset="0.5" stopColor="#c1466f" />
          <stop offset="1" stopColor="#ff2a1f" />
        </linearGradient>
        <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" result="b1" />
          <feGaussianBlur stdDeviation="16" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      <g transform="rotate(-12 200 250)">
        {/* inner body of each flame */}
        <path
          d="M200,110 A140,140 0 0 0 200,390 A70,70 0 0 1 200,250 A70,70 0 0 0 200,110 Z"
          fill="url(#blueFill)"
          filter="url(#soft)"
        />
        <path
          d="M200,110 A140,140 0 0 1 200,390 A70,70 0 0 1 200,250 A70,70 0 0 0 200,110 Z"
          fill="url(#redFill)"
          filter="url(#soft)"
        />

        <g className="breathe" filter="url(#glow)" fill="none" strokeLinecap="round">
          {/* outer rims */}
          <path d="M200,110 A140,140 0 0 0 200,390" stroke="#2a9bff" strokeWidth="5" />
          <path d="M200,110 A140,140 0 0 1 200,390" stroke="#ff3326" strokeWidth="5" />
          {/* the S */}
          <path
            d="M200,110 A70,70 0 0 1 200,250 A70,70 0 0 0 200,390"
            stroke="url(#sLine)"
            strokeWidth="3"
          />
        </g>

        {/* the two dots */}
        <circle cx="200" cy="180" r="15" fill="#ff2a1f" filter="url(#glow)" />
        <circle cx="200" cy="320" r="15" fill="#1e8fff" filter="url(#glow)" />
      </g>
    </svg>
  );
}

export default function Page() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [message, setMessage] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
      setStatus("done");
      setMessage("You're on the list. We'll write when the doors open.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err.message);
    }
  }

  return (
    <main className="stage">
      <Mark />

      <h1 className="wordmark">Sukhive</h1>
      <p className="tagline">The Art of Spiritual Living</p>

      <p className="lede">
        Himalayan heritage and ancient wisdom, made for modern everyday life.
        Opening soon.
      </p>

      <ul className="verticals" aria-label="What we're bringing">
        {verticals.map((v) => (
          <li key={v.name} className={v.tone}>
            {v.name}
          </li>
        ))}
      </ul>

      {status === "done" ? (
        <p className="notice" role="status">
          {message}
        </p>
      ) : (
        <form className="notify" onSubmit={onSubmit} noValidate>
          <label htmlFor="email" className="sr">
            Email address
          </label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending" : "Notify me"}
          </button>
          {status === "error" && (
            <p className="error" role="alert">
              {message}
            </p>
          )}
        </form>
      )}

      <footer className="foot">
        <span>© {new Date().getFullYear()} Sukhive</span>
        <span>Made with Himalayan roots</span>
      </footer>
    </main>
  );
}
