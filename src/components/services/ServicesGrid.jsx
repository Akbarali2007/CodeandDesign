import { SERVICE_ICONS } from "@/data/servicesContent";

function getDeliverables(service) {
  if (Array.isArray(service?.deliverables)) return service.deliverables;
  if (Array.isArray(service?.features)) return service.features;
  return [];
}

export default function ServicesGrid({ services = [] }) {
  if (!services.length) return null;

  return (
    <section className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => {
        const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
        const deliverables = getDeliverables(service);
        const key =
          service?._id || service?.id || service?.slug || service?.title || index;

        return (
          <article
            key={key}
            style={{ animationDelay: `${index * 80}ms` }}
            className="pillar-card-enter service-card-sweep flex flex-col justify-between rounded-xl border border-white/10 bg-[#0D1520]/90 p-6 transition hover:-translate-y-1 hover:border-teal-400/40"
          >
            <div>
              <div className="relative flex h-11 w-11 items-center justify-center rounded-lg bg-teal-500/10 text-teal-300">
                <span
                  aria-hidden="true"
                  className="pillar-icon-ring pointer-events-none absolute inset-0 rounded-lg border border-teal-400/40"
                />
                <Icon className="pillar-icon-float relative h-5 w-5" />
              </div>

              <h2 className="mt-4 font-heading text-lg font-bold text-white">
                {service.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {service.summary || service.description || ""}
              </p>

              {deliverables.length > 0 && (
                <div className="mt-4">
                  <div className="text-xs font-semibold text-teal-300">
                    Key Features:
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                    {deliverables.map((feat, featIdx) => (
                      <li
                        key={`${feat}-${featIdx}`}
                        className="flex items-center gap-2"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}