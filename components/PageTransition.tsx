"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { LogoMark } from "./Logo";

/**
 * Curtain between pages: clicking a link to another page (e.g. /contact and back) raises a gold
 * then ink panel with the wordmark, navigates underneath, and wipes it away once the new page is in.
 * Same-page anchors, new tabs and modified clicks are left alone.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const covering = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // capture phase on window runs before React's own handlers, so Next's Link never sees this click
      e.preventDefault();
      e.stopPropagation();
      if (covering.current) return;
      covering.current = true;

      const q = gsap.utils.selector(root);
      gsap
        .timeline({ defaults: { ease: "expo.inOut" } })
        .set(root.current, { autoAlpha: 1 })
        .fromTo(q(".pt-layer"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, stagger: 0.1 })
        .fromTo(q(".pt-brand"), { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: "expo.out" }, "-=0.35")
        .call(() => router.push(url.pathname + url.search + url.hash));
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  // new page is in: wipe the curtain up and away
  useEffect(() => {
    if (!covering.current) return;
    const q = gsap.utils.selector(root);
    const tl = gsap
      .timeline({ defaults: { ease: "expo.inOut" }, delay: 0.15 })
      .to(q(".pt-brand"), { yPercent: -100, autoAlpha: 0, duration: 0.5, ease: "power3.in" })
      .to(q(".pt-layer").reverse(), { clipPath: "inset(0% 0% 100% 0%)", duration: 1, stagger: 0.1 }, "-=0.1")
      .set(root.current, { autoAlpha: 0 })
      .call(() => void (covering.current = false));
    return () => void tl.progress(1);
  }, [pathname]);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[85]" style={{ visibility: "hidden" }}>
      <div className="pt-layer absolute inset-0 bg-gold" />
      <div className="pt-layer absolute inset-0 grid place-items-center bg-ink text-ivory">
        <div className="overflow-hidden">
          <div className="pt-brand flex items-center gap-4">
            <LogoMark className="size-14 md:size-16" />
            <span className="wordmark text-[40px] leading-none md:text-[56px]">Sukhive</span>
          </div>
        </div>
      </div>
    </div>
  );
}
