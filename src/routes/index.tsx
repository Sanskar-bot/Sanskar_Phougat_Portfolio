import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { usePageTitle } from "@/hooks/usePageTitle";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  usePageTitle("Sanskar Phougat — Security engineering");
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
      </main>
      <Contact />
    </>
  );
}
