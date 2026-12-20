type Theme = "dark" | "light";

const STORAGE_KEY = "theme";

export function useTheme() {
  function toggle() {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked (private mode). The choice still applies for this visit.
    }
  }

  return { toggle };
}
