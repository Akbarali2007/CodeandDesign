export default function DashboardStatsGrid({ stats = [] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-white/10 bg-[#0D1622]/90 p-4"
        >
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>{stat.label}</span>
            <span className="rounded bg-teal-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-teal-300">
              {stat.badge || "+12%"}
            </span>
          </div>
          <div className="mt-2 font-heading text-2xl font-extrabold text-white">
            {stat.value}
          </div>
        </div>
      ))}
    </div>
  );
}