"use client";

import { TrendingUp } from "lucide-react";

const formatRevenue = (value) => {
  const num = Number(value) || 0;
  if (num >= 1000) {
    return `$${(num / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return `$${num.toLocaleString("en-US")}`;
};

export default function ServiceStatsRow({
  total = 0,
  active = 0,
  inactiveOrDraft = 0,
  monthlyRevenue = 0,
  revenueTrend = "+14%",
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-xl border border-teal-500/25 bg-[#09171E] px-5 py-4 shadow-[inset_0_0_24px_rgba(20,184,166,0.06)]">
        <p className="text-xs font-medium text-slate-300">Total Services</p>
        <div className="mt-2.5 font-heading text-2xl font-bold text-white">
          {total}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#09171E] px-5 py-4">
        <p className="text-xs font-medium text-slate-300">Active Services</p>
        <div className="mt-2.5 font-heading text-2xl font-bold text-white">
          {active}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#09171E] px-5 py-4">
        <p className="text-xs font-medium text-slate-300">Inactive / Draft</p>
        <div className="mt-2.5 font-heading text-2xl font-bold text-white">
          {inactiveOrDraft}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#09171E] px-5 py-4">
        <p className="text-xs font-medium text-slate-300">Monthly Revenue</p>
        <div className="mt-2.5 flex items-baseline justify-between gap-2">
          <span className="font-heading text-2xl font-bold text-white">
            {formatRevenue(monthlyRevenue)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-300">
            <TrendingUp className="h-3.5 w-3.5" />
            {revenueTrend}
          </span>
        </div>
      </div>
    </div>
  );
}