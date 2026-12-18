import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { CopyEmail } from "@/components/CopyEmail";
import { usePageTitle } from "@/hooks/usePageTitle";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/story")({
  component: StoryPage,
});

/* ──────────────────────────────────────────────────────────────────────────
   Content. Everything below is Sanskar's own account; numbers that appear
   (25 issues, 200+ tests, 149 tests, top 15%) are verified elsewhere on the site.
   ────────────────────────────────────────────────────────────────────────── */

const CHAPTERS = [
  { id: "at-a-glance", label: "At a glance" },
  { id: "about-me", label: "About me" },
  { id: "ece-to-security", label: "ECE to security" },
  { id: "why-cybersecurity", label: "Why cybersecurity" },
  { id: "journey", label: "Learning log" },
  { id: "tryhackme-journey", label: "TryHackMe" },
  { id: "projects-taught-me", label: "Projects that taught me" },
  { id: "what-defines-me", label: "Principles" },
  { id: "currently-exploring", label: "Exploring now" },
  { id: "failures-lessons", label: "Failures & lessons" },
  { id: "small-facts", label: "Small facts" },
  { id: "beyond-tech", label: "Beyond tech" },
  { id: "future-goals", label: "Direction" },
  { id: "work-with-me", label: "Work with me" },
] as const;

const JOURNEY = [
  {
    title: "Electronics & Communication Engineering",
    period: "2023 — present",
    story:
      "I chose ECE because I wanted to understand both layers — hardware and software. Most engineers specialize in one. ECE forces you to see the boundary between them, which is where the interesting problems tend to live.",
    lesson: "Systems thinking: not just what a thing does, but why it was built to trust what it trusts.",
  },
  {
    title: "Networking fundamentals",
    period: "2023",
    story:
      "TCP/IP, routing, DNS. Standard textbook material. But somewhere in there I kept noticing something that didn't sit right: every protocol makes assumptions about trust. TCP assumes the endpoint is who it claims. DNS assumes resolvers are honest.",
    lesson: "Every protocol is a trust model. Security is what happens when you take that seriously.",
  },
  {
    title: "Cybersecurity fundamentals",
    period: "2023",
    story:
      "ARP poisoning. MITM attacks. SQL injection. Not because I wanted to break things, but because breaking things is the fastest way to understand how they were designed to work — and where those design assumptions break down.",
    lesson: "The best way to understand a system's defences is to find where they aren't.",
  },
  {
    title: "TryHackMe",
    period: "2023 — present",
    story:
      "Theory only takes you so far. You can read about buffer overflows until you know the stack layout cold, then open a terminal and have no idea where to start. TryHackMe fixed that. Top 15% globally — less important than the fact that I genuinely look forward to each session.",
    lesson: "Knowing something and being able to do it are very different skills. Close the gap.",
  },
  {
    title: "Cryptography & secure systems",
    period: "2023 — present",
    story:
      "Encryption is not paranoia. It's engineering. Once I understood the math — why AES-256-GCM is the choice it is, how ECDH works, what authenticated encryption actually provides — security stopped feeling like a dark art.",
    lesson: "Cryptography is applied mathematics for building trust between parties that cannot meet.",
  },
  {
    title: "VaultZero",
    period: "2024 — 2025",
    story:
      "My own password manager. Not because the world needs one — it doesn't — but because I needed to understand every layer of storing secrets properly. Zero-knowledge encryption. TypeScript. A product I'd actually trust with my own data.",
    lesson: "Build what you'd use. Trust yourself enough to build it properly.",
  },
  {
    title: "MedVault",
    period: "2025 — 2026",
    story:
      "A zero-trust medical records platform: the server stores only ciphertext, doctors get consent-based, time-limited access, and every action is audit-logged. Then I added Hindi/English voice dictation with Faster-Whisper and a local LLM, plus a grounding check that throws away anything the doctor didn't actually say. A security review of my own code found 25 issues, including an IDOR. 200+ tests keep them fixed.",
    lesson: "Trust the format, verify the content. An LLM's JSON can be perfectly valid and still wrong.",
  },
  {
    title: "Healthcare security research, CyberPeace Foundation",
    period: "2026",
    story:
      "My research internship at CyberPeace Foundation, including a case study of the 2022 AIIMS Delhi ransomware attack. Healthcare data is terrifying from a security perspective — sensitive records, legacy systems, complex org structures, and real consequences for breaches. That research shaped how I designed MedVault.",
    lesson: "Security isn't just about technical controls. It's about understanding human systems too.",
  },
  {
    title: "E2E Encryption Attack Lab",
    period: "2026",
    story:
      "A three-act MITM demonstration, progressing from plaintext to AES-256-GCM. I wanted to make the invisible visible. To show, clearly, why encryption isn't optional in serious systems.",
    lesson: "The best way to explain a concept is to build something that makes it tangible.",
  },
  {
    title: "Claude Certified Developer — Foundations",
    period: "Dec 2026",
    story:
      "Passed Anthropic's proctored Claude Certified Developer – Foundations exam: the Claude API, tool use, MCP, agents, context engineering and prompt-injection defense. I use Claude Code every day, so this was about understanding the platform properly, not just using it.",
    lesson: "Using a tool daily and understanding how it works are two different things. Get both.",
  },
  {
    title: "Gatepass",
    period: "Dec 2026",
    story:
      "A ticket booking system built test-first for Incubyte's TDD kata, in two days, with AI coding agents working under rules I wrote. A 20-thread test sold 7 tickets for 5 seats; one conditional SQL UPDATE fixed it. 149 backend tests, 39 frontend tests, live on Vercel. I documented exactly which parts the AI wrote.",
    lesson: "With AI writing code, my job moved to the process: clear rules, real tests, honest history.",
  },
];

