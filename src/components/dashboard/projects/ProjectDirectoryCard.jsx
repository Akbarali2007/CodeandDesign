"use client";

import { CheckSquare, Eye, Loader2, Pencil, Trash2 } from "lucide-react";

const STATUS_STYLES = {
  completed: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
  "in progress": "border-sky-400/35 bg-sky-500/15 text-sky-300",
  archived: "border-amber-400/35 bg-amber-500/15 text-amber-300",
};

const formatDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function ProjectDirectoryCard({
  tabs = [],
  activeTab,
  onTabChange,
  projects = [],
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-base font-bold text-white">
          Project Directory
        </h2>

        <div className="flex flex-wrap items-center gap-5 border-b border-white/10 text-xs">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onTabChange(tab.key)}
                className={`-mb-px border-b-2 pb-2.5 font-medium transition ${
                  isActive
                    ? "border-teal-300 text-white"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#09171E] py-14 text-xs text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin text-teal-300" />
          <span>Loading projects from database...</span>
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#09171E] py-14 text-center text-xs text-slate-400">
          No projects match the current filter.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const id = project._id || project.id;
            const statusLabel = project.status || "Completed";
            const statusKey = String(statusLabel).toLowerCase();
            const badgeClass =
              STATUS_STYLES[statusKey] ||
              "border-teal-400/30 bg-teal-500/15 text-teal-200";
            const thumbUrl = project?.thumbnail?.url || "";
            const dateLabel = project?.year || formatDate(project?.createdAt);

            return (
              <article
                key={id || project.title}
                className="flex gap-3.5 rounded-xl border border-white/10 bg-[#09171E] p-3.5 transition hover:border-teal-400/35"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#061016]">
                  {thumbUrl ? (
                    <img
                      src={thumbUrl}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-500/20 to-emerald-500/5 text-[10px] font-semibold uppercase tracking-wider text-teal-300">
                      {String(project.category || "PRJ").slice(0, 3)}
                    </div>
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <h3 className="line-clamp-2 font-heading text-sm font-bold leading-snug text-white">
                      {project.title}
                    </h3>
                    <span className="mt-1.5 inline-block rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-300">
                      {project.category || "Full-Stack"}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-end justify-between gap-2">
                    <div className="min-w-0 text-[10px] leading-tight text-slate-400">
                      {project?.client && (
                        <div className="truncate">Client: {project.client}</div>
                      )}
                      {dateLabel && <div>{dateLabel}</div>}
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEdit?.(project)}
                        aria-label={`Edit ${project.title}`}
                        className="rounded p-1 text-slate-400 transition hover:bg-white/5 hover:text-teal-300"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleStatus?.(project)}
                        aria-label={`Toggle status for ${project.title}`}
                        className="rounded p-1 text-slate-400 transition hover:bg-white/5 hover:text-emerald-300"
                      >
                        {statusKey === "archived" ? (
                          <CheckSquare className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        disabled={deletingId === id}
                        onClick={() => onDelete?.(id)}
                        aria-label={`Delete ${project.title}`}
                        className="rounded p-1 text-slate-400 transition hover:bg-white/5 hover:text-rose-400 disabled:opacity-40"
                      >
                        {deletingId === id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>

                      <span
                        className={`ml-0.5 rounded-md border px-2 py-0.5 text-[10px] font-medium ${badgeClass}`}
                      >
                        {statusLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-400">
        <span>
          Showing {startIdx}–{endIdx} of {totalMatching} projects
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