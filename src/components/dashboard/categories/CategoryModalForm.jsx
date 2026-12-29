"use client";

import { Loader2, X } from "lucide-react";

const TYPES = [
  { value: "project", label: "Project" },
  { value: "service", label: "Service" },
  { value: "both", label: "Both (Project & Service)" },
];

export default function CategoryModalForm({
  open,
  editingId,
  formState,
  submitting,
  onFieldChange,
  onClose,
  onSubmit,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-teal-500/25 bg-[#09151C] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div>
            <h2 className="font-heading text-base font-bold text-white">
              {editingId ? "Edit Category" : "Add New Category"}
            </h2>
            <p className="text-[11px] text-slate-400">
              Stored in MongoDB and synced with Projects &amp; Services.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-4 space-y-3.5 text-xs">
          <div>
            <label className="mb-1 block text-slate-300">Category Name *</label>
            <input
              type="text"
              required
              maxLength={60}
              value={formState.name}
              onChange={(e) => onFieldChange("name", e.target.value)}
              placeholder="e.g. Graphic Design"
              className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-slate-300">
              Slug (auto if blank)
            </label>
            <input
              type="text"
              maxLength={80}
              value={formState.slug}
              onChange={(e) => onFieldChange("slug", e.target.value)}
              placeholder="graphic-design"
              className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-slate-300">Applies To</label>
            <select
              value={formState.type}
              onChange={(e) => onFieldChange("type", e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
            >
              {TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/15 px-4 py-2 text-slate-300 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2CEAA3] px-4 py-2 font-semibold text-[#041318] transition hover:bg-[#49F2B2] disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{editingId ? "Update Category" : "Save Category"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}