const GLOBE_NODES = [
  { label: "UI", delay: "0s" },
  { label: "UX", delay: "-3.3s" },
  { label: "WEB", delay: "-6.6s" },
];

export default function AboutStorySection({ title, paragraphs = [], badgeText }) {
  return (
    <section className="mt-12 grid items-center gap-10 lg:grid-cols-12">
      <div className="hero-item-enter space-y-4 lg:col-span-7">
        <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
          {title}
        </h2>
        {paragraphs.map((para, idx) => (
          <p
            key={idx}
            style={{ animationDelay: `${140 + idx * 110}ms` }}
            className="about-para-enter text-sm leading-relaxed text-slate-300"
          >
            {para}
          </p>
        ))}
      </div>

      <div className="hero-enter flex justify-center py-6 lg:col-span-5 lg:justify-end">
        <div className="about-globe-scene relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
          {/* Ambient aura */}
          <div
            aria-hidden="true"
            className="hero-avatar-glow pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(44,234,163,0.28)_0%,rgba(56,189,248,0.14)_52%,transparent_75%)] blur-2xl"
          />

          {/* 3D Globe latitude / longitude rings */}
          <span
            aria-hidden="true"
            className="about-globe-ring-a pointer-events-none absolute inset-0 rounded-full border border-teal-300/35"
          />
          <span
            aria-hidden="true"
            className="about-globe-ring-b pointer-events-none absolute inset-2 rounded-full border border-dashed border-sky-300/35"
          />
          <span
            aria-hidden="true"
            className="about-globe-equator pointer-events-none absolute inset-5 rounded-full border border-[#2CEAA3]/30"
          />

          {/* Core sphere */}
          <div className="hero-avatar-float relative z-10 flex h-full w-full items-center justify-center rounded-full border-2 border-teal-400/50 bg-[radial-gradient(circle_at_30%_25%,rgba(44,234,163,0.18),rgba(13,22,34,0.96)_65%,#060b11_100%)] shadow-[0_0_50px_rgba(20,184,166,0.24)]">
            <span
              aria-hidden="true"
              className="hero-orbit-ring pointer-events-none absolute inset-1 rounded-full border border-dashed border-teal-400/25"
            />
            <span className="relative z-10 px-5 text-center font-heading text-lg font-bold text-teal-300 drop-shadow-[0_2px_12px_rgba(44,234,163,0.35)]">
              {badgeText}
            </span>
          </div>

          {/* 3D orbiting labels */}
          <div className="about-globe-orbit-stage pointer-events-none absolute inset-0 z-20">
            {GLOBE_NODES.map((node) => (
              <div
                key={node.label}
                style={{ animationDelay: node.delay }}
                className="about-globe-node absolute left-1/2 top-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-teal-300/40 bg-[#091522]/90 font-heading text-[10px] font-extrabold text-[#2CEAA3] shadow-[0_0_14px_rgba(44,234,163,0.25)]"
              >
                {node.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}