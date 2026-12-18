/**
 * Project content. Every figure and claim here comes from the project's own
 * README / repository or the verified resume facts. Do not add numbers that
 * aren't measured somewhere.
 */

export type FlowNode = { title: string; sub?: string };
export type Flow = {
  caption: string;
  nodes: FlowNode[];
  /** Labels on the arrows between consecutive nodes (length = nodes.length - 1). */
  edges: string[];
  /** Draw the trust boundary between nodes[i] and nodes[i + 1]. */
  boundaryAfter?: number;
  boundaryLabel?: string;
};

export type CaseStudy = {
  id: string;
  code: string;
  title: string;
  kind: string;
  year: string;
  context: string;
  problem: string;
  figures: { value: string; label: string }[];
  flow: Flow;
  notes: string[];
  stack: string[];
  repo: string;
  live?: string;
  disclosure?: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "medvault",
    code: "P-01",
    title: "MedVault",
    kind: "Zero-trust medical records platform",
    year: "2025 — 2026",
    context: "Independent · shaped by healthcare-threat research at CyberPeace",
    problem:
      "Hospital records are a favourite ransomware target — the 2022 AIIMS Delhi attack is the case I studied. MedVault is built so that a breached server leaks nothing readable: records are encrypted in the browser, and doctors only see what a patient has granted, for as long as it was granted.",
    figures: [
      { value: "25", label: "security issues found and fixed in my own review, including an IDOR" },
      { value: "200+", label: "pytest tests keeping those fixes fixed" },
      { value: "42%", label: "lower query latency after reading the query plans" },
    ],
    flow: {
      caption: "Where plaintext exists",
      nodes: [
        { title: "Patient’s browser", sub: "AES-256-GCM, key wrapped with RSA-4096" },
        { title: "Flask API", sub: "consent + expiry checks, audit log" },
        { title: "PostgreSQL", sub: "ciphertext only" },
      ],
      edges: ["ciphertext", "ciphertext"],
      boundaryAfter: 0,
      boundaryLabel: "plaintext never crosses",
    },
    notes: [
      "Hybrid encryption in the client: AES-256-GCM for the record, RSA-4096 to wrap the key. The server stores and serves ciphertext only.",
      "Doctor access is consent-based and time-limited, enforced on the server; every access is audit-logged. Four roles with role-based access control.",
      "Patients can check a doctor’s key fingerprint before sharing. API keys are compared in constant time.",
      "Hindi/English voice dictation: Faster-Whisper transcribes on the server, a local LLM (Ollama, JSON-only) drafts the note, and a grounding check drops any value that isn’t in the transcript. Audio and transcripts never leave the server and are never logged.",
      "Deployed on AWS EC2 with Docker and a GitHub Actions pipeline; TLS and DNS configured by hand.",
    ],
    stack: ["Python", "Flask", "PostgreSQL", "AES-256-GCM", "RSA", "Faster-Whisper", "Ollama", "Docker", "AWS EC2", "GitHub Actions"],
    repo: "https://github.com/Sanskar-bot/medical-data-decentralisation",
    disclosure: "Sole developer apart from one contributed pull request (the first IPFS storage integration).",
  },
  {
    id: "e2e-lab",
    code: "P-02",
    title: "E2E Encryption Attack Lab",
    kind: "Live man-in-the-middle demonstration",
    year: "2026",
    context: "Built as my CyberPeace Foundation selection assignment",
    problem:
      "“End-to-end encrypted” is only true if you’re talking to the right key. This lab makes that visible: an encrypted chat that an attacker reads in full by swapping public keys mid-handshake — until the two sides verify fingerprints.",
    figures: [
      { value: "3", label: "acts: plaintext interception, key swap, fingerprint defence" },
      { value: "RSA + AES-GCM", label: "the encryption the attack defeats without breaking it" },
    ],
    flow: {
      caption: "Act 2 — the key swap",
      nodes: [
        { title: "Alice", sub: "encrypts to “Bob’s” key" },
        { title: "mitmproxy", sub: "substitutes its own public keys" },
        { title: "Bob", sub: "encrypts to “Alice’s” key" },
      ],
      edges: ["attacker’s key", "attacker’s key"],
    },
    notes: [
      "Act 1: a plaintext chat captured on the wire. Act 2: RSA key exchange plus AES-GCM messages — an mitmproxy script swaps both public keys, so the attacker decrypts and re-encrypts everything.",
      "Act 3: fingerprint verification exposes the substituted key and ends the session.",
      "A live attacker dashboard shows intercepted traffic as it happens; the run is written up as a technical report.",
    ],
    stack: ["Python", "Flask", "mitmproxy", "Wireshark", "RSA", "AES-GCM"],
    repo: "https://github.com/Sanskar-bot/E2E-Encryption-Attack-Lab",
  },
  {
    id: "phishingcheck4u",
    code: "P-03",
    title: "PhishingCheck4U",
    kind: "Explainable email phishing analysis",
    year: "2025",
    context: "Independent",
    problem:
      "Most phishing checks return a bare score. PhishingCheck4U scores an email with fifteen named rules and backs the verdict with threat-intelligence lookups, so every result explains itself.",
    figures: [
      { value: "~90%", label: "accuracy on 500 labelled samples" },
      { value: "−23%", label: "false positives after iterative rule tuning" },
      { value: "15", label: "detection rules, each reported by name" },
    ],
    flow: {
      caption: "From message to explained verdict",
      nodes: [
        { title: "Email", sub: "headers, links, attachments" },
        { title: "Rule engine", sub: "SPF · DKIM · DMARC · 12 more" },
        { title: "OSINT", sub: "WHOIS · AbuseIPDB · VirusTotal" },
        { title: "Verdict", sub: "score + reasons" },
      ],
      edges: ["parse", "indicators", "evidence"],
    },
    notes: [
      "Rules cover SPF, DKIM and DMARC results, Reply-To mismatch, spoofed display names, suspicious TLDs, shortened URLs, risky attachments and 25+ phishing keywords.",
      "Three external lookups — WHOIS, AbuseIPDB and VirusTotal — add sender and link reputation.",
      "Tuned against a labelled set of 500 emails until false positives fell 23%.",
    ],
    stack: ["Python", "FastAPI", "SQL", "WHOIS", "AbuseIPDB", "VirusTotal API"],
    repo: "https://github.com/Sanskar-bot/PhishingCheck4U",
  },
  {
    id: "passguard",
    code: "P-04",
    title: "PassGuard",
    kind: "Offline password-strength analysis",
    year: "2026",
    context: "Built during the CyberPeace internship",
    problem:
      "A password checker that sends your password to a server is part of the problem. PassGuard does all of its analysis in the browser; the only thing that leaves the device is a short hash prefix for the breach check.",
    figures: [
      { value: "0", label: "passwords sent anywhere — analysis runs locally" },
      { value: "3", label: "browsers supported by the extension: Chrome, Firefox, Edge" },
    ],
    flow: {
      caption: "Breach check with k-anonymity",
      nodes: [
        { title: "Your browser", sub: "password stays here" },
        { title: "HaveIBeenPwned", sub: "range API" },
        { title: "Your browser", sub: "suffixes compared locally" },
      ],
      edges: ["5-char SHA-1 prefix", "matching suffixes"],
      boundaryAfter: 0,
      boundaryLabel: "device boundary",
    },
    notes: [
      "Entropy scoring, trie-based substring search with leet-speak normalisation, and keyboard-walk and sequence detection.",
      "A CUPP-inspired personal attack engine runs in a Web Worker to test whether a password is guessable from profile details.",
      "The extension UI lives in a Shadow DOM and is hardened with a Content Security Policy.",
    ],
    stack: ["JavaScript", "Manifest V3", "Web Workers", "Shadow DOM", "HIBP k-anonymity"],
    repo: "https://github.com/Sanskar-bot/PassGuard",
    live: "https://passguard-two.vercel.app",
  },
  {
    id: "gatepass",
    code: "P-05",
    title: "Gatepass",
    kind: "Ticket booking system, built test-first",
    year: "Dec 2026",
    context: "Incubyte TDD kata",
    problem:
      "Two people buying the last seat at the same moment is a race condition. A 20-thread test sold 7 tickets for 5 seats; one conditional UPDATE fixed it, and the same pattern stops a booking being cancelled twice.",
    figures: [
      { value: "149", label: "backend tests, 99% coverage" },
      { value: "39", label: "frontend tests, 95% line coverage" },
      { value: "7 → 5", label: "tickets sold for 5 seats, before and after the fix" },
    ],
    flow: {
      caption: "The overbooking fix",
      nodes: [
        { title: "Buyer A", sub: "books 1 seat" },
        { title: "Postgres", sub: "UPDATE … WHERE seats ≥ n" },
        { title: "Buyer B", sub: "0 rows: “not enough seats”" },
      ],
      edges: ["row lock", "waits, then fails"],
    },
    notes: [
      "Same 401 for a wrong password and an unknown email, so the login form can’t be used to discover accounts.",
      "The JWT is a pointer, not a permission: the user is reloaded on every request, so a demoted admin loses access immediately.",
      "Money is Decimal end to end; time comes from an injected clock so rules are tested at exact instants.",
      "CI on every push: ruff, pytest against Postgres 16, oxlint, Vitest and a production build. Deployed on Vercel, Render and Neon.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "JWT", "React", "TypeScript", "pytest", "Vitest"],
    repo: "https://github.com/Sanskar-bot/gatepass",
    live: "https://gatepass-three-pi.vercel.app",
    disclosure:
      "I wrote the plan and the test-first rules and reviewed every milestone; AI coding agents (Claude) wrote most of the code. The README documents which parts.",
  },
];

