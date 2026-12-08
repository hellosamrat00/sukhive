"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Page-wide scroll choreography, driven by data attributes so sections stay server components:
 *  - [data-split]    headline: words tumble up out of masked lines
 *  - [data-scrub]    paragraph-sized headline whose words light up as you scroll
 *  - [data-reveal]   fades and rises into view (batched, staggered)
 *  - [data-clip]     media wipes open from the bottom
 *  - [data-parallax] slow drift inside its (overflow-hidden) parent
 *  - [data-tilt]     3D tilt toward the pointer (fine pointers only)
 *  - [data-magnetic] element is pulled toward the pointer (fine pointers only)
 *  - [data-wordmark] giant letters rise one by one, scrubbed to scroll
 *  - body paragraphs (main p, outside the hero) rise line by line out of masks
 */
export default function Motion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ motion: "(prefers-reduced-motion: no-preference)", fine: "(pointer: fine)" }, (ctx) => {
        const { motion, fine } = ctx.conditions as { motion: boolean; fine: boolean };
        if (!motion) return;
        const cleanups: (() => void)[] = [];

        gsap.to(".scroll-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        });

        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          SplitText.create(el, {
            type: "lines,words",
            mask: "lines",
            autoSplit: true,
            linesClass: "split-line",
            onSplit: (self) =>
              gsap.from(self.words, {
                yPercent: 125,
                rotate: 9,
                transformOrigin: "0% 100%",
                duration: 1.3,
                ease: "expo.out",
                stagger: 0.045,
                scrollTrigger: { trigger: el, start: "top 86%", once: true },
              }),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((el) => {
          const s = SplitText.create(el, { type: "words" });
          gsap.fromTo(
            s.words,
            { opacity: 0.12, y: 14 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
            }
          );
        });

        gsap.utils
          .toArray<HTMLElement>("main p")
          .filter((p) => !p.closest("#top, form, [role=status]") && !p.classList.contains("label") && (p.textContent ?? "").length > 50)
          .forEach((p) => {
            SplitText.create(p, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 105,
                  duration: 1.1,
                  ease: "expo.out",
                  stagger: 0.08,
                  scrollTrigger: { trigger: p, start: "top 88%", once: true },
                }),
            });
          });

        gsap.set("[data-reveal]", { autoAlpha: 0, y: 40 });
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "expo.out",
              stagger: 0.1,
              overwrite: true,
              clearProps: "transform", // hand transforms back to CSS hover states
            }),
        });

        gsap.set("[data-clip]", { clipPath: "inset(100% 0% 0% 0%)" });
        ScrollTrigger.batch("[data-clip]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.5,
              ease: "expo.inOut",
              stagger: 0.12,
              clearProps: "clipPath",
            }),
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-wordmark]").forEach((el) => {
          const s = SplitText.create(el, { type: "chars" });
          gsap.from(s.chars, {
            yPercent: 105,
            rotate: 12,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 55%", scrub: 0.8 },
          });
        });

        if (fine) {
          gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((el) => {
            gsap.set(el, { transformPerspective: 1000 });
            const rx = gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3" });
            const ry = gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3" });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              ry(((e.clientX - r.left) / r.width - 0.5) * 12);
              rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
            };
            const leave = () => {
              rx(0);
              ry(0);
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", leave);
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
            const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
            const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              x((e.clientX - (r.left + r.width / 2)) * 0.4);
              y((e.clientY - (r.top + r.height / 2)) * 0.4);
            };
            const leave = () => {
              x(0);
              y(0);
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", leave);
            });
          });
        }

        return () => cleanups.forEach((f) => f());
      });

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      <div
        aria-hidden="true"
        className="scroll-progress fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-clay"
        style={{ transform: "scaleX(0)" }}
      />
      {children}
    </div>
  );
}
