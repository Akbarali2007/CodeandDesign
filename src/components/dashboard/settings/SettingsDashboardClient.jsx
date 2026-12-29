"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import api from "@/services/api";
import { useDashboardTheme } from "@/components/dashboard/ThemeProvider";
import ProfileInformationCard from "@/components/dashboard/settings/ProfileInformationCard";
import SocialLinksCard from "@/components/dashboard/settings/SocialLinksCard";
import PreferencesNotificationsCard from "@/components/dashboard/settings/PreferencesNotificationsCard";
import AgencyPortfolioCard from "@/components/dashboard/settings/AgencyPortfolioCard";
import ChangePasswordModal from "@/components/dashboard/settings/ChangePasswordModal";

const TABS = [
  { key: "general", label: "General Profile" },
  { key: "security", label: "Account & Security" },
  { key: "notifications", label: "Notifications" },
  { key: "billing", label: "Billing & Plans" },
  { key: "team", label: "Team Members" },
  { key: "integrations", label: "API & Integrations" },
];

const EMPTY_SOCIALS = {
  facebook: "",
  instagram: "",
  twitter: "",
  linkedin: "",
  github: "",
  behance: "",
  dribbble: "",
  youtube: "",
  tiktok: "",
  whatsapp: "",
  website: "",
  customLinks: [],
};

const EMPTY_STATE = {
  profile: {
    fullName: "",
    jobTitle: "",
    email: "",
    agencyName: "",
    phone: "",
    bio: "",
    avatarUrl: "",
  },
  socials: EMPTY_SOCIALS,
  preferences: {
    theme: "dark",
    twoFactorEnabled: false,
    notifications: {
      clientInquiry: false,
      projectStatus: false,
      weeklyDigest: false,
      serviceBooking: false,
    },
  },
  agency: {
    currency: "",
    timezone: "",
    publicPortfolio: false,
    defaultCategory: "",
  },
};

const PROFILE_ENDPOINTS = ["/profile", "/admin/profile"];

const extractProfileData = (res) =>
  res?.data?.admin ||
  res?.data?.user ||
  res?.data?.profile ||
  res?.data ||
  null;

