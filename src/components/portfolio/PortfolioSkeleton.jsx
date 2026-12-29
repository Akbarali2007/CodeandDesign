export default function PortfolioSkeleton({ count = 6 }) {
  return (
    <section className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="animate-pulse rounded-xl border border-white/10 bg-[#0D1520]/80 p-4"
        >
          <div className="h-44 w-full rounded-lg bg-white/5" />
          <div className="mt-4 h-4 w-2/3 rounded bg-white/10" />
          <div className="mt-3 flex gap-1.5">
            <div className="h-4 w-12 rounded bg-white/5" />
            <div className="h-4 w-14 rounded bg-white/5" />
            <div className="h-4 w-10 rounded bg-white/5" />
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-3 w-full rounded bg-white/5" />
            <div className="h-3 w-4/5 rounded bg-white/5" />
          </div>
        </div>
      ))}
    </section>
  );
}