const PROJECT_LESSONS = [
  {
    title: "E2E Encryption Attack Lab",
    tag: "CyberPeace Foundation",
    why: "I built this for a research assignment: a three-act MITM demonstration progressing from plaintext to AES-256-GCM encrypted traffic.",
    what: "The key was design: showing someone why encryption isn't optional, turning textbook equations into observable actions.",
    learned:
      "Security education is most effective when it visually demonstrates why the attacker wins, making defense intuitive.",
  },
  {
    title: "AIIMS healthcare security research",
    tag: "CyberPeace research internship",
    why: "Healthcare security is underserved: sensitive records, legacy infrastructure, and real human stakes.",
    what: "Spent weeks threat modeling before writing code, mapping how information flows through systems to expose systemic trust gaps.",
    learned: "Vulnerabilities are rarely purely technical; they inherit structural, human, and institutional weaknesses.",
  },
  {
    title: "VaultZero",
    tag: "Personal project",
    why: "I wanted Google Password Manager's seamlessness, but with a guarantee Google can't make: the server only ever sees ciphertext. Every design decision followed from that single constraint.",
    what: "Argon2id derives the vault key locally each session — the master password never leaves the device. AES-256-GCM encrypts every entry client-side. A phishing-aware browser extension verifies the autofill origin before releasing credentials. Dual-path recovery (master password or a one-time recovery key) covers the forgotten-password case while keeping the zero-knowledge guarantee intact. The feature I'm most proud of: per-entry sharing PINs — a way to let someone use a saved login on your unlocked device without ever seeing the real password.",
    learned:
      "Designing around a single hard guarantee — server blindness — eliminates entire classes of architectural decisions and forces you to own every trust boundary yourself.",
  },
  {
    title: "Gatepass",
    tag: "TDD kata · live",
    why: "Incubyte's ticket-booking TDD kata, and my first real test of building with AI agents under strict rules.",
    what: "I wrote the plan and the rules (a red must fail on an assertion, commit right after the test run, never rewrite history), chose the stack, and reviewed every milestone. The agents wrote most of the code. A 20-thread concurrency test exposed an overbooking race that one atomic UPDATE fixed.",
    learned:
      "The history only meant something after I set clear rules. An honest, fast history explained in the README beats a faked slow one.",
  },
];

