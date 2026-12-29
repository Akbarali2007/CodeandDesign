"use client";

export default function ProjectStatsRow({
  total = 0,
  completed = 0,
  inProgress = 0,
  featured = 0,
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-xl border border-teal-500/25 bg-[#09171E] px-5 py-4 shadow-[inset_0_0_24px_rgba(20,184,166,0.06)]">
        <p className="text-xs font-medium text-slate-300">Total Projects</p>
        <div className="mt-2.5 flex items-end justify-between gap-3">
          <span className="font-heading text-2xl font-bold text-white">
            {total}
          </span>
          <svg
            viewBox="0 0 110 34"
            className="h-8 w-24 shrink-0 overflow-visible"
            aria-hidden="true"
          >
            <path
              d="M 2 30 Q 22 10 38 22 T 72 14 T 106 6"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#09171E] px-5 py-4">
        <p className="text-xs font-medium text-slate-300">Completed</p>
        <div className="mt-2.5 font-heading text-2xl font-bold text-white">
          {completed}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#09171E] px-5 py-4">
        <p className="text-xs font-medium text-slate-300">In Progress</p>
        <div className="mt-2.5 font-heading text-2xl font-bold text-white">
          {inProgress}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#09171E] px-5 py-4">
        <p className="text-xs font-medium text-slate-300">Featured</p>
        <div className="mt-2.5 font-heading text-2xl font-bold text-white">
          {featured}
        </div>
      </div>
    </div>
  );
}