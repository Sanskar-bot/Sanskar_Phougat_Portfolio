import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".about-line", {
      y: 40, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 70%" },
    });
  }, { scope: ref });

  return (
    <section id="about" ref={ref} className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="about-line mb-8 flex items-center gap-3">
          <span className="h-px w-6 bg-primary opacity-70" />
          <span className="text-xs uppercase tracking-[0.4em] text-primary">Whoami</span>
        </div>
        <h2 className="about-line text-4xl font-bold leading-tight sm:text-6xl">
          I build things that <span className="text-gradient">scale and last.</span>
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="space-y-5 text-muted-foreground">
            <p className="about-line">I'm a final-year B.Tech ECE student at <span className="text-foreground">JIIT Noida</span> (graduating June 2027), focused on backend engineering, application security and LLM applications.</p>
            <p className="about-line">As a Research Intern at <span className="text-foreground">CyberPeace Foundation</span> I researched healthcare cyberattacks like the 2022 AIIMS Delhi ransomware incident, and shipped PassGuard, Clarifact and the E2E Encryption Attack Lab end to end.</p>
            <p className="about-line">I design systems end to end, from tested REST APIs and zero-knowledge backends to AI-powered browser extensions. I'm a Claude Certified Developer (Anthropic) and I teach Python, Git and DSA workshops as Technical Head of the AI Tronics Society.</p>
          </div>
          <div className="about-line space-y-4">
            <div className="glass rounded-2xl p-6"><p className="text-xs uppercase tracking-widest text-muted-foreground">Focus</p><p className="mt-2 font-semibold">Backend Engineering · Application Security · LLM Applications</p></div>
            <div className="glass rounded-2xl p-6"><p className="text-xs uppercase tracking-widest text-muted-foreground">Currently</p><p className="mt-2 font-semibold">Open to SDE, backend and security roles</p><p className="mt-1 text-sm text-muted-foreground">Latest: Gatepass, a tested FastAPI + React booking system, live on Vercel</p></div>
            <div className="glass rounded-2xl p-6"><p className="text-xs uppercase tracking-widest text-muted-foreground">Education</p><p className="mt-2 font-semibold">B.Tech ECE, JIIT Noida — Class of 2027</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}