"use client";

import { TrendingUp } from "lucide-react";

const SPARKLINES = [
  "M 2 24 Q 18 28 32 16 T 58 18 T 86 6",
  "M 2 26 Q 16 12 30 20 T 58 10 T 86 12",
  "M 2 22 Q 20 24 34 12 T 60 15 T 86 8",
  "M 2 25 Q 18 14 32 21 T 60 11 T 86 9",
];

export default function AnalyticsKpiRow({ cards = [] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <div
          key={card.label}
          className="rounded-xl border border-teal-500/30 bg-[#091920] px-5 py-4 shadow-[inset_0_0_24px_rgba(20,184,166,0.08)]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-300">
              {card.label}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-teal-400/25 bg-teal-500/10 px-2 py-0.5 text-[11px] font-semibold text-teal-300">
              <TrendingUp className="h-3 w-3" />
              {card.delta}
            </span>
          </div>

          <div className="mt-2.5 flex items-end justify-between gap-3">
            <span className="font-heading text-2xl font-bold text-white">
              {card.value}
            </span>
            <svg
              viewBox="0 0 90 30"
              className="h-7 w-24 shrink-0 overflow-visible"
              aria-hidden="true"
            >
              <path
                d={SPARKLINES[index % SPARKLINES.length]}
                fill="none"
                stroke="#2DD4BF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}