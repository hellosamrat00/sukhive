"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Link from "next/link";
import { LogoMark } from "./Logo";

export const NAV_LINKS = [
  { label: "Tea", href: "#ritual" },
  { label: "Yoga", href: "#experiences" },
  { label: "Botanicals", href: "#world" },
  { label: "Crystals", href: "#edit" },
  { label: "Jewellery", href: "#jewellery" },
  { label: "Journal", href: "#journal" },
];

// The menu grows out of the hamburger button (top right)
const ORIGIN = "at calc(100% - 60px) 52px";

/**
 * The bar is separate fixed pieces rather than one fixed header: a fixed parent would isolate
 * blending, and the wordmark uses mix-blend-difference so it reads on light and dark sections alike.
 */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  // Opening choreography: gold wash, then ink, both burst out of the button; links rise from below.
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
        .set(q(".menu"), { autoAlpha: 1 })
        .fromTo(q(".menu-layer"), { clipPath: `circle(0% ${ORIGIN})` }, { clipPath: `circle(150% ${ORIGIN})`, duration: 1.1, stagger: 0.12 })
        .fromTo(q(".menu-link"), { yPercent: 115, rotate: 7 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger: 0.06 }, "-=0.55")
        .fromTo(q(".menu-fade"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.08 }, "<0.2");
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

  return (
    <header ref={root}>
      <a
        href="#top"
        onClick={() => setOpen(false)}
        data-hero-item
        data-nav-item
        className="fixed left-4 top-4 z-[72] flex h-12 w-[220px] items-center rounded-full md:left-8 md:top-6 md:h-14 md:w-[290px]"
        aria-label="Sukhive, back to top"
      >
        <LogoMark className="size-12 md:size-14" />
      </a>
      <span
        aria-hidden="true"
        data-hero-item
        data-nav-item
        className="wordmark pointer-events-none fixed left-[76px] top-4 z-[71] flex h-12 items-center text-[24px] leading-none text-white mix-blend-difference md:left-[102px] md:top-6 md:h-14 md:text-[30px]"
      >
        Sukhive
      </span>

      <button
        type="button"
        data-hero-item
        data-nav-item
        className="group fixed right-4 top-4 z-[72] flex h-12 items-center gap-4 rounded-full bg-ink/70 pl-6 pr-5 text-ivory ring-1 ring-ivory/10 backdrop-blur-xl md:right-8 md:top-6 md:h-14"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true" className="hidden w-14 text-left text-[15px] font-medium uppercase tracking-[0.16em] sm:block">
          {open ? "Close" : "Menu"}
        </span>
        <span aria-hidden="true" className="relative block h-3.5 w-8">
          <span className={`absolute left-0 top-0 h-[2px] w-full bg-current transition-transform duration-500 ease-soft ${open ? "translate-y-[6px] rotate-45" : "group-hover:translate-x-1"}`} />
          <span className={`absolute bottom-0 right-0 h-[2px] bg-current transition-[transform,width] duration-500 ease-soft ${open ? "w-full -translate-y-[6px] -rotate-45" : "w-5 group-hover:w-full"}`} />
        </span>
      </button>

      <div id="site-menu" className="menu fixed inset-0 z-[60]" style={{ visibility: "hidden" }} inert={!open} data-lenis-prevent>
        <div aria-hidden="true" className="menu-layer absolute inset-0 bg-gold" />
        <div className="menu-layer absolute inset-0 overflow-hidden bg-ink text-ivory">
          <div className="container-x grid h-full content-center gap-8 pb-8 pt-24 lg:grid-cols-12 lg:items-center lg:gap-12">
            <nav aria-label="Primary" className="lg:col-span-8">
              <ul className="menu-list">
                {NAV_LINKS.map((l, i) => (
                  <li key={l.label} className="overflow-hidden">
                    <a href={l.href} onClick={() => setOpen(false)} className="menu-link flex items-baseline gap-5 md:gap-8">
                      <span className="label w-6 text-gold">0{i + 1}</span>
                      <span className="menu-word font-serif text-[min(56px,8.5vh)] font-light leading-[1.08] md:text-[min(92px,10vh)] lg:text-[min(108px,11vh)]">
                        {l.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-6 lg:col-span-4 lg:items-end lg:gap-8 lg:text-right">
              <div className="menu-fade hidden lg:block">
                <LogoMark className="size-36" />
              </div>
              <p className="menu-fade hidden max-w-[28ch] font-serif text-[26px] leading-[1.2] text-ivory/85 lg:block">
                Himalayan rituals for modern days. Our first collection is launching soon.
              </p>
              <Link href="/contact" className="menu-fade btn h-12 self-start bg-ivory px-6 text-[14px] text-ink hover:bg-white lg:self-end">
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-gold opacity-75" />
                  <span className="relative size-2 rounded-full bg-gold" />
                </span>
                Get early access
              </Link>
              <p className="menu-fade label hidden text-ivory/50 sm:block">Kathmandu · 27.71° N 85.32° E</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
