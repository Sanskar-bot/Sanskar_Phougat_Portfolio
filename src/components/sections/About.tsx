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
            <p className="about-line">I'm a final-year B.Tech ECE student at <span className="text-foreground">JIIT Noida</span>, focused on backend and full-stack engineering, secure systems and AI-powered products.</p>
            <p className="about-line">As a Research Intern at <span className="text-foreground">CyberPeace Foundation</span> (May – Jul 2026) I shipped PassGuard and Clarifact end to end, and I'm a <span className="text-foreground">Claude Certified Developer</span> (Anthropic, Dec 2026).</p>
            <p className="about-line">I design systems end-to-end — from REST APIs with race-free booking logic and zero-trust medical backends to offline browser extensions — and I back them with tests and CI before they go live.</p>
          </div>
          <div className="about-line space-y-4">
            <div className="glass rounded-2xl p-6"><p className="text-xs uppercase tracking-widest text-muted-foreground">Focus</p><p className="mt-2 font-semibold">Backend & Full-Stack Engineering · Secure Systems · AI Integrations</p></div>
            <div className="glass rounded-2xl p-6"><p className="text-xs uppercase tracking-widest text-muted-foreground">Currently</p><p className="mt-2 font-semibold">Seeking SDE roles · Technical Head @ AI Tronics Society</p><p className="mt-1 text-sm text-muted-foreground">Latest: Gatepass, a FastAPI + React ticket booking system, live on Vercel</p></div>
            <div className="glass rounded-2xl p-6"><p className="text-xs uppercase tracking-widest text-muted-foreground">Education</p><p className="mt-2 font-semibold">B.Tech ECE, JIIT Noida — Class of 2027</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}