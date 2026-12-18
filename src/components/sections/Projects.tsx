import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ["All", "Full-Stack", "Systems & Backend", "AI / ML", "Browser Extension"] as const;
type Category = (typeof CATEGORIES)[number];

const projects: {
  n: string;
  title: string;
  tag: string;
  desc: string;
  stack: string[];
  href?: string;
  live?: string;
  categories: Category[];
  featured?: boolean;
}[] = [
  {
    n: "01",
    title: "Gatepass",
    tag: "Event Ticket Booking System",
    desc: "Full-stack booking app: JWT auth, event search with URL filters, booking and cancellation, and an admin console. A test firing 20 simultaneous bookings at a 5-seat event oversold it, so read-check-write was replaced with one conditional SQL UPDATE. Layered design (framework-free domain, services behind ports, SQLAlchemy repositories), 149 backend tests at 99% coverage and 39 frontend tests, built test-first with AI coding agents under written TDD rules.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "React", "TypeScript", "pytest", "Vitest", "GitHub Actions"],
    href: "https://github.com/Sanskar-bot/gatepass",
    live: "https://gatepass-three-pi.vercel.app",
    categories: ["Full-Stack", "Systems & Backend"],
    featured: true,
  },
  {
    n: "02",
    title: "MedVault",
    tag: "Zero-Trust Medical Data Platform",
    desc: "Doctor and patient portals for encrypted medical records: client-side RSA-4096 + AES-256-GCM so the server stores only ciphertext, consent-based time-limited doctor access, and audit logs. Cut query latency 42% with query-plan tuning, indexes and pooling; fixed 25 security issues (including an IDOR) backed by 200+ pytest tests. Hindi/English voice dictation runs Faster-Whisper and a local LLM with a grounding check that drops anything not in the transcript.",
    stack: ["Python", "Flask", "PostgreSQL", "AES-256-GCM", "RSA-4096", "Faster-Whisper", "Ollama", "Docker", "AWS EC2"],
    href: "https://github.com/Sanskar-bot/medical-data-decentralisation",
    categories: ["Full-Stack", "Systems & Backend", "AI / ML"],
    featured: true,
  },
  {
    n: "03",
    title: "PassGuard",
    tag: "Offline Password-Strength Extension",
    desc: "Browser extension that analyses password strength fully offline. Entropy scoring, trie-based substring search with leet-speak normalization, keyboard-walk detection, and a CUPP-inspired personalized attack engine in a Web Worker. Shadow DOM UI with CSP hardening, Diceware passphrases, and a HaveIBeenPwned k-anonymity check where only a hash prefix leaves the device. Runs on Chrome, Firefox and Edge.",
    stack: ["JavaScript", "Manifest V3", "Web Workers", "Shadow DOM", "Trie Search", "k-Anonymity"],
    href: "https://github.com/Sanskar-bot/PassGuard",
    live: "https://passguard-two.vercel.app",
    categories: ["Browser Extension"],
    featured: true,
  },
  {
    n: "04",
    title: "Clarifact",
    tag: "AI-Powered Real-Time Fact Checker",
    desc: "Manifest V3 Chrome extension that fact-checks selected text on any page. An Express backend runs web search, source scraping and NLP scoring, then an LLM verdict (Nemotron Nano 30B on AWS Bedrock) shown in an injected sidebar. Prompts and outputs tuned across 1,000+ test cases; backend deployed on Render.",
    stack: ["JavaScript", "Chrome Extension MV3", "Node.js", "Express", "AWS Bedrock", "REST API"],
    href: "https://github.com/Sanskar-bot/clarifact",
    categories: ["AI / ML", "Browser Extension"],
  },
  {
    n: "05",
    title: "PhishingCheck4U",
    tag: "Email Phishing Risk-Scoring API",
    desc: "FastAPI service with a 15-rule scoring engine (SPF, DKIM, DMARC, Reply-To mismatch, spoofed display names, suspicious TLDs, risky attachments) plus WHOIS, AbuseIPDB and VirusTotal lookups. About 90% accuracy on 500 samples, with false positives cut 23% by iterative tuning. Every verdict comes with a report explaining why.",
    stack: ["Python", "FastAPI", "SQL", "AbuseIPDB", "VirusTotal API", "WHOIS"],
    href: "https://github.com/Sanskar-bot/PhishingCheck4U",
    categories: ["Systems & Backend"],
  },
  {
    n: "06",
    title: "VaultZero",
    tag: "Zero-Knowledge Password Manager",
    desc: "TypeScript crypto core (Argon2id key derivation, AES-256-GCM) shared by the browser extension and clients, behind a Node/Express/Prisma REST API with a GraphQL layer. The server only ever stores ciphertext.",
    stack: ["TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "GraphQL", "Argon2id"],
    href: "https://github.com/Sanskar-bot/VaultZero",
    categories: ["Full-Stack", "Browser Extension"],
  },
  {
    n: "07",
    title: "E2E Attack Lab",
    tag: "Interactive MITM Attack Demo",
    desc: "Three-act man-in-the-middle demo built for CyberPeace Foundation: an attacker reads an encrypted chat after an RSA key swap, then loses access once fingerprint verification ends the session.",
    stack: ["Python", "RSA", "AES-GCM", "mitmproxy", "Wireshark", "Burp Suite"],
    href: "https://github.com/Sanskar-bot/E2E-Encryption-Attack-Lab",
    categories: ["Systems & Backend"],
  },
  {
    n: "08",
    title: "SecureStream",
    tag: "Encrypted Camera Streaming",
    desc: "Self-hosted camera streaming over HTTPS with AES-128-GCM on every frame, PBKDF2-HMAC-SHA256 key derivation (100,000 iterations), and a live dashboard.",
    stack: ["Python", "Flask", "AES-128-GCM", "PBKDF2", "TLS"],
    categories: ["Systems & Backend"],
  },
  {
    n: "09",
    title: "TaskFlow API",
    tag: "Task Management REST API",
    desc: "Spring Boot + PostgreSQL REST API for users and tasks with secure authentication, flexible querying and a layered Repository/Service/Controller design.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "JWT", "REST API"],
    href: "https://github.com/Sanskar-bot/A-Task-Management-REST-API-in-Java",
    categories: ["Systems & Backend"],
  },
];

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Category>("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.categories.includes(active));

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".proj-card").forEach((card) => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 85%" },
      });
    });
  }, { scope: ref });

  return (
    <section id="projects" ref={ref} className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-6 bg-primary opacity-70" />
              <span className="text-xs uppercase tracking-[0.4em] text-primary">Selected Work</span>
            </div>
            <h2 className="text-4xl font-bold leading-tight sm:text-6xl">
              Things I've <span className="text-gradient">shipped.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Full-stack apps, backend APIs, security tooling and AI integrations — tested, deployed, and several of them live.
          </p>
        </div>

        {/* ── Filter tabs ────────────────────────────────────── */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-1.5 text-[11px] uppercase tracking-widest transition-all duration-200 ${
                active === cat
                  ? "bg-primary text-primary-foreground shadow-[var(--shadow-neon)]"
                  : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Cards grid ─────────────────────────────────────── */}
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((p) => (
            <div
              key={p.n}
              className="proj-card group relative overflow-hidden rounded-3xl glass p-8 transition-all hover:-translate-y-1"
            >
              {/* Featured accent */}
              {p.featured && (
                <span
                  className="absolute right-6 top-6 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest"
                  style={{ background: "var(--gradient-hero)", color: "var(--color-primary-foreground)" }}
                >
                  Featured
                </span>
              )}

              {/* Hover glow */}
              <div
                className="absolute inset-0 -z-10 opacity-0 transition-opacity group-hover:opacity-100"
                style={{ background: "var(--gradient-hero)", filter: "blur(60px)", opacity: 0.15 }}
              />

              <div className="flex items-start justify-between">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{p.n}</span>
                {p.live && (
                  <span className={`flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-primary ${p.featured ? "mr-20" : ""}`}>
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                    Live
                  </span>
                )}
              </div>

              <h3 className="mt-8 text-3xl font-bold">{p.title}</h3>
              <p className="mt-1 text-sm text-primary">{p.tag}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Category chips */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.categories.map((c) => (
                  <span
                    key={c}
                    className="rounded-full px-2 py-0.5 text-[9px] uppercase tracking-widest"
                    style={{ background: "oklch(from var(--primary) l c h / 12%)", color: "var(--primary)" }}
                  >
                    {c}
                  </span>
                ))}
              </div>

              {/* Links */}
              {(p.live || p.href) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="hover"
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105"
                    >
                      Live demo <FiArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="hover"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      Source <FiArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── View all on GitHub ──────────────────────────────── */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/Sanskar-bot?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-muted-foreground transition-all hover:border-primary hover:text-primary"
          >
            View all repositories on GitHub
            <FiArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
