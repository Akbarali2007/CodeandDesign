"use client";

import { Plus, Trash2, Link2 } from "lucide-react";

const SOCIAL_FIELDS = [
  { key: "facebook", label: "Facebook", placeholder: "https://facebook.com/yourpage" },
  { key: "instagram", label: "Instagram", placeholder: "https://instagram.com/yourhandle" },
  { key: "twitter", label: "X (Twitter)", placeholder: "https://x.com/yourhandle" },
  { key: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/yourprofile" },
  { key: "github", label: "GitHub", placeholder: "https://github.com/yourusername" },
  { key: "behance", label: "Behance", placeholder: "https://behance.net/yourusername" },
  { key: "dribbble", label: "Dribbble", placeholder: "https://dribbble.com/yourusername" },
  { key: "youtube", label: "YouTube", placeholder: "https://youtube.com/@yourchannel" },
  { key: "tiktok", label: "TikTok", placeholder: "https://tiktok.com/@yourhandle" },
  { key: "whatsapp", label: "WhatsApp", placeholder: "https://wa.me/923000000000" },
  { key: "website", label: "Website", placeholder: "https://yourwebsite.com" },
];

export default function SocialLinksCard({
  socials,
  onSocialChange,
  onAddCustomLink,
  onCustomLinkChange,
  onRemoveCustomLink,
}) {
  const customLinks = Array.isArray(socials?.customLinks)
    ? socials.customLinks
    : [];

  return (
    <div className="rounded-xl border border-white/10 bg-[#09171E] p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Link2 className="h-4 w-4 text-teal-300" />
          <h2 className="font-heading text-base font-bold text-white">
            Social Media Links
          </h2>
        </div>
        <button
          type="button"
          onClick={onAddCustomLink}
          className="inline-flex items-center gap-1 rounded-lg border border-teal-400/30 bg-teal-500/10 px-2.5 py-1 text-[11px] font-medium text-teal-200 transition hover:bg-teal-500/20"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Custom Link</span>
        </button>
      </div>

      <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
        {SOCIAL_FIELDS.map(({ key, label, placeholder }) => (
          <div key={key}>
            <label className="mb-1 block text-slate-400">{label}</label>
            <input
              type="url"
              value={socials?.[key] || ""}
              onChange={(e) => onSocialChange(key, e.target.value)}
              placeholder={placeholder}
              className="w-full rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
            />
          </div>
        ))}
      </div>

      {customLinks.length > 0 && (
        <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
          <p className="text-xs font-medium text-slate-300">Custom Links</p>
          {customLinks.map((item, idx) => (
            <div key={idx} className="grid gap-2 sm:grid-cols-12">
              <input
                type="text"
                value={item.label || ""}
                onChange={(e) =>
                  onCustomLinkChange(idx, "label", e.target.value)
                }
                placeholder="Label (e.g. Threads, Fiverr)"
                className="rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none sm:col-span-4"
              />
              <input
                type="url"
                value={item.url || ""}
                onChange={(e) => onCustomLinkChange(idx, "url", e.target.value)}
                placeholder="https://..."
                className="rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none sm:col-span-7"
              />
              <button
                type="button"
                onClick={() => onRemoveCustomLink(idx)}
                className="flex items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 transition hover:bg-rose-500/20 sm:col-span-1"
                aria-label="Remove custom link"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}