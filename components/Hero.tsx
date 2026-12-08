"use client";

import { useId, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, SplitText, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { CircleArrow } from "./Icons";

const WONK_FROM = '"wght" 300';
const WONK_TO = '"wght" 700';

// The photo opens out of a small arch to fill the whole hero
const FULL = "inset(0% 0% 0% 0% round 0px 0px 0px 0px)";

// Set once the loader has played; layout.tsx reads it before paint so the curtain never flashes again
export const INTRO_KEY = "sukhive-intro";

/** Rotating "breathe in / breathe out" seal with a pulsing core. Decorative. */
function BreathBadge() {
  const id = useId();
  return (
    <div aria-hidden="true" className="relative size-[112px] md:size-[132px]">
      <svg viewBox="0 0 200 200" className="hero-badge-ring absolute inset-0 size-full">
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text fill="currentColor" fontSize="15" letterSpacing="3" className="font-sans uppercase">
          <textPath href={`#${id}`} textLength="486" lengthAdjust="spacing">
            Breathe in ✦ Breathe out ✦ Breathe in ✦ Breathe out ✦
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        <span className="hero-breath block size-10 rounded-full bg-gold/80 shadow-[0_0_60px_10px_rgba(184,148,88,0.45)] md:size-12" />
      </span>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const lines = q(".hero-line");
        const split = SplitText.create(lines, { type: "chars", aria: "none" });
        gsap.set(lines, { perspective: 800 });

        /* ---- 1. intro (first visit of the session only): counter → curtain wipe → arch opens → letters flip in ---- */
        const seen = document.documentElement.classList.contains("intro-seen");
        const curtain = q(".hero-curtain");
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        if (!seen) {
          const counter = { v: 0 };
          const countEl = q(".hero-count")[0];
          tl.to(counter, {
            v: 100,
            duration: 2.6,
            ease: "power2.inOut",
            onUpdate: () => {
              countEl.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          })
            .to(q(".hero-bar"), { scaleX: 1, duration: 2.6, ease: "power2.inOut" }, 0)
            .fromTo(q(".hero-curtain-word"), { yPercent: 110 }, { yPercent: 0, duration: 1.1 }, 0.1)
            .to(q(".hero-curtain-inner"), { yPercent: -120, duration: 0.7, ease: "power3.in", stagger: 0.05 })
            .to(curtain, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.2, ease: "expo.inOut" }, "-=0.25")
            .call(() => {
              document.documentElement.classList.add("intro-seen");
              try {
                sessionStorage.setItem(INTRO_KEY, "1");
              } catch {} // private mode: the loader just plays again next time
            }, [], "+=1.2");
        }
        tl.fromTo(
          q(".hero-window"),
          { clipPath: "inset(46% 46% 40% 46% round 999px 999px 0px 0px)" },
          { clipPath: FULL, duration: 1.8, ease: "expo.inOut" },
          seen ? 0 : "<"
        )
          .fromTo(q(".hero-img"), { scale: 1.5, rotate: -3 }, { scale: 1, rotate: 0, duration: 2.6 }, "<")
          .set(curtain, { display: "none" })
          .set(q("[data-hero-item]"), { visibility: "visible" }, "<-0.8")
          .from(
            split.chars,
            {
              yPercent: 130,
              rotationX: -110,
              rotationZ: () => gsap.utils.random(-14, 14),
              autoAlpha: 0,
              transformOrigin: "50% 100% -40px",
              duration: 1.5,
              stagger: { each: 0.028, from: "center" },
            },
            "<"
          )
          .fromTo(q(".hero-fade"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1 }, "<0.5")
          .fromTo(q(".hero-badge"), { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 1.6, ease: "elastic.out(1,0.6)" }, "<0.2")
          .fromTo(
            document.querySelectorAll("[data-nav-item]"),
            { y: -40, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.08, clearProps: "transform" },
            "<"
          );

        // the italic word keeps "breathing" through its weight axis
        gsap.fromTo(
          q(".hero-wonk"),
          { fontVariationSettings: WONK_FROM },
          { fontVariationSettings: WONK_TO, duration: 2.6, ease: "sine.inOut", repeat: -1, yoyo: true, delay: tl.duration() - 0.6 }
        );
        gsap.to(q(".hero-breath"), { scale: 0.55, duration: 2.6, ease: "sine.inOut", repeat: -1, yoyo: true });

        /* ---- 2. badge spins faster with scroll velocity ---- */
        const spin = gsap.to(q(".hero-badge-ring"), { rotation: 360, duration: 18, ease: "none", repeat: -1 });
        ScrollTrigger.create({
          onUpdate: (self) => {
            const boost = gsap.utils.clamp(1, 10, 1 + Math.abs(self.getVelocity()) / 150);
            gsap.to(spin, {
              timeScale: boost * self.direction,
              duration: 0.15,
              overwrite: true,
              onComplete: () => void gsap.to(spin, { timeScale: self.direction, duration: 1.4, ease: "power2.out" }),
            });
          },
        });

        /* ---- 3. scroll-out: lines shear apart, photo sinks and zooms, meta drifts away ---- */
        gsap
          .timeline({
            defaults: { ease: "none" },
            // pinned without spacing, so the next section slides up over the hero
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.8, pin: true, pinSpacing: false },
          })
          .to(q(".hero-line-a"), { xPercent: -22 }, 0)
          .to(q(".hero-line-b"), { xPercent: 18 }, 0)
          .to(q(".hero-drift"), { yPercent: 18, scale: 1.12 }, 0)
          .to(q(".hero-dim"), { opacity: 0.85 }, 0)
          .to(q(".hero-meta"), { autoAlpha: 0, y: -60 }, 0)
          .fromTo(q("#hero-title"), { scale: 1, opacity: 1 }, { scale: 0.88, opacity: 0.2, transformOrigin: "50% 100%" }, 0);

        /* ---- 4. pointer parallax: photo and type move against each other ---- */
        if (window.matchMedia("(pointer: fine)").matches) {
          const ix = gsap.quickTo(q(".hero-mouse"), "x", { duration: 1.4, ease: "power3" });
          const iy = gsap.quickTo(q(".hero-mouse"), "y", { duration: 1.4, ease: "power3" });
          const tx = gsap.quickTo(q(".hero-type-mouse"), "x", { duration: 1.1, ease: "power3" });
          const ty = gsap.quickTo(q(".hero-type-mouse"), "y", { duration: 1.1, ease: "power3" });
          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            ix(nx * -36);
            iy(ny * -24);
            tx(nx * 22);
            ty(ny * 14);
          };
          window.addEventListener("pointermove", onMove);
          return () => window.removeEventListener("pointermove", onMove);
        }
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="top" aria-labelledby="hero-title" className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-ivory">
      {/* Intro curtain (only rendered visibly when JS + motion are on, see globals.css) */}
      <div aria-hidden="true" className="hero-curtain fixed inset-0 z-[80] flex-col justify-between bg-ink px-5 py-8 text-ivory md:px-12 md:py-10">
        <div className="overflow-hidden">
          <p className="hero-curtain-inner label text-ivory/60">Rooted in ritual · Curated for modern life</p>
        </div>
        <div className="overflow-hidden">
          <p className="hero-curtain-inner">
            <span className="hero-curtain-word wordmark block text-[13vw] leading-[0.9] md:text-[9vw]">Sukhive</span>
          </p>
        </div>
        <div>
          <div className="flex items-end justify-between overflow-hidden">
            <p className="hero-curtain-inner label text-ivory/60">Kathmandu · 27.71° N 85.32° E</p>
            <p className="hero-curtain-inner font-serif text-[64px] font-light leading-none tabular-nums md:text-[96px]">
              <span className="hero-count">000</span>
            </p>
          </div>
          <div className="mt-4 h-px bg-ivory/15">
            <div className="hero-bar h-px origin-left bg-gold" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
      </div>

      {/* Photo layers: drift (scroll) › window (intro clip) › mouse (parallax) › img (intro zoom) */}
      <div className="hero-drift absolute inset-0 -z-10">
        <div className="hero-window absolute inset-0 overflow-hidden">
          <div className="hero-mouse absolute -inset-[4%]">
            <div className="hero-img absolute inset-0">
              <Image
                src="/images/himalaya.jpg"
                alt="A snow-capped Himalayan peak rising above the clouds behind a whitewashed stupa"
                fill
                preload
                sizes="100vw"
                className="hero-photo object-cover object-[58%_center]"
              />
            </div>
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-ink/30" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/40" />
          <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0" />
        </div>
      </div>
      {/* Soft gold halo (shows while the photo opens) */}
      <div aria-hidden="true" className="absolute left-1/2 top-[10%] -z-20 size-[70vmin] -translate-x-1/2 rounded-full bg-gold/15 blur-[120px]" />
      <div aria-hidden="true" className="hero-dim absolute inset-0 -z-10 bg-ink opacity-0" />

      <div className="container-x flex min-h-[100svh] flex-col justify-between pb-8 pt-28 md:pb-10 md:pt-32">
        <div className="hero-meta flex justify-center">
          <p data-hero-item className="hero-fade label flex items-center gap-3 rounded-full border border-gold/40 bg-ink/40 px-4 py-2 text-ivory/90 backdrop-blur-md">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative size-2 rounded-full bg-gold" />
            </span>
            Coming soon · Our first collection
          </p>
        </div>

        <h1 id="hero-title" className="my-10 text-center">
          <span className="sr-only">Ancient wisdom, made daily.</span>
          <span aria-hidden="true" data-hero-item className="hero-type-mouse block">
            <span className="hero-line hero-line-a block whitespace-nowrap font-serif text-[clamp(40px,9vw,170px)] font-light leading-[0.9] tracking-[-0.04em] drop-shadow-[0_4px_30px_rgba(0,0,0,0.35)]">
              Ancient wisdom,
            </span>
            <span className="hero-line hero-line-b block whitespace-nowrap font-serif text-[clamp(40px,9vw,170px)] font-light leading-[0.95] tracking-[-0.04em] drop-shadow-[0_4px_30px_rgba(0,0,0,0.35)]">
              made{" "}
              <em className="hero-wonk text-[#E9C995]" style={{ fontVariationSettings: WONK_FROM }}>
                daily.
              </em>
            </span>
          </span>
        </h1>

        <div className="hero-meta grid items-end gap-8 md:grid-cols-3">
          <p data-hero-item className="hero-fade max-w-[34ch] text-center text-[15px] leading-[1.7] text-ivory/80 md:text-left md:text-[16px]">
            Thoughtfully curated rituals, objects and experiences inspired by Himalayan heritage and mindful living.
          </p>
          <div data-hero-item className="hero-fade flex flex-col items-center gap-4">
            <span data-magnetic className="inline-block">
              <Link href="/contact" className="btn h-[58px] bg-ivory pl-7 pr-2 text-[15px] text-ink hover:bg-white">
                Get early access
                <CircleArrow tone="light" />
              </Link>
            </span>
            <a href="#world" className="nav-link label text-ivory/70 hover:text-ivory">
              Or explore the world
            </a>
          </div>
          <div data-hero-item className="hero-badge hidden justify-self-end md:block">
            <BreathBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
