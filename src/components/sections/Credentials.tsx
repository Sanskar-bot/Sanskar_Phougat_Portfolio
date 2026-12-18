import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const GREEN = "var(--neon-green)";

const certifications: { title: string; issuer: string; date: string; href?: string; highlight?: boolean }[] = [
  {
    title: "Claude Certified Developer – Foundations (CCDV-F)",
    issuer: "Anthropic",
    date: "Dec 2026",
    href: "https://www.credly.com/badges/2ff97e1c-e017-44cf-bd28-08f6d64c0b6d",
    highlight: true,
  },
  { title: "Google Cybersecurity Certificate", issuer: "Google", date: "2024" },
  { title: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services", date: "" },
  { title: "Salesforce Trailhead Hiker (3,075+ points)", issuer: "Salesforce", date: "" },
];

const achievements: { value: string; label: string; href?: string }[] = [
  { value: "Top 15%", label: "TryHackMe, globally (40+ labs)", href: "https://tryhackme.com/p/Sanskar2003" },
  { value: "107", label: "LeetCode problems solved", href: "https://leetcode.com/u/Sanskar_Phougat/" },
  { value: "Merged PR", label: "SigmaHQ/sigma, open source", href: "https://github.com/SigmaHQ/sigma" },
  { value: "100+", label: "Students taught in Python, Git & DSA workshops" },
];

const roles: { title: string; org: string; period: string }[] = [
  { title: "Research Intern", org: "CyberPeace Foundation, New Delhi", period: "Since May 2026" },
  { title: "Technical Head", org: "AI Tronics Society, JIIT Noida", period: "Aug 2023 – Present" },
  { title: "Treasurer", org: "MCR Robotics Hub, JIIT Noida", period: "Jun 2025 – May 2026" },
  { title: "Technical Volunteer", org: "MCR Robotics Hub, JIIT Noida", period: "Jul 2024 – Jun 2025" },
];

export function Credentials() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".cred-block").forEach((el, i) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          delay: i * 0.05,
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id="credentials" ref={ref} className="relative py-28">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="cred-block mb-14">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.35em]" style={{ color: GREEN }}>
              Credentials
            </span>
            <span style={{ color: GREEN, fontSize: "10px" }}>✦</span>
          </div>
          <h2
            className="text-5xl font-bold leading-tight sm:text-6xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}
          >
            Certified &amp; <span style={{ color: GREEN }}>involved.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Certifications, roles and numbers you can check.
          </p>
        </div>

        {/* Certifications */}
        <div className="cred-block grid gap-4 md:grid-cols-2">
          {certifications.map((c) => {
            const body = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <p className="font-semibold">{c.title}</p>
                  {c.href && <FiArrowUpRight className="h-4 w-4 shrink-0 text-primary" />}
                </div>
                <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                  {c.issuer}
                  {c.date && ` · ${c.date}`}
                  {c.href && " · Verify on Credly"}
                </p>
              </>
            );
            const cls = `glass block rounded-2xl p-6 transition-all hover:-translate-y-1 ${c.highlight ? "neon-border" : ""}`;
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

        {/* Achievements */}
        <div className="cred-block mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {achievements.map((a) => {
            const body = (
              <>
                <p className="text-2xl font-bold text-foreground">{a.value}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{a.label}</p>
              </>
            );
            return a.href ? (
              <a key={a.label} href={a.href} target="_blank" rel="noreferrer" className="glass rounded-2xl p-6 transition-all hover:-translate-y-1" data-cursor="hover">
                {body}
              </a>
            ) : (
              <div key={a.label} className="glass rounded-2xl p-6">
                {body}
              </div>
            );
          })}
        </div>

        {/* Roles */}
        <div className="cred-block mt-12">
          <div className="mb-5 flex items-center gap-4">
            <span className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: GREEN }}>
              Experience &amp; Leadership
            </span>
            <div className="h-px flex-1" style={{ background: "var(--tile-separator)" }} />
          </div>
          <div className="space-y-3">
            {roles.map((r) => (
              <div key={r.title + r.org} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
                <p>
                  <span className="font-semibold">{r.title}</span>
                  <span className="text-muted-foreground"> · {r.org}</span>
                </p>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{r.period}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
