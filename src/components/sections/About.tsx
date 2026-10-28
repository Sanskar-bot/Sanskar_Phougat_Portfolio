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
            <p className="about-line">I'm a pre-final year B.Tech ECE student at <span className="text-foreground">JIIT Noida</span>, focused on full-stack engineering, system design and building developer tooling.</p>
            <p className="about-line">Currently a Software Engineering Intern at <span className="text-foreground">CyberPeace Foundation</span>, where I architect and ship production features across the web stack.</p>
            <p className="about-line">I design systems end-to-end — from distributed REST APIs and zero-knowledge backends to AI-powered browser extensions — with a bias for clean architecture and real-world impact.</p>
          </div>
          <div className="about-line space-y-4">
            <div className="glass rounded-2xl p-6"><p className="text-xs uppercase tracking-widest text-muted-foreground">Focus</p><p className="mt-2 font-semibold">Full-Stack Engineering · System Design · Developer Tooling</p></div>
            <div className="glass rounded-2xl p-6"><p className="text-xs uppercase tracking-widest text-muted-foreground">Currently</p><p className="mt-2 font-semibold">SWE Intern @ CyberPeace Foundation</p><p className="mt-1 text-sm text-muted-foreground">Building VaultZero (E2E-encrypted password manager) & Clarifact (AI fact-checker extension)</p></div>
            <div className="glass rounded-2xl p-6"><p className="text-xs uppercase tracking-widest text-muted-foreground">Education</p><p className="mt-2 font-semibold">B.Tech ECE, JIIT Noida — Class of 2026</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}