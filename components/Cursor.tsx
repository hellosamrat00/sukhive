"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Two-part cursor: a precise dot plus a lagging ring that stretches with speed.
 * Over links the ring opens up; over [data-cursor="Word"] it fills gold and the word
 * rolls in letter by letter (e.g. "Explore"). Fine pointers with motion allowed only.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const skin = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const el = ring.current!;
      const sk = skin.current!;
      const d = dot.current!;
      gsap.set([el, d], { xPercent: -50, yPercent: -50 });
      const rx = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3" });
      const ry = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3" });
      const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
      const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
      let shown = false;
      let word = "";
      let last = { x: 0, y: 0 };

      const move = (e: PointerEvent) => {
        if (!shown) {
          gsap.set([el, d], { x: e.clientX, y: e.clientY });
          gsap.to([el, d], { autoAlpha: 1, duration: 0.3 });
          shown = true;
        }
        rx(e.clientX);
        ry(e.clientY);
        dx(e.clientX);
        dy(e.clientY);
        // stretch the ring along the direction of travel (not while it shows a word)
        const vx = e.clientX - last.x;
        const vy = e.clientY - last.y;
        last = { x: e.clientX, y: e.clientY };
        if (word) return;
        const speed = Math.min(Math.hypot(vx, vy) / 60, 0.45);
        gsap.to(sk, { rotation: (Math.atan2(vy, vx) * 180) / Math.PI, scaleX: 1 + speed, scaleY: 1 - speed * 0.6, duration: 0.25, overwrite: "auto" });
        gsap.to(sk, { scaleX: 1, scaleY: 1, duration: 0.6, delay: 0.08, ease: "elastic.out(1, 0.5)", overwrite: false });
      };

      const over = (e: PointerEvent) => {
        const t = (e.target as Element).closest<HTMLElement>("[data-cursor], a, button");
        const text = t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
        if (text === word && (t ? 1 : 0) === Number(el.dataset.hot ?? 0)) return;
        word = text;
        el.dataset.hot = t ? "1" : "0";
        const size = text ? 104 : t ? 60 : 36;
        gsap.to(el, { width: size, height: size, duration: 0.6, ease: "expo.out" });
        gsap.to(fill.current, { scale: text ? 1 : 0, duration: 0.6, ease: "expo.out" });
        gsap.to(sk, {
          autoAlpha: text ? 0 : 1,
          borderColor: t ? "rgba(247,244,238,1)" : "rgba(247,244,238,0.6)",
          rotation: 0,
          scaleX: 1,
          scaleY: 1,
          duration: 0.4,
          overwrite: "auto",
        });
        gsap.to(d, { scale: t ? 0 : 1, duration: 0.3 });

        const l = label.current!;
        l.replaceChildren(
          ...[...text].map((c) => {
            const s = document.createElement("span");
            s.textContent = c;
            s.style.display = "inline-block";
            return s;
          })
        );
        if (text) gsap.fromTo(l.children, { yPercent: 120, rotate: 12 }, { yPercent: 0, rotate: 0, duration: 0.5, ease: "expo.out", stagger: 0.03 });
      };

      const down = () => gsap.to(sk, { scale: 0.8, duration: 0.2 });
      const up = () => gsap.to(sk, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" });
      const out = () => {
        gsap.to([el, d], { autoAlpha: 0, duration: 0.3 });
        shown = false;
      };

      window.addEventListener("pointermove", move);
      window.addEventListener("pointerdown", down);
      window.addEventListener("pointerup", up);
      document.addEventListener("pointerover", over);
      document.documentElement.addEventListener("pointerleave", out);
      return () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerdown", down);
        window.removeEventListener("pointerup", up);
        document.removeEventListener("pointerover", over);
        document.documentElement.removeEventListener("pointerleave", out);
      };
    });
  });

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] size-9"
        style={{ visibility: "hidden", opacity: 0 }}
      >
        <div ref={skin} className="absolute inset-0 rounded-full border border-ivory/60 mix-blend-difference" />
        <div ref={fill} className="absolute inset-0 scale-0 rounded-full bg-gold shadow-[0_10px_30px_rgba(0,0,0,0.25)]" />
        <span ref={label} className="label absolute inset-0 flex items-center justify-center overflow-hidden text-[10.5px] text-ink" />
      </div>
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] size-1.5 rounded-full bg-ivory mix-blend-difference"
        style={{ visibility: "hidden", opacity: 0 }}
      />
    </>
  );
}
