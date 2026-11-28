import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-display",
});
const body = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
});

export const metadata = {
  title: "Sukhive — The Art of Spiritual Living",
  description:
    "Himalayan heritage and mindful living for modern everyday life. Chai, yoga, botanicals, crystals and custom jewellery. Coming soon.",
  openGraph: {
    title: "Sukhive — Coming soon",
    description: "The Art of Spiritual Living.",
  },
};

export const viewport = { themeColor: "#000000" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
