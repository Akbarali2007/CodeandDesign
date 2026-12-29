import { WHY_CHOOSE_ITEMS } from "@/data/servicesContent";

export default function WhyChooseSection({ items = WHY_CHOOSE_ITEMS }) {
  return (
    <section className="about-para-enter mt-20 text-center">
      <h2 className="font-heading text-2xl font-bold text-white">
        Why Choose Code &amp; Design?
      </h2>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id || item.title}
              style={{ animationDelay: `${idx * 90}ms` }}
              className="pillar-card-enter service-card-sweep rounded-xl border border-white/10 bg-[#0D1520]/70 p-6 transition hover:-translate-y-1 hover:border-teal-400/35"
            >
              {Icon ? (
                <div className="relative mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-teal-500/10 text-teal-300">
                  <span
                    aria-hidden="true"
                    className="pillar-icon-ring pointer-events-none absolute inset-0 rounded-lg border border-teal-400/35"
                  />
                  <Icon className="pillar-icon-float relative h-6 w-6" />
                </div>
              ) : null}
              <h3 className="mt-3 font-heading text-sm font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs text-slate-400">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}