"use client";

export default function PortfolioPagination({
  page = 1,
  totalPages = 1,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="about-para-enter mt-10 flex items-center justify-center gap-2">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
        <button
          key={num}
          type="button"
          onClick={() => onPageChange(num)}
          className={`h-8 w-8 rounded-md text-xs font-semibold transition ${
            page === num
              ? "bg-[#0F766E] text-white shadow-[0_0_16px_rgba(15,118,110,0.45)]"
              : "border border-white/10 bg-[#0D1520] text-slate-300 hover:border-teal-400/40 hover:text-white"
          }`}
        >
          {num}
        </button>
      ))}
    </div>
  );
}