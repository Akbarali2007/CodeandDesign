import Link from "next/link";
import { Plus } from "lucide-react";

const getInitials = (name = "", fallbackIndex = 0) => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  if (parts.length === 1 && parts[0].length > 0) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return fallbackIndex === 0 ? "IM" : "JR";
};

const formatShortDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export default function RecentMessagesCard({ messages = [] }) {
  const items = messages.slice(0, 3);

  return (
    <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0D1622]/90 p-5 xl:col-span-4">
      <div>
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-sm font-bold text-white">
            Recent Messages
          </h2>
          <Link
            href="/dashboard/inquiries"
            className="text-[11px] text-slate-400 transition hover:text-teal-300"
          >
            View All
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          {items.map((msg, idx) => (
            <div
              key={msg._id || `${msg.email || msg.name}-${idx}`}
              className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-2.5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-teal-500/15 font-heading text-xs font-bold text-teal-300">
                {getInitials(msg.name, idx)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-semibold text-white">
                    {msg.name}
                  </span>
                  <span className="shrink-0 text-[10px] text-slate-400">
                    {formatShortDate(msg.createdAt)}
                  </span>
                </div>
                <p className="truncate text-[11px] text-slate-400">
                  {msg.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Link
        href="/dashboard/projects"
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0D9488]"
      >
        <Plus className="h-4 w-4" />
        <span>New Project</span>
      </Link>
    </div>
  );
}