"use client";

const CURRENCIES = ["USD ($)", "PKR (Rs)", "EUR (€)", "GBP (£)"];
const TIMEZONES = [
  "UTC+05:00 (Pakistan Standard Time)",
  "UTC+00:00 (GMT)",
  "UTC-05:00 (Eastern Time)",
  "UTC+04:00 (Gulf Standard Time)",
];
const CATEGORIES = [
  "Web Development",
  "Full-Stack",
  "Frontend",
  "UI/UX",
  "Mobile",
];

export default function AgencyPortfolioCard({
  agency,
  onFieldChange,
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#09171E] p-5">
      <h2 className="font-heading text-base font-bold text-white">
        Agency &amp; Portfolio Settings
      </h2>

      <div className="mt-4 grid gap-4 text-xs sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-slate-400">Currency</label>
          <select
            value={agency.currency}
            onChange={(e) => onFieldChange("currency", e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-slate-400">Timezone</label>
          <select
            value={agency.timezone}
            onChange={(e) => onFieldChange("timezone", e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
          >
            {TIMEZONES.map((tz) => (
              <option key={tz} value={tz}>
                {tz}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-slate-400">
            Public Portfolio Status
          </label>
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              role="switch"
              aria-checked={agency.publicPortfolio}
              onClick={() =>
                onFieldChange("publicPortfolio", !agency.publicPortfolio)
              }
              className={`relative inline-flex h-5 w-10 items-center rounded-full transition ${
                agency.publicPortfolio ? "bg-[#2CEAA3]" : "bg-slate-600/70"
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                  agency.publicPortfolio ? "translate-x-5.5" : "translate-x-1"
                }`}
              />
            </button>
            <span className="text-slate-200">
              {agency.publicPortfolio ? "Visible to public" : "Hidden / Private"}
            </span>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-slate-400">
            Default Project Category
          </label>
          <select
            value={agency.defaultCategory}
            onChange={(e) => onFieldChange("defaultCategory", e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}