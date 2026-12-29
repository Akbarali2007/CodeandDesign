"use client";

import { Moon, Sun } from "lucide-react";
import { useDashboardTheme } from "@/components/dashboard/ThemeProvider";

export default function ThemeToggleButton({ className = "" }) {
  const { theme, toggleTheme } = useDashboardTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={isLight}
      className={`group flex w-full items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-[#060E14] px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-all duration-200 hover:border-teal-400/40 hover:text-white active:scale-[0.98] ${className}`}
    >
      <span className="flex items-center gap-2.5">
        {isLight ? (
          <Sun className="h-4 w-4 text-amber-400 transition-transform duration-200 group-hover:rotate-45" />
        ) : (
          <Moon className="h-4 w-4 text-[#2CEAA3] transition-transform duration-200 group-hover:-rotate-12" />
        )}
        <span>{isLight ? "Light Mode" : "Dark Mode"}</span>
      </span>

      <span
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 ${
          isLight ? "bg-teal-600" : "bg-white/15"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform duration-200 ${
            isLight ? "translate-x-[18px]" : "translate-x-1"
          }`}
        />
      </span>
    </button>
  );
}