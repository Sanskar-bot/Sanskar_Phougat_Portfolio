import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

/**
 * The email as a mailto link plus a copy button. Copy confirms in place
 * ("Copied") and announces it to screen readers. Falls back to a hidden
 * textarea when the Clipboard API is unavailable (non-HTTPS, older browsers).
 */
export function CopyEmail({ size = "md" }: { size?: "md" | "lg" }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(SITE.email);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = SITE.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    setState(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  }

  const big = size === "lg";

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <a
        href={`mailto:${SITE.email}`}
        className={`link font-medium ${big ? "text-[20px] sm:text-[28px] break-all" : "text-[15px]"}`}
      >
        {SITE.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="label inline-flex h-8 items-center gap-2 rounded-[4px] border border-line px-2.5 text-fg-2 transition-colors duration-150 hover:border-teal hover:text-teal"
        aria-label="Copy email address"
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
          {state === "copied" ? (
            <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <>
              <rect x="5.5" y="5.5" width="8" height="8" rx="1" />
              <path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" />
            </>
          )}
        </svg>
        {state === "copied" ? "Copied" : state === "failed" ? "Press Ctrl+C" : "Copy"}
      </button>
      <span className="sr-only" aria-live="polite">
        {state === "copied" ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
}
