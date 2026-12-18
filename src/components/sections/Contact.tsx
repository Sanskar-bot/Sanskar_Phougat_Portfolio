import { Link } from "@tanstack/react-router";
import { CopyEmail } from "@/components/CopyEmail";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";

const ELSEWHERE = [
  { label: "GitHub", handle: "Sanskar-bot", href: SITE.links.github },
  { label: "LinkedIn", handle: "sanskar-phougat", href: SITE.links.linkedin },
  { label: "TryHackMe", handle: "Sanskar2003", href: SITE.links.tryhackme },
  { label: "LeetCode", handle: "Sanskar_Phougat", href: SITE.links.leetcode },
];

export function Contact() {
  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-bg-2 py-20 md:py-28">
        <div className="wrap">
          <Reveal className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-7">
              <p className="label">§ 05</p>
              <h2 id="contact-title" className="mt-4 text-[36px] leading-[1.08] tracking-[-0.02em] text-fg sm:text-[52px]">
                Hiring for security,
                <br />
                or building something
                <br />
                that has to be trusted?
              </h2>
              <p className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-fg-2">
                Email is the quickest way to reach me.
              </p>
              <div className="mt-8">
                <CopyEmail size="lg" />
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={SITE.resume.href} download={SITE.resume.filename} className="btn btn-primary">
                  {SITE.resume.label}
                  <svg viewBox="0 0 16 16" className="nudge nudge-down h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13.5h10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="md:col-span-4 md:col-start-9 md:self-end">
              <p className="label mb-3">Elsewhere</p>
              <ul className="border-t border-line">
                {ELSEWHERE.map((l) => (
                  <li key={l.label} className="border-b border-line">
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <span className="text-[16px] text-fg transition-colors duration-150 group-hover:text-teal">{l.label}</span>
                      <span className="label flex items-center gap-1.5 group-hover:text-fg-2">
                        {l.handle}
                        <span aria-hidden="true">↗</span>
                      </span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-line bg-bg-2">
        <div className="wrap flex flex-col gap-6 py-10 text-[13px] text-fg-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1.5">
            <p className="text-fg-2">© {new Date().getFullYear()} {SITE.name}</p>
            <p>Set in IBM Plex Sans and IBM Plex Mono. Built with React, TanStack Router and Vite.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/story" className="hover:text-fg">Story</Link>
            <Link to="/timeline" className="hover:text-fg">Learning log</Link>
            <a href={SITE.resume.href} download={SITE.resume.filename} className="hover:text-fg">Résumé (PDF)</a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              className="hover:text-fg"
            >
              Back to top ↑
            </button>
          </nav>
        </div>
      </footer>
    </>
  );
}
