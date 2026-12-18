import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useId, useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useTimelineEntries, useTimelineStats } from "@/components/timeline/TimelinePreview";
import type { TimelineEntry } from "@/components/timeline/types";

export const Route = createFileRoute("/timeline")({
  component: TimelinePage,
});

const REPO_URL = "https://github.com/Sanskar-bot/Daily-Learnings";
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"] as const;
type Difficulty = (typeof DIFFICULTIES)[number];

/* ── Date helpers ─────────────────────────────────────────────────────────
   Entry dates are calendar days ("YYYY-MM-DD…"). Work with the string key
   and a UTC day number so nothing shifts with the reader's time zone.   */
const dayKey = (iso: string) => iso.slice(0, 10);
const dayNumber = (key: string) => Math.round(Date.parse(`${key}T00:00:00Z`) / 86_400_000);
const keyFromDayNumber = (n: number) => new Date(n * 86_400_000).toISOString().slice(0, 10);

function formatDay(key: string) {
  return new Date(`${key}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
function formatMonth(key: string) {
  return new Date(`${key.slice(0, 7)}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const DIFFICULTY_CLASS: Record<TimelineEntry["difficulty"], string> = {
  Beginner: "text-fg-2",
  Intermediate: "text-teal",
  Advanced: "text-amber",
};

/* ── Streaks (computed from the log itself) ──────────────────────────── */
function useStreaks(entries: TimelineEntry[] | undefined) {
  return useMemo(() => {
    if (!entries?.length) return { current: 0, longest: 0 };
    const days = Array.from(new Set(entries.map((e) => dayNumber(dayKey(e.date))))).sort((a, b) => a - b);
    let longest = 1;
    let run = 1;
    for (let i = 1; i < days.length; i++) {
      run = days[i] - days[i - 1] === 1 ? run + 1 : 1;
      longest = Math.max(longest, run);
    }
    // Streak ending on the most recent logged day
    let current = 1;
    for (let i = days.length - 1; i > 0 && days[i] - days[i - 1] === 1; i--) current++;
    return { current, longest };
  }, [entries]);
}

/* ── Activity grid: last 18 weeks, ending at the latest entry ────────── */
function ActivityGrid({
  entries,
  onPick,
}: {
  entries: TimelineEntry[];
  onPick: (entry: TimelineEntry) => void;
}) {
  const byDay = useMemo(() => {
    const m = new Map<string, TimelineEntry>();
    entries.forEach((e) => m.set(dayKey(e.date), e));
    return m;
  }, [entries]);

  const weeks = useMemo(() => {
    const last = dayNumber(dayKey(entries[entries.length - 1].date));
    // 1970-01-01 was a Thursday: weekday (Sun=0) = (n + 4) mod 7
    const endOfWeek = last + (6 - ((last + 4) % 7));
    const start = endOfWeek - 18 * 7 + 1;
    return Array.from({ length: 18 }, (_, w) =>
      Array.from({ length: 7 }, (_, d) => keyFromDayNumber(start + w * 7 + d)),
    );
  }, [entries]);

  const level = (e?: TimelineEntry) => (!e ? 0 : e.wordCount > 800 ? 3 : e.wordCount > 300 ? 2 : 1);
  const fill = ["var(--surface-raised)", "color-mix(in oklch, var(--accent-1) 35%, var(--surface))", "color-mix(in oklch, var(--accent-1) 65%, var(--surface))", "var(--accent-1)"];

  return (
    <figure>
      <figcaption className="label mb-3">Activity — last 18 weeks</figcaption>
      <div className="flex gap-[3px]" role="group" aria-label="Logged days in the last 18 weeks">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((k) => {
              const e = byDay.get(k);
              const style = { background: fill[level(e)] };
              return e ? (
                <button
                  key={k}
                  type="button"
                  onClick={() => onPick(e)}
                  title={`${formatDay(k)} — ${e.title}`}
                  aria-label={`${formatDay(k)}: ${e.title}`}
                  className="h-3 w-3 rounded-[2px] transition-transform duration-[var(--dur-ui)] hover:scale-125"
                  style={style}
                />
              ) : (
                <span key={k} aria-hidden="true" className="h-3 w-3 rounded-[2px]" style={style} />
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-[12px] text-fg-3" aria-hidden="true">
        Shorter
        {fill.map((c, i) => (
          <span key={i} className="h-3 w-3 rounded-[2px]" style={{ background: c }} />
        ))}
        Longer write-up
      </div>
    </figure>
  );
}

/* ── One entry ───────────────────────────────────────────────────────── */
function EntryRow({ entry, open, onToggle }: { entry: TimelineEntry; open: boolean; onToggle: () => void }) {
  const panelId = useId();
  const k = dayKey(entry.date);
  return (
    <li id={`entry-${entry.id}`} className="scroll-mt-28 border-b border-line">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="group grid w-full gap-x-6 gap-y-1 py-5 text-left sm:grid-cols-[7.5rem_1fr]"
      >
        <span className="font-mono text-[12px] leading-[1.9] text-fg-3">
          <time dateTime={k}>{formatDay(k)}</time>
        </span>
        <span>
          <span className="flex items-start justify-between gap-4">
            <span className="text-[16px] font-medium leading-snug text-fg transition-colors group-hover:text-teal">
              {entry.title}
            </span>
            <span
              aria-hidden="true"
              className="mt-0.5 text-fg-3 transition-transform duration-[var(--dur-ui)]"
              style={{ transform: open ? "rotate(45deg)" : "none" }}
            >
              +
            </span>
          </span>
          <span className="mt-1.5 flex flex-wrap gap-x-3 text-[13px]">
            <span className={DIFFICULTY_CLASS[entry.difficulty]}>{entry.difficulty}</span>
            <span className="text-fg-3">{entry.wordCount.toLocaleString()} words</span>
          </span>
          {!open && <span className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-fg-2">{entry.summary}</span>}
        </span>
      </button>

      <div
        id={panelId}
        className="grid transition-[grid-template-rows] duration-[var(--dur-panel)] ease-[var(--ease-out)]"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
        inert={!open}
      >
        <div className="overflow-hidden">
          <div className="pb-6 sm:pl-[9rem]">
            <p className="max-w-[64ch] whitespace-pre-line text-[15px] leading-[1.7] text-fg-2">{entry.summary}</p>
            {entry.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
                {entry.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
              <a href={entry.githubUrl} target="_blank" rel="noreferrer" className="link inline-flex gap-1.5">
                Read the full note on GitHub<span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <span className="font-mono text-[12px] text-fg-3">{entry.sourceFile}</span>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */
function TimelinePage() {
  usePageTitle("Learning log — Sanskar Phougat");

  const { data: entries, isLoading, isError, refetch, isFetching } = useTimelineEntries();
  const { data: stats } = useTimelineStats();
  const streaks = useStreaks(entries);

  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("All");
  const [tag, setTag] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const [pendingScroll, setPendingScroll] = useState<string | null>(null);

  const newestFirst = useMemo(() => (entries ? [...entries].reverse() : []), [entries]);

  const allTags = useMemo(() => {
    const s = new Set<string>();
    entries?.forEach((e) => e.tags.forEach((t) => s.add(t)));
    return Array.from(s).sort((a, b) => a.localeCompare(b));
  }, [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return newestFirst.filter(
      (e) =>
        (difficulty === "All" || e.difficulty === difficulty) &&
        (tag === "All" || e.tags.includes(tag)) &&
        (!q ||
          e.title.toLowerCase().includes(q) ||
          e.summary.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q)) ||
          e.date.includes(q)),
    );
  }, [newestFirst, query, difficulty, tag]);

  const grouped = useMemo(() => {
    const m = new Map<string, TimelineEntry[]>();
    filtered.forEach((e) => {
      const k = dayKey(e.date).slice(0, 7);
      if (!m.has(k)) m.set(k, []);
      m.get(k)!.push(e);
    });
    return Array.from(m.entries());
  }, [filtered]);

  const filtersActive = query.trim() !== "" || difficulty !== "All" || tag !== "All";
  const clearFilters = () => {
    setQuery("");
    setDifficulty("All");
    setTag("All");
  };

  // Picking a day in the activity grid: make sure the entry is visible, open it, then scroll.
  const pick = (e: TimelineEntry) => {
    clearFilters();
    setOpenId(e.id);
    setPendingScroll(e.id);
  };
  useEffect(() => {
    if (!pendingScroll) return;
    const el = document.getElementById(`entry-${pendingScroll}`);
    if (el) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      el.querySelector("button")?.focus({ preventScroll: true });
    }
    setPendingScroll(null);
  }, [pendingScroll, grouped]);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <Navbar />

      <main id="main">
        {/* ── Header ─────────────────────────────────────────────── */}
        <header className="wrap pb-12 pt-32 md:pt-40">
          <nav aria-label="Breadcrumb" className="hero-in">
            <ol className="flex items-center gap-2 text-[14px] text-fg-3">
              <li>
                <Link to="/" className="link">
                  Portfolio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg-2">
                Learning log
              </li>
            </ol>
          </nav>

          <div className="hero-in mt-10 max-w-[760px]" style={{ animationDelay: "60ms" }}>
            <p className="label">Learning log</p>
            <h1 className="mt-4 text-[44px] font-semibold leading-[1.02] tracking-[-0.02em] text-fg sm:text-[64px]">
              A public notebook<span className="text-teal">.</span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-[18px] leading-relaxed text-fg-2">
              Every study session — security, cryptography, data structures, tooling — written up and committed to the{" "}
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="link">
                Daily-Learnings repository
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              . This page reads that repository directly, so it is always current.
            </p>
          </div>

          {/* Figures from stats.json and the log itself */}
          <dl className="hero-in mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-4" style={{ animationDelay: "120ms" }}>
            {[
              { label: "Days logged", value: stats?.totalLearningDays },
              { label: "Words written", value: stats?.totalWordsWritten?.toLocaleString() },
              { label: "Technologies", value: stats?.totalTechnologies },
              { label: "Longest streak", value: entries ? `${streaks.longest} days` : undefined },
            ].map((s) => (
              <div key={s.label} className="bg-bg p-4">
                <dt className="text-[13px] text-fg-2">{s.label}</dt>
                <dd className="mt-2 font-mono text-[22px] font-medium leading-none text-fg">
                  {s.value ?? <span className="inline-block h-5 w-12 animate-pulse rounded-sm bg-bg-2" aria-label="Loading" />}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="wrap grid gap-12 pb-24 lg:grid-cols-12 lg:gap-8">
          {/* ── Sidebar: filters + activity ──────────────────────── */}
          <aside className="lg:col-span-4 lg:col-start-9 lg:row-start-1">
            <div className="space-y-8 lg:sticky lg:top-28">
              <form role="search" onSubmit={(e) => e.preventDefault()} className="space-y-5">
                <div>
                  <label htmlFor="log-search" className="label mb-2 block">
                    Search
                  </label>
                  <div className="relative">
                    <input
                      id="log-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Title, tag, summary or date"
                      className="w-full rounded-[6px] border border-line bg-surface px-3 py-2.5 text-[15px] text-fg placeholder:text-fg-3 transition-colors focus:border-teal focus:outline-none"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="label mb-2">Difficulty</legend>
                  <div className="flex flex-wrap gap-1.5">
                    {DIFFICULTIES.map((d) => (
                      <button
                        key={d}
                        type="button"
                        aria-pressed={difficulty === d}
                        onClick={() => setDifficulty(d)}
                        className={`rounded-[4px] border px-2.5 py-1 text-[13px] transition-colors duration-[var(--dur-ui)] ${
                          difficulty === d
                            ? "border-teal bg-teal-soft text-fg"
                            : "border-line text-fg-2 hover:border-line-strong hover:text-fg"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="log-tag" className="label mb-2 block">
                    Tag
                  </label>
                  <select
                    id="log-tag"
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    className="w-full rounded-[6px] border border-line bg-surface px-3 py-2.5 text-[15px] text-fg focus:border-teal focus:outline-none"
                  >
                    <option value="All">All tags ({allTags.length})</option>
                    {allTags.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between text-[14px]">
                  <p aria-live="polite" className="text-fg-2">
                    {entries ? `${filtered.length} of ${entries.length} entries` : ""}
                  </p>
                  {filtersActive && (
                    <button type="button" onClick={clearFilters} className="link">
                      Clear filters
                    </button>
                  )}
                </div>
              </form>

              {entries && entries.length > 0 && (
                <div className="border-t border-line pt-6">
                  <ActivityGrid entries={entries} onPick={pick} />
                  <p className="mt-4 text-[14px] text-fg-2">
                    Current streak: <span className="text-fg">{streaks.current} {streaks.current === 1 ? "day" : "days"}</span>
                  </p>
                </div>
              )}
            </div>
          </aside>

          {/* ── Entries ──────────────────────────────────────────── */}
          <section aria-label="Entries" className="min-w-0 lg:col-span-8 lg:row-start-1">
            {isLoading ? (
              <div aria-busy="true" aria-label="Loading entries" className="space-y-6 border-t border-line pt-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="space-y-2">
                    <div className="h-3 w-24 animate-pulse rounded-sm bg-bg-2" />
                    <div className="h-4 w-3/4 animate-pulse rounded-sm bg-bg-2" />
                    <div className="h-3 w-full animate-pulse rounded-sm bg-bg-2" />
                  </div>
                ))}
              </div>
            ) : isError ? (
              <div className="border-t border-line pt-8">
                <p className="text-[17px] text-fg">The learning log couldn’t be loaded.</p>
                <p className="mt-2 max-w-[56ch] text-[15px] text-fg-2">
                  It’s fetched live from GitHub, which may be unreachable right now. You can retry, or read the notes in the
                  repository directly.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" onClick={() => refetch()} className="btn btn-primary" disabled={isFetching}>
                    {isFetching ? "Retrying…" : "Retry"}
                  </button>
                  <a href={REPO_URL} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    Open the repository <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            ) : grouped.length === 0 ? (
              <div className="border-t border-line pt-8">
                <p className="text-[17px] text-fg">No entries match those filters.</p>
                <button type="button" onClick={clearFilters} className="link mt-3 text-[15px]">
                  Clear filters
                </button>
              </div>
            ) : (
              grouped.map(([month, list]) => (
                <section key={month} aria-labelledby={`m-${month}`} className="mb-12 last:mb-0">
                  <div className="flex items-baseline justify-between border-b border-line-strong pb-3">
                    <h2 id={`m-${month}`} className="text-[20px] font-medium text-fg">
                      {formatMonth(month)}
                    </h2>
                    <span className="text-[13px] text-fg-3">
                      {list.length} {list.length === 1 ? "entry" : "entries"}
                    </span>
                  </div>
                  <ol>
                    {list.map((e) => (
                      <EntryRow
                        key={e.id}
                        entry={e}
                        open={openId === e.id}
                        onToggle={() => setOpenId(openId === e.id ? null : e.id)}
                      />
                    ))}
                  </ol>
                </section>
              ))
            )}
          </section>
        </div>
      </main>

      <footer className="border-t border-line">
        <div className="wrap flex flex-col gap-4 py-10 text-[14px] text-fg-2 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="link inline-flex items-center gap-1.5">
            <span aria-hidden="true">←</span> Back to the portfolio
          </Link>
          <Link to="/story" className="link inline-flex items-center gap-1.5">
            The longer story <span aria-hidden="true">→</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
