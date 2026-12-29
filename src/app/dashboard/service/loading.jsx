export default function ServicesLoading() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-48 animate-pulse rounded-lg bg-white/10" />
          <div className="h-3.5 w-64 animate-pulse rounded bg-white/[0.06]" />
        </div>
        <div className="h-9 w-36 animate-pulse rounded-lg bg-teal-500/20" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-24 animate-pulse rounded-xl border border-white/10 bg-[#09171E]"
          />
        ))}
      </div>

      <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#09171E] p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-14 animate-pulse rounded-lg bg-white/[0.05]"
          />
        ))}
      </div>
    </div>
  );
}