"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { Logo } from "./Logo";

export const NAV_LINKS = [
  { label: "Tea", href: "#ritual" },
  { label: "Yoga", href: "#experiences" },
  { label: "Botanicals", href: "#world" },
  { label: "Crystals", href: "#edit" },
  { label: "Jewellery", href: "#jewellery" },
  { label: "Journal", href: "#journal" },
];

// The menu grows out of the hamburger button (top right)
const ORIGIN = "at calc(100% - 44px) 44px";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Opening choreography: gold wash, then ink, both burst out of the button; links rise from below.
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
        .set(q(".menu"), { autoAlpha: 1 })
        .fromTo(q(".menu-layer"), { clipPath: `circle(0% ${ORIGIN})` }, { clipPath: `circle(150% ${ORIGIN})`, duration: 1.1, stagger: 0.12 })
        .fromTo(q(".menu-link"), { yPercent: 115, rotate: 7 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger: 0.06 }, "-=0.55")
        .fromTo(q(".menu-fade"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.08 }, "<0.2")
        .fromTo(q(".menu-logo"), { scale: 0.4, rotate: -120, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1.4, ease: "expo.out" }, "<");
      gsap.to(q(".menu-logo-spin"), { rotate: 360, duration: 40, ease: "none", repeat: -1 });
      // the header logo turns one full revolution over the length of the page
      if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches)
        gsap.to(q(".logo-mark img"), { rotate: 360, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 1 } });
    },
    { scope: root }
  );

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.timeScale(reduced ? 20 : open ? 1 : 1.6); // closing is a touch quicker than opening
    if (open) t.play();
    else t.reverse();
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const chip = scrolled || open ? "bg-ink/70 ring-ivory/10 backdrop-blur-xl" : "bg-transparent ring-transparent";

  return (
    <header ref={root} data-hero-item className="fixed inset-x-0 top-0 z-[70]">
      <div className="relative z-10 flex items-center justify-between px-4 pt-4 text-ivory md:px-8 md:pt-6">
        <a href="#top" onClick={() => setOpen(false)} className={`rounded-full py-1.5 pl-1.5 pr-5 ring-1 transition-[background-color,box-shadow] duration-500 ${chip}`} aria-label="Sukhive, back to top">
          <Logo />
        </a>

        <button
          type="button"
          className={`group flex h-12 items-center gap-3 rounded-full pl-5 pr-4 ring-1 transition-[background-color,box-shadow] duration-500 ${chip}`}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="label hidden w-10 text-left sm:block">
            {open ? "Close" : "Menu"}
          </span>
          <span aria-hidden="true" className="relative block h-3 w-6">
            <span className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-soft ${open ? "translate-y-[5px] rotate-45" : "group-hover:translate-x-1"}`} />
            <span className={`absolute bottom-0 right-0 h-[1.5px] bg-current transition-[transform,width] duration-500 ease-soft ${open ? "w-full -translate-y-[5.5px] -rotate-45" : "w-4 group-hover:w-full"}`} />
          </span>
        </button>
      </div>

      <div id="site-menu" className="menu fixed inset-0" style={{ visibility: "hidden" }} inert={!open} data-lenis-prevent>
        <div aria-hidden="true" className="menu-layer absolute inset-0 bg-gold" />
        <div className="menu-layer absolute inset-0 overflow-y-auto bg-ink text-ivory">
          <div className="container-x grid min-h-full gap-12 pb-10 pt-32 lg:grid-cols-12 lg:items-center">
            <nav aria-label="Primary" className="lg:col-span-8">
              <ul className="menu-list">
                {NAV_LINKS.map((l, i) => (
                  <li key={l.label} className="overflow-hidden">
                    <a href={l.href} onClick={() => setOpen(false)} className="menu-link flex items-baseline gap-5 py-1 md:gap-8">
                      <span className="label w-6 text-gold">0{i + 1}</span>
                      <span className="menu-word font-serif text-[min(52px,9vh)] font-light leading-[1.05] md:text-[min(88px,11vh)] lg:text-[min(104px,12vh)]">{l.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-10 lg:col-span-4 lg:items-end lg:text-right">
              <div aria-hidden="true" className="menu-logo hidden lg:block">
                <div className="menu-logo-spin relative size-44 drop-shadow-[0_0_40px_rgba(60,110,255,0.35)]">
                  <Image src="/brand/sukhive-logo.png" alt="" fill sizes="176px" className="object-contain" />
                </div>
              </div>
              <p className="menu-fade max-w-[28ch] font-serif text-[26px] leading-[1.2] text-ivory/85">
                Himalayan rituals for modern days. Our first collection is launching soon.
              </p>
              <a href="#notify" onClick={() => setOpen(false)} className="menu-fade btn h-12 self-start bg-ivory px-6 text-[14px] text-ink hover:bg-white lg:self-end">
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-gold opacity-75" />
                  <span className="relative size-2 rounded-full bg-gold" />
                </span>
                Get notified at launch
              </a>
              <p className="menu-fade label text-ivory/50">Kathmandu · 27.71° N 85.32° E</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
