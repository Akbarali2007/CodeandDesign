"use client";

export default function DashboardLoadingScreen({
  label = "Syncing workspace...",
  compact = false,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`animate-dash-in flex w-full items-center justify-center rounded-2xl border border-white/10 bg-[#09171E]/90 backdrop-blur-sm ${
        compact ? "min-h-[260px] p-6" : "min-h-[70vh] p-8"
      }`}
    >
      <div className="flex w-full max-w-md flex-col items-center gap-5">
        {/* Dual-ring mint/teal loader */}
        <div className="relative flex h-14 w-14 items-center justify-center">
          <span className="absolute inset-0 rounded-full border-2 border-[#2CEAA3]/20" />
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#2CEAA3] border-r-teal-400/70" />
          <span className="h-3 w-3 rounded-full bg-[#2CEAA3] shadow-[0_0_16px_rgba(44,234,163,0.75)]" />
        </div>

        <div className="text-center">
          <p className="font-heading text-sm font-semibold text-white">
            {label}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Loading dynamic records and UI state
          </p>
        </div>

        {/* Subtle skeleton preview bar */}
        <div className="grid w-full grid-cols-3 gap-2.5 pt-1">
          <div className="h-12 animate-pulse rounded-xl border border-white/5 bg-white/[0.03]" />
          <div
            className="h-12 animate-pulse rounded-xl border border-white/5 bg-white/[0.03]"
            style={{ animationDelay: "120ms" }}
          />
          <div
            className="h-12 animate-pulse rounded-xl border border-white/5 bg-white/[0.03]"
            style={{ animationDelay: "240ms" }}
          />
        </div>
      </div>
    </div>
  );
}