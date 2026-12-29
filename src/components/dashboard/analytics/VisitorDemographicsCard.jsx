"use client";

import { Globe, Monitor, Smartphone, Tablet } from "lucide-react";

const DEVICE_ICONS = {
  desktop: Monitor,
  mobile: Smartphone,
  tablet: Tablet,
};

const DEVICE_BARS = [
  "from-[#22D3EE] to-[#2CEAA3]",
  "from-[#10B981] to-[#2CEAA3]",
  "from-[#38BDF8] to-[#22D3EE]",
];

const COUNTRY_COLORS = [
  "#38BDF8",
  "#22D3EE",
  "#2CEAA3",
  "#10B981",
  "#14B8A6",
  "#64748B",
];

export default function VisitorDemographicsCard({
  devices = [],
  countries = [],
}) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#09171E] p-5 xl:col-span-6">
      <div>
        <h2 className="font-heading text-base font-bold text-white">
          Visitor Demographics &amp; Devices
        </h2>

        <div className="mt-4 space-y-3.5">
          {devices.map((dev, idx) => {
            const key = String(dev.label || "").toLowerCase();
            const Icon = DEVICE_ICONS[key] || Globe;
            const pct = Math.max(0, Math.min(100, Number(dev.pct) || 0));

            return (
              <div key={dev.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-slate-200">
                    <Icon className="h-3.5 w-3.5 text-slate-400" />
                    {dev.label}
                  </span>
                  <span className="font-semibold text-white">{pct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${
                      DEVICE_BARS[idx % DEVICE_BARS.length]
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs text-slate-200">
        {countries.map((c, idx) => (
          <span key={c.label} className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor:
                  c.color || COUNTRY_COLORS[idx % COUNTRY_COLORS.length],
              }}
            />
            {c.label} ({c.pct}%)
          </span>
        ))}
      </div>
    </div>
  );
}