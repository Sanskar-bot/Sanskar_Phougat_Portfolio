import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";

/**
 * Two honest tiers: "Shipped" = used in a project on this page;
 * "Working" = used, but not yet the backbone of a shipped project.
 */
const ROWS: { area: string; shipped: string[]; working: string[] }[] = [
  {
    area: "Application security",
    shipped: ["Secure coding", "Access control & IDOR fixes", "Input validation", "OWASP Top 10", "API security", "Security review"],
    working: ["Vulnerability assessment"],
  },
  {
    area: "Cryptography",
    shipped: ["AES-GCM", "RSA hybrid encryption", "Argon2id", "PBKDF2", "TLS", "k-anonymity lookups"],
    working: [],
  },
  {
    area: "Threat analysis",
    shipped: ["Email authentication (SPF, DKIM, DMARC)", "Phishing analysis", "OSINT: WHOIS, AbuseIPDB, VirusTotal"],
    working: [],
  },
  {
    area: "Security tools",
    shipped: ["mitmproxy"],
    working: ["Burp Suite", "Wireshark", "Linux (Kali)", "Cisco Packet Tracer"],
  },
  {
    area: "Backend",
    shipped: ["Python", "SQL & PostgreSQL", "FastAPI", "Flask", "pytest", "REST API design"],
    working: ["Node.js & Express", "TypeScript", "Java & Spring Boot", "C / C++"],
  },
  {
    area: "Infrastructure",
    shipped: ["Docker", "AWS EC2", "GitHub Actions CI/CD", "TLS & DNS setup"],
    working: ["Vercel", "Render", "Git"],
  },
  {
    area: "AI systems",
    shipped: ["Structured LLM output with grounding checks", "Ollama", "Amazon Bedrock", "Faster-Whisper"],
    working: ["Claude API & MCP (certified)", "Prompt-injection defence"],
  },
];

function Items({ list }: { list: string[] }) {
  if (list.length === 0) return <span className="text-fg-3">—</span>;
  return (
    <span>
      {list.map((s, i) => (
        <span key={s}>
          {s}
          {i < list.length - 1 && <span className="mx-2 text-fg-3" aria-hidden="true">·</span>}
        </span>
      ))}
    </span>
  );
}

export function Skills() {
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          id="toolkit"
          index="03"
          title="Toolkit"
          standfirst="Split honestly: what I’ve shipped with, and what I can work with but haven’t yet built a project around."
        />

        <Reveal className="mt-12 md:mt-16">
          {/* Column heads (desktop) */}
          <div className="hidden grid-cols-12 gap-8 border-b border-line pb-3 md:grid" aria-hidden="true">
            <span className="label col-span-2">Area</span>
            <span className="label col-span-6">Shipped with</span>
            <span className="label col-span-4">Working knowledge</span>
          </div>

          <dl>
            {ROWS.map((r) => (
              <div key={r.area} className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-8">
                <dt className="text-[15px] font-medium text-fg md:col-span-2">{r.area}</dt>
                <dd className="text-[15px] leading-relaxed text-fg md:col-span-6">
                  <span className="label mr-2 md:hidden">Shipped</span>
                  <Items list={r.shipped} />
                </dd>
                <dd className="text-[15px] leading-relaxed text-fg-2 md:col-span-4">
                  <span className="label mr-2 md:hidden">Working</span>
                  <Items list={r.working} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
