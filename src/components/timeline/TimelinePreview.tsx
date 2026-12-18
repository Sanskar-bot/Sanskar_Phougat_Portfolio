import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import type { TimelineEntry, TimelineStats } from "./types";

export const TIMELINE_URL =
  "https://raw.githubusercontent.com/Sanskar-bot/Daily-Learnings/main/portfolio-data/timeline.json";
export const STATS_URL =
  "https://raw.githubusercontent.com/Sanskar-bot/Daily-Learnings/main/portfolio-data/stats.json";

export function useTimelineEntries() {
  return useQuery<TimelineEntry[]>({
    queryKey: ["timeline"],
    queryFn: async () => {
      const res = await fetch(TIMELINE_URL);
      if (!res.ok) throw new Error(`Timeline request failed (${res.status})`);
      return res.json();
    },
    staleTime: 1000 * 60 * 10,
    retry: 2,
  });
}

export function useTimelineStats() {
  return useQuery<TimelineStats>({
    queryKey: ["timeline-stats"],
    queryFn: async () => {
      const res = await fetch(STATS_URL);
      if (!res.ok) throw new Error(`Stats request failed (${res.status})`);
      return res.json();
    },
    staleTime: 1000 * 60 * 10,
    retry: 2,
  });
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/**
 * The newest entry from the public learning log (Daily-Learnings repo),
 * shown as a single line in the hero card. Real data, fetched live.
 */
export function TimelinePreview() {
  const { data: entries, isLoading, isError } = useTimelineEntries();
  const { data: stats } = useTimelineStats();
  const latest = entries && entries.length > 0 ? entries[entries.length - 1] : null;

  return (
    <div className="border-t border-line pt-4">
      <div className="flex items-baseline justify-between gap-3">
        <p className="label">Latest learning-log entry</p>
        {stats && <p className="label">{stats.totalLearningDays} days logged</p>}
      </div>

      {isLoading && (
        <div className="mt-3 space-y-2" aria-busy="true" aria-label="Loading latest entry">
          <div className="h-3 w-24 animate-pulse rounded-sm bg-bg-2" />
          <div className="h-4 w-full animate-pulse rounded-sm bg-bg-2" />
        </div>
      )}

      {isError && (
        <p className="mt-3 text-[14px] text-fg-2">
          The log couldn’t be reached right now.{" "}
          <Link to="/timeline" className="link">
            Open the learning log
          </Link>
        </p>
      )}

      {latest && (
        <Link to="/timeline" className="group mt-2 block">
          <span className="label text-fg-3">{formatDate(latest.date)}</span>
          <span className="mt-1 flex items-start justify-between gap-3 text-[15px] leading-snug text-fg">
            <span className="transition-colors duration-150 group-hover:text-teal">{latest.title}</span>
            <svg viewBox="0 0 16 16" className="nudge mt-1 h-3.5 w-3.5 shrink-0 text-fg-3 group-hover:text-teal" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      )}
    </div>
  );
}
