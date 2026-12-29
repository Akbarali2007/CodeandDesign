export default function TrafficChartCard() {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0D1622]/90 p-5 xl:col-span-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-sm font-bold text-white">
          Portfolio Traffic &amp; Inquiries
        </h2>
        <div className="flex items-center gap-4 text-[11px] text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-teal-400" />
            Visitor
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            Inquiry
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 600 180"
        className="mt-4 h-44 w-full overflow-visible"
      >
        <line
          x1="0"
          y1="30"
          x2="600"
          y2="30"
          stroke="rgba(255,255,255,0.06)"
        />
        <line
          x1="0"
          y1="80"
          x2="600"
          y2="80"
          stroke="rgba(255,255,255,0.06)"
        />
        <line
          x1="0"
          y1="130"
          x2="600"
          y2="130"
          stroke="rgba(255,255,255,0.06)"
        />
        <path
          d="M 10 155 Q 110 55 210 115 T 410 70 T 590 45"
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="2.5"
        />
        <path
          d="M 10 160 Q 120 90 230 130 T 430 95 T 590 25"
          fill="none"
          stroke="#34D399"
          strokeWidth="2.5"
        />
      </svg>

      <div className="mt-2 flex justify-between text-[10px] text-slate-400">
        <span>Sun</span>
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Jun</span>
        <span>Nov</span>
      </div>
    </div>
  );
}