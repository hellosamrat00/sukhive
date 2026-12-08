import type { Metadata, Viewport } from "next";
import { Cormorant, Outfit, Poiret_One } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import PageTransition from "@/components/PageTransition";
import "lenis/dist/lenis.css";
import "./globals.css";

// Variable serif: its wght axis is animated by GSAP in the hero
const serif = Cormorant({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif-face",
  display: "swap",
});

// Wordmark only
const brand = Poiret_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-brand-face",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sukhive — The Art of Spiritual Living",
  description:
    "Thoughtfully curated rituals, objects and experiences inspired by Himalayan heritage and mindful living: tea, yoga, botanicals, crystals and custom jewellery.",
};

export const viewport: Viewport = {
  themeColor: "#F7F4EE",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${brand.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide hero items before GSAP reveals them, without hiding content when JS is off */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{sessionStorage.getItem('sukhive-intro')&&document.documentElement.classList.add('intro-seen')}catch(e){}" }} />
      </head>
      <body className="bg-ivory font-sans text-ink antialiased">
        <SmoothScroll />
        <Cursor />
        <PageTransition />
        {children}
      </body>
    </html>
  );
}
