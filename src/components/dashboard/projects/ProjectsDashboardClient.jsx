"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpDown, Filter, Plus, Search } from "lucide-react";
import api from "@/services/api";
import ProjectStatsRow from "@/components/dashboard/projects/ProjectStatsRow";
import ProjectDirectoryCard from "@/components/dashboard/projects/ProjectDirectoryCard";
import ProjectModalForm from "@/components/dashboard/projects/ProjectModalForm";

const STATUSES = ["Completed", "In Progress", "Archived"];
const PAGE_SIZE = 6;

const INITIAL_FORM = {
  title: "",
  slug: "",
  category: "",
  status: "Completed",
  client: "",
  role: "",
  year: String(new Date().getFullYear()),
  thumbnailUrl: "",
  thumbnailPublicId: "",
  liveUrl: "",
  githubUrl: "",
  techStackInput: "",
  shortDescription: "",
  fullDescription: "",
  featured: false,
};

const toSlug = (text = "") =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const normalizeUrlForSubmit = (value = "") => {
  const trimmed = String(value).trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
};

const normalizeProjects = (data) => {
  if (Array.isArray(data?.projects)) return data.projects;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data)) return data;
  return [];
};

const normalizeCategories = (data) => {
  const raw = Array.isArray(data?.categories)
    ? data.categories
    : Array.isArray(data?.data)
      ? data.data
      : Array.isArray(data)
        ? data
        : [];

  const seen = new Set();
  const normalized = [];

  for (const item of raw) {
    const name =
      typeof item === "string"
        ? item.trim()
        : String(item?.name || item?.title || "").trim();
    if (!name) continue;
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    normalized.push({
      _id: item?._id || item?.id || key,
      name,
    });
  }

  return normalized;
};

const extractRecord = (data, fallbackPayload) => {
  const rec = data?.project || data?.data || data;
  if (rec && typeof rec === "object" && (rec._id || rec.id)) return rec;
  return { ...fallbackPayload, _id: rec?._id || rec?.id };
};

const extractCategoryRecord = (data, fallbackName) => {
  const rec = data?.category || data?.data || data;
  const name = String(rec?.name || rec?.title || fallbackName || "").trim();
  return {
    _id: rec?._id || rec?.id || name.toLowerCase(),
    name,
  };
};

