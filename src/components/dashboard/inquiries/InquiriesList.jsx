"use client";

import { Loader2, Mail } from "lucide-react";
import InquiryRow from "@/components/dashboard/inquiries/InquiryRow";

export default function InquiriesList({
  messages,
  loading,
  updatingId,
  onToggleRead,
}) {
  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-12 text-xs text-slate-400">
        <Loader2 className="h-4 w-4 animate-spin text-[#2CEAA3]" />
        <span>Loading client inquiries...</span>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#060E14]/60 py-12 text-center">
        <Mail className="h-6 w-6 text-slate-500" />
        <p className="mt-2 text-xs font-medium text-slate-300">
          No client inquiries yet
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500">
          Messages submitted from your contact form will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-white/10">
      {messages.map((m, idx) => {
        const id = m._id || m.id;
        return (
          <InquiryRow
            key={id || idx}
            message={m}
            index={idx}
            isUpdating={updatingId === id}
            onToggleRead={onToggleRead}
          />
        );
      })}
    </div>
  );
}