"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Blend-mode cursor follower. Grows over links/buttons and shows a word over
 * anything with [data-cursor="Word"]. Fine pointers with motion allowed only.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const el = ring.current!;
      gsap.set(el, { xPercent: -50, yPercent: -50 });
      const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
      let shown = false;

      const move = (e: PointerEvent) => {
        if (!shown) {
          gsap.set(el, { x: e.clientX, y: e.clientY });
          gsap.to(el, { autoAlpha: 1, duration: 0.3 });
          shown = true;
        }
        x(e.clientX);
        y(e.clientY);
      };
      const over = (e: PointerEvent) => {
        const t = (e.target as Element).closest<HTMLElement>("[data-cursor], a, button");
        const text = t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
        label.current!.textContent = text;
        const size = text ? 92 : t ? 54 : 14;
        gsap.to(el, { width: size, height: size, duration: 0.5, ease: "expo.out" });
      };
      const out = () => {
        gsap.to(el, { autoAlpha: 0, duration: 0.3 });
        shown = false;
      };

      window.addEventListener("pointermove", move);
      document.addEventListener("pointerover", over);
      document.documentElement.addEventListener("pointerleave", out);
      return () => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerover", over);
        document.documentElement.removeEventListener("pointerleave", out);
      };
    });
  });

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] grid size-[14px] place-items-center rounded-full bg-ivory mix-blend-difference"
      style={{ visibility: "hidden", opacity: 0 }}
    >
      <span ref={label} className="label text-[10px] text-ink" />
    </div>
  );
}
