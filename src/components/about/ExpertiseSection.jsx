export default function ExpertiseSection({ items = [] }) {
  return (
    <section className="mt-16">
      <h2 className="hero-item-enter font-heading text-xl font-bold text-white sm:text-2xl">
        Core Expertise &amp; Tools.
      </h2>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {items.map((item, idx) => {
          const Icon = item.icon;
          const orbDelay = `${idx * 0.9}s`;
          const sweepDelay = `${idx * 1.15}s`;
          const iconDelay = `${idx * 0.45}s`;

          return (
            <div
              key={item.title}
              style={{ animationDelay: `${idx * 90}ms` }}
              className="pillar-card-enter group relative flex items-start gap-3.5 overflow-hidden rounded-xl border border-white/10 bg-[#0D1520]/80 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/45 hover:shadow-[0_16px_34px_-16px_rgba(20,184,166,0.3)]"
            >
              {/* Subtle drifting glow orb */}
              <div
                aria-hidden="true"
                style={{ animationDelay: orbDelay }}
                className="pillar-orb-drift pointer-events-none absolute -top-10 left-1/2 h-24 w-36 rounded-full bg-teal-400/15 blur-2xl"
              />

              {/* Top border light sweep */}
              <div
                aria-hidden="true"
                style={{ animationDelay: sweepDelay }}
                className="pillar-border-sweep pointer-events-none absolute inset-x-0 top-0 h-[1.5px] w-1/2 bg-gradient-to-r from-transparent via-[#2CEAA3]/70 to-transparent opacity-75"
              />

              {/* Animated icon badge */}
              <div className="relative z-10 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 text-teal-300 transition-colors group-hover:bg-teal-400/15 group-hover:text-[#2CEAA3]">
                <span
                  aria-hidden="true"
                  style={{ animationDelay: iconDelay }}
                  className="pillar-icon-ring pointer-events-none absolute inset-0 rounded-lg border border-teal-300/35"
                />
                <span
                  style={{ animationDelay: iconDelay }}
                  className="pillar-icon-float relative z-10 flex items-center justify-center"
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>

              <div className="relative z-10">
                <h3 className="font-heading text-sm font-bold text-white transition-colors group-hover:text-teal-200">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{item.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}