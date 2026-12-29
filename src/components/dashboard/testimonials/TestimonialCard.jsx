"use client";

import { Pencil, Quote, Star, Trash2 } from "lucide-react";

export default function TestimonialCard({
  item,
  onEdit,
  onDelete,
  onToggleFeatured,
}) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0D1520]/90 p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <Quote className="h-4 w-4 text-teal-400" />
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] text-amber-300">
              <Star className="h-3 w-3 fill-amber-300" />
              {item.rating ?? 5}
            </span>
            <button
              type="button"
              onClick={() => onToggleFeatured(item)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                item.featured
                  ? "bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                  : "bg-slate-700/40 text-slate-400 hover:bg-slate-700/60"
              }`}
            >
              {item.featured ? "Featured" : "Hidden"}
            </button>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-200">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
        <div className="flex items-center gap-3">
          {item.avatarUrl ? (
            <img
              src={item.avatarUrl}
              alt={item.clientName}
              className="h-9 w-9 rounded-full border border-white/15 object-cover"
            />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500/20 font-heading text-xs font-bold text-teal-300">
              {item.clientName?.[0]}
            </div>
          )}
          <div>
            <div className="text-xs font-semibold text-white">
              {item.clientName}
            </div>
            <div className="text-[11px] text-slate-400">
              {item.role}
              {item.company ? ` · ${item.company}` : ""}
              {` · #${item.order ?? 0}`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(item)}
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-teal-300 transition hover:bg-white/10"
            aria-label="Edit testimonial"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(item._id)}
            className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-2 text-rose-300 transition hover:bg-rose-500/20"
            aria-label="Delete testimonial"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}