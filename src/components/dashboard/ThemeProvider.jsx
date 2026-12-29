"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "cd_dashboard_theme";
const DashboardThemeContext = createContext({
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
});

const applyThemeToDom = (theme) => {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const isLight = theme === "light";
  const mode = isLight ? "light" : "dark";

  root.dataset.theme = mode;
  root.dataset.dashboardTheme = mode;
  root.classList.toggle("dark", !isLight);
  root.classList.toggle("light", isLight);
  root.style.colorScheme = mode;
};

export function DashboardThemeProvider({ children, defaultTheme = "dark" }) {
  const [theme, setThemeState] = useState(defaultTheme);

  useEffect(() => {
    let initial = defaultTheme;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        initial = saved;
      }
    } catch {
      // Ignore storage read errors
    }
    setThemeState(initial);
    applyThemeToDom(initial);
  }, [defaultTheme]);

  const setTheme = useCallback((nextTheme) => {
    const normalized = nextTheme === "light" ? "light" : "dark";
    setThemeState(normalized);
    applyThemeToDom(normalized);
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      applyThemeToDom(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  return (
    <DashboardThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </DashboardThemeContext.Provider>
  );
}

export function useDashboardTheme() {
  return useContext(DashboardThemeContext);
}