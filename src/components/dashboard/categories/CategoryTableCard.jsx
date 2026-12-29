"use client";

import { Loader2, Pencil, Trash2 } from "lucide-react";

const TYPE_STYLES = {
  project: "border-teal-400/35 bg-teal-500/15 text-teal-200",
  service: "border-sky-400/35 bg-sky-500/15 text-sky-200",
  both: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
};

export default function CategoryTableCard({
  tabs = [],
  activeTab = "all",
  onTabChange,
  categories = [],
  loading = false,
  deletingId = null,
  onEdit,
  onDelete,
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-base font-bold text-white">
          Category Directory
        </h2>

        <div className="flex flex-wrap items-center gap-5 border-b border-white/10 text-xs">
          {tabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onTabChange(tab.key)}
                className={`-mb-px border-b-2 pb-2.5 font-medium transition ${
                  active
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

      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#09171E]">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-14 text-xs text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin text-teal-300" />
            <span>Loading categories from database...</span>
          </div>
        ) : categories.length === 0 ? (
          <div className="py-14 text-center text-xs text-slate-400">
            No categories found. Click &ldquo;Add Category&rdquo; to create one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Slug</th>
                  <th className="px-4 py-3 font-medium">Scope</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {categories.map((cat) => {
                  const id = cat._id || cat.id;
                  const typeKey = String(cat.type || "project").toLowerCase();
                  const badgeClass =
                    TYPE_STYLES[typeKey] || TYPE_STYLES.project;

                  return (
                    <tr
                      key={id || cat.name}
                      className="text-slate-200 transition hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3 font-heading text-sm font-bold text-white">
                        {cat.name}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-slate-400">
                        {cat.slug || "-"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-md border px-2.5 py-0.5 text-[10px] font-semibold capitalize ${badgeClass}`}
                        >
                          {cat.type || "project"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onEdit?.(cat)}
                            aria-label={`Edit ${cat.name}`}
                            className="rounded p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-teal-300"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === id}
                            onClick={() => onDelete?.(id)}
                            aria-label={`Delete ${cat.name}`}
                            className="rounded p-1.5 text-slate-400 transition hover:bg-white/5 hover:text-rose-400 disabled:opacity-40"
                          >
                            {deletingId === id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}