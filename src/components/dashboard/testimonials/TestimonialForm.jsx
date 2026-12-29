"use client";

import { Plus, X } from "lucide-react";

export default function TestimonialForm({
  form,
  editingId,
  saving,
  error,
  statusMsg,
  onChange,
  onSubmit,
  onCancelEdit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 rounded-xl border border-white/10 bg-[#0D1520]/90 p-5 sm:grid-cols-2"
    >
      {editingId && (
        <div className="flex items-center justify-between rounded-lg border border-teal-400/25 bg-teal-500/10 px-3 py-2 text-xs text-teal-200 sm:col-span-2">
          <span>Editing existing testimonial</span>
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1 text-slate-200 transition hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
            Cancel
          </button>
        </div>
      )}

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-300">
          Client Name *
        </label>
        <input
          type="text"
          value={form.clientName}
          onChange={(e) => onChange({ ...form, clientName: e.target.value })}
          placeholder="e.g. Sarah Jenkins"
          className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-sm text-white outline-none focus:border-teal-400"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-300">
          Role *
        </label>
        <input
          type="text"
          value={form.role}
          onChange={(e) => onChange({ ...form, role: e.target.value })}
          placeholder="e.g. Creative Director"
          className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-sm text-white outline-none focus:border-teal-400"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-300">
          Company
        </label>
        <input
          type="text"
          value={form.company}
          onChange={(e) => onChange({ ...form, company: e.target.value })}
          placeholder="e.g. Lumiere Studio"
          className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-sm text-white outline-none focus:border-teal-400"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-300">
          Avatar URL (optional)
        </label>
        <input
          type="url"
          value={form.avatarUrl}
          onChange={(e) => onChange({ ...form, avatarUrl: e.target.value })}
          placeholder="https://res.cloudinary.com/..."
          className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-sm text-white outline-none focus:border-teal-400"
        />
      </div>

      <div className="sm:col-span-2">
        <label className="mb-1 block text-xs font-medium text-slate-300">
          Quote *
        </label>
        <textarea
          rows={3}
          value={form.quote}
          onChange={(e) => onChange({ ...form, quote: e.target.value })}
          placeholder="Write client feedback..."
          className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-sm text-white outline-none focus:border-teal-400"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          Rating
          <select
            value={form.rating}
            onChange={(e) =>
              onChange({ ...form, rating: Number(e.target.value) })
            }
            className="rounded-lg border border-white/10 bg-[#060E14] px-2.5 py-1.5 text-white outline-none focus:border-teal-400"
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} Stars
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2 text-xs text-slate-300">
          Order
          <input
            type="number"
            value={form.order}
            onChange={(e) =>
              onChange({ ...form, order: Number(e.target.value) })
            }
            className="w-20 rounded-lg border border-white/10 bg-[#060E14] px-2.5 py-1.5 text-white outline-none focus:border-teal-400"
          />
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => onChange({ ...form, featured: e.target.checked })}
            className="accent-teal-400"
          />
          Featured (Public About Page)
        </label>

        <button
          type="submit"
          disabled={saving}
          className="ml-auto inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0F766E] to-[#10B981] px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
        >
          <Plus className="h-4 w-4" />
          {saving
            ? "Saving..."
            : editingId
            ? "Update Testimonial"
            : "Add Testimonial"}
        </button>
      </div>

      {error && <p className="text-xs text-rose-400 sm:col-span-2">{error}</p>}
      {statusMsg && (
        <p className="text-xs text-teal-300 sm:col-span-2">{statusMsg}</p>
      )}
    </form>
  );
}