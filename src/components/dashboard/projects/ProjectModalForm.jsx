"use client";

import { useEffect, useState } from "react";
import { ImagePlus, Link2, Loader2, X } from "lucide-react";

export default function ProjectModalForm({
  open,
  editingId,
  categories,
  statuses,
  formState,
  thumbnailFile,
  submitting,
  onFieldChange,
  onFileChange,
  onClose,
  onSubmit,
}) {
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (thumbnailFile) {
      const objectUrl = URL.createObjectURL(thumbnailFile);
      setPreviewUrl(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
    setPreviewUrl(formState.thumbnailUrl || "");
  }, [thumbnailFile, formState.thumbnailUrl]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-teal-500/25 bg-[#09151C] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div>
            <h2 className="font-heading text-base font-bold text-white">
              {editingId ? "Edit Project" : "Add New Project"}
            </h2>
            <p className="text-[11px] text-slate-400">
              Aligned with Project schema (slug, category, status, thumbnail).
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
              <label className="mb-1 block text-slate-300">Project Title *</label>
              <input
                type="text"
                required
                maxLength={140}
                value={formState.title}
                onChange={(e) => onFieldChange("title", e.target.value)}
                placeholder="e.g. Portfolio Platform"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-slate-300">
                Slug (auto if blank)
              </label>
              <input
                type="text"
                maxLength={180}
                value={formState.slug}
                onChange={(e) => onFieldChange("slug", e.target.value)}
                placeholder="portfolio-platform"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-slate-300">Category</label>
              <select
                value={formState.category}
                onChange={(e) => onFieldChange("category", e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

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
              <label className="mb-1 block text-slate-300">Client</label>
              <input
                type="text"
                maxLength={120}
                value={formState.client}
                onChange={(e) => onFieldChange("client", e.target.value)}
                placeholder="Client name"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-slate-300">Year</label>
              <input
                type="number"
                min={1990}
                max={2100}
                value={formState.year}
                onChange={(e) => onFieldChange("year", e.target.value)}
                placeholder="2026"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060E14]/80 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium text-slate-200">
                Thumbnail Image (File or URL)
              </span>
              {thumbnailFile && (
                <button
                  type="button"
                  onClick={() => onFileChange(null)}
                  className="text-[11px] text-rose-300 hover:underline"
                >
                  Remove selected file
                </button>
              )}
            </div>

            <div className="mt-2.5 grid gap-3 sm:grid-cols-[1fr_96px]">
              <div className="space-y-2.5">
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-teal-400/40 bg-teal-500/5 px-3 py-2.5 text-teal-200 transition hover:bg-teal-500/10">
                  <ImagePlus className="h-4 w-4 shrink-0" />
                  <span className="truncate">
                    {thumbnailFile
                      ? thumbnailFile.name
                      : "Choose image file from device..."}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      onFileChange(e.target.files?.[0] || null)
                    }
                    className="hidden"
                  />
                </label>

                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#09151C] px-3 py-1.5">
                  <Link2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <input
                    type="text"
                    value={formState.thumbnailUrl}
                    onChange={(e) =>
                      onFieldChange("thumbnailUrl", e.target.value)
                    }
                    placeholder="Or paste image URL (https://...)"
                    className="w-full bg-transparent text-white placeholder-slate-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#09151C] justify-self-center sm:justify-self-end">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Thumbnail preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-[10px] text-slate-500">No preview</span>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-slate-300">Role</label>
              <input
                type="text"
                maxLength={120}
                value={formState.role}
                onChange={(e) => onFieldChange("role", e.target.value)}
                placeholder="Full-Stack Developer"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-slate-300">Live URL</label>
              <input
                type="text"
                maxLength={500}
                value={formState.liveUrl}
                onChange={(e) => onFieldChange("liveUrl", e.target.value)}
                placeholder="https://example.com"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-slate-300">
                GitHub URL (optional)
              </label>
              <input
                type="text"
                maxLength={500}
                value={formState.githubUrl}
                onChange={(e) => onFieldChange("githubUrl", e.target.value)}
                placeholder="Leave blank for design work"
                className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-slate-300">
              Tech Stack (comma separated)
            </label>
            <input
              type="text"
              value={formState.techStackInput}
              onChange={(e) => onFieldChange("techStackInput", e.target.value)}
              placeholder="Next.js, Express, MongoDB, Tailwind CSS"
              className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-slate-300">
              Short Description * (max 400)
            </label>
            <textarea
              rows={2}
              required
              maxLength={400}
              value={formState.shortDescription}
              onChange={(e) => onFieldChange("shortDescription", e.target.value)}
              placeholder="Concise summary of the project..."
              className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-slate-300">
              Full Description (optional)
            </label>
            <textarea
              rows={3}
              maxLength={8000}
              value={formState.fullDescription}
              onChange={(e) => onFieldChange("fullDescription", e.target.value)}
              placeholder="Detailed architecture, challenges, and results..."
              className="w-full rounded-lg border border-white/10 bg-[#060E14] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2 pt-1 text-slate-300">
            <input
              type="checkbox"
              checked={Boolean(formState.featured)}
              onChange={(e) => onFieldChange("featured", e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-[#060E14] accent-teal-400"
            />
            <span>Mark as Featured Project</span>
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
              <span>{editingId ? "Update Project" : "Save Project"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}