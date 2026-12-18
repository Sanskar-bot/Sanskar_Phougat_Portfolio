import { useTheme } from "@/hooks/useTheme";

/** Quiet icon button: a half-filled disc that rotates between themes. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      title={isLight ? "Dark theme" : "Light theme"}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-fg-2 transition-colors duration-150 hover:bg-surface hover:text-fg ${className}`}
    >
      <svg
        viewBox="0 0 20 20"
        className="h-[18px] w-[18px] transition-transform duration-300"
        style={{ transform: isLight ? "rotate(180deg)" : "none", transitionTimingFunction: "var(--ease-out)" }}
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
