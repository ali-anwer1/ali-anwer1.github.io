import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "portfolio-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function getSystemTheme() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

function readStoredTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyThemeToDocument(resolvedTheme, storedOverride) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = resolvedTheme;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", storedOverride ?? "light dark");
  }
}

/**
 * Manages Light / Dark color theme state.
 * Respects `prefers-color-scheme` on first load, persists explicit overrides to
 * `localStorage`, and reverts to system default when toggled back to match OS.
 */
export function useTheme() {
  const [storedOverride, setStoredOverride] = useState(() => readStoredTheme());
  const [systemTheme, setSystemTheme] = useState(() => getSystemTheme());

  const theme = storedOverride ?? systemTheme;

  useEffect(() => {
    applyThemeToDocument(theme, storedOverride);
  }, [theme, storedOverride]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const mediaQuery = window.matchMedia(DARK_QUERY);
    const handleSystemChange = (event) => {
      setSystemTheme(event.matches ? "dark" : "light");
    };

    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY) {
        setStoredOverride(
          event.newValue === "light" || event.newValue === "dark"
            ? event.newValue
            : null
        );
      }
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleStorage);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentRendered = storedOverride ?? systemTheme;
    const nextTheme = currentRendered === "dark" ? "light" : "dark";
    const currentSystem = getSystemTheme();

    try {
      if (nextTheme === currentSystem) {
        localStorage.removeItem(STORAGE_KEY);
        setStoredOverride(null);
      } else {
        localStorage.setItem(STORAGE_KEY, nextTheme);
        setStoredOverride(nextTheme);
      }
    } catch {
      setStoredOverride(nextTheme);
    }
  }, [storedOverride, systemTheme]);

  return { theme, toggleTheme };
}
