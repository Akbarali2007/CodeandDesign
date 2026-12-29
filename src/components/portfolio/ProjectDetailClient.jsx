"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FALLBACK_PROJECTS } from "@/data/fallbackdata";
import { projectsApi } from "@/services/api";
import ProjectDetailHero from "@/components/portfolio/ProjectDetailHero";
import ProjectDetailBody from "@/components/portfolio/ProjectDetailBody";
import RelatedProjectsSection from "@/components/portfolio/RelatedProjectsSection";

function unwrapList(res) {
  const payload = res?.data;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.projects)) return payload.projects;
  return [];
}

function unwrapItem(res) {
  const payload = res?.data;
  if (!payload || typeof payload !== "object") return null;
  if (
    payload.data &&
    typeof payload.data === "object" &&
    !Array.isArray(payload.data)
  ) {
    return payload.data;
  }
  if (payload.project && typeof payload.project === "object") {
    return payload.project;
  }
  if (payload.title || payload._id || payload.slug || payload.id) {
    return payload;
  }
  return null;
}

function getProjectKeys(item) {
  return {
    id: String(item?._id || item?.id || "").trim(),
    slug: String(item?.slug || "").trim().toLowerCase(),
    title: String(item?.title || "").trim().toLowerCase(),
  };
}

function matchProject(item, targetRaw) {
  const targetLower = targetRaw.toLowerCase();
  const keys = getProjectKeys(item);
  return (
    (keys.slug && keys.slug === targetLower) ||
    (keys.id && keys.id === targetRaw)
  );
}

export default function ProjectDetailClient({ slug }) {
  const decodedSlug = useMemo(() => {
    try {
      return decodeURIComponent(String(slug || "")).trim();
    } catch {
      return String(slug || "").trim();
    }
  }, [slug]);

  const [state, setState] = useState({
    projects: FALLBACK_PROJECTS,
    project: null,
    loading: Boolean(decodedSlug),
  });

  useEffect(() => {
    if (!decodedSlug) return;

    const controller = new AbortController();
    let cancelled = false;

    async function load() {
      let list = FALLBACK_PROJECTS;
      let found = null;

      const [listResult, detailResult] = await Promise.allSettled([
        projectsApi.getAll(undefined, { signal: controller.signal }),
        projectsApi.getBySlug(decodedSlug, { signal: controller.signal }),
      ]);

      if (controller.signal.aborted || cancelled) return;

      if (listResult.status === "fulfilled") {
        const apiList = unwrapList(listResult.value);
        if (apiList.length > 0) list = apiList;
      }

      if (detailResult.status === "fulfilled") {
        found = unwrapItem(detailResult.value);
      }

      if (!found) {
        found = list.find((item) => matchProject(item, decodedSlug)) || null;
      }

      if (!found) {
        found =
          FALLBACK_PROJECTS.find((item) => matchProject(item, decodedSlug)) ||
          null;
      }

      if (cancelled) return;
      setState({ projects: list, project: found, loading: false });
    }

    load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [decodedSlug]);

  const { projects, project, loading } = state;

  const related = useMemo(() => {
    if (!project) return [];
    const current = getProjectKeys(project);

    return projects
      .filter((item) => {
        const keys = getProjectKeys(item);
        if (current.id && keys.id && current.id === keys.id) return false;
        if (current.slug && keys.slug && current.slug === keys.slug) return false;
        if (
          !current.id &&
          !current.slug &&
          current.title &&
          keys.title === current.title
        ) {
          return false;
        }
        return true;
      })
      .slice(0, 3);
  }, [projects, project]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-400 sm:px-8 lg:px-14">
        Loading project...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-8 lg:px-14">
        <h1 className="font-heading text-2xl font-bold text-white">
          Project Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          This project could not be found in the catalog.
        </p>
        <Link
          href="/portfolio"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition hover:border-teal-400/50 hover:bg-white/10"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-teal-300" />
          Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-8xl px-4 py-12 sm:px-15 sm:py-16 lg:px-14">
      <ProjectDetailHero project={project} />
      <ProjectDetailBody project={project} />
      <RelatedProjectsSection projects={related} />
    </div>
  );
}