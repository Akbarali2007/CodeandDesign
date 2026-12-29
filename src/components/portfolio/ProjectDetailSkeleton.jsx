export default function ProjectDetailSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading project details"
      className="mx-auto max-w-8xl px-4 py-12 sm:px-8 sm:py-16 lg:px-14"
    >
      {/* Top Bar Skeleton */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="h-9 w-36 animate-pulse rounded-lg border border-white/10 bg-white/5" />
        <div className="h-6 w-28 animate-pulse rounded-full border border-teal-400/20 bg-teal-500/10" />
      </div>

      {/* Hero Grid Skeleton */}
      <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="h-10 w-3/4 animate-pulse rounded-xl bg-white/10" />
          <div className="space-y-2.5">
            <div className="h-4 w-full animate-pulse rounded bg-white/5" />
            <div className="h-4 w-11/12 animate-pulse rounded bg-white/5" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-white/5" />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <div className="h-10 w-32 animate-pulse rounded-lg bg-teal-500/20" />
            <div className="h-10 w-32 animate-pulse rounded-lg border border-white/10 bg-white/5" />
            <div className="h-10 w-40 animate-pulse rounded-lg border border-white/10 bg-[#0D1520]" />
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1520]/90 p-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#060E14]">
              <div className="h-full w-full animate-pulse bg-gradient-to-br from-teal-950/60 via-[#0C1926] to-[#060E14]" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="flex items-center gap-2.5 rounded-full border border-teal-400/25 bg-[#060B11]/85 px-4 py-1.5 text-xs font-medium text-teal-200 backdrop-blur-sm">
                  <span className="h-2 w-2 animate-ping rounded-full bg-[#2CEAA3]" />
                  Loading project...
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body Grid Skeleton */}
      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-white/10 bg-[#0D1520]/85 p-6">
            <div className="h-5 w-40 animate-pulse rounded bg-white/10" />
            <div className="mt-4 space-y-2.5">
              <div className="h-3.5 w-full animate-pulse rounded bg-white/5" />
              <div className="h-3.5 w-full animate-pulse rounded bg-white/5" />
              <div className="h-3.5 w-5/6 animate-pulse rounded bg-white/5" />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="h-32 animate-pulse rounded-2xl border border-white/10 bg-[#0D1520]/85 p-5" />
            <div className="h-32 animate-pulse rounded-2xl border border-white/10 bg-[#0D1520]/85 p-5" />
          </div>
        </div>

        <aside className="space-y-5 lg:col-span-4">
          <div className="space-y-3 rounded-2xl border border-white/10 bg-[#09121C] p-5">
            <div className="h-4 w-28 animate-pulse rounded bg-white/10" />
            <div className="h-8 w-full animate-pulse rounded bg-white/5" />
            <div className="h-8 w-full animate-pulse rounded bg-white/5" />
            <div className="h-8 w-full animate-pulse rounded bg-white/5" />
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#09121C] p-5">
            <div className="h-4 w-28 animate-pulse rounded bg-white/10" />
            <div className="mt-3.5 flex flex-wrap gap-2">
              <div className="h-6 w-16 animate-pulse rounded-lg bg-teal-500/15" />
              <div className="h-6 w-20 animate-pulse rounded-lg bg-teal-500/15" />
              <div className="h-6 w-14 animate-pulse rounded-lg bg-teal-500/15" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}