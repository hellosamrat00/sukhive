import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import {
  Philosophy,
  World,
  Ritual,
  HimalayanEdit,
  Experiences,
  Jewellery,
  Journal,
  Community,
  FinalCta,
  Footer,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <Motion>
        <main id="main">
          <Hero />
          <Philosophy />
          <World />
          <Ritual />
          <HimalayanEdit />
          <Experiences />
          <Jewellery />
          <Journal />
          <Community />
          <FinalCta />
        </main>
        <Footer />
      </Motion>
    </>
  );
}