const PRINCIPLES = [
  { title: "I learn by building", desc: "Reading specs is useful; compiling code, writing tests, and running exploits is where the real knowledge is acquired." },
  { title: "First-principles understanding", desc: "I prefer knowing what is happening down at the protocol, hardware, and mathematical layer instead of treating tools as magic boxes." },
  { title: "Breaking complex systems down", desc: "I enjoy dissecting large, intimidating problems into simple, testable, and logically sound components." },
  { title: "Depth over hype", desc: "I prioritize a solid foundation in cryptographic primitives, networking, and system internals over chasing temporary tech trends." },
  { title: "Document everything", desc: "Design docs, lessons learned, and failure logs are how I track my own learning." },
];

const EXPLORING = [
  { area: "Zero-knowledge systems", status: "Studying", progress: "Understanding zk-SNARKs and algebraic circuits" },
  { area: "Modern cryptography", status: "Studying", progress: "Hybrid key wrapping, post-quantum candidates" },
  { area: "AI-assisted engineering", status: "Building", progress: "Claude Code, agent workflows, MCP and prompt-injection defense" },
  { area: "Secure authentication", status: "Building", progress: "WebAuthn passkeys, FIDO2 flows, device binding" },
  { area: "Browser security", status: "Experimenting", progress: "CSP bypasses, origin models, DOM XSS" },
  { area: "Offensive security", status: "Practising", progress: "TryHackMe advanced rooms, Active Directory, binary exploitation" },
  { area: "System design", status: "Studying", progress: "High-throughput secure APIs" },
];

const FAILURES = [
  {
    title: "The encryption I thought I invented",
    body: "Spent a weekend designing a symmetric encryption scheme that felt elegant. Went to write up the security proof and found a paper from 2009 demonstrating that exact approach was trivially broken. This is why you don't roll your own crypto. The lesson wasn't just 'read the literature first.' It was: clever is not the same as correct.",
    takeaway: "Standing on shoulders is not cheating. It's the point.",
  },
  {
    title: "The scraper that worked locally",
    body: "A web scraper that passed every test I ran. Then it went to production and immediately failed. I had hardcoded assumptions about HTML structure that were completely obvious in retrospect — and that took me a week to find because I kept looking for complex bugs. The bug was simple. My assumptions were the problem.",
    takeaway: "Test your assumptions. Not just your code.",
  },
  {
    title: "The collaboration that wasn't",
    body: "A group project that fell apart not from technical failure but from a communication failure. We had different definitions of 'done.' Different levels of investment. That's harder to debug than any code issue — because there's no stack trace for 'we didn't actually agree on what we were building.'",
    takeaway: "Align on the definition of done before writing a single line.",
  },
];

const SMALL_FACTS = [
  "My hostel room looks like a server room. Not planned — just what happens when you build constantly.",
  "I debug code at 2 AM more often than I'd like to admit.",
  "I've read the Diffie-Hellman paper multiple times. Still find it remarkable.",
  "I once spent 3 hours on a bug that had a 3-line fix. Those hours taught me something the fix never would have.",
  "I keep a physical notebook for ideas that don't fit in code.",
  "My first 'security' project was a Caesar cipher decoder in school. I was very impressed with myself.",
];

const BEYOND = [
  { label: "Reading", text: "Non-fiction on systems thinking, cognitive science, and computer history." },
  { label: "Experiments", text: "Small scripts and setups to understand protocol details." },
  { label: "Hackathons", text: "A few entries, mostly losses. Each one taught me about working under pressure and aligning with new teammates." },
  { label: "Team dynamics", text: "Clear communication and agreement on goals matter as much to shipping software as code design does." },
  { label: "Pattern matching", text: "Spotting trust models in everyday, non-technical settings." },
  { label: "Hostel life", text: "Late-night debugging, shared setups, and friendships built while learning." },
];

