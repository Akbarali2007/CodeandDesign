"use client";

import { useEffect, useMemo, useState } from "react";
import { FALLBACK_PROJECTS } from "@/data/fallbackdata";
import { projectsApi } from "@/services/api";
import PortfolioCategoryFilter from "@/components/portfolio/PortfolioCategoryFilter";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import PortfolioSkeleton from "@/components/portfolio/PortfolioSkeleton";
import PortfolioPagination from "@/components/portfolio/PortfolioPagination";

function unwrapProjects(res) {
  const payload = res?.data;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.projects)) return payload.projects;
  return [];
}

const ITEMS_PER_PAGE = 6;

export default function PortfolioClient() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function loadProjects() {
      try {
        const res = await projectsApi.getAll(undefined, {
          signal: controller.signal,
        });
        if (controller.signal.aborted || cancelled) return;

        const list = unwrapProjects(res);
        if (list.length > 0) {
          setProjects(list);
        }
      } catch {
        // Keep FALLBACK_PROJECTS if API fails or is aborted
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  // Dynamically derive unique categories from database projects
  const categories = useMemo(() => {
    const unique = new Set();
    projects.forEach((p) => {
      const cat = typeof p?.category === "string" ? p.category.trim() : "";
      if (cat) unique.add(cat);
    });
    return ["All", ...Array.from(unique)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter(
      (p) =>
        typeof p?.category === "string" &&
        p.category.trim().toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [projects, selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(page, totalPages);

  const paginatedProjects = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProjects, safePage]);

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  return (
    <div className="hero-enter mx-auto max-w-8xl px-4 py-12 sm:px-15 sm:py-16">
      <div className="hero-item-enter text-center">
        <h1 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
          Our Work &amp; Projects
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          A selection of our most recent and impactful digital creations.
        </p>
      </div>

      <PortfolioCategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={handleSelectCategory}
      />

      {loading ? (
        <PortfolioSkeleton count={ITEMS_PER_PAGE} />
      ) : (
        <>
          <PortfolioGrid projects={paginatedProjects} />
          <PortfolioPagination
            page={safePage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}