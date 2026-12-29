"use client";

import { CheckCheck, Loader2 } from "lucide-react";

export default function InquiryRow({ message, index, isUpdating, onToggleRead }) {
  return (
    <div
      style={{ animationDelay: `${Math.min(index * 40, 240)}ms` }}
      className={`animate-dash-in flex flex-wrap items-center justify-between gap-4 py-3.5 text-xs transition-colors hover:bg-white/[0.02] ${
        !message.isRead ? "bg-[#2CEAA3]/[0.03]" : ""
      }`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-white">
            {message.name || "Anonymous"}
          </span>
          {message.email && (
            <span className="text-slate-400">({message.email})</span>
          )}
          {!message.isRead && (
            <span className="rounded-full bg-[#2CEAA3]/15 px-2 py-0.5 text-[10px] font-medium text-[#2CEAA3]">
              New
            </span>
          )}
        </div>
        <p className="mt-1 whitespace-pre-line text-slate-300">
          {message.message}
        </p>
      </div>

      <button
        type="button"
        disabled={isUpdating}
        onClick={() => onToggleRead(message)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] text-teal-300 transition hover:border-teal-400/40 hover:bg-white/5 active:scale-[0.98] disabled:opacity-50"
      >
        {isUpdating ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <CheckCheck className="h-3.5 w-3.5" />
        )}
        <span>{message.isRead ? "Mark Unread" : "Mark Read"}</span>
      </button>
    </div>
  );
}