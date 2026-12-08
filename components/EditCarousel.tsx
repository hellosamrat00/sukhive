"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, Draggable, useGSAP } from "@/lib/gsap";
import Art, { type ArtName } from "./Art";
import { ArrowLeft, ArrowRight, Plus } from "./Icons";

export type Product = { category: string; name: string; note: string; art: ArtName };

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="card-lift group flex h-full flex-col rounded-[24px] bg-[#F4EFE6] p-3 text-ink">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[18px]">
        <div className="media absolute inset-0">
          <Art name={p.art} />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <p className="label text-olive">{p.category}</p>
        <h3 className="mt-2 font-serif text-[26px] leading-[1.1] tracking-[-0.02em]">{p.name}</h3>
        <p className="mt-1.5 text-[14px] leading-[1.6] text-olive">{p.note}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <p className="label inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1.5 text-[#7a5f2e]">
            <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-gold" />
            Coming soon
          </p>
          <Link href="/contact" className="btn h-10 border border-ink/15 px-4 text-[13px] hover:border-ink/40">
            <Plus className="size-4" />
            Notify me
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function EditCarousel({ products }: { products: Product[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const snaps = useRef<number[]>([]);
  const drag = useRef<Draggable | null>(null);
  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [count, setCount] = useState(products.length);

  const sync = (x: number) => {
    const s = snaps.current;
    if (!s.length) return;
    let best = 0;
    s.forEach((v, i) => {
      if (Math.abs(v - x) < Math.abs(s[best] - x)) best = i;
    });
    setIndex(best);
    setAtEnd(x <= s[s.length - 1] + 2);
  };

  const { contextSafe } = useGSAP(
    () => {
      const t = track.current!;
      const w = wrap.current!;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", t);

      const measure = () => {
        const min = Math.min(0, w.clientWidth - t.scrollWidth);
        snaps.current = cards.map((c) => Math.max(min, -c.offsetLeft));
        // de-duplicate trailing snaps that clamp to the end
        snaps.current = snaps.current.filter((v, i, a) => i === 0 || v !== a[i - 1]);
        drag.current?.applyBounds({ minX: min, maxX: 0 });
        setCount(snaps.current.length);
        const x = gsap.getProperty(t, "x") as number;
        if (x < min) gsap.set(t, { x: min });
        sync(gsap.getProperty(t, "x") as number);
      };

      const [d] = Draggable.create(t, {
        type: "x",
        inertia: true,
        edgeResistance: 0.88,
        cursor: "grab",
        activeCursor: "grabbing",
        zIndexBoost: false,
        snap: { x: (v: number) => gsap.utils.snap(snaps.current, v) as number },
        onDrag() { sync(this.x); },
        onThrowUpdate() { sync(this.x); },
        onThrowComplete() { sync(this.x); },
      });
      drag.current = d;
      measure();

      const ro = new ResizeObserver(measure);
      ro.observe(w);
      return () => ro.disconnect();
    },
    { scope: wrap }
  );

  const goTo = contextSafe((i: number) => {
    const s = snaps.current;
    const target = s[Math.max(0, Math.min(s.length - 1, i))];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(track.current, {
      x: target,
      duration: reduced ? 0 : 0.9,
      ease: "back.out(0.8)", // restrained spring: the faintest settle
      overwrite: true,
      onUpdate: () => drag.current?.update(),
      onComplete: () => sync(target),
    });
  });

  const onCardFocus = (i: number) => {
    const card = track.current?.children[i] as HTMLElement | undefined;
    const box = wrap.current?.getBoundingClientRect();
    if (!card || !box) return;
    const r = card.getBoundingClientRect();
    if (r.left < box.left || r.right > box.right) goTo(Math.min(i, snaps.current.length - 1));
  };

  return (
    <div>
      <div ref={wrap} data-cursor="Drag" className="overflow-hidden" role="region" aria-roledescription="carousel" aria-label="The Himalayan edit">
        <ul ref={track} className="flex w-max touch-pan-y gap-4 pr-6 md:gap-6">
          {products.map((p, i) => (
            <li
              key={p.name}
              data-card
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${products.length}: ${p.name}`}
              onFocusCapture={() => onCardFocus(i)}
              className="w-[78vw] max-w-[340px] shrink-0 sm:w-[320px]"
            >
              <ProductCard p={p} />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex items-center justify-between gap-6">
        <div className="h-px flex-1 bg-ivory/20" aria-hidden="true">
          <div
            className="h-px bg-ivory transition-[width] duration-500 ease-soft"
            style={{ width: `${((index + 1) / Math.max(1, count)) * 100}%` }}
          />
        </div>
        <div className="flex gap-2">
          <button type="button" className="carousel-btn" aria-label="Previous products" disabled={index === 0} onClick={() => goTo(index - 1)}>
            <ArrowLeft className="size-5" />
          </button>
          <button type="button" className="carousel-btn" aria-label="Next products" disabled={atEnd} onClick={() => goTo(index + 1)}>
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