const DIRECTION = [
  { label: "Near term", text: "Understand zero-knowledge proofs deeply enough to build real, low-level circuits — understanding the proof math, not just importing libraries." },
  { label: "Medium term", text: "Contribute to security infrastructure where a compromise carries real human stakes, such as healthcare systems." },
  { label: "Long term", text: "Work at the interface of research and production engineering, making modern security practical to adopt." },
];

const TRUST_LAYERS = [
  { layer: "Application", assumes: "the transport is secure" },
  { layer: "TLS", assumes: "certificate authorities are honest" },
  { layer: "TCP", assumes: "IP delivery is reliable" },
  { layer: "IP", assumes: "routing is honest" },
  { layer: "Link / physical", assumes: "the medium is trusted" },
];

/* ──────────────────────────────────────────────────────────────────────────
   Building blocks
   ────────────────────────────────────────────────────────────────────────── */

function Chapter({
  id,
  index,
  title,
  standfirst,
  children,
}: {
  id: string;
  index: number;
  title: string;
  standfirst?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 pt-16 first:pt-0 md:pt-20">
      <Reveal className="rule-top pt-6">
        <p className="label" aria-hidden="true">
          Chapter {String(index).padStart(2, "0")}
        </p>
        <h2 id={`${id}-title`} className="mt-3 text-[26px] leading-[1.2] text-fg sm:text-[32px]">
          {title}
        </h2>
        {standfirst && <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-fg-2">{standfirst}</p>}
      </Reveal>
      <Reveal className="mt-8" delay={60}>
        {children}
      </Reveal>
    </section>
  );
}

/** Body copy for long-form reading. */
function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-[64ch] space-y-5 text-[17px] leading-[1.75] text-fg-2">{children}</div>;
}

/** A single pulled-out idea; teal rule on the left, no box. */
function Aside({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="my-8 max-w-[64ch] border-l-2 border-teal pl-5">
      <p className="label text-teal">{title}</p>
      <div className="mt-2 text-[17px] leading-[1.7] text-fg">{children}</div>
    </aside>
  );
}

