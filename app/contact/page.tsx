import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import ContactForm from "@/components/ContactForm";
import Motion from "@/components/Motion";

export const metadata: Metadata = {
  title: "Get early access — Sukhive",
  description:
    "Our first collection is coming soon. Leave your details and we'll be in touch before launch.",
};

export default function ContactPage() {
  return (
    <Motion>
      <main className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-ivory">
        <div
          aria-hidden="true"
          className="absolute -left-[20vmin] top-[-20vmin] -z-10 size-[80vmin] rounded-full bg-gold/15 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-[20vmin] bottom-[-30vmin] -z-10 size-[70vmin] rounded-full bg-indigo/60 blur-[140px]"
        />

        <header className="container-x flex items-center justify-between pt-6 md:pt-8">
          <Link href="/" className="rounded-full" aria-label="Sukhive home">
            <Logo size="lg" />
          </Link>
          <Link
            href="/"
            className="nav-link label text-ivory/70 hover:text-ivory"
          >
            Back to home
          </Link>
        </header>

        <div className="container-x grid gap-14 pb-20 pt-16 md:pt-24 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="label flex items-center gap-3 text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              Coming soon
            </p>
            <h1 data-split className="mt-6 font-serif text-[48px] font-light leading-[0.98] tracking-[-0.03em] md:text-[72px]">
              Be the first to <em className="text-[#E9C995]">begin</em> the
              ritual.
            </h1>
            <p className="mt-8 max-w-[40ch] text-[16px] leading-[1.75] text-ivory/75">
              Our first collection of Himalayan teas, botanicals, crystals and
              custom jewellery is on its way. Leave your details for early
              access, collaborations or anything you would like to ask, and we
              will reply personally.
            </p>
            <dl className="mt-12 grid gap-6 text-[15px] sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <dt className="label text-ivory/50">Studio</dt>
                <dd className="mt-2 text-ivory/85">Kathmandu, Nepal</dd>
              </div>
              <div>
                <dt className="label text-ivory/50">Reply time</dt>
                <dd className="mt-2 text-ivory/85">Within two working days</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </main>
    </Motion>
  );
}
