import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyCTA } from "@/components/layout/StickyCTA";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { Manifesto } from "@/components/sections/Manifesto";
import { Marquee } from "@/components/sections/Marquee";
import { Process } from "@/components/sections/Process";
import { ReflectionBand } from "@/components/sections/ReflectionBand";
import { Proof } from "@/components/sections/Proof";
import { Services } from "@/components/sections/Services";
import { TheBox } from "@/components/sections/TheBox";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Manifesto />
        <Services />
        <ReflectionBand />
        <Process />
        <TheBox />
        <Proof />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
