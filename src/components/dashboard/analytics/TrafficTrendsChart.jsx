"use client";

const buildSmoothPath = (points) => {
  if (!points.length) return "";
  return points
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");
};

export default function TrafficTrendsChart({ series = [] }) {
  const width = 640;
  const height = 190;
  const padX = 12;
  const padTop = 18;
  const padBottom = 26;
  const chartW = width - padX * 2;
  const chartH = height - padTop - padBottom;

  const maxVal = Math.max(
    200,
    ...series.map((d) => Math.max(Number(d.pageViews) || 0, Number(d.inquiries) || 0))
  );

  const count = Math.max(series.length, 2);
  const viewPts = series.map((d, i) => ({
    x: padX + (i / (count - 1)) * chartW,
    y: padTop + chartH - ((Number(d.pageViews) || 0) / maxVal) * chartH,
    label: d.label,
    value: Number(d.pageViews) || 0,
  }));

  const inquiryPts = series.map((d, i) => ({
    x: padX + (i / (count - 1)) * chartW,
    y: padTop + chartH - ((Number(d.inquiries) || 0) / maxVal) * chartH,
    label: d.label,
    value: Number(d.inquiries) || 0,
  }));

  const peakIndex = viewPts.reduce(
    (best, pt, idx, arr) => (pt.value > arr[best].value ? idx : best),
    0
  );
  const peakPt = viewPts[peakIndex];
  const peakInquiryPt = inquiryPts[peakIndex];

  return (
    <div className="rounded-xl border border-white/10 bg-[#09171E] p-5 xl:col-span-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-base font-bold text-white">
          Traffic &amp; Inquiry Trends
        </h2>

        <div className="flex items-center gap-4 text-xs text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
            Page Views
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2CEAA3]" />
            Inquiries
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-[34px_1fr] items-end gap-2">
        <div className="flex h-48 flex-col justify-between pb-6 text-[10px] text-slate-400">
          <span>{maxVal}</span>
          <span>{Math.round(maxVal * 0.75)}</span>
          <span>{Math.round(maxVal * 0.5)}</span>
          <span>{Math.round(maxVal * 0.25)}</span>
          <span>0</span>
        </div>

        <div className="relative">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-48 w-full overflow-visible"
          >
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = padTop + chartH * ratio;
              return (
                <line
                  key={ratio}
                  x1={padX}
                  y1={y}
                  x2={width - padX}
                  y2={y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth="1"
                />
              );
            })}

            <path
              d={buildSmoothPath(viewPts)}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d={buildSmoothPath(inquiryPts)}
              fill="none"
              stroke="#2CEAA3"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {peakPt && (
              <>
                <circle
                  cx={peakPt.x}
                  cy={peakPt.y}
                  r="4.5"
                  fill="#38BDF8"
                  stroke="#09171E"
                  strokeWidth="2"
                />
                <text
                  x={peakPt.x}
                  y={Math.max(12, peakPt.y - 12)}
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize="10.5"
                  fontWeight="500"
                >
                  Monthly Peak
                </text>
              </>
            )}

            {peakInquiryPt && (
              <circle
                cx={peakInquiryPt.x}
                cy={peakInquiryPt.y}
                r="4"
                fill="#2CEAA3"
                stroke="#09171E"
                strokeWidth="2"
              />
            )}

            {viewPts.map((pt, i) =>
              i % 2 === 0 || i === viewPts.length - 1 ? (
                <text
                  key={pt.label || i}
                  x={pt.x}
                  y={height - 4}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="10.5"
                >
                  {pt.label}
                </text>
              ) : null
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}