export type IndexProject = {
  title: string;
  kind: string;
  year: string;
  summary: string;
  stack: string[];
  repo: string;
  live?: string;
};

export const MORE_PROJECTS: IndexProject[] = [
  {
    title: "Clarifact",
    kind: "AI fact-checking browser extension",
    year: "2026",
    summary:
      "Checks selected text on any page: an Express backend runs web search, scrapes sources and scores them, then asks Nemotron Nano 30B on Amazon Bedrock for a verdict shown in an injected sidebar. Prompts tuned across 1,000+ test cases.",
    stack: ["JavaScript", "Manifest V3", "Express", "Amazon Bedrock", "Tavily API"],
    repo: "https://github.com/Sanskar-bot/clarifact",
    live: "https://clarifact-web.onrender.com/",
  },
  {
    title: "VaultZero",
    kind: "Zero-knowledge password manager",
    year: "2024 — 2025",
    summary:
      "A TypeScript crypto core (Argon2id, AES-256-GCM) shared by the extension and clients, behind a Node, Express and Prisma API. The server only ever stores ciphertext; autofill checks the page origin first.",
    stack: ["TypeScript", "Node.js", "Prisma", "PostgreSQL", "Argon2id", "AES-256-GCM"],
    repo: "https://github.com/Sanskar-bot/VaultZero",
  },
  {
    title: "VaultStream",
    kind: "Encrypted camera streaming",
    year: "2026",
    summary:
      "Self-hosted camera streaming over HTTPS. Each frame is encrypted with AES-128-GCM under a PBKDF2-HMAC-SHA256 key (100,000 iterations) before it leaves the client.",
    stack: ["Python", "Flask", "AES-128-GCM", "PBKDF2", "TLS"],
    repo: "https://github.com/Sanskar-bot/secure-media-encryption",
  },
  {
    title: "TaskFlow",
    kind: "Task management REST API",
    year: "2026",
    summary: "Spring Boot and PostgreSQL REST API with JWT authentication and a layered repository, service and controller design.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "JWT"],
    repo: "https://github.com/Sanskar-bot/A-Task-Management-REST-API-in-Java",
  },
];
