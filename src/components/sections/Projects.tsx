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
  href: string;
  live?: string;
  categories: Category[];
  featured?: boolean;
}[] = [
  {
    n: "01",
    title: "Gatepass",
    tag: "Event Ticket Booking System · Live",
    desc: "Full-stack ticket booking app built test-first for Incubyte's TDD kata: register, search events, book and cancel tickets, plus an admin desk. A 20-thread concurrency test caught an overbooking race (7 tickets sold for 5 seats), fixed with one conditional SQL UPDATE that also blocks double cancels. 149 backend tests at 99% coverage, 39 frontend tests at 95%, CI on every push. AI coding agents (Claude) wrote most of the code under test-first rules I set, and I reviewed every milestone.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "JWT", "React", "TypeScript", "pytest", "Vitest", "GitHub Actions"],
    href: "https://github.com/Sanskar-bot/gatepass",
    live: "https://gatepass-three-pi.vercel.app",
    categories: ["Full-Stack", "Systems & Backend"],
    featured: true,
  },
  {
    n: "02",
    title: "MedVault",
    tag: "Zero-Trust Medical Data Platform",
    desc: "Doctor and patient portals for encrypted medical records: hybrid RSA + AES-256-GCM so the server stores only ciphertext, consent-based time-limited doctor access, and audit logs. Hindi/English voice dictation runs Faster-Whisper and a local LLM (Ollama, JSON-only) with a grounding check that drops anything not in the transcript. Fixed 25 security issues including an IDOR, 200+ pytest tests, query latency cut 42% with indexes and pooling.",
    stack: ["Python", "Flask", "PostgreSQL", "AES-256-GCM", "RSA", "Faster-Whisper", "Ollama", "Docker", "AWS EC2"],
    href: "https://github.com/Sanskar-bot/medical-data-decentralisation",
    categories: ["Full-Stack", "Systems & Backend", "AI / ML"],
    featured: true,
  },
  {
    n: "03",
    title: "Clarifact",
    tag: "AI-Powered Real-Time Fact Checker",
    desc: "Manifest V3 Chrome Extension that fact-checks selected text on any page and shows the verdict in an injected sidebar. An Express backend runs web search (Tavily), source scraping and NLP scoring, then asks Nvidia Nemotron Nano 30B on Amazon Bedrock for a verdict. Prompts and output formats tuned across 1,000+ test cases. Built during my CyberPeace internship and deployed on Render.",
    stack: ["JavaScript", "Chrome Extension MV3", "Amazon Bedrock", "Nvidia Nemotron", "Tavily API", "Express", "Render"],
    href: "https://github.com/Sanskar-bot/clarifact",
    categories: ["AI / ML", "Browser Extension"],
    featured: true,
  },
  {
    n: "04",
    title: "PassGuard",
    tag: "Offline Password Strength Analyzer · Live",
    desc: "Web app and Manifest V3 extension (Chrome, Firefox, Edge) that scores passwords entirely offline: entropy scoring, trie-based substring search with leet-speak normalization, keyboard-walk detection, and a CUPP-inspired personal attack engine in a Web Worker. Breach checks use HaveIBeenPwned's k-anonymity API, so only a hash prefix leaves the device. Shadow DOM UI hardened with a Content Security Policy.",
    stack: ["JavaScript", "Chrome Extension MV3", "Web Workers", "Trie Search", "HIBP k-Anonymity", "Shadow DOM"],
    href: "https://github.com/Sanskar-bot/PassGuard",
    live: "https://passguard-two.vercel.app",
    categories: ["Browser Extension", "Systems & Backend"],
  },
  {
    n: "05",
    title: "PhishingCheck4U",
    tag: "Email Phishing Risk-Scoring API",
    desc: "FastAPI service that scores emails with 15 detection rules: SPF, DKIM and DMARC results, Reply-To mismatch, spoofed display names, suspicious TLDs, shortened URLs, risky attachments and 25+ phishing keywords. WHOIS, AbuseIPDB and VirusTotal lookups back every verdict with a report explaining why. About 90% accuracy on 500 samples, with false positives cut 23% by iterative tuning.",
    stack: ["Python", "FastAPI", "SQL", "AbuseIPDB", "VirusTotal API", "WHOIS"],
    href: "https://github.com/Sanskar-bot/PhishingCheck4U",
    categories: ["AI / ML", "Systems & Backend"],
  },
  {
    n: "06",
    title: "VaultZero",
    tag: "Zero-Knowledge Password Manager",
    desc: "Password manager where the server only ever stores ciphertext. A TypeScript crypto core (Argon2id key derivation, AES-256-GCM) is shared by the browser extension and clients, behind a Node/Express/Prisma REST API with a GraphQL layer. Phishing-aware origin matching for autofill, dual-path recovery, and per-entry sharing PINs.",
    stack: ["TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "GraphQL", "AES-256-GCM", "Argon2id"],
    href: "https://github.com/Sanskar-bot/VaultZero",
    categories: ["Full-Stack", "Browser Extension"],
  },
  {
    n: "07",
    title: "E2E Attack Lab",
    tag: "Interactive MITM Attack Demo & Dashboard",
    desc: "Three-act live demo of a key-substitution Man-in-the-Middle attack: an mitmproxy script swaps RSA public keys mid-handshake so the attacker reads an AES-GCM encrypted chat, until fingerprint verification ends the session. A live dashboard visualises the attack in real time. Built for CyberPeace Foundation as an educational tool.",
    stack: ["Python", "React", "Flask", "mitmproxy", "Wireshark", "AES-256-GCM", "RSA"],
    href: "https://github.com/Sanskar-bot/E2E-Encryption-Attack-Lab",
    categories: ["Full-Stack", "Systems & Backend"],
  },
  {
    n: "08",
    title: "VaultStream",
    tag: "Encrypted Camera Streaming",
    desc: "Self-hosted camera streaming over HTTPS. Every frame is encrypted with AES-128-GCM using a PBKDF2-HMAC-SHA256 key (100,000 iterations) before it leaves the client. Server-Sent Events stream live logs to a dashboard, and a one-click script provisions TLS certificates for the local network.",
    stack: ["Python", "Flask", "AES-128-GCM", "PBKDF2", "SSE", "HTTPS", "OpenSSL"],
    href: "https://github.com/Sanskar-bot/secure-media-encryption",
    categories: ["Full-Stack", "Systems & Backend"],
  },
  {
    n: "09",
    title: "TaskFlow API",
    tag: "Task Management REST API",
    desc: "REST API for users and tasks built with Spring Boot and PostgreSQL: JWT authentication, flexible querying, and a layered Repository/Service/Controller design that keeps each module easy to extend.",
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
            Full-stack apps, security tools, AI integrations and browser extensions, with live demos where they are deployed.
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
              data-cursor="hover"
            >
              {/* Whole card opens the repo */}
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.title} on GitHub`}
                className="absolute inset-0 z-0"
              />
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
                <FiArrowUpRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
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
              {/* Repo + live links */}
              <div className="relative z-10 mt-6 flex flex-wrap gap-3 text-[11px] uppercase tracking-widest">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  GitHub <FiArrowUpRight className="h-3 w-3" />
                </a>
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 font-semibold text-primary-foreground transition-transform hover:scale-105"
                  >
                    Live demo <FiArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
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
