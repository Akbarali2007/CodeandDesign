"use client";

export default function PortfolioCategoryFilter({
  categories = ["All"],
  selectedCategory = "All",
  onSelect,
}) {
  return (
    <div className="hero-item-enter mt-8 flex flex-wrap items-center justify-center gap-2">
      {categories.map((cat) => {
        const active = selectedCategory === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={`rounded-lg px-4 py-1.5 text-xs font-medium transition ${
              active
                ? "show-more-pulse bg-[#0F766E] text-white"
                : "border border-white/10 bg-[#0D1520] text-slate-300 hover:border-teal-400/40 hover:text-white"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}