export default function ProjectsDashboardClient() {
  const searchParams = useSearchParams();
  const editIdFromQuery = searchParams?.get("edit") || "";

  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [thumbnailFile, setThumbnailFile] = useState(null);

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);

  const [formState, setFormState] = useState(INITIAL_FORM);
  const [feedback, setFeedback] = useState(null);

  const categoryNames = useMemo(
    () => categories.map((c) => c.name),
    [categories]
  );

  const fetchCategories = useCallback(async ({ signal } = {}) => {
    try {
      const res = await api.get("/categories", {
        params: { type: "project" },
        signal,
      });
      if (signal?.aborted) return;
      const list = normalizeCategories(res?.data);
      setCategories(list);
      setFormState((prev) => {
        if (prev.category || list.length === 0) return prev;
        return { ...prev, category: list[0].name };
      });
    } catch (err) {
      if (signal?.aborted || err?.name === "CanceledError") return;
    }
  }, []);

  const fetchProjects = useCallback(async ({ silent = false, signal } = {}) => {
    if (!silent) setLoading(true);
    try {
      const res = await api.get("/projects", { signal });
      if (signal?.aborted) return;
      const list = normalizeProjects(res?.data);
      setProjects(list);
      setCategories((prev) => {
        if (prev.length > 0) return prev;
        const derived = list
          .map((p) => String(p?.category || "").trim())
          .filter(Boolean);
        return normalizeCategories(derived);
      });
      if (!silent) setFeedback(null);
    } catch (err) {
      if (signal?.aborted || err?.name === "CanceledError") return;
      setFeedback({
        type: "error",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Failed to load projects.",
      });
    } finally {
      if (!silent && !signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchProjects({ signal: controller.signal });
    fetchCategories({ signal: controller.signal });
    return () => controller.abort();
  }, [fetchProjects, fetchCategories]);

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setThumbnailFile(null);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setThumbnailFile(null);
    setFormState({
      ...INITIAL_FORM,
      category: categoryNames[0] || "",
    });
    setFeedback(null);
    setModalOpen(true);
  };

  const openEditModal = useCallback((project) => {
    const id = project?._id || project?.id;
    if (!id) return;
    const projectCat = String(project.category || "").trim();

    setCategories((prev) => {
      if (!projectCat) return prev;
      const exists = prev.some(
        (c) => c.name.toLowerCase() === projectCat.toLowerCase()
      );
      return exists
        ? prev
        : [...prev, { _id: projectCat.toLowerCase(), name: projectCat }];
    });

    setEditingId(id);
    setThumbnailFile(null);
    setFormState({
      title: project.title || "",
      slug: project.slug || "",
      category: projectCat,
      status: STATUSES.includes(project.status) ? project.status : "Completed",
      client: project.client || "",
      role: project.role || "",
      year: project.year ? String(project.year) : "",
      thumbnailUrl: project?.thumbnail?.url || "",
      thumbnailPublicId: project?.thumbnail?.public_id || "",
      liveUrl: project.liveUrl || "",
      githubUrl: project.githubUrl || "",
      techStackInput: Array.isArray(project.techStack)
        ? project.techStack.join(", ")
        : "",
      shortDescription: project.shortDescription || "",
      fullDescription: project.fullDescription || "",
      featured: Boolean(project.featured),
    });
    setFeedback(null);
    setModalOpen(true);
  }, []);

  useEffect(() => {
    if (!editIdFromQuery || projects.length === 0) return;
    const found = projects.find(
      (p) => String(p._id || p.id) === String(editIdFromQuery)
    );
    if (found) openEditModal(found);
  }, [editIdFromQuery, projects, openEditModal]);

  const handleFieldChange = useCallback((field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleCreateCategory = useCallback(async (rawName) => {
    const name = String(rawName || "").trim();
    if (!name) return null;

    setCreatingCategory(true);
    setFeedback(null);
    try {
      const res = await api.post("/categories", {
        name,
        slug: toSlug(name),
        type: "project",
      });
      const created = extractCategoryRecord(res?.data, name);
      setCategories((prev) => {
        const exists = prev.some(
          (c) => c.name.toLowerCase() === created.name.toLowerCase()
        );
        return exists ? prev : [...prev, created];
      });
      setFormState((prev) => ({ ...prev, category: created.name }));
      setFeedback({ type: "success", text: `Category "${created.name}" added.` });
      return created;
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Failed to create category.",
      });
      return null;
    } finally {
      setCreatingCategory(false);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = formState.title.trim();
    const shortDescription = formState.shortDescription.trim();
    const selectedCategory = String(
      formState.category || categoryNames[0] || ""
    ).trim();

    if (!title || !shortDescription) {
      setFeedback({
        type: "error",
        text: "Title and short description are required.",
      });
      return;
    }
    if (!selectedCategory) {
      setFeedback({
        type: "error",
        text: "Please select or add a category first.",
      });
      return;
    }

    const techStack = formState.techStackInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 30);

    const yearNum = Number(formState.year);
    const hasValidYear =
      String(formState.year).trim() !== "" &&
      Number.isFinite(yearNum) &&
      yearNum >= 1990 &&
      yearNum <= 2100;

    const liveUrl = normalizeUrlForSubmit(formState.liveUrl);
    const githubUrl = normalizeUrlForSubmit(formState.githubUrl);

    const basePayload = {
      title,
      shortDescription,
      fullDescription: formState.fullDescription.trim(),
      role: formState.role.trim(),
      client: formState.client.trim(),
      status: STATUSES.includes(formState.status) ? formState.status : "Completed",
      category: selectedCategory,
      techStack: techStack.length > 0 ? techStack : [selectedCategory],
      liveUrl,
      githubUrl,
      featured: Boolean(formState.featured),
      ...(hasValidYear ? { year: yearNum } : {}),
    };

    const requestBody = thumbnailFile
      ? (() => {
          const fd = new FormData();
          Object.entries(basePayload).forEach(([key, val]) => {
            if (Array.isArray(val)) {
              fd.append(key, JSON.stringify(val));
            } else {
              fd.append(key, String(val));
            }
          });
          fd.append("thumbnail", thumbnailFile);
          return fd;
        })()
      : basePayload;

    setSubmitting(true);
    setFeedback(null);

    try {
      const config = thumbnailFile
        ? { headers: { "Content-Type": undefined } }
        : undefined;

      if (editingId) {
        let res;
        try {
          res = await api.put(`/projects/${editingId}`, requestBody, config);
        } catch (err) {
          if (err?.response?.status === 404 || err?.response?.status === 405) {
            res = await api.patch(`/projects/${editingId}`, requestBody, config);
          } else {
            throw err;
          }
        }
        const updated = extractRecord(res?.data, basePayload);
        setProjects((prev) =>
          prev.map((item) =>
            String(item._id || item.id) === String(editingId)
              ? { ...item, ...updated }
              : item
          )
        );
        setFeedback({ type: "success", text: "Project updated." });
      } else {
        const res = await api.post("/projects", requestBody, config);
        const created = extractRecord(res?.data, basePayload);
        setProjects((prev) => [created, ...prev]);
        setFeedback({ type: "success", text: "Project created." });
      }

      closeModal();
      setFormState({
        ...INITIAL_FORM,
        category: categoryNames[0] || "",
      });
    } catch (err) {
      const status = err?.response?.status;
      const serverMsg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Failed to save project.";
      setFeedback({
        type: "error",
        text: status ? `(${status}) ${serverMsg}` : serverMsg,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (project) => {
    const id = project?._id || project?.id;
    if (!id) return;
    const nextStatus =
      String(project.status).toLowerCase() === "completed"
        ? "In Progress"
        : "Completed";

    try {
      let res;
      try {
        res = await api.patch(`/projects/${id}`, { status: nextStatus });
      } catch {
        res = await api.put(`/projects/${id}`, { status: nextStatus });
      }
      const updated = extractRecord(res?.data, {
        ...project,
        status: nextStatus,
      });
      setProjects((prev) =>
        prev.map((item) =>
          String(item._id || item.id) === String(id)
            ? { ...item, ...updated, status: updated.status || nextStatus }
            : item
        )
      );
      setFeedback({ type: "success", text: `Status set to ${nextStatus}.` });
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Status update failed.",
      });
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    setDeletingId(id);
    setFeedback(null);

    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) =>
        prev.filter((p) => String(p._id || p.id) !== String(id))
      );
      setFeedback({ type: "success", text: "Project deleted." });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err?.response?.data?.message || err?.message || "Delete failed.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const stats = useMemo(() => {
    const total = projects.length;
    const completed = projects.filter(
      (p) => String(p.status || "").toLowerCase() === "completed"
    ).length;
    const inProgress = projects.filter(
      (p) => String(p.status || "").toLowerCase() === "in progress"
    ).length;
    const featured = projects.filter((p) => Boolean(p.featured)).length;
    return { total, completed, inProgress, featured };
  }, [projects]);

  const tabs = useMemo(() => {
    const dynamicTabs = categoryNames.map((name) => {
      const count = projects.filter(
        (p) => String(p.category || "").toLowerCase() === name.toLowerCase()
      ).length;
      return { key: name.toLowerCase(), label: name, count };
    });

    return [
      { key: "all", label: "All Projects", count: projects.length },
      ...dynamicTabs,
    ];
  }, [categoryNames, projects]);

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = projects.filter((p) => {
      const catMatch =
        activeTab === "all" ||
        String(p.category || "").toLowerCase() === activeTab;
      const statusMatch =
        statusFilter === "all" ||
        (statusFilter === "featured"
          ? Boolean(p.featured)
          : String(p.status || "").toLowerCase() === statusFilter);
      const searchMatch =
        !q ||
        String(p.title || "").toLowerCase().includes(q) ||
        String(p.category || "").toLowerCase().includes(q) ||
        String(p.client || "").toLowerCase().includes(q);
      return catMatch && statusMatch && searchMatch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "title") {
        return String(a.title || "").localeCompare(String(b.title || ""));
      }
      const da = new Date(a.createdAt || 0).getTime();
      const db = new Date(b.createdAt || 0).getTime();
      return sortBy === "oldest" ? da - db : db - da;
    });
  }, [projects, activeTab, statusFilter, search, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedProjects = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredAndSorted.slice(start, start + PAGE_SIZE);
  }, [filteredAndSorted, safePage]);

  return (
    <div className="space-y-5">
      <div
        className="animate-dash-in flex flex-wrap items-start justify-between gap-4"
        style={{ animationDelay: "0ms" }}
      >
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">
            Portfolio Projects
          </h1>
          <p className="mt-0.5 text-xs text-slate-400">
            Manage, track, and showcase your design and development projects
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2CEAA3] px-4 py-2 text-xs font-semibold text-[#041318] transition hover:bg-[#49F2B2] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>Add New Project</span>
        </button>
      </div>

      <div
        className="animate-dash-in flex flex-wrap items-center justify-end gap-2.5"
        style={{ animationDelay: "70ms" }}
      >
        <div className="flex w-full items-center gap-2 rounded-lg border border-white/10 bg-[#09171E] px-3 py-1.5 text-xs text-slate-300 transition focus-within:border-teal-400/45 sm:w-60">
          <Search className="h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search projects..."
            className="w-full bg-transparent text-white placeholder-slate-400 outline-none"
          />
        </div>

        <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#09171E] px-3 py-1.5 text-xs text-slate-200 transition hover:border-teal-400/35">
          <Filter className="h-3.5 w-3.5 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="bg-transparent outline-none"
          >
            <option value="all" className="bg-[#09171E]">
              Filter
            </option>
            <option value="completed" className="bg-[#09171E]">
              Completed
            </option>
            <option value="in progress" className="bg-[#09171E]">
              In Progress
            </option>
            <option value="archived" className="bg-[#09171E]">
              Archived
            </option>
            <option value="featured" className="bg-[#09171E]">
              Featured
            </option>
          </select>
        </label>

        <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#09171E] px-3 py-1.5 text-xs text-slate-200 transition hover:border-teal-400/35">
          <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent outline-none"
          >
            <option value="newest" className="bg-[#09171E]">
              Sort: Newest
            </option>
            <option value="oldest" className="bg-[#09171E]">
              Sort: Oldest
            </option>
            <option value="title" className="bg-[#09171E]">
              Sort: A–Z
            </option>
          </select>
        </label>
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

      <div className="animate-dash-in" style={{ animationDelay: "140ms" }}>
        <ProjectStatsRow {...stats} />
      </div>

      <div className="animate-dash-in" style={{ animationDelay: "210ms" }}>
        <ProjectDirectoryCard
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setPage(1);
          }}
          projects={paginatedProjects}
          totalMatching={filteredAndSorted.length}
          totalAll={projects.length}
          page={safePage}
          totalPages={totalPages}
          pageSize={PAGE_SIZE}
          loading={loading}
          deletingId={deletingId}
          onEdit={openEditModal}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDelete}
          onPageChange={setPage}
        />
      </div>

      <ProjectModalForm
        open={modalOpen}
        editingId={editingId}
        categories={categoryNames}
        statuses={STATUSES}
        formState={formState}
        thumbnailFile={thumbnailFile}
        submitting={submitting}
        creatingCategory={creatingCategory}
        onFieldChange={handleFieldChange}
        onCreateCategory={handleCreateCategory}
        onFileChange={setThumbnailFile}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}