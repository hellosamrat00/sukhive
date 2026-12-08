import Image from "next/image";
import Art, { type ArtName } from "./Art";
import EditCarousel, { type Product } from "./EditCarousel";
import Newsletter from "./Newsletter";
import { ArrowUpRight, CircleArrow } from "./Icons";
import { Logo } from "./Logo";

/* ---------- shared bits ---------- */

function SectionLabel({ children, tone = "olive" }: { children: string; tone?: "olive" | "light" }) {
  return <p className={`label ${tone === "light" ? "text-ivory/70" : "text-olive"}`}>{children}</p>;
}

function Media({ art, className = "", parallax = false }: { art: ArtName; className?: string; parallax?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className={`absolute ${parallax ? "inset-x-0 -inset-y-[6%]" : "media inset-0"}`} data-parallax={parallax || undefined}>
        <Art name={art} />
      </div>
    </div>
  );
}

/* ---------- 1. Philosophy ---------- */

export function Philosophy() {
  return (
    <section
      aria-labelledby="philosophy-title"
      className="section relative z-10 rounded-t-[32px] bg-ivory shadow-[0_-40px_80px_rgba(0,0,0,0.35)] md:rounded-t-[56px]"
    >
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3" data-reveal>
          <SectionLabel>Our philosophy</SectionLabel>
          <div className="mt-6 hidden lg:block">
            <div className="relative size-28 overflow-hidden rounded-full">
              <Art name="stone" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-9">
          <h2
            id="philosophy-title"
            data-scrub
            className="font-serif text-[38px] font-light leading-[1.04] tracking-[-0.04em] text-ink md:text-[64px] lg:text-[76px]"
          >
            Sukhive brings the <em className="text-indigo">stillness</em> of the Himalayas into the{" "}
            <em className="text-olive">rhythm</em> of modern life.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-12" data-reveal>
            <p className="text-[17px] leading-[1.75] text-olive">
              We believe the oldest wisdom is often the simplest: pause, breathe, notice. For centuries, mountain
              communities have woven ritual into ordinary hours, the first cup of tea, the evening incense, a stone
              carried for courage.
            </p>
            <p className="text-[17px] leading-[1.75] text-olive">
              Sukhive gathers those practices with care, sourcing from growers and artisans we know by name, so you
              can build small, intentional rituals that bring you back to yourself, every single day.
            </p>
          </div>
          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8" data-reveal>
            {[
              ["Origin", "Sourced across Nepal’s hills"],
              ["Craft", "Made by hand, in small batches"],
              ["Intent", "Designed for daily ritual"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label text-olive">{k}</dt>
                <dd className="mt-2 font-serif text-[20px] leading-[1.2] tracking-[-0.01em] text-ink md:text-[24px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Explore the Sukhive world ---------- */

const WORLD: { title: string; note: string; more: string; art: ArtName; href: string; area: string }[] = [
  { title: "Tea", note: "High-altitude leaves, slow ceremonies", more: "Single-estate tulsi, black and wild-herb blends from Himalayan gardens.", art: "tea", href: "#ritual", area: "lg:col-span-7 lg:row-span-2" },
  { title: "Yoga", note: "Practice tools in natural fibres", more: "Cork, cotton and buckwheat essentials for a grounded practice.", art: "yoga", href: "#experiences", area: "lg:col-span-5" },
  { title: "Botanicals", note: "Oils, incense and herbal remedies", more: "Plant wisdom distilled into balms, mists and hand-rolled incense.", art: "botanicals", href: "#edit", area: "lg:col-span-5" },
  { title: "Crystals", note: "Chosen stone by stone", more: "Ethically sourced points, clusters and palm stones, each one unique.", art: "crystals", href: "#edit", area: "lg:col-span-4 lg:row-span-2" },
  { title: "Custom Jewellery", note: "Adornment with intention", more: "Recycled gold and meaningful stones, made to your story.", art: "jewellery", href: "#jewellery", area: "lg:col-span-8" },
  { title: "Experiences", note: "Retreats, circles and sound", more: "Coming soon: gatherings that bring the practice off the page.", art: "mountains", href: "#experiences", area: "lg:col-span-8" },
];

export function World() {
  return (
    <section id="world" aria-labelledby="world-title" className="section bg-sand/60">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>The Sukhive world</SectionLabel>
            <h2 id="world-title" data-split className="h-section mt-5 max-w-[14ch]">
              Six paths into a quieter way of living.
            </h2>
          </div>
          <p className="max-w-[38ch] text-[16px] leading-[1.7] text-olive" data-reveal>
            Each collection is a doorway, begin with a cup of tea or a single stone, and let the ritual grow with you.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-12 lg:auto-rows-[290px]">
          {WORLD.map((w) => (
            <li key={w.title} data-clip className={`${w.area} h-[380px] md:h-[400px] lg:h-auto`}>
              <a
                href={w.href}
                data-tilt
                data-cursor="Explore"
                className="world-card group relative flex h-full overflow-hidden rounded-[26px] text-ivory"
              >
                <div className="media absolute inset-0">
                  <Art name={w.art} />
                </div>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1E2924]/85 via-[#1E2924]/25 to-transparent" />
                <div className="relative mt-auto flex w-full items-end justify-between gap-4 p-6 md:p-8">
                  <div>
                    <h3 className="font-serif text-[32px] leading-none tracking-[-0.03em] md:text-[38px]">{w.title}</h3>
                    <p className="mt-2 text-[14px] text-ivory/80">{w.note}</p>
                    <p className="world-more max-w-[34ch] text-[14px] leading-[1.6] text-ivory/85">{w.more}</p>
                  </div>
                  <span className="arrow-swap grid size-11 shrink-0 place-items-center rounded-full border border-ivory/35 backdrop-blur-sm transition-[background-color,color,transform] duration-300 group-hover:bg-ivory group-hover:text-ink">
                    <ArrowUpRight className="size-4" />
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. Signature ritual ---------- */

export function Ritual() {
  return (
    <section id="ritual" aria-labelledby="ritual-title" className="section bg-ivory">
      <div className="container-x grid items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7" data-clip>
          <Media art="tea" parallax className="h-[460px] rounded-[28px] md:h-[640px] lg:h-full lg:min-h-[720px]" />
        </div>

        <div className="flex flex-col justify-center lg:col-span-5">
          <SectionLabel>Signature ritual · Tea</SectionLabel>
          <h2 id="ritual-title" data-split className="h-section mt-5">
            A slower kind of morning.
          </h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-olive" data-reveal>
            The <span className="text-ink">Morning Stillness Set</span> pairs our high-altitude tulsi blend with a
            hand-thrown celadon cup and cedar incense, everything you need for ten unhurried minutes before the day begins.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" data-reveal>
            {["Holy basil", "Himalayan nettle", "Rhododendron petal", "Lemongrass"].map((i) => (
              <span key={i} className="rounded-full border border-ink/12 bg-white/60 px-4 py-2 text-[13px] text-ink">
                {i}
              </span>
            ))}
          </div>

          <ol className="mt-10 space-y-5 border-t border-ink/10 pt-8" data-reveal>
            {[
              ["Warm", "Rinse the cup with hot water and light a single stick of incense."],
              ["Steep", "Two spoons of leaves, water just off the boil, four slow minutes."],
              ["Sit", "Hold the cup in both hands. Notice the steam, the scent, the breath."],
            ].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[44px_1fr] gap-4">
                <span className="font-serif text-[22px] leading-none text-clay">0{i + 1}</span>
                <span>
                  <span className="block font-serif text-[24px] leading-none tracking-[-0.02em] text-ink">{t}</span>
                  <span className="mt-2 block text-[15px] leading-[1.65] text-olive">{d}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-6" data-reveal>
            <a href="#edit" className="btn h-[52px] bg-ink pl-6 pr-2 text-[15px] text-ivory hover:bg-[#2c3a33]">
              Ritual set · Coming soon
              <CircleArrow />
            </a>
            <p className="text-[13px] text-olive">Ships in recyclable, plastic-free packaging</p>
          </div>

          <ul className="mt-12 grid grid-cols-4 gap-3" data-reveal aria-label="Materials in the set">
            {([
              ["leaves", "Tea leaves"],
              ["ceramic", "Glazed clay"],
              ["herbs", "Dried herbs"],
              ["gems", "Quartz"],
            ] as [ArtName, string][]).map(([a, l]) => (
              <li key={l} className="text-center">
                <div className="relative mx-auto aspect-square overflow-hidden rounded-full">
                  <Art name={a} />
                </div>
                <p className="mt-2 text-[12px] text-olive">{l}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. The Himalayan edit ---------- */

const PRODUCTS: Product[] = [
  { category: "Tea", name: "Tulsi & Rhododendron", note: "Floral, calming loose-leaf blend · 80g", art: "teaTin" },
  { category: "Botanicals", name: "Juniper Smoke Incense", note: "Hand-rolled with Himalayan juniper · 30 sticks", art: "incense" },
  { category: "Crystals", name: "Rose Quartz Point", note: "For tenderness and self-kindness", art: "crystalPoint" },
  { category: "Jewellery", name: "Intention Pendant", note: "Recycled gold, your chosen stone", art: "pendant" },
  { category: "Tea", name: "Mountain Mint Infusion", note: "Bright, cooling, caffeine-free · 60g", art: "pouch" },
  { category: "Jewellery", name: "Lapis Promise Ring", note: "Hand-set lapis in 14k gold", art: "ring" },
];

export function HimalayanEdit() {
  return (
    <section id="edit" aria-labelledby="edit-title" className="section overflow-hidden bg-indigo text-ivory">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel tone="light">The Himalayan edit</SectionLabel>
            <h2 id="edit-title" data-split className="h-section mt-5 max-w-[16ch]">
              Objects with energy, rituals with meaning.
            </h2>
          </div>
          <p className="max-w-[36ch] text-[16px] leading-[1.7] text-ivory/75" data-reveal>
            Small-batch pieces gathered from the hills. Drag to explore.
          </p>
        </div>
        <div className="mt-14" data-reveal>
          <EditCarousel products={PRODUCTS} />
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Yoga & experiences ---------- */

export function Experiences() {
  return (
    <section id="experiences" aria-labelledby="exp-title" className="relative isolate overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -inset-y-[8%] inset-x-0" data-parallax>
          <Art name="mountains" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#1E2924]/90 via-[#1E2924]/60 to-[#1E2924]/20" />
      </div>
      <div className="container-x section grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionLabel tone="light">Yoga & experiences · Coming 2027</SectionLabel>
          <h2 id="exp-title" data-split className="h-section mt-5">
            Practice, held in stillness.
          </h2>
          <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.75] text-ivory/80" data-reveal>
            We&rsquo;re opening the door to gatherings in natural light and linen calm: sunrise yoga, sound-healing
            circles, tea ceremonies and, in time, retreats in the Himalayan foothills.
          </p>
          <div className="mt-10" data-reveal>
            <p className="mb-4 font-serif text-[26px] leading-[1.15] tracking-[-0.02em]">Join the Sukhive circle</p>
            <Newsletter tone="dark" cta="Get early access" />
            <p className="mt-3 text-[13px] text-ivory/60">First invitations go to the circle. No noise, ever.</p>
          </div>
        </div>
        <ul className="grid content-end gap-3 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
          {[
            ["Sunrise flow", "Slow vinyasa as the light arrives"],
            ["Sound healing", "Singing bowls and deep rest"],
            ["Tea ceremony circles", "Guided, seated, unhurried"],
            ["Foothill retreats", "Five days, phones away"],
          ].map(([t, d]) => (
            <li key={t} data-reveal className="rounded-[22px] border border-ivory/15 bg-ivory/[0.06] p-6 backdrop-blur-md">
              <p className="font-serif text-[24px] leading-[1.1] tracking-[-0.02em]">{t}</p>
              <p className="mt-2 text-[14px] text-ivory/70">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 6. Craft & custom jewellery ---------- */

export function Jewellery() {
  return (
    <section id="jewellery" aria-labelledby="jewel-title" className="section bg-sand/60">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="grid grid-cols-5 gap-4 lg:col-span-7">
          <div className="col-span-3" data-clip>
            <Media art="jewellery" parallax className="h-[420px] rounded-[26px] md:h-[600px]" />
          </div>
          <div className="col-span-2 flex flex-col gap-4 pt-16 md:pt-28">
            <div data-clip>
              <Media art="gems" className="aspect-[4/5] rounded-[22px]" />
            </div>
            <div data-clip>
              <Media art="ring" className="aspect-square rounded-[22px]" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <SectionLabel>Craft · Custom jewellery</SectionLabel>
          <h2 id="jewel-title" data-split className="h-section mt-5">
            Adornment that carries your intention.
          </h2>
          <p className="mt-6 text-[17px] leading-[1.75] text-olive" data-reveal>
            Each piece begins with a conversation. Together we choose a stone for what you&rsquo;re calling in, then our
            goldsmiths in Patan shape it by hand, in recycled gold, to be worn every day.
          </p>
          <ol className="mt-10 divide-y divide-ink/10 border-y border-ink/10" data-reveal>
            {[
              ["Choose your stone", "Lapis for truth, garnet for grounding, moonstone for new beginnings."],
              ["Set your intention", "A word or date, engraved quietly where only you will see it."],
              ["Made by hand", "Shaped and finished over three to four weeks, then blessed and sent."],
            ].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[44px_1fr] gap-4 py-5">
                <span className="font-serif text-[22px] leading-none text-gold">0{i + 1}</span>
                <span>
                  <span className="block font-serif text-[24px] leading-none tracking-[-0.02em] text-ink">{t}</span>
                  <span className="mt-2 block text-[15px] leading-[1.65] text-olive">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-10">
            <a href="#journal" className="btn h-[52px] bg-ink pl-6 pr-2 text-[15px] text-ivory hover:bg-[#2c3a33]">
              Create your piece
              <CircleArrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. Journal ---------- */

const POSTS: { cat: string; title: string; read: string; art: ArtName }[] = [
  { cat: "Ritual", title: "Rituals for everyday grounding", read: "6 min read", art: "cairn" },
  { cat: "Botanicals", title: "The healing language of herbs", read: "8 min read", art: "herbs" },
  { cat: "Crystals", title: "Choosing crystals with intention", read: "5 min read", art: "quartz" },
];

export function Journal() {
  return (
    <section id="journal" aria-labelledby="journal-title" className="section bg-ivory">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <div>
            <SectionLabel>Journal · Wisdom</SectionLabel>
            <h2 id="journal-title" data-split className="h-section mt-5">
              Notes on living slowly.
            </h2>
          </div>
          <a href="#journal" className="nav-link hidden text-[14px] text-ink md:inline-block">
            All stories
          </a>
        </div>
        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {POSTS.map((p) => (
            <li key={p.title} data-reveal>
              <a href="#journal" data-cursor="Read" className="card-lift group block">
                <Media art={p.art} className="aspect-[4/5] rounded-[24px]" />
                <div className="mt-6 flex items-center gap-3 text-olive">
                  <span className="label">{p.cat}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-ink/20" />
                  <span className="text-[13px]">{p.read}</span>
                </div>
                <h3 className="mt-3 font-serif text-[28px] leading-[1.12] tracking-[-0.02em] text-ink">{p.title}</h3>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 8. Community ---------- */

export function Community() {
  return (
    <section aria-labelledby="community-title" className="section bg-sand/60">
      <div className="container-x">
        <SectionLabel>From the circle</SectionLabel>
        <h2 id="community-title" className="sr-only">
          Reflections from our community
        </h2>
        <figure className="mt-8 grid gap-10 lg:grid-cols-12" data-reveal>
          <div className="relative hidden aspect-square overflow-hidden rounded-full lg:col-span-3 lg:block">
            <Art name="ripple" />
          </div>
          <div className="lg:col-span-9">
            <blockquote>
              <p className="font-serif text-[30px] leading-[1.18] tracking-[-0.03em] text-ink md:text-[46px]">
                &ldquo;My morning cup has become the one quiet moment I protect. It&rsquo;s small, but it changed the
                <em className="text-indigo"> whole shape </em>
                of my day.&rdquo;
              </p>
            </blockquote>
            <figcaption className="mt-8 text-[14px] text-olive">
              <span className="text-ink">Hannah R.</span> · Bristol · Morning Stillness Set
            </figcaption>
          </div>
        </figure>

        <ul className="mt-16 grid gap-5 border-t border-ink/10 pt-12 md:grid-cols-3">
          {[
            ["The craftsmanship is extraordinary. My pendant feels like it was made for me, because it was.", "Priya S.", "Melbourne"],
            ["I light the juniper incense when I finish work. It’s become my signal to come home to myself.", "Tom W.", "Edinburgh"],
            ["Everything arrives wrapped with such care. Even unboxing feels like a ritual.", "Leah M.", "Brooklyn"],
          ].map(([q, n, c]) => (
            <li key={n} data-reveal>
              <figure>
                <blockquote className="text-[17px] leading-[1.7] text-ink">&ldquo;{q}&rdquo;</blockquote>
                <figcaption className="mt-4 text-[13px] text-olive">
                  {n} · {c}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 9. Final CTA + footer ---------- */

export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="relative isolate overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -inset-y-[8%] inset-x-0" data-parallax>
          <Image src="/images/himalaya.jpg" alt="" fill sizes="100vw" className="hero-photo object-cover object-[30%_center]" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[#1E2924]/75" />
      </div>
      <div className="container-x flex min-h-[78svh] flex-col items-center justify-center py-28 text-center">
        <SectionLabel tone="light">Begin here</SectionLabel>
        <h2 id="final-title" data-split className="mt-6 max-w-[14ch] font-serif text-[46px] font-light leading-[1] tracking-[-0.05em] md:text-[96px]">
          Make space for what <em className="text-[#E9C995]">matters.</em>
        </h2>
        <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.75] text-ivory/80" data-reveal>
          A cup of tea. A breath. A stone in your pocket. Meaningful rituals are built from small, everyday moments,
          let&rsquo;s begin yours.
        </p>
        <div data-reveal className="mt-10">
          <span data-magnetic className="inline-block">
            <a href="#world" className="btn h-[56px] bg-ivory pl-7 pr-2 text-[15px] text-ink hover:bg-white">
              Begin your ritual
              <CircleArrow tone="light" />
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}

const FOOTER_COLS = [
  { title: "Shop", links: ["Tea", "Yoga", "Botanicals", "Crystals", "Custom jewellery", "Gift sets"] },
  { title: "Sukhive", links: ["About", "Journal", "Experiences", "Our makers", "Contact"] },
  { title: "Care", links: ["Shipping", "Returns", "Care guides", "FAQ"] },
];

export function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-x pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-[36ch] font-serif text-[26px] leading-[1.2] tracking-[-0.02em] text-ivory/90">
              Letters on ritual, new arrivals and gatherings, once a month.
            </p>
            <div id="notify" className="mt-8 scroll-mt-28">
              <Newsletter tone="dark" cta="Subscribe" />
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {FOOTER_COLS.map((c) => (
              <div key={c.title}>
                <p className="label text-ivory/55">{c.title}</p>
                <ul className="mt-5 space-y-3 text-[15px]">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#top" className="nav-link text-ivory/85 hover:text-ivory">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-ivory/12 pt-8 text-[13px] text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sukhive. Made with intention in Kathmandu.</p>
          <ul className="flex gap-6">
            {["Instagram", "Pinterest", "YouTube"].map((s) => (
              <li key={s}>
                <a href="#top" className="nav-link hover:text-ivory">
                  {s}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-serif text-[16px] italic text-ivory/70">May every day hold a moment of stillness.</p>
        </div>

        <p
          aria-hidden="true"
          data-wordmark
          className="mt-12 overflow-hidden text-center font-serif text-[25vw] font-light italic leading-[0.85] tracking-[-0.06em] text-ivory/90"
        >
          Sukhive
        </p>
      </div>
    </footer>
  );
}
