import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { SITE } from "@/lib/site";

const ROLES: {
  when: string;
  role: string;
  org: string;
  where: string;
  points: string[];
}[] = [
  {
    when: "From May 2026",
    role: "Research Intern",
    org: "CyberPeace Foundation",
    where: "Research wing · New Delhi",
    points: [
      "Wrote a case study of the 2022 AIIMS Delhi ransomware attack and research on network protocols for non-technical readers, reporting weekly and monthly to mentors.",
      "Researched threats to medical data; the findings shaped MedVault’s design.",
      "Built the E2E Encryption Attack Lab as the selection assignment, and shipped PassGuard and Clarifact end to end.",
    ],
  },
  {
    when: "Aug 2023 — Present",
    role: "Technical Head",
    org: "AI Tronics Society",
    where: "JIIT Noida",
    points: [
      "Teach Python, Git and data-structures workshops to 100+ students and mentor 8+ peer projects.",
      "Led a two-day Applied Cryptography workshop for 40+ students and three networking workshops.",
    ],
  },
  {
    when: "Jul 2024 — May 2026",
    role: "Treasurer, previously Technical Volunteer",
    org: "MCR Robotics Hub",
    where: "JIIT Noida",
    points: ["Treasurer from June 2025 to May 2026, after a year as technical volunteer."],
  },
  {
    when: "Aug 2023 — Jun 2027",
    role: "B.Tech, Electronics and Communication Engineering",
    org: "Jaypee Institute of Information Technology",
    where: "Noida · expected June 2027",
    points: ["Coursework: data structures and algorithms, operating systems, DBMS, computer networks, object-oriented programming."],
  },
];

type LedgerRow = { name: string; by: string; when: string; href?: string; hrefLabel?: string };

const CERTIFICATIONS: LedgerRow[] = [
  { name: "Google Cybersecurity Certificate", by: "Google", when: "2024" },
  {
    name: "Claude Certified Developer — Foundations",
    by: "Anthropic",
    when: "Dec 2026",
    href: SITE.links.credly,
    hrefLabel: "Verify",
  },
  { name: "AWS Cloud Practitioner Essentials", by: "Amazon Web Services", when: "" },
  { name: "Trailhead Hiker rank, 3,075+ points", by: "Salesforce", when: "" },
];

const IN_PROGRESS: LedgerRow[] = [
  { name: "Jr Penetration Tester path", by: "TryHackMe", when: "In progress" },
  { name: "Web Security Academy", by: "PortSwigger", when: "In progress" },
];

const RECORD: LedgerRow[] = [
  { name: "Top 15% globally, 40+ labs", by: "TryHackMe", when: "", href: SITE.links.tryhackme, hrefLabel: "Profile" },
  { name: "Merged pull request (docs and a bug fix)", by: "SigmaHQ/sigma", when: "", href: SITE.links.sigma, hrefLabel: "Repo" },
  { name: "107 problems solved", by: "LeetCode", when: "Nov 2026", href: SITE.links.leetcode, hrefLabel: "Profile" },
];

function Ledger({ title, rows }: { title: string; rows: LedgerRow[] }) {
  return (
    <div>
      <h4 className="label mb-3">{title}</h4>
      <ul className="border-t border-line">
        {rows.map((r) => (
          <li key={r.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-0.5 border-b border-line py-3">
            <span className="text-[15px] text-fg">{r.name}</span>
            <span className="label text-right">
              {r.href ? (
                <a href={r.href} target="_blank" rel="noreferrer" className="link text-[12px]">
                  {r.hrefLabel} ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                r.when
              )}
            </span>
            <span className="text-[13px] text-fg-2">
              {r.by}
              {r.href && r.when ? ` · ${r.when}` : ""}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          id="experience"
          index="02"
          title="Experience and record"
          standfirst="Research, teaching and study — plus the certificates and public records you can check for yourself."
        />

        {/* Timeline */}
        <ol className="relative mt-12 md:mt-16">
          {ROLES.map((r, i) => (
            <Reveal as="li" key={r.role} delay={i * 40} className="grid gap-2 pb-10 md:grid-cols-12 md:gap-8">
              <p className="label pt-1 md:col-span-3">{r.when}</p>
              <div className="relative border-l border-line pl-6 md:col-span-9">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[4.5px] top-2 h-2 w-2 rounded-full border ${i === 0 ? "border-teal bg-teal" : "border-line-strong bg-bg"}`}
                />
                <h3 className="text-[20px] leading-snug text-fg">{r.role}</h3>
                <p className="mt-1 text-[15px] text-fg-2">
                  {r.org} <span className="text-fg-3">· {r.where}</span>
                </p>
                <ul className="mt-3 space-y-2">
                  {r.points.map((p) => (
                    <li key={p} className="max-w-[64ch] text-[15px] leading-relaxed text-fg-2">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>

        {/* Ledger */}
        <Reveal className="mt-8 grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <h3 className="text-[22px] text-fg">Credentials</h3>
          </div>
          <div className="grid gap-10 md:col-span-9 lg:grid-cols-2">
            <Ledger title="Certifications" rows={CERTIFICATIONS} />
            <div className="space-y-10">
              <Ledger title="Public record" rows={RECORD} />
              <Ledger title="In training" rows={IN_PROGRESS} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
