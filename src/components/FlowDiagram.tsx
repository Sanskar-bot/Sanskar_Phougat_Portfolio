import { Fragment } from "react";
import type { Flow } from "@/data/projects";

/**
 * A small data-flow diagram drawn in HTML (crisp at any size, readable by
 * screen readers as an ordered list). Horizontal on wide screens, vertical on
 * phones. An optional amber dashed line marks the trust boundary.
 */
export function FlowDiagram({ flow }: { flow: Flow }) {
  return (
    <figure className="rounded-[6px] border border-line bg-bg-2 p-4 sm:p-5">
      <figcaption className="label mb-4 flex items-center justify-between gap-3">
        <span>Fig. — {flow.caption}</span>
        {flow.boundaryLabel && (
          <span className="flex items-center gap-2 text-amber">
            <span className="inline-block h-3 w-px border-l border-dashed border-amber" aria-hidden="true" />
            Trust boundary
          </span>
        )}
      </figcaption>

      <ol className="flex flex-col items-stretch gap-0 md:flex-row md:items-center">
        {flow.nodes.map((n, i) => (
          <Fragment key={`${n.title}-${i}`}>
            <li className="min-w-0 flex-1 rounded-[4px] border border-line-strong bg-surface px-3 py-2.5" style={{ boxShadow: "var(--elev-1)" }}>
              <p className="text-[14px] font-medium leading-tight text-fg">{n.title}</p>
              {n.sub && <p className="label mt-1 leading-snug">{n.sub}</p>}
            </li>

            {i < flow.nodes.length - 1 && (
              <li aria-hidden={flow.boundaryAfter === i ? undefined : true} className="relative flex shrink-0 items-center justify-center md:w-[112px]">
                {/* Arrow: vertical on mobile, horizontal from md up */}
                <div
                  className={`flex flex-col items-center py-2 md:w-full md:py-0 ${
                    flow.boundaryAfter === i ? "self-start pl-6 md:self-auto md:pl-0" : ""
                  }`}
                >
                  <span className="label mb-1 text-center text-[11px] leading-tight">{flow.edges[i]}</span>
                  <svg className="hidden h-2 w-full md:block" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
                    <line x1="4" y1="4" x2="94" y2="4" stroke="var(--fg-3)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                    <path d="M90 1 L96 4 L90 7" fill="none" stroke="var(--fg-3)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <svg className="h-5 w-2 md:hidden" viewBox="0 0 8 20" aria-hidden="true">
                    <line x1="4" y1="1" x2="4" y2="17" stroke="var(--fg-3)" strokeWidth="1" />
                    <path d="M1 14 L4 19 L7 14" fill="none" stroke="var(--fg-3)" strokeWidth="1" />
                  </svg>
                </div>

                {flow.boundaryAfter === i && (
                  <>
                    {/* Dashed amber boundary: horizontal line on mobile, vertical on desktop */}
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-[-12px] top-1/2 border-t border-dashed border-amber md:inset-x-auto md:inset-y-[-14px] md:left-[30%] md:top-auto md:border-l md:border-t-0" />
                    <span className="label absolute right-0 top-1/2 mt-1.5 text-[11px] text-amber md:hidden">{flow.boundaryLabel}</span>
                    <span className="sr-only">Trust boundary: {flow.boundaryLabel}</span>
                  </>
                )}
              </li>
            )}
          </Fragment>
        ))}
      </ol>

      {flow.boundaryLabel && (
        <p className="label mt-3 hidden text-amber md:block">— {flow.boundaryLabel}</p>
      )}
    </figure>
  );
}
