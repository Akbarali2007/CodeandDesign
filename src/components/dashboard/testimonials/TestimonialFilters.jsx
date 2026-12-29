"use client";

export default function TestimonialFilters({ filter, total, featuredCount, onChange }) {
  const hiddenCount = total - featuredCount;
  const tabs = [
    { key: "all", label: `All (${total})` },
    { key: "featured", label: `Featured (${featuredCount})` },
    { key: "hidden", label: `Hidden (${hiddenCount})` },
  ];

  return (
    <div className="flex items-center gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={() => onChange(tab.key)}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
            filter === tab.key
              ? "border border-teal-400/40 bg-teal-500/20 text-teal-300"
              : "border border-white/10 bg-[#0D1520]/70 text-slate-400 hover:text-white"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}