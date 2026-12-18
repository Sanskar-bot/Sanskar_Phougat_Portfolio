import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHead id="about" index="04" title="About" />

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5">
            <blockquote className="border-l-2 border-teal pl-5">
              <p className="text-[24px] leading-[1.35] text-fg sm:text-[28px]">
                Every protocol is a trust model. Security is what happens when you take that seriously.
              </p>
            </blockquote>
          </Reveal>

          <Reveal className="space-y-5 text-[17px] leading-[1.7] text-fg-2 md:col-span-6 md:col-start-7" delay={60}>
            <p>
              I’m a final-year Electronics and Communication Engineering student at JIIT Noida. Studying networks, I kept
              noticing the assumptions underneath: TCP trusts that an endpoint is who it claims to be, DNS trusts its
              resolvers. That curiosity turned into security work.
            </p>
            <p>
              I learn by building the thing and then attacking it. A review of my own medical-records platform turned up 25
              issues, an IDOR among them; the fixes now sit behind 200+ tests. At CyberPeace Foundation I’ve researched how real
              attacks happen and turned that into tools and write-ups.
            </p>
            <p>
              I also teach — Python, Git and cryptography workshops for students at JIIT — because explaining something
              is the fastest way to find out whether I really understand it.
            </p>

            <div className="grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <p className="label">Looking for</p>
                <p className="mt-2 text-[15px] text-fg">
                  Entry-level roles and internships in application security, security engineering and backend.
                </p>
              </div>
              <div>
                <p className="label">The longer version</p>
                <Link to="/story" className="link mt-2 inline-flex items-center gap-1.5 text-[15px]">
                  Read the story
                  <span aria-hidden="true" className="nudge">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
