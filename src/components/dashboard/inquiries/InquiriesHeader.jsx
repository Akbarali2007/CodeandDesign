"use client";

import { RefreshCw } from "lucide-react";

export default function InquiriesHeader({
  loading,
  refreshing,
  unreadCount,
  onRefresh,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="font-heading text-lg font-bold text-white">
            Client Inquiries
          </h1>
          {!loading && (
            <span className="rounded-full border border-teal-400/30 bg-teal-500/10 px-2.5 py-0.5 text-[11px] font-medium text-teal-300">
              {unreadCount} unread
            </span>
          )}
        </div>
        <p className="mt-0.5 text-xs text-slate-400">
          Incoming contact form messages from your portfolio
        </p>
      </div>

      <button
        type="button"
        onClick={onRefresh}
        disabled={refreshing}
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#060E14] px-3 py-1.5 text-xs text-slate-200 transition hover:border-teal-400/40 hover:text-white active:scale-[0.98] disabled:opacity-50"
      >
        <RefreshCw
          className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
        />
        <span>Refresh</span>
      </button>
    </div>
  );
}