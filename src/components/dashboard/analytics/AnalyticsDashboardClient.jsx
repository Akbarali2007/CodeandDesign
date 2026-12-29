"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Calendar, Download, Filter, RefreshCw } from "lucide-react";
import api from "@/services/api";
import AnalyticsKpiRow from "@/components/dashboard/analytics/AnalyticsKpiRow";
import TrafficTrendsChart from "@/components/dashboard/analytics/TrafficTrendsChart";
import TrafficSourceDonut from "@/components/dashboard/analytics/TrafficSourceDonut";
import TopPagesTable from "@/components/dashboard/analytics/Toppagetable";
import VisitorDemographicsCard from "@/components/dashboard/analytics/VisitorDemographicsCard";

const RANGE_OPTIONS = [
  { key: "30d", label: "Last 30 Days (Nov 1 - Nov 30)" },
  { key: "7d", label: "Last 7 Days" },
  { key: "90d", label: "Last 90 Days" },
];

const DEFAULT_ANALYTICS = {
  kpis: [
    { label: "Total Page Views", value: "124.8K", delta: "+14.2%" },
    { label: "Unique Visitors", value: "42.6K", delta: "+8.5%" },
    { label: "Average Engagement", value: "4m 12s", delta: "+6.1%" },
    { label: "Conversion Rate", value: "3.8%", delta: "+1.2%" },
  ],
  trends: [
    { label: "Nov 1", pageViews: 55, inquiries: 48 },
    { label: "Nov 5", pageViews: 86, inquiries: 36 },
    { label: "Nov 10", pageViews: 84, inquiries: 68 },
    { label: "Nov 15", pageViews: 132, inquiries: 52 },
    { label: "Nov 20", pageViews: 158, inquiries: 82 },
    { label: "Nov 25", pageViews: 122, inquiries: 60 },
    { label: "Nov 30", pageViews: 175, inquiries: 74 },
  ],
  sources: [
    { label: "Organic Search", value: 42 },
    { label: "Direct", value: 24 },
    { label: "Social Media", value: 20 },
    { label: "Referrals", value: 14 },
  ],
  topPages: [
    { title: "Website UI Design - Nexa", views: "32.4K", avgTime: "3m 45s", bounceRate: "28.4%" },
    { title: "Branding Portfolio - Zenith", views: "24.1K", avgTime: "4m 12s", bounceRate: "31.2%" },
    { title: "E-Commerce UI Case Study", views: "18.5K", avgTime: "2m 58s", bounceRate: "35.1%" },
    { title: "Mobile App Design Kit", views: "14.2K", avgTime: "3m 10s", bounceRate: "29.8%" },
    { title: "Logo Design Showcase", views: "9.8K", avgTime: "2m 30s", bounceRate: "34.5%" },
  ],
  devices: [
    { label: "Desktop", pct: 62 },
    { label: "Mobile", pct: 31 },
    { label: "Tablet", pct: 7 },
  ],
  countries: [
    { label: "United States", pct: 38 },
    { label: "United Kingdom", pct: 16 },
    { label: "Germany", pct: 12 },
    { label: "Unicg Gitoem", pct: 12 },
    { label: "India", pct: 10 },
    { label: "Others", pct: 24 },
  ],
};

