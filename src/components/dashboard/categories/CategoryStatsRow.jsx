"use client";

export default function CategoryStatsRow({
  total = 0,
  projectCount = 0,
  serviceCount = 0,
  bothCount = 0,
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-xl border border-teal-500/25 bg-[#09171E] px-5 py-4 shadow-[inset_0_0_24px_rgba(20,184,166,0.06)]">
        <p className="text-xs font-medium text-slate-300">Total Categories</p>
        <div className="mt-2.5 font-heading text-2xl font-bold text-white">
          {total}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#09171E] px-5 py-4">
        <p className="text-xs font-medium text-slate-300">Project Categories</p>
        <div className="mt-2.5 font-heading text-2xl font-bold text-white">
          {projectCount}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#09171E] px-5 py-4">
        <p className="text-xs font-medium text-slate-300">Service Categories</p>
        <div className="mt-2.5 font-heading text-2xl font-bold text-white">
          {serviceCount}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#09171E] px-5 py-4">
        <p className="text-xs font-medium text-slate-300">Shared (Both)</p>
        <div className="mt-2.5 font-heading text-2xl font-bold text-white">
          {bothCount}
        </div>
      </div>
    </div>
  );
}