/** Hairline-ruled definition rows: term on the left, detail on the right. */
function Rows({ items }: { items: { term: ReactNode; detail: ReactNode }[] }) {
  return (
    <dl className="border-t border-line">
      {items.map((it, i) => (
        <div key={i} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[200px_1fr] sm:gap-8">
          <dt className="text-[15px] font-medium text-fg">{it.term}</dt>
          <dd className="text-[15px] leading-relaxed text-fg-2">{it.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Chapters
   ────────────────────────────────────────────────────────────────────────── */

function LearningLog() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ol className="border-t border-line">
      {JOURNEY.map((stage, i) => {
        const isOpen = open === i;
        const panelId = `journey-panel-${i}`;
        return (
          <li key={stage.title} className="border-b border-line">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 py-4 text-left sm:grid-cols-[2.5rem_1fr_9rem_1.25rem]"
            >
              <span className="font-mono text-[13px] text-fg-3">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[16px] font-medium text-fg transition-colors group-hover:text-teal">{stage.title}</span>
              <span className="col-start-2 font-mono text-[12px] text-fg-3 sm:col-start-auto sm:text-right">{stage.period}</span>
              <span
                aria-hidden="true"
                className="row-start-1 col-start-3 text-fg-3 transition-transform duration-[var(--dur-ui)] sm:col-start-4"
                style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
              >
                +
              </span>
            </button>
            <div
              id={panelId}
              className="grid transition-[grid-template-rows] duration-[var(--dur-panel)] ease-[var(--ease-out)]"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              inert={!isOpen}
            >
              <div className="overflow-hidden">
                <div className="max-w-[62ch] pb-6 pl-[3.25rem]">
                  <p className="text-[16px] leading-[1.7] text-fg-2">{stage.story}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-fg">
                    <span className="label mr-2 text-teal">Lesson</span>
                    {stage.lesson}
                  </p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function OnThisPage({ activeId, onNavigate }: { activeId: string; onNavigate?: () => void }) {
  return (
    <ol className="space-y-0.5">
      {CHAPTERS.map((c, i) => {
        const active = activeId === c.id;
        return (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              onClick={onNavigate}
              aria-current={active ? "location" : undefined}
              className={`group flex items-baseline gap-3 border-l py-1.5 pl-3 text-[14px] transition-colors duration-[var(--dur-ui)] ${
                active ? "border-teal text-fg" : "border-line text-fg-2 hover:border-line-strong hover:text-fg"
              }`}
            >
              <span className="font-mono text-[11px] text-fg-3">{String(i + 1).padStart(2, "0")}</span>
              {c.label}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Page
   ────────────────────────────────────────────────────────────────────────── */

function StoryPage() {
  usePageTitle("The longer story — Sanskar Phougat");
  const [activeId, setActiveId] = useState<string>(CHAPTERS[0].id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiveId(e.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  let n = 0;
  const next = () => ++n;

  return (
    <div className="min-h-screen bg-bg text-fg">
      <Navbar />

      <main id="main">
        {/* ── Header ─────────────────────────────────────────────────── */}
        <header className="wrap pb-16 pt-32 md:pb-20 md:pt-40">
          <nav aria-label="Breadcrumb" className="hero-in">
            <ol className="flex items-center gap-2 text-[14px] text-fg-3">
              <li>
                <Link to="/" className="link">
                  Portfolio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg-2">
                Story
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="hero-in md:col-span-8" style={{ animationDelay: "60ms" }}>
              <p className="label">The longer version</p>
              <h1 className="mt-4 text-[44px] font-semibold leading-[1.02] tracking-[-0.02em] text-fg sm:text-[64px]">
                Behind the portfolio<span className="text-teal">.</span>
              </h1>
              <p className="mt-6 max-w-[56ch] text-[18px] leading-relaxed text-fg-2">
                A more personal look at the curiosity, failures, experiments and ideas that shaped the person behind the
                projects. It takes about ten minutes; the chapters stand on their own.
              </p>
            </div>

            <dl
              className="hero-in grid grid-cols-[96px_1fr] content-start gap-x-4 gap-y-3 self-end border-t border-line pt-5 text-[14px] md:col-span-4"
              style={{ animationDelay: "120ms" }}
            >
              <dt className="label pt-0.5">Studying</dt>
              <dd className="text-fg">B.Tech ECE, JIIT Noida — 2027</dd>
              <dt className="label pt-0.5">Currently</dt>
              <dd className="text-fg">Research intern, CyberPeace Foundation</dd>
              <dt className="label pt-0.5">Ranked</dt>
              <dd className="text-fg">Top 15% on TryHackMe</dd>
              <dt className="label pt-0.5">Certified</dt>
              <dd className="text-fg">Claude Certified Developer — Foundations</dd>
            </dl>
          </div>
        </header>

        {/* ── Body ───────────────────────────────────────────────────── */}
        <div className="wrap grid gap-10 pb-24 lg:grid-cols-12 lg:gap-8">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="label mb-4">On this page</p>
              <OnThisPage activeId={activeId} />
            </nav>
          </aside>

          {/* Compact contents for smaller screens */}
          <details className="group rounded-[6px] border border-line bg-surface lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-[15px] text-fg">
              On this page
              <span aria-hidden="true" className="text-fg-3 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <nav aria-label="On this page" className="px-4 pb-4">
              <OnThisPage activeId={activeId} />
            </nav>
          </details>

          <div className="min-w-0 lg:col-span-8 lg:col-start-5">
            <Chapter id="at-a-glance" index={next()} title="At a glance">
              <Rows
                items={[
                  { term: "Focus", detail: "Cybersecurity, cryptography, secure systems, backend engineering" },
                  { term: "Current interests", detail: "Offensive security, zero-knowledge systems, identity and authentication, security research" },
                  { term: "How I learn", detail: "Build-first and project-driven; then I try to break what I built" },
                  { term: "In progress", detail: "VaultZero — a zero-knowledge password manager in TypeScript" },
                  { term: "Open to", detail: "Internships and entry-level roles in security engineering, backend, and research placements" },
                ]}
              />
            </Chapter>

            <Chapter id="about-me" index={next()} title="About me">
              <Prose>
                <p>
                  The honest version of how I got into cybersecurity starts with a question I couldn't stop asking:{" "}
                  <span className="text-fg">how does this actually work?</span> Not at a surface level. All the way down.
                  Why does this protocol trust that? What breaks if that assumption is wrong?
                </p>
                <p>
                  I'm an Electronics and Communication Engineering student at JIIT. That forces me to see the boundary
                  between hardware and software, which is exactly where the most interesting security vulnerabilities tend
                  to live.
                </p>
              </Prose>
              <Aside title="Why it matters">
                Security isn't a dark art; it's the process of identifying the gap between what a system designer assumed
                was true, and what is actually true in the real world.
              </Aside>
            </Chapter>

            <Chapter
              id="ece-to-security"
              index={next()}
              title="ECE to security"
              standfirst="Understanding the boundary between hardware and software."
            >
              <Prose>
                <p>
                  Most engineers specialise in hardware or software. ECE forces you to understand both layers. Signal
                  processing gave me intuition about noise and degradation. Communication systems taught me about protocols
                  and the assumptions buried inside them.
                </p>
              </Prose>
              <Aside title="The realisation">
                Every communication protocol is a trust model. TCP assumes endpoint identity. DNS assumes resolver
                integrity. Security is what happens when you look for where these assumptions break down.
              </Aside>
              <Prose>
                <p>
                  ECE gave me a habit I've never been able to shake: asking{" "}
                  <em className="text-fg">“what's assumed here, and what happens if that assumption breaks?”</em> That
                  question turns out to be almost the entire discipline of security engineering.
                </p>
              </Prose>
            </Chapter>

            <Chapter id="why-cybersecurity" index={next()} title="Why cybersecurity">
              <Prose>
                <p>
                  My introduction to security wasn't dramatic. It was a networking lecture on TCP/IP packets. I had this
                  quiet realisation: I had no way of verifying that the packet I was receiving actually came from who it
                  claimed.
                </p>
                <p>
                  I went down a rabbit hole of ARP poisoning, DNS spoofing, and man-in-the-middle attacks. Not to exploit,
                  but to understand how a globally trusted system could be so structurally naive about verification.
                </p>
              </Prose>

              <figure className="mt-10 max-w-[64ch]">
                <figcaption className="label mb-3">Fig. — What each layer takes on trust</figcaption>
                <ol className="border-t border-line">
                  {TRUST_LAYERS.map((l) => (
                    <li key={l.layer} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-3 text-[15px]">
                      <span className="text-fg">{l.layer}</span>
                      <span className="text-fg-2">
                        assumes <span className="text-amber">{l.assumes}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </figure>

              <Aside title="Takeaway">
                I'm less interested in the exploit itself and more interested in the design choices. Security is the art
                of robust system design.
              </Aside>
            </Chapter>

            <Chapter
              id="journey"
              index={next()}
              title="Learning log"
              standfirst="The steps that shaped me as an engineer. Open any entry for the story and the lesson."
            >
              <LearningLog />
              <p className="mt-6 text-[15px] text-fg-2">
                The day-by-day version lives in the{" "}
                <Link to="/timeline" className="link">
                  learning log
                </Link>
                .
              </p>
            </Chapter>

            <Chapter
              id="tryhackme-journey"
              index={next()}
              title="TryHackMe"
              standfirst="Bridging the gap between reading about an attack and carrying it out."
            >
              <div className="grid gap-10 md:grid-cols-[1fr_220px]">
                <Prose>
                  <p>
                    I started TryHackMe because theory only takes you so far. You can read about buffer overflows until you
                    know the stack layout cold. Then you open a terminal and your first thought is:{" "}
                    <em className="text-fg">“where do I even start?”</em>
                  </p>
                  <p>
                    TryHackMe fixed that. It forces you to execute: to fail in a controlled environment, analyse why, and
                    try again. The feedback loop is tight enough to turn confusion into working intuition.
                  </p>
                  <p>
                    <span className="text-fg">Theory is not practice.</span> Understanding a vulnerability conceptually is
                    very different from finding and exploiting it in a live system.{" "}
                    <span className="text-fg">Value the click</span> — the moment simple components come together into a
                    complete picture is the point of every lab.
                  </p>
                </Prose>

                <dl className="content-start space-y-4 border-t border-line pt-5 text-[14px]">
                  <div>
                    <dt className="label">Global rank</dt>
                    <dd className="mt-1 text-[22px] font-medium text-fg">Top 15%</dd>
                  </div>
                  <div>
                    <dt className="label">Labs completed</dt>
                    <dd className="mt-1 text-[22px] font-medium text-fg">40+</dd>
                  </div>
                  <div>
                    <dt className="label">In progress</dt>
                    <dd className="mt-1 text-fg">Jr Penetration Tester path</dd>
                  </div>
                  <div>
                    <a href={SITE.links.tryhackme} target="_blank" rel="noreferrer" className="link inline-flex gap-1.5">
                      Public profile<span aria-hidden="true">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </dl>
              </div>
            </Chapter>

            <Chapter
              id="projects-taught-me"
              index={next()}
              title="Projects that taught me the most"
              standfirst="Not a checklist of features — the problems that pulled me in, and what they left behind."
            >
              <div className="space-y-12">
                {PROJECT_LESSONS.map((p) => (
                  <article key={p.title} className="max-w-[64ch]">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-[20px] font-medium text-fg">{p.title}</h3>
                      <span className="label">{p.tag}</span>
                    </div>
                    <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-fg-2">
                      <p>
                        <span className="text-fg">Why. </span>
                        {p.why}
                      </p>
                      <p>{p.what}</p>
                      <p className="border-l-2 border-teal pl-4 text-fg">
                        <span className="label mr-2 text-teal">Learned</span>
                        {p.learned}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </Chapter>

            <Chapter
              id="what-defines-me"
              index={next()}
              title="Principles"
              standfirst="The operating rules behind how I research and build."
            >
              <ol className="max-w-[64ch] space-y-6">
                {PRINCIPLES.map((d, i) => (
                  <li key={d.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
                    <span className="font-mono text-[13px] leading-[1.9] text-fg-3">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-[17px] font-medium text-fg">{d.title}</h3>
                      <p className="mt-1 text-[16px] leading-[1.7] text-fg-2">{d.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Chapter>

            <Chapter
              id="currently-exploring"
              index={next()}
              title="What I'm building and exploring"
              standfirst="Ideas and tools I'm working through right now."
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
                  <caption className="sr-only">Current areas of study and building</caption>
                  <thead>
                    <tr className="border-b border-line">
                      <th scope="col" className="label pb-3 font-normal">Area</th>
                      <th scope="col" className="label pb-3 font-normal">Mode</th>
                      <th scope="col" className="label pb-3 font-normal">Working on</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EXPLORING.map((r) => (
                      <tr key={r.area} className="border-b border-line align-baseline">
                        <th scope="row" className="py-3.5 pr-6 font-medium text-fg">{r.area}</th>
                        <td className="py-3.5 pr-6 text-amber">{r.status}</td>
                        <td className="py-3.5 text-fg-2">{r.progress}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Chapter>

            <Chapter
              id="failures-lessons"
              index={next()}
              title="Failures and lessons"
              standfirst="Experiments that went wrong, and what each one taught me."
            >
              <div className="max-w-[64ch] space-y-10">
                {FAILURES.map((f, i) => (
                  <article key={f.title}>
                    <p className="label">Incident {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-[19px] font-medium text-fg">{f.title}</h3>
                    <p className="mt-3 text-[16px] leading-[1.7] text-fg-2">{f.body}</p>
                    <p className="mt-4 border-l-2 border-amber pl-4 text-[16px] text-fg">{f.takeaway}</p>
                  </article>
                ))}
              </div>
            </Chapter>

            <Chapter id="small-facts" index={next()} title="Small facts">
              <ul className="max-w-[64ch] space-y-3 text-[16px] leading-[1.7] text-fg-2">
                {SMALL_FACTS.map((f) => (
                  <li key={f} className="grid grid-cols-[1.25rem_1fr]">
                    <span aria-hidden="true" className="text-fg-3">—</span>
                    {f}
                  </li>
                ))}
              </ul>
            </Chapter>

            <Chapter
              id="beyond-tech"
              index={next()}
              title="Beyond tech"
              standfirst="The interests that shape how I approach engineering."
            >
              <Rows items={BEYOND.map((b) => ({ term: b.label, detail: b.text }))} />
            </Chapter>

            <Chapter
              id="future-goals"
              index={next()}
              title="Direction"
              standfirst="Rigid plans are usually wrong. What I have is a direction."
            >
              <Rows items={DIRECTION.map((d) => ({ term: d.label, detail: d.text }))} />
              <blockquote className="mt-12 max-w-[56ch]">
                <p className="text-[22px] leading-[1.45] text-fg sm:text-[26px]">
                  The target remains: understand trust, build mechanisms to defend it, and always check the core
                  assumptions.
                </p>
                <footer className="mt-4 text-[14px] text-fg-3">— Sanskar Phougat, June 2026</footer>
              </blockquote>
            </Chapter>

            <Chapter
              id="work-with-me"
              index={next()}
              title="Work with me"
              standfirst="If you read this far, we'd probably have an interesting conversation."
            >
              <div className="grid gap-10 sm:grid-cols-2">
                <div>
                  <h3 className="label">What I enjoy</h3>
                  <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-fg-2">
                    <li><span className="text-fg">Security engineering</span> — cryptographic trust systems, threat modelling, API hardening</li>
                    <li><span className="text-fg">Backend systems</span> — reliable services and clean protocols</li>
                    <li><span className="text-fg">Research</span> — attack case studies and OSINT</li>
                    <li><span className="text-fg">Developer tools</span> — parsers, ciphers, CLI utilities</li>
                  </ul>
                </div>
                <div>
                  <h3 className="label">What I'm looking for</h3>
                  <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-fg-2">
                    <li><span className="text-fg">Internships and entry-level roles</span> — security, backend or AI engineering</li>
                    <li><span className="text-fg">Open source</span> — security tools, protocols, privacy tech</li>
                    <li><span className="text-fg">Security-minded teams</span> — where architecture is taken seriously</li>
                    <li><span className="text-fg">Hard technical problems</span> — low-level, cryptographic, or protocol work</li>
                  </ul>
                </div>
              </div>

              <div className="mt-12 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
                <CopyEmail />
                <a href={SITE.resume.href} download={SITE.resume.filename} className="btn btn-ghost">
                  {SITE.resume.label}
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </Chapter>
          </div>
        </div>
      </main>

      <footer className="border-t border-line">
        <div className="wrap flex flex-col gap-4 py-10 text-[14px] text-fg-2 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="link inline-flex items-center gap-1.5">
            <span aria-hidden="true">←</span> Back to the portfolio
          </Link>
          <Link to="/timeline" className="link inline-flex items-center gap-1.5">
            Learning log <span aria-hidden="true">→</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