export default function AnalyticsDashboardClient() {
  const [range, setRange] = useState("30d");
  const [channelFilter, setChannelFilter] = useState("all");
  const [analytics, setAnalytics] = useState(DEFAULT_ANALYTICS);
  const [loading, setLoading] = useState(false);

  const fetchAnalytics = useCallback(async ({ signal } = {}) => {
    setLoading(true);
    try {
      const [analyticsRes, statsRes] = await Promise.allSettled([
        api.get("/analytics", { params: { range }, signal }),
        api.get("/dashboard/stats", { signal }),
      ]);
      if (signal?.aborted) return;

      const payload =
        analyticsRes.status === "fulfilled" ? analyticsRes.value?.data : null;
      const statsData =
        statsRes.status === "fulfilled" ? statsRes.value?.data : null;

      if (payload && typeof payload === "object") {
        setAnalytics((prev) => ({
          kpis: Array.isArray(payload.kpis) && payload.kpis.length ? payload.kpis : prev.kpis,
          trends: Array.isArray(payload.trends) && payload.trends.length ? payload.trends : prev.trends,
          sources: Array.isArray(payload.sources) && payload.sources.length ? payload.sources : prev.sources,
          topPages: Array.isArray(payload.topPages) && payload.topPages.length ? payload.topPages : prev.topPages,
          devices: Array.isArray(payload.devices) && payload.devices.length ? payload.devices : prev.devices,
          countries: Array.isArray(payload.countries) && payload.countries.length ? payload.countries : prev.countries,
        }));
      } else if (statsData && typeof statsData === "object") {
        setAnalytics((prev) => ({
          ...prev,
          kpis: [
            {
              label: "Total Page Views",
              value: String(statsData.profileViews ?? prev.kpis[0].value),
              delta: statsData.viewsGrowth || prev.kpis[0].delta,
            },
            {
              label: "Unique Visitors",
              value: String(statsData.uniqueVisitors ?? prev.kpis[1].value),
              delta: prev.kpis[1].delta,
            },
            {
              label: "Average Engagement",
              value: String(statsData.avgEngagement ?? prev.kpis[2].value),
              delta: prev.kpis[2].delta,
            },
            {
              label: "Conversion Rate",
              value: String(statsData.conversionRate ?? prev.kpis[3].value),
              delta: prev.kpis[3].delta,
            },
          ],
        }));
      }
    } catch {
      // Keep current/default values if endpoint is unavailable
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [range]);

  useEffect(() => {
    const controller = new AbortController();
    fetchAnalytics({ signal: controller.signal });
    return () => controller.abort();
  }, [fetchAnalytics]);

  const filteredSources = useMemo(() => {
    if (channelFilter === "all") return analytics.sources;
    return analytics.sources.filter(
      (s) => String(s.label || "").toLowerCase() === channelFilter
    );
  }, [analytics.sources, channelFilter]);

  const handleExportCsv = () => {
    const rows = [
      ["Page / Project", "Views", "Avg. Time", "Bounce Rate"],
      ...analytics.topPages.map((r) => [r.title, r.views, r.avgTime, r.bounceRate]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `analytics-${range}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Header + Controls */}
      <div
        className="animate-dash-in flex flex-wrap items-start justify-between gap-4"
        style={{ animationDelay: "0ms" }}
      >
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">
            Analytics &amp; Performance
          </h1>
          <p className="mt-0.5 text-xs text-slate-400">
            Detailed insights into portfolio traffic, engagement, conversion, and visitor behavior
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#09171E] px-3 py-2 text-xs text-slate-200 transition hover:border-teal-400/35">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="bg-transparent outline-none"
            >
              {RANGE_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key} className="bg-[#09171E]">
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2CEAA3] px-4 py-2 text-xs font-semibold text-[#041318] transition hover:bg-[#49F2B2] active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.4]" />
            <span>Export Report</span>
          </button>

          <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#09171E] px-3 py-2 text-xs text-slate-200 transition hover:border-teal-400/35">
            <Filter className="h-3.5 w-3.5 text-slate-400" />
            <select
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value)}
              className="bg-transparent outline-none"
            >
              <option value="all" className="bg-[#09171E]">
                All Sources
              </option>
              <option value="organic search" className="bg-[#09171E]">
                Organic Search
              </option>
              <option value="direct" className="bg-[#09171E]">
                Direct
              </option>
              <option value="social media" className="bg-[#09171E]">
                Social Media
              </option>
              <option value="referrals" className="bg-[#09171E]">
                Referrals
              </option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => fetchAnalytics()}
            disabled={loading}
            aria-label="Refresh analytics"
            className="rounded-lg border border-white/10 bg-[#09171E] p-2 text-slate-300 transition hover:border-teal-400/40 hover:text-white active:scale-[0.96] disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      <div className="animate-dash-in" style={{ animationDelay: "70ms" }}>
        <AnalyticsKpiRow cards={analytics.kpis} />
      </div>

      <div
        className="animate-dash-in grid gap-4 xl:grid-cols-12"
        style={{ animationDelay: "140ms" }}
      >
        <TrafficTrendsChart series={analytics.trends} />
        <TrafficSourceDonut sources={filteredSources} />
      </div>

      <div
        className="animate-dash-in grid gap-4 xl:grid-cols-12"
        style={{ animationDelay: "210ms" }}
      >
        <TopPagesTable rows={analytics.topPages} />
        <VisitorDemographicsCard
          devices={analytics.devices}
          countries={analytics.countries}
        />
      </div>
    </div>
  );
}