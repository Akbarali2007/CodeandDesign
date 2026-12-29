"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/services/api";
import { FALLBACK_MESSAGES, FALLBACK_PROJECTS } from "@/data/fallbackdata";
import DashboardTopBar from "@/components/dashboard/DashboardTopBar";
import DashboardStatsGrid from "@/components/dashboard/DashboardStatsGrid";
import TrafficChartCard from "@/components/dashboard/TrafficChartCard";
import RecentMessagesCard from "@/components/dashboard/RecentMessagesCard";
import RecentProjectsTable from "@/components/dashboard/RecentProjectsTable";

const DEFAULT_STATS = [
  { label: "Total Projects", value: "24", badge: "+12%" },
  { label: "Client Messages", value: "12", badge: "+12%" },
  { label: "Profile Views", value: "3.4K", badge: "+2%" },
  { label: "Active Services", value: "6", badge: "+12%" },
];

export default function DashboardOverviewClient() {
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [messages, setMessages] = useState(FALLBACK_MESSAGES);
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let active = true;

    const loadOverviewData = async () => {
      try {
        const [statsRes, projectsRes, messagesRes] = await Promise.allSettled([
          api.get("/dashboard/stats"),
          api.get("/projects"),
          api.get("/messages"),
        ]);

        if (!active) return;

        if (statsRes.status === "fulfilled" && statsRes.value?.data) {
          const d = statsRes.value.data;
          setStats([
            {
              label: "Total Projects",
              value: String(d.totalProjects ?? d.projectsCount ?? 24),
              badge: d.projectsGrowth || "+12%",
            },
            {
              label: "Client Messages",
              value: String(
                d.totalMessages ?? d.unreadMessages ?? d.messagesCount ?? 12
              ),
              badge: d.messagesGrowth || "+12%",
            },
            {
              label: "Profile Views",
              value: String(d.profileViews ?? "3.4K"),
              badge: d.viewsGrowth || "+2%",
            },
            {
              label: "Active Services",
              value: String(d.activeServices ?? d.servicesCount ?? 6),
              badge: d.servicesGrowth || "+12%",
            },
          ]);
        }

        if (projectsRes.status === "fulfilled") {
          const list = Array.isArray(projectsRes.value?.data?.projects)
            ? projectsRes.value.data.projects
            : Array.isArray(projectsRes.value?.data)
              ? projectsRes.value.data
              : [];
          if (list.length > 0) {
            setProjects(list);
          }
        }

        if (messagesRes.status === "fulfilled") {
          const list = Array.isArray(messagesRes.value?.data?.messages)
            ? messagesRes.value.data.messages
            : Array.isArray(messagesRes.value?.data)
              ? messagesRes.value.data
              : [];
          if (list.length > 0) {
            setMessages(list);
          }
        }
      } catch {
        // Keep fallback values if API is unreachable
      }
    };

    loadOverviewData();

    return () => {
      active = false;
    };
  }, []);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = !q
      ? projects
      : projects.filter(
          (item) =>
            String(item.title || "")
              .toLowerCase()
              .includes(q) ||
            String(item.category || "")
              .toLowerCase()
              .includes(q)
        );
    return base.slice(0, 3);
  }, [projects, searchQuery]);

  const handleDeleteProject = async (project) => {
    const id = project?._id || project?.id;
    if (!id) return;

    setDeletingId(id);
    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) =>
        prev.filter((item) => (item._id || item.id) !== id)
      );
    } catch {
      // Keep item if delete request fails
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="animate-dash-in" style={{ animationDelay: "0ms" }}>
        <DashboardTopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>

      <div className="animate-dash-in" style={{ animationDelay: "70ms" }}>
        <DashboardStatsGrid stats={stats} />
      </div>

      <div
        className="animate-dash-in grid gap-6 xl:grid-cols-12"
        style={{ animationDelay: "140ms" }}
      >
        <TrafficChartCard />
        <RecentMessagesCard messages={messages} />
      </div>

      <div className="animate-dash-in" style={{ animationDelay: "210ms" }}>
        <RecentProjectsTable
          projects={filteredRows}
          onDeleteProject={handleDeleteProject}
          deletingId={deletingId}
        />
      </div>
    </div>
  );
}