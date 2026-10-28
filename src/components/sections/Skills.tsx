import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const GREEN = "var(--neon-green)";

const groups = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Java", "C/C++", "Rust", "Bash", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js", "HTML/CSS"],
  },
  {
    label: "Backend & APIs",
    items: ["Node.js", "Express", "Spring Boot", "FastAPI", "Flask", "REST API", "GraphQL", "WebSockets"],
  },
  {
    label: "Databases & Storage",
    items: ["PostgreSQL", "MySQL", "SQLite", "Prisma ORM", "Redis", "S3"],
  },
  {
    label: "Infra, DevOps & Tools",
    items: ["Docker", "AWS", "Linux", "Git", "GitHub Actions", "Nginx", "Vite", "Jest"],
  },
];

export function Skills() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".skills-heading", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });

      gsap.utils.toArray<HTMLElement>(".skill-group").forEach((group, i) => {
        gsap.from(group, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          delay: i * 0.07,
          scrollTrigger: { trigger: group, start: "top 90%" },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section id="skills" ref={ref} className="relative py-28">
      <div className="relative z-10 mx-auto max-w-6xl px-6">

        {/* ── Section header ─────────────────────────────────── */}
        <div className="skills-heading mb-14">
          <div className="mb-3 flex items-center gap-2">
            <span
              className="text-xs font-semibold uppercase tracking-[0.35em]"
              style={{ color: GREEN }}
            >
              Toolkit
            </span>
            <span style={{ color: GREEN, fontSize: "10px" }}>✦</span>
          </div>
          <h2
            className="text-5xl font-bold leading-tight sm:text-6xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}
          >
            Stack &amp; <span style={{ color: GREEN }}>tools.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Technologies, frameworks, and platforms I use to design, build,
            and ship production-grade software.
          </p>
        </div>

        {/* ── Skill groups ───────────────────────────────────── */}
        <div className="space-y-10">
          {groups.map((g) => (
            <div key={g.label} className="skill-group">
              {/* Category label + separator */}
              <div className="mb-5 flex items-center gap-4">
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.3em] whitespace-nowrap"
                  style={{ color: GREEN }}
                >
                  {g.label}
                </span>
                <div
                  className="h-px flex-1"
                  style={{ background: "var(--tile-separator)" }}
                />
              </div>

              {/* Skill tiles */}
              <div className="flex flex-wrap gap-3">
                {g.items.map((skill) => (
                  <SkillTile key={skill} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function SkillTile({ skill }: { skill: string }) {
  return (
    <div
      className="group relative flex cursor-default select-none items-center justify-center rounded-xl px-6 py-4 transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: "var(--tile-bg)",
        border: "1px solid var(--tile-border)",
        backdropFilter: "blur(8px)",
        minWidth: "100px",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = `var(--neon-green)`;
        el.style.background = "var(--tile-bg-hover)";
        el.style.boxShadow = `0 0 16px oklch(from var(--neon-green) l c h / 15%), 0 4px 16px oklch(0.05 0.02 260 / 40%)`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = "var(--tile-border)";
        el.style.background = "var(--tile-bg)";
        el.style.boxShadow = "none";
      }}
    >
      {/* Top shimmer on hover */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 h-px opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, var(--neon-green), transparent)` }}
      />

      <span
        className="text-sm font-medium text-foreground"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {skill}
      </span>
    </div>
  );
}