export default function SettingsDashboardClient() {
  const { theme: activeTheme, setTheme } = useDashboardTheme();

  const [activeTab, setActiveTab] = useState("general");
  const [state, setState] = useState(() => ({
    ...EMPTY_STATE,
    preferences: { ...EMPTY_STATE.preferences, theme: activeTheme || "dark" },
  }));
  const [savedSnapshot, setSavedSnapshot] = useState(EMPTY_STATE);
  const [avatarFile, setAvatarFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const loadSettings = useCallback(
    async ({ signal } = {}) => {
      setLoading(true);
      try {
        let res = null;
        let lastErr = null;

        for (const endpoint of PROFILE_ENDPOINTS) {
          try {
            res = await api.get(endpoint, { signal });
            lastErr = null;
            break;
          } catch (err) {
            if (signal?.aborted || err?.name === "CanceledError") return;
            lastErr = err;
            const status = err?.response?.status;
            if (status !== 404 && status !== 405) break;
          }
        }

        if (lastErr) throw lastErr;

        const data = extractProfileData(res);
        if (data && typeof data === "object") {
          const resolvedTheme =
            data?.preferences?.theme === "light" ||
            data?.preferences?.theme === "dark"
              ? data.preferences.theme
              : activeTheme || "dark";

          const merged = {
            profile: {
              fullName: data.name || data.fullName || "",
              jobTitle: data.jobTitle || "",
              email: data.email || "",
              agencyName: data.agencyName || "",
              phone: data.phone || "",
              bio: data.bio || "",
              avatarUrl: data.avatar?.url || data.avatarUrl || "",
            },
            socials: {
              ...EMPTY_SOCIALS,
              ...(data.socials || {}),
              customLinks: Array.isArray(data.socials?.customLinks)
                ? data.socials.customLinks.map((item) => ({
                    label: item?.label || "",
                    url: item?.url || "",
                  }))
                : [],
            },
            preferences: {
              theme: resolvedTheme,
              twoFactorEnabled: Boolean(data.preferences?.twoFactorEnabled),
              notifications: {
                clientInquiry: Boolean(
                  data.preferences?.notifications?.clientInquiry
                ),
                projectStatus: Boolean(
                  data.preferences?.notifications?.projectStatus
                ),
                weeklyDigest: Boolean(
                  data.preferences?.notifications?.weeklyDigest
                ),
                serviceBooking: Boolean(
                  data.preferences?.notifications?.serviceBooking
                ),
              },
            },
            agency: {
              currency: data.agency?.currency || "",
              timezone: data.agency?.timezone || "",
              publicPortfolio: Boolean(data.agency?.publicPortfolio),
              defaultCategory: data.agency?.defaultCategory || "",
            },
          };

          setState(merged);
          setSavedSnapshot(merged);
          setTheme(resolvedTheme);
          setFeedback(null);
        }
      } catch (err) {
        if (signal?.aborted || err?.name === "CanceledError") return;
        setFeedback({
          type: "error",
          text:
            err?.response?.data?.message ||
            err?.message ||
            "Failed to load profile settings.",
        });
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [activeTheme, setTheme]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadSettings({ signal: controller.signal });
    return () => controller.abort();
  }, [loadSettings]);

  const handleProfileChange = (field, value) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, [field]: value },
    }));
  };

  const handleSocialChange = (field, value) => {
    setState((prev) => ({
      ...prev,
      socials: { ...prev.socials, [field]: value },
    }));
  };

  const handleAddCustomLink = () => {
    setState((prev) => ({
      ...prev,
      socials: {
        ...prev.socials,
        customLinks: [
          ...(prev.socials.customLinks || []),
          { label: "", url: "" },
        ],
      },
    }));
  };

  const handleCustomLinkChange = (index, field, value) => {
    setState((prev) => ({
      ...prev,
      socials: {
        ...prev.socials,
        customLinks: prev.socials.customLinks.map((item, idx) =>
          idx === index ? { ...item, [field]: value } : item
        ),
      },
    }));
  };

  const handleRemoveCustomLink = (index) => {
    setState((prev) => ({
      ...prev,
      socials: {
        ...prev.socials,
        customLinks: prev.socials.customLinks.filter((_, idx) => idx !== index),
      },
    }));
  };

  const handleAgencyChange = (field, value) => {
    setState((prev) => ({
      ...prev,
      agency: { ...prev.agency, [field]: value },
    }));
  };

  const handleNotificationChange = (key, value) => {
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        notifications: {
          ...prev.preferences.notifications,
          [key]: value,
        },
      },
    }));
  };

  const handleThemeChange = (nextTheme) => {
    const normalized = nextTheme === "light" ? "light" : "dark";
    setTheme(normalized);
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, theme: normalized },
    }));
  };

  const handleDiscard = () => {
    setState(savedSnapshot);
    setTheme(savedSnapshot.preferences?.theme || "dark");
    setAvatarFile(null);
    setFeedback({ type: "success", text: "Unsaved changes discarded." });
  };

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);

    try {
      const cleanedSocials = {
        ...state.socials,
        customLinks: (state.socials.customLinks || [])
          .map((item) => ({
            label: String(item.label || "").trim(),
            url: String(item.url || "").trim(),
          }))
          .filter((item) => item.label || item.url),
      };

      const payload = {
        name: state.profile.fullName.trim(),
        jobTitle: state.profile.jobTitle.trim(),
        email: state.profile.email.trim(),
        agencyName: state.profile.agencyName.trim(),
        phone: state.profile.phone.trim(),
        bio: state.profile.bio.trim(),
        socials: cleanedSocials,
        preferences: state.preferences,
        agency: state.agency,
      };

      const body = avatarFile
        ? (() => {
            const fd = new FormData();
            Object.entries(payload).forEach(([k, v]) => {
              fd.append(
                k,
                typeof v === "object" ? JSON.stringify(v) : String(v)
              );
            });
            fd.append("avatar", avatarFile);
            return fd;
          })()
        : payload;

      const config = avatarFile
        ? { headers: { "Content-Type": "multipart/form-data" } }
        : undefined;

      let res = null;
      let lastErr = null;

      for (const endpoint of PROFILE_ENDPOINTS) {
        try {
          res = await api.put(endpoint, body, config);
          lastErr = null;
          break;
        } catch (err) {
          const status = err?.response?.status;
          if (status === 405) {
            try {
              res = await api.patch(endpoint, body, config);
              lastErr = null;
              break;
            } catch (patchErr) {
              lastErr = patchErr;
            }
          } else {
            lastErr = err;
          }
          if (
            lastErr?.response?.status !== 404 &&
            lastErr?.response?.status !== 405
          ) {
            break;
          }
        }
      }

      if (lastErr) throw lastErr;

      const updatedUser = extractProfileData(res);
      const nextAvatarUrl =
        updatedUser?.avatar?.url ||
        updatedUser?.avatarUrl ||
        state.profile.avatarUrl;

      const nextState = {
        ...state,
        profile: { ...state.profile, avatarUrl: nextAvatarUrl },
        socials: cleanedSocials,
      };

      setState(nextState);
      setSavedSnapshot(nextState);
      setAvatarFile(null);
      setFeedback({ type: "success", text: "Settings saved successfully." });
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Failed to save settings.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="animate-dash-in space-y-5">
      {/* Header + Save/Discard */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">
            Settings
          </h1>
          <p className="mt-0.5 text-xs text-slate-400">
            Manage your account settings, profile, notifications, and platform preferences
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || loading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2CEAA3] px-4 py-2 text-xs font-semibold text-[#041318] transition hover:bg-[#49F2B2] active:scale-[0.98] disabled:opacity-60"
          >
            {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            <span>Save Changes</span>
          </button>
          <button
            type="button"
            onClick={handleDiscard}
            disabled={saving || loading}
            className="rounded-lg border border-white/15 bg-[#09171E] px-4 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/5 active:scale-[0.98] disabled:opacity-60"
          >
            Discard
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap items-center gap-6 border-b border-white/10 text-xs">
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`-mb-px border-b-2 pb-2.5 font-medium transition ${
                active
                  ? "border-teal-300 text-white"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {feedback && (
        <div
          className={`animate-dash-in rounded-lg border px-3.5 py-2.5 text-xs ${
            feedback.type === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
              : "border-rose-500/30 bg-rose-500/10 text-rose-200"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#09171E] py-14 text-xs text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin text-[#2CEAA3]" />
          <span>Loading profile settings...</span>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <ProfileInformationCard
              profile={state.profile}
              avatarFile={avatarFile}
              onFieldChange={handleProfileChange}
              onAvatarChange={setAvatarFile}
              onRemoveAvatar={() => {
                setAvatarFile(null);
                handleProfileChange("avatarUrl", "");
              }}
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <SocialLinksCard
              socials={state.socials}
              onSocialChange={handleSocialChange}
              onAddCustomLink={handleAddCustomLink}
              onCustomLinkChange={handleCustomLinkChange}
              onRemoveCustomLink={handleRemoveCustomLink}
            />

            <PreferencesNotificationsCard
              preferences={state.preferences}
              onThemeChange={handleThemeChange}
              onNotificationChange={handleNotificationChange}
              onToggleTwoFactor={() =>
                setState((prev) => ({
                  ...prev,
                  preferences: {
                    ...prev.preferences,
                    twoFactorEnabled: !prev.preferences.twoFactorEnabled,
                  },
                }))
              }
              onOpenPasswordModal={() => setPasswordModalOpen(true)}
              onManageAccounts={() => setActiveTab("integrations")}
            />

            <AgencyPortfolioCard
              agency={state.agency}
              onFieldChange={handleAgencyChange}
            />
          </div>
        </div>
      )}

      <ChangePasswordModal
        open={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        onSuccess={(text) => setFeedback({ type: "success", text })}
      />
    </div>
  );
}