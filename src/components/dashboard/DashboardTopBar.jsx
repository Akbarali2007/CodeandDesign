"use client";

import { Bell, Search } from "lucide-react";

export default function DashboardTopBar({ searchQuery = "", onSearchChange }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0D1622] px-4 py-3">
      <div className="flex flex-1 items-center gap-2.5 text-xs text-slate-300">
        <Search className="h-4 w-4 shrink-0 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="Search projects..."
          className="w-full bg-transparent text-xs text-white placeholder-slate-400 outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:text-white"
        >
          <Bell className="h-4 w-4" />
        </button>
        <div
          title="Admin"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-teal-400/40 bg-teal-500/20 font-heading text-xs font-bold text-teal-200"
        >
          A
        </div>
      </div>
    </div>
  );
}