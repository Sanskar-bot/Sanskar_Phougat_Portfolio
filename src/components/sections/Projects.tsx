import { useId, useState, type ReactNode } from "react";
import { CASE_STUDIES, MORE_PROJECTS, type CaseStudy, type IndexProject } from "@/data/projects";
import { FlowDiagram } from "@/components/FlowDiagram";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { SITE } from "@/lib/site";

function ExternalArrow() {
  return (
    <svg viewBox="0 0 16 16" className="nudge h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Height-animated disclosure (grid-rows 0fr → 1fr), keyboard and screen-reader friendly. */
function Disclosure({ label, openLabel, children }: { label: string; openLabel: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="group inline-flex items-center gap-2 py-2 text-[14px] font-medium text-fg transition-colors duration-150 hover:text-teal"
      >
        <span
          className="flex h-5 w-5 items-center justify-center rounded-[3px] border border-line-strong font-mono text-[12px] transition-colors duration-150 group-hover:border-teal"
          aria-hidden="true"
        >
          {open ? "−" : "+"}
        </span>
        {open ? openLabel : label}
      </button>
      <div
        id={id}
        className="grid transition-[grid-template-rows] duration-[260ms]"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", transitionTimingFunction: "var(--ease-out)" }}
      >
        <div className="overflow-hidden" inert={!open}>
          {children}
        </div>
      </div>
    </div>
  );
}

function CaseStudyArticle({ p }: { p: CaseStudy }) {
  return (
    <Reveal as="article" className="grid gap-8 border-t border-line pt-10 md:grid-cols-12 md:gap-8" aria-labelledby={`${p.id}-h`}>
      {/* Metadata rail */}
      <header className="md:col-span-4">
        <div className="md:sticky md:top-24">
          <p className="label text-teal">{p.code}</p>
          <h3 id={`${p.id}-h`} className="mt-3 text-[28px] leading-[1.1] text-fg sm:text-[32px]">
            {p.title}
          </h3>
          <p className="mt-2 text-[16px] text-fg-2">{p.kind}</p>

          <dl className="mt-6 grid grid-cols-[72px_1fr] gap-x-3 gap-y-2 text-[14px]">
            <dt className="label pt-[2px]">Year</dt>
            <dd className="text-fg">{p.year}</dd>
            <dt className="label pt-[2px]">Context</dt>
            <dd className="text-fg">{p.context}</dd>
          </dl>

          <div className="mt-6 flex flex-wrap gap-2">
            <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-ghost !min-h-10 !px-3.5 text-[13px]">
              Source on GitHub
              <ExternalArrow />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary !min-h-10 !px-3.5 text-[13px]">
                Live demo
                <ExternalArrow />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="min-w-0 md:col-span-8">
        <p className="max-w-[62ch] text-[17px] leading-[1.65] text-fg">{p.problem}</p>

        <dl className={`mt-8 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line ${p.figures.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
          {p.figures.map((f) => (
            <div key={f.label} className="bg-bg p-4">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-mono text-[24px] font-medium leading-none text-fg">{f.value}</span>
                <span className="mt-2 block text-[13px] leading-snug text-fg-2">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <FlowDiagram flow={p.flow} />
        </div>

        <div className="mt-6">
          <Disclosure label="Implementation & security notes" openLabel="Hide notes">
            <ul className="mt-3 space-y-3 border-l border-line pl-5">
              {p.notes.map((n) => (
                <li key={n} className="max-w-[66ch] text-[15px] leading-relaxed text-fg-2">
                  {n}
                </li>
              ))}
            </ul>
            {p.disclosure && (
              <p className="mt-4 max-w-[66ch] rounded-[4px] border border-line bg-bg-2 px-4 py-3 text-[14px] leading-relaxed text-fg-2">
                <span className="label mr-2 text-amber">Note</span>
                {p.disclosure}
              </p>
            )}
          </Disclosure>
        </div>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
          {p.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

function IndexRow({ p }: { p: IndexProject }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className="border-t border-line">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 text-left md:grid-cols-12"
      >
        <span className="text-[18px] font-medium text-fg transition-colors duration-150 group-hover:text-teal md:col-span-4">{p.title}</span>
        <span className="order-3 col-span-2 text-[15px] text-fg-2 md:order-none md:col-span-6">{p.kind}</span>
        <span className="flex items-baseline justify-end gap-4 md:col-span-2">
          <span className="label hidden sm:inline">{p.year}</span>
          <span className="font-mono text-[14px] text-fg-3 group-hover:text-teal" aria-hidden="true">
            {open ? "−" : "+"}
          </span>
        </span>
      </button>
      <div
        id={id}
        className="grid transition-[grid-template-rows] duration-[260ms]"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", transitionTimingFunction: "var(--ease-out)" }}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="grid gap-4 pb-6 md:grid-cols-12">
            <div className="md:col-span-8 md:col-start-5">
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-fg-2">{p.summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                  {p.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
                <a href={p.repo} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1.5 text-[14px]">
                  Source
                  <ExternalArrow />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="link ml-5 inline-flex items-center gap-1.5 text-[14px]">
                    Live site
                    <ExternalArrow />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHead
          id="work"
          index="01"
          title="Selected work"
          standfirst="Five projects written up properly: what problem each one answers, what the numbers are, and where the plaintext lives."
        />

        <div className="mt-12 space-y-20 md:mt-16 md:space-y-24">
          {CASE_STUDIES.map((p) => (
            <CaseStudyArticle key={p.id} p={p} />
          ))}
        </div>

        <Reveal className="mt-24 grid gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <h3 className="text-[22px] text-fg">Also built</h3>
            <p className="mt-2 text-[15px] text-fg-2">Smaller projects and earlier work. Select a row for details.</p>
          </div>
        </Reveal>
        <ul className="mt-6 border-b border-line">
          {MORE_PROJECTS.map((p) => (
            <IndexRow key={p.title} p={p} />
          ))}
        </ul>
        <p className="mt-6 text-[15px] text-fg-2">
          Everything else is on{" "}
          <a href={`${SITE.links.github}?tab=repositories`} target="_blank" rel="noreferrer" className="link">
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
