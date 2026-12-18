import { useCallback, useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "portfolio-theme";
const EVENT = "portfolio-themechange";

/** Current theme as applied on <html> (index.html sets it before first paint). */
function read(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "light") {
    root.setAttribute("data-theme", "light");
    root.classList.remove("dark");
  } else {
    root.removeAttribute("data-theme");
    root.classList.add("dark");
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f4f6f8" : "#0b1117");
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  // Keep tabs in sync when the preference changes elsewhere.
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY && (e.newValue === "light" || e.newValue === "dark")) {
      applyTheme(e.newValue);
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** One shared theme for every toggle on the page. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => "dark" as Theme);

  const toggleTheme = useCallback(() => {
    const next: Theme = read() === "dark" ? "light" : "dark";
    // Cross-fade colours only while switching, so ordinary hovers stay crisp.
    const root = document.documentElement;
    root.classList.add("theme-switching");
    window.setTimeout(() => root.classList.remove("theme-switching"), 320);
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage unavailable (private mode): theme still applies for this visit
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { theme, toggleTheme };
}

/** Re-assert the saved theme once React mounts (dark when nothing is saved). */
export function initTheme() {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  applyTheme(saved === "light" ? "light" : "dark");
  window.dispatchEvent(new Event(EVENT));
}
