"use client";

import { ArrowRight } from "lucide-react";

const THEMES = [
  { key: "dark", label: "Dark Mode" },
  { key: "light", label: "Light Mode" },
  { key: "system", label: "System Default" },
];

const ToggleSwitch = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-5 w-10 shrink-0 items-center rounded-full transition ${
      checked ? "bg-[#2CEAA3]" : "bg-slate-600/70"
    }`}
  >
    <span
      className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
        checked ? "translate-x-5.5" : "translate-x-1"
      }`}
    />
  </button>
);

export default function PreferencesNotificationsCard({
  preferences,
  onThemeChange,
  onNotificationChange,
  onToggleTwoFactor,
  onOpenPasswordModal,
  onManageAccounts,
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#09171E] p-5">
      <h2 className="font-heading text-base font-bold text-white">
        Preferences &amp; Notifications
      </h2>

      {/* Theme */}
      <div className="mt-4">
        <p className="text-xs font-medium text-slate-300">Theme</p>
        <div className="mt-2 inline-flex flex-wrap gap-1.5 rounded-lg border border-white/10 bg-[#061016] p-1">
          {THEMES.map((t) => {
            const active = preferences.theme === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => onThemeChange(t.key)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-[#0F766E] text-white"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Email Notifications */}
      <div className="mt-5">
        <p className="text-xs font-medium text-slate-300">Email Notifications</p>
        <div className="mt-3 grid gap-3.5 text-xs sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <ToggleSwitch
              checked={preferences.notifications.clientInquiry}
              onChange={(val) => onNotificationChange("clientInquiry", val)}
              label="New Client Inquiry received"
            />
            <span className="text-slate-200">New Client Inquiry received</span>
          </div>

          <div className="flex items-center gap-3">
            <ToggleSwitch
              checked={preferences.notifications.projectStatus}
              onChange={(val) => onNotificationChange("projectStatus", val)}
              label="Project status update notifications"
            />
            <span className="text-slate-200">
              Project status update notifications
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ToggleSwitch
              checked={preferences.notifications.weeklyDigest}
              onChange={(val) => onNotificationChange("weeklyDigest", val)}
              label="Weekly analytics summary digest"
            />
            <span className="text-slate-200">
              Weekly analytics summary digest
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ToggleSwitch
              checked={preferences.notifications.serviceBooking}
              onChange={(val) => onNotificationChange("serviceBooking", val)}
              label="Service booking notifications"
            />
            <span className="text-slate-200">Service booking notifications</span>
          </div>
        </div>
      </div>

      {/* Security & Access */}
      <div className="mt-5 border-t border-white/10 pt-4">
        <p className="text-xs font-medium text-slate-300">Security &amp; Access</p>
        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-200">Two-Factor Authentication (2FA)</span>
          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
          <button
            type="button"
            onClick={onToggleTwoFactor}
            className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold transition ${
              preferences.twoFactorEnabled
                ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                : "border-white/15 bg-white/5 text-slate-300"
            }`}
          >
            {preferences.twoFactorEnabled ? "Enabled" : "Disabled"}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs">
          <button
            type="button"
            onClick={onOpenPasswordModal}
            className="rounded-lg border border-white/15 bg-[#061016] px-3.5 py-2 font-medium text-slate-200 transition hover:border-teal-400/50 hover:text-white"
          >
            Change Password
          </button>
          <button
            type="button"
            onClick={onManageAccounts}
            className="rounded-lg border border-white/15 bg-[#061016] px-3.5 py-2 font-medium text-slate-200 transition hover:border-teal-400/50 hover:text-white"
          >
            Manage Connected Accounts
          </button>
        </div>
      </div>
    </div>
  );
}