import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { FiArrowUpRight, FiAward } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const certifications: {
  title: string;
  issuer: string;
  date: string;
  note?: string;
  href?: string;
  highlight?: boolean;
}[] = [
  {
    title: "Claude Certified Developer – Foundations (CCDV-F)",
    issuer: "Anthropic",
    date: "Dec 2026 · valid to Dec 2027",
    note: "Claude API, tool use, prompt & context engineering, agents, MCP, Claude Code, AI security.",
    href: "https://www.credly.com/badges/2ff97e1c-e017-44cf-bd28-08f6d64c0b6d",
    highlight: true,
  },
  {
    title: "Google Cybersecurity Certificate",
    issuer: "Google",
    date: "2024",
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    date: "",
  },
  {
    title: "Trailhead Hiker · 3,075+ points",
    issuer: "Salesforce",
    date: "",
  },
];

const achievements: { value: string; label: string; href?: string }[] = [
  { value: "107", label: "LeetCode problems solved", href: "https://leetcode.com/u/Sanskar_Phougat/" },
  { value: "Top 15%", label: "TryHackMe globally · 40+ labs" },
  { value: "Merged PR", label: "SigmaHQ/sigma (docs + bug fix)", href: "https://github.com/SigmaHQ/sigma" },
  { value: "100+", label: "Students taught · AI Tronics Society" },
];

const inProgress = ["TryHackMe Jr Penetration Tester path", "PortSwigger Web Security Academy"];

export function Certifications() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".cert-item").forEach((el, i) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          delay: (i % 4) * 0.06,
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section id="certifications" ref={ref} className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-6 bg-primary opacity-70" />
            <span className="text-xs uppercase tracking-[0.4em] text-primary">Credentials</span>
          </div>
          <h2 className="text-4xl font-bold leading-tight sm:text-6xl">
            Certifications &amp; <span className="text-gradient">achievements.</span>
          </h2>
        </div>

        {/* ── Certifications ─────────────────────────────────── */}
        <div className="grid gap-5 md:grid-cols-2">
          {certifications.map((c) => {
            const body = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <FiAward className="h-6 w-6 flex-shrink-0 text-primary" />
                  {c.href && (
                    <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-primary">
                      Verify <FiArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug">{c.title}</h3>
                <p className="mt-1 text-sm text-primary">
                  {c.issuer}
                  {c.date && <span className="text-muted-foreground"> · {c.date}</span>}
                </p>
                {c.note && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.note}</p>}
              </>
            );
            const cls = `cert-item glass relative block rounded-2xl p-6 transition-all ${
              c.href ? "hover:-translate-y-1 hover:border-primary" : ""
            } ${c.highlight ? "md:col-span-2 neon-border" : ""}`;
            return c.href ? (
              <a key={c.title} href={c.href} target="_blank" rel="noreferrer" className={cls} data-cursor="hover">
                {body}
              </a>
            ) : (
              <div key={c.title} className={cls}>
                {body}
              </div>
            );
          })}
        </div>

        {/* ── Achievements ───────────────────────────────────── */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a) => {
            const inner = (
              <>
                <p className="text-2xl font-bold text-foreground">{a.value}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{a.label}</p>
              </>
            );
            return a.href ? (
              <a
                key={a.label}
                href={a.href}
                target="_blank"
                rel="noreferrer"
                className="cert-item glass rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-primary"
                data-cursor="hover"
              >
                {inner}
              </a>
            ) : (
              <div key={a.label} className="cert-item glass rounded-2xl p-6">
                {inner}
              </div>
            );
          })}
        </div>

        {/* ── In progress ────────────────────────────────────── */}
        <div className="cert-item mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">In progress</span>
          {inProgress.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
