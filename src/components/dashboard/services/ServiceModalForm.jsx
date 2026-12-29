"use client";

import { useState } from "react";
import { Loader2, Plus, X } from "lucide-react";

export default function ServiceModalForm({
  open,
  editingId,
  categories = [],
  statuses = [],
  formState,
  submitting = false,
  creatingCategory = false,
  onFieldChange,
  onCreateCategory,
  onClose,
  onSubmit,
}) {
  const [newCategoryName, setNewCategoryName] = useState("");
  const [showAddCategory, setShowAddCategory] = useState(false);

  if (!open) return null;

  const handleAddInlineCategory = async () => {
    const trimmed = newCategoryName.trim();
    if (!trimmed || !onCreateCategory) return;
    const created = await onCreateCategory(trimmed);
    if (created) {
      setNewCategoryName("");
      setShowAddCategory(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-teal-500/25 bg-[#09151C] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div>
            <h2 className="font-heading text-base font-bold text-white">
              {editingId ? "Edit Service" : "Add New Service"}
            </h2>
            <p className="text-[11px] text-slate-400">
              Configure pricing, summary, turnaround time, status, and deliverables.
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
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-slate-300">Service Title *</label>
              <input
                type="text"
                required
                maxLength={140}
                value={formState.title}
                onChange={(e) => onFieldChange("title", e.target.value)}
                placeholder="e.g. Website Design & Development"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="text-slate-300">Category *</label>
                {onCreateCategory && (
                  <button
                    type="button"
                    onClick={() => setShowAddCategory((prev) => !prev)}
                    className="inline-flex items-center gap-0.5 text-[11px] text-teal-300 hover:text-teal-200"
                  >
                    <Plus className="h-3 w-3" />
                    <span>{showAddCategory ? "Cancel" : "New"}</span>
                  </button>
                )}
              </div>

              <select
                required
                value={formState.category}
                onChange={(e) => onFieldChange("category", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              >
                {categories.length === 0 && (
                  <option value="">No categories found</option>
                )}
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              {showAddCategory && (
                <div className="mt-2 flex gap-1.5">
                  <input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="Category name"
                    className="w-full rounded-lg border border-white/10 bg-[#060E14] px-2.5 py-1.5 text-white focus:border-teal-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={creatingCategory}
                    onClick={handleAddInlineCategory}
                    className="inline-flex items-center gap-1 rounded-lg bg-teal-500/20 px-3 py-1.5 font-medium text-teal-200 hover:bg-teal-500/30 disabled:opacity-50"
                  >
                    {creatingCategory && (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    )}
                    <span>Add</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-slate-300">Summary *</label>
              <span className="text-[11px] text-slate-400">
                {(formState.summary || "").length}/500
              </span>
            </div>
            <textarea
              rows={2}
              required
              maxLength={500}
              value={formState.summary || ""}
              onChange={(e) => onFieldChange("summary", e.target.value)}
              placeholder="Short overview of what this service delivers and who it is for..."
              className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-slate-300">Starting Price</label>
              <input
                type="text"
                value={formState.priceLabel}
                onChange={(e) => onFieldChange("priceLabel", e.target.value)}
                placeholder="$1,200+"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-slate-300">
                Est. Monthly Value ($)
              </label>
              <input
                type="number"
                min={0}
                value={formState.monthlyValue}
                onChange={(e) => onFieldChange("monthlyValue", e.target.value)}
                placeholder="1200"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-slate-300">Turnaround</label>
              <input
                type="text"
                value={formState.turnaround}
                onChange={(e) => onFieldChange("turnaround", e.target.value)}
                placeholder="14-21 Days"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-slate-300">Status</label>
              <select
                value={formState.status}
                onChange={(e) => onFieldChange("status", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              >
                {statuses.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-slate-300">
                Sub-label (optional)
              </label>
              <input
                type="text"
                value={formState.subStatus}
                onChange={(e) => onFieldChange("subStatus", e.target.value)}
                placeholder="e.g. Paused"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-slate-300">Display Order</label>
              <input
                type="number"
                value={formState.order ?? 0}
                onChange={(e) => onFieldChange("order", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-slate-300">
              Deliverables (comma separated)
            </label>
            <textarea
              rows={2}
              value={formState.deliverablesInput}
              onChange={(e) =>
                onFieldChange("deliverablesInput", e.target.value)
              }
              placeholder="Responsive UI, SEO Optimized, Custom CMS, API Integration"
              className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-slate-300">
            <input
              type="checkbox"
              checked={Boolean(formState.featured)}
              onChange={(e) => onFieldChange("featured", e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-[#060E14] accent-[#2CEAA3]"
            />
            <span>Feature this service on portfolio</span>
          </label>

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
              <span>{editingId ? "Update Service" : "Save Service"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}