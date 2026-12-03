import { NavDock } from "@/components/site/NavDock";
import { Hero } from "@/components/site/Hero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Morphism } from "@/components/site/Morphism";
import { Cairn } from "@/components/site/Cairn";
import { Projects } from "@/components/site/Projects";
import { Research } from "@/components/site/Research";
import { Experience } from "@/components/site/Experience";
import { GitHub } from "@/components/site/GitHub";
import { Skills } from "@/components/site/Skills";
import { About } from "@/components/site/About";
import { Beyond } from "@/components/site/Beyond";
import { Contact } from "@/components/site/Contact";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl scroll-mt-8 space-y-20 px-5 py-20 sm:px-8 md:space-y-24 md:py-28">
          <SectionHeading
            id="work-title"
            title="Selected work"
            description="Things I built to find out whether an AI system can be checked, not just trusted."
            className="!mb-0"
          />
          <Morphism />
          <Cairn />
          <Projects />
        </section>
        <Research />
        <Skills />
        <GitHub />
        <Experience />
        <Beyond />
        <Contact />
      </main>
      <NavDock />
    </>
  );
}
