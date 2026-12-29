"use client";

import {
  Code2,
  Eye,
  Gauge,
  Image as ImageIcon,
  Layers,
  Loader2,
  Pencil,
  ShoppingBag,
  Smartphone,
  Trash2,
} from "lucide-react";

const STATUS_BADGE = {
  active: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  draft: "border-amber-400/35 bg-amber-500/15 text-amber-300",
  inactive: "border-slate-500/35 bg-slate-500/15 text-slate-300",
};

const getServiceIcon = (service) => {
  const text = `${service?.category || ""} ${service?.title || ""}`.toLowerCase();
  if (text.includes("e-commerce") || text.includes("commerce") || text.includes("shop")) {
    return ShoppingBag;
  }
  if (text.includes("mobile") || text.includes("app")) {
    return Smartphone;
  }
  if (text.includes("graphic") || text.includes("brand") || text.includes("logo") || text.includes("social")) {
    return text.includes("social") ? ImageIcon : Layers;
  }
  if (text.includes("seo") || text.includes("performance") || text.includes("optim")) {
    return Gauge;
  }
  return Code2;
};

const formatDeliverables = (service) => {
  if (Array.isArray(service?.deliverables) && service.deliverables.length > 0) {
    return service.deliverables.join(", ");
  }
  if (typeof service?.deliverables === "string" && service.deliverables.trim()) {
    return service.deliverables;
  }
  return service?.description || "";
};

export default function ServiceOfferingsList({
  services = [],
  totalMatching = 0,
  totalAll = 0,
  page = 1,
  totalPages = 1,
  pageSize = 6,
  loading = false,
  deletingId = null,
  onEdit,
  onToggleStatus,
  onDelete,
  onPageChange,
}) {
  const startIdx = totalMatching === 0 ? 0 : (page - 1) * pageSize + 1;
  const endIdx = Math.min(page * pageSize, totalMatching);

  return (
    <div className="space-y-3.5">
      <h2 className="font-heading text-base font-bold text-white">
        Service Offerings
      </h2>

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#09171E] py-14 text-xs text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin text-teal-300" />
          <span>Loading services from database...</span>
        </div>
      ) : services.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#09171E] py-14 text-center text-xs text-slate-400">
          No services match the current filter.
        </div>
      ) : (
        <div className="space-y-2.5">
          {services.map((service) => {
            const id = service._id || service.id;
            const Icon = getServiceIcon(service);
            const statusText = service.status || "Active";
            const statusKey = String(statusText).toLowerCase();
            const badgeClass =
              STATUS_BADGE[statusKey] ||
              "border-teal-400/30 bg-teal-500/15 text-teal-200";
            const deliverablesText = formatDeliverables(service);
            const priceText =
              service.priceLabel ||
              (service.price != null ? `$${service.price}+` : "Custom");

            return (
              <div
                key={id || service.title}
                className="grid items-center gap-4 rounded-xl border border-white/10 bg-[#09171E] px-4 py-3.5 transition hover:border-teal-400/35 lg:grid-cols-[minmax(220px,1.5fr)_90px_125px_85px_minmax(190px,1.5fr)_96px]"
              >
                {/* Title + Category */}
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-teal-400/30 bg-teal-500/10 text-teal-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-heading text-sm font-bold text-white">
                      {service.title}
                    </div>
                    <span className="mt-1 inline-block rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-300">
                      {service.category || "General"}
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="font-heading text-sm font-bold text-white">
                  {priceText}
                </div>

                {/* Turnaround */}
                <div className="text-xs font-medium text-slate-200">
                  {service.turnaround || "1-2 Weeks"}
                </div>

                {/* Status */}
                <div className="leading-tight">
                  <span
                    className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-semibold ${badgeClass}`}
                  >
                    {statusText}
                  </span>
                  {service.subStatus && (
                    <div className="mt-0.5 text-[10px] text-slate-400">
                      {service.subStatus}
                    </div>
                  )}
                </div>

                {/* Deliverables */}
                <p className="line-clamp-2 text-[11px] leading-relaxed text-slate-300">
                  {deliverablesText}
                </p>

                {/* Actions */}
                <div className="flex items-center justify-start gap-2 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onEdit?.(service)}
                    aria-label={`Edit ${service.title}`}
                    className="rounded p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-teal-300"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleStatus?.(service)}
                    aria-label={`Toggle status for ${service.title}`}
                    className="rounded p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-emerald-300"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={deletingId === id}
                    onClick={() => onDelete?.(id)}
                    aria-label={`Delete ${service.title}`}
                    className="rounded p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-rose-400 disabled:opacity-40"
                  >
                    {deletingId === id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-400">
        <span>
          Showing {startIdx}–{endIdx} of {totalMatching} services
          {totalAll !== totalMatching ? ` (${totalAll} total)` : ""}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="rounded-md border border-white/10 bg-[#09171E] px-2.5 py-1 text-slate-300 hover:border-teal-400/40 disabled:opacity-40"
          >
            &lt;
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => onPageChange(num)}
              className={`rounded-md border px-2.5 py-1 font-medium transition ${
                num === page
                  ? "border-teal-400/50 bg-teal-500/20 text-white"
                  : "border-white/10 bg-[#09171E] text-slate-300 hover:border-teal-400/40"
              }`}
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="rounded-md border border-white/10 bg-[#09171E] px-2.5 py-1 text-slate-300 hover:border-teal-400/40 disabled:opacity-40"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}