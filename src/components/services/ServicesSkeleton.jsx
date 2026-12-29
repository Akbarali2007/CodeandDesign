export default function ServicesSkeleton() {
  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="Loading services"
      className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-6"
        >
          <div className="h-11 w-11 animate-pulse rounded-lg bg-teal-500/15" />
          <div className="mt-4 h-5 w-2/3 animate-pulse rounded bg-white/10" />
          <div className="mt-3 space-y-2">
            <div className="h-3 w-full animate-pulse rounded bg-white/5" />
            <div className="h-3 w-5/6 animate-pulse rounded bg-white/5" />
          </div>
          <div className="mt-5 space-y-2">
            <div className="h-3 w-24 animate-pulse rounded bg-teal-400/20" />
            <div className="h-3 w-3/4 animate-pulse rounded bg-white/5" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-white/5" />
          </div>
        </div>
      ))}
    </section>
  );
}