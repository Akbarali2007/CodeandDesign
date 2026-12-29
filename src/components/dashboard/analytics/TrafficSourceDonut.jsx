"use client";

const COLORS = ["#22D3EE", "#2CEAA3", "#38BDF8", "#10B981"];

export default function TrafficSourceDonut({ sources = [] }) {
  const total = Math.max(
    1,
    sources.reduce((sum, s) => sum + (Number(s.value) || 0), 0)
  );

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  const segments = sources.map((item, idx) => {
    const val = Number(item.value) || 0;
    const pct = Math.round((val / total) * 100);
    const dashLen = (val / total) * circumference;
    const offset = -cumulative;
    cumulative += dashLen;

    const midAngle = ((cumulative - dashLen / 2) / circumference) * 2 * Math.PI - Math.PI / 2;
    const labelRadius = radius;
    const lx = 80 + labelRadius * Math.cos(midAngle);
    const ly = 80 + labelRadius * Math.sin(midAngle);

    return {
      ...item,
      pct,
      dashArray: `${dashLen} ${circumference}`,
      dashOffset: offset,
      color: item.color || COLORS[idx % COLORS.length],
      lx,
      ly,
    };
  });

  return (
    <div className="rounded-xl border border-white/10 bg-[#09171E] p-5 xl:col-span-4">
      <h2 className="font-heading text-base font-bold text-white">
        Traffic by Source
      </h2>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <svg viewBox="0 0 160 160" className="h-40 w-40 shrink-0">
          {segments.map((seg) => (
            <circle
              key={seg.label}
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="24"
              strokeDasharray={seg.dashArray}
              strokeDashoffset={seg.dashOffset}
              transform="rotate(-90 80 80)"
            />
          ))}
          {segments.map((seg) =>
            seg.pct >= 10 ? (
              <text
                key={`${seg.label}-pct`}
                x={seg.lx}
                y={seg.ly + 3.5}
                textAnchor="middle"
                fill="#041318"
                fontSize="10"
                fontWeight="700"
              >
                {seg.pct}%
              </text>
            ) : null
          )}
        </svg>

        <ul className="flex-1 space-y-2.5 text-xs text-slate-200">
          {segments.map((seg) => (
            <li key={seg.label} className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: seg.color }}
              />
              <span className="truncate">{seg.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}