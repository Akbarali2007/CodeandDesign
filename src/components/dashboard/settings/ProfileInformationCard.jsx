"use client";

import { useEffect, useState } from "react";
import { Upload } from "lucide-react";

export default function ProfileInformationCard({
  profile,
  avatarFile,
  onFieldChange,
  onAvatarChange,
  onRemoveAvatar,
}) {
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (avatarFile) {
      const url = URL.createObjectURL(avatarFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreviewUrl(profile.avatarUrl || "");
  }, [avatarFile, profile.avatarUrl]);

  return (
    <div className="rounded-xl border border-white/10 bg-[#09171E] p-5">
      <h2 className="font-heading text-base font-bold text-white">
        Profile Information
      </h2>

      <div className="mt-4 flex flex-col items-center gap-3">
        <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-teal-400/50 bg-[#061016]">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={profile.fullName || "Profile avatar"}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-lg font-bold text-teal-300">
              {(profile.fullName || "AA")
                .split(" ")
                .map((p) => p[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#061016] px-3 py-1.5 font-medium text-slate-200 transition hover:border-teal-400/50 hover:text-white">
            <Upload className="h-3.5 w-3.5" />
            <span>Upload New Photo</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onAvatarChange(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={onRemoveAvatar}
            className="text-slate-400 transition hover:text-rose-300"
          >
            Remove
          </button>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-xs">
        <div>
          <label className="mb-1 block text-slate-400">Full Name</label>
          <input
            type="text"
            value={profile.fullName}
            onChange={(e) => onFieldChange("fullName", e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-slate-400">Job Title</label>
          <input
            type="text"
            value={profile.jobTitle}
            onChange={(e) => onFieldChange("jobTitle", e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-slate-400">Email Address</label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => onFieldChange("email", e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-slate-400">
            Company / Agency Name
          </label>
          <input
            type="text"
            value={profile.agencyName}
            onChange={(e) => onFieldChange("agencyName", e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-slate-400">Phone Number</label>
          <input
            type="text"
            value={profile.phone}
            onChange={(e) => onFieldChange("phone", e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-slate-400">Bio / Description</label>
          <textarea
            rows={3}
            value={profile.bio}
            onChange={(e) => onFieldChange("bio", e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-[#061016] px-3 py-2 text-white focus:border-teal-400 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}