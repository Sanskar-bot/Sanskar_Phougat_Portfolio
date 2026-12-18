import { Link } from "@tanstack/react-router";
import { TimelinePreview } from "@/components/timeline/TimelinePreview";
import { SITE } from "@/lib/site";

/** Verified facts only — each line can be checked from a link elsewhere on the page. */
const DOSSIER: { k: string; v: string }[] = [
  { k: "Focus", v: "Application security, applied cryptography, secure backends" },
  { k: "Currently", v: "Research intern, CyberPeace Foundation" },
  { k: "Ranked", v: "Top 15% globally on TryHackMe" },
  { k: "Certified", v: "Google Cybersecurity · Claude Certified Developer" },
  { k: "Studying", v: "B.Tech ECE, JIIT Noida — graduating 2027" },
];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Dotted field, right side only, fading out — the one ambient element on the page */}
      <div
        aria-hidden="true"
        className="dot-field pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block"
        style={{ maskImage: "linear-gradient(to left, black 30%, transparent)", WebkitMaskImage: "linear-gradient(to left, black 30%, transparent)" }}
      />

      <div className="wrap relative grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <p className="label hero-in" style={{ animationDelay: "0ms" }}>
            Security engineering — {SITE.location}
          </p>

          <h1
            id="hero-title"
            className="hero-in mt-6 text-[44px] leading-[1.02] tracking-[-0.03em] text-fg sm:text-[64px] lg:text-[80px]"
            style={{ animationDelay: "60ms" }}
          >
            Sanskar
            <br />
            Phougat<span className="text-teal">.</span>
          </h1>

          <p
            className="hero-in mt-8 max-w-[34ch] text-[20px] leading-[1.45] text-fg sm:text-[24px]"
            style={{ animationDelay: "120ms" }}
          >
            I build software that has to keep secrets — and then try to break it.
          </p>
          <p className="hero-in mt-4 max-w-[56ch] text-[16px] leading-relaxed text-fg-2" style={{ animationDelay: "160ms" }}>
            Zero-trust medical records, an email phishing analyser, and a live man-in-the-middle lab that shows
            exactly when end-to-end encryption stops protecting you. Each one documented and on GitHub.
          </p>

          <div className="hero-in mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: "200ms" }}>
            <Link to="/" hash="work" className="btn btn-primary">
              See the work
              <svg viewBox="0 0 16 16" className="nudge nudge-down h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M8 3v10M4 9l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <a href={SITE.resume.href} download={SITE.resume.filename} className="btn btn-ghost">
              {SITE.resume.label}
            </a>
          </div>
        </div>

        {/* Reference card */}
        <aside
          className="hero-in self-end rounded-[6px] border border-line bg-surface p-6 md:col-span-5 md:ml-auto md:max-w-[420px]"
          style={{ animationDelay: "240ms", boxShadow: "var(--elev-2)" }}
          aria-label="At a glance"
        >
          <dl className="grid grid-cols-[96px_1fr] gap-x-4 gap-y-3 text-[14px]">
            {DOSSIER.map((d) => (
              <div key={d.k} className="contents">
                <dt className="label pt-[3px]">{d.k}</dt>
                <dd className="leading-snug text-fg">{d.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <TimelinePreview />
          </div>
        </aside>
      </div>
    </section>
  );
}
