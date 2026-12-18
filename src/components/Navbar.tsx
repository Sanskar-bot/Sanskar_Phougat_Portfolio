import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { SECTIONS, SITE } from "@/lib/site";

type SectionId = (typeof SECTIONS)[number]["id"];

/** Which home-page section is under the reading line (40% down the viewport). */
function useActiveSection(enabled: boolean): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [enabled]);

  return active;
}

/** Hide the bar while reading downwards; bring it back on any upward scroll. */
function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);
  const [elevated, setElevated] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setElevated(y > 8);
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 240);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return { hidden, elevated };
}

function ResumeLink({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <a href={SITE.resume.href} download={SITE.resume.filename} className={className} onClick={onClick}>
      Resume
      <svg viewBox="0 0 16 16" className="nudge nudge-down h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13.5h10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

export function Navbar() {
  const { location } = useRouterState();
  const onHome = location.pathname === "/";
  const active = useActiveSection(onHome);
  const { hidden, elevated } = useHideOnScroll();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  // Mobile menu: lock scroll, Esc to close, focus in, focus back out.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const btn = menuButton.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [open]);

  const routeLinkCls = (isActive: boolean) =>
    `transition-colors duration-150 hover:text-fg ${isActive ? "text-fg" : "text-fg-2"}`;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-transform duration-300"
      style={{
        transform: hidden && !open ? "translateY(-100%)" : "none",
        transitionTimingFunction: "var(--ease-out)",
      }}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-[4px] focus:bg-teal focus:px-3 focus:py-2 focus:text-[14px] focus:text-[var(--accent-1-ink)]"
      >
        Skip to content
      </a>
      <div
        className="border-b transition-colors duration-200"
        style={{
          background: elevated || open ? "color-mix(in srgb, var(--bg) 94%, transparent)" : "transparent",
          borderColor: elevated || open ? "var(--line)" : "transparent",
          backdropFilter: elevated ? "saturate(1.2) blur(10px)" : "none",
        }}
      >
        <nav className="wrap flex h-16 items-center justify-between gap-6" aria-label="Primary">
          {/* Identity */}
          <Link to="/" hash="" className="group flex items-center gap-3" aria-label="Sanskar Phougat, home">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-line-strong font-mono text-[12px] font-medium text-fg transition-colors duration-150 group-hover:border-teal group-hover:text-teal"
              aria-hidden="true"
            >
              SP
            </span>
            <span className="hidden text-[15px] font-medium text-fg sm:inline">Sanskar Phougat</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 lg:flex">
            <ul className="flex items-center gap-6 text-[14px]">
              {SECTIONS.map((s) => {
                const isActive = active === s.id;
                return (
                  <li key={s.id} className="relative">
                    <Link
                      to="/"
                      hash={s.id}
                      className={`flex items-baseline gap-1.5 py-2 transition-colors duration-150 hover:text-fg ${isActive ? "text-fg" : "text-fg-2"}`}
                      aria-current={isActive ? "location" : undefined}
                    >
                      <span className={`font-mono text-[11px] ${isActive ? "text-teal" : "text-fg-3"}`}>{s.index}</span>
                      {s.label}
                    </Link>
                    {isActive && (
                      <motion.span
                        layoutId="nav-marker"
                        className="absolute inset-x-0 -bottom-[13px] h-px bg-teal"
                        transition={reduce ? { duration: 0 } : { duration: 0.26, ease: [0.22, 0.61, 0.36, 1] }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
            <span className="h-4 w-px bg-line-strong" aria-hidden="true" />
            <ul className="flex items-center gap-6 text-[14px]">
              <li>
                <Link to="/story" className={routeLinkCls(location.pathname === "/story")}>
                  Story
                </Link>
              </li>
              <li>
                <Link to="/timeline" className={routeLinkCls(location.pathname === "/timeline")}>
                  Learning log
                </Link>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <ResumeLink className="btn btn-ghost hidden !min-h-9 !px-3.5 text-[13px] sm:inline-flex" />
            <button
              ref={menuButton}
              type="button"
              className="label inline-flex h-9 items-center gap-2 rounded-[4px] border border-line-strong px-3 text-fg lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile / tablet menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-bg lg:hidden"
          >
            <div className="wrap flex min-h-full flex-col py-8">
              <ul className="divide-y divide-line border-y border-line">
                {SECTIONS.map((s, i) => (
                  <li key={s.id}>
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      to="/"
                      hash={s.id}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-4 text-[24px] font-medium text-fg"
                    >
                      <span className="font-mono text-[12px] text-fg-3">{s.index}</span>
                      {s.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/story" className="flex items-baseline gap-4 py-4 text-[24px] font-medium text-fg">
                    <span className="font-mono text-[12px] text-fg-3">→</span>
                    Story
                  </Link>
                </li>
                <li>
                  <Link to="/timeline" className="flex items-baseline gap-4 py-4 text-[24px] font-medium text-fg">
                    <span className="font-mono text-[12px] text-fg-3">→</span>
                    Learning log
                  </Link>
                </li>
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <ResumeLink className="btn btn-primary justify-center" onClick={() => setOpen(false)} />
                <a href={`mailto:${SITE.email}`} className="btn btn-ghost justify-center">
                  {SITE.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
