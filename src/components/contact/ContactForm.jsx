"use client";

import { Send } from "lucide-react";

export default function ContactForm({
  form,
  placeholders,
  status,
  submitting,
  onChange,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-xl border border-white/10 bg-[#0D1520]/90 p-6 lg:col-span-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-slate-300"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder={placeholders.name}
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#080E16] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-slate-300"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder={placeholders.email}
            className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#080E16] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-medium text-slate-300"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          value={form.subject}
          onChange={(e) => onChange("subject", e.target.value)}
          placeholder={placeholders.subject}
          className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#080E16] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium text-slate-300"
        >
          Project Details
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => onChange("message", e.target.value)}
          placeholder={placeholders.message}
          className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#080E16] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
        />
      </div>

      {status.text && (
        <p
          role="status"
          className={`text-xs font-medium ${
            status.type === "error" ? "text-rose-400" : "text-teal-300"
          }`}
        >
          {status.text}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0F766E] to-[#10B981] px-5 py-2.5 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
      >
        <Send className="h-3.5 w-3.5" />
        <span>{submitting ? "Sending..." : "Send Inquiry"}</span>
      </button>
    </form>
  );
}