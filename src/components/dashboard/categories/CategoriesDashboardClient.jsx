"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import api from "@/services/api";
import CategoryStatsRow from "@/components/dashboard/categories/CategoryStatsRow";
import CategoryTableCard from "@/components/dashboard/categories/CategoryTableCard";
import CategoryModalForm from "@/components/dashboard/categories/CategoryModalForm";

const INITIAL_FORM = {
  name: "",
  slug: "",
  type: "project",
};

const toSlug = (text = "") =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const normalizeCategories = (data) => {
  if (Array.isArray(data?.categories)) return data.categories;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data)) return data;
  return [];
};

const extractRecord = (data, fallback) => {
  const rec = data?.category || data?.data || data;
  if (rec && typeof rec === "object" && (rec._id || rec.id)) return rec;
  return { ...fallback, _id: rec?._id || rec?.id };
};

export default function CategoriesDashboardClient() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [feedback, setFeedback] = useState(null);

  const fetchCategories = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    try {
      const res = await api.get("/categories");
      setCategories(normalizeCategories(res?.data));
      if (!silent) setFeedback(null);
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Failed to load categories.",
      });
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setFormState(INITIAL_FORM);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setFormState(INITIAL_FORM);
    setFeedback(null);
    setModalOpen(true);
  };

  const openEditModal = (category) => {
    const id = category?._id || category?.id;
    if (!id) return;
    setEditingId(id);
    setFormState({
      name: category.name || "",
      slug: category.slug || "",
      type: ["project", "service", "both"].includes(category.type)
        ? category.type
        : "project",
    });
    setFeedback(null);
    setModalOpen(true);
  };

  const handleFieldChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formState.name.trim();
    if (!name) return;

    const payload = {
      name,
      slug: toSlug(formState.slug || name),
      type: formState.type,
    };

    setSubmitting(true);
    setFeedback(null);

    try {
      if (editingId) {
        let res;
        try {
          res = await api.put(`/categories/${editingId}`, payload);
        } catch (err) {
          if (err?.response?.status === 404 || err?.response?.status === 405) {
            res = await api.patch(`/categories/${editingId}`, payload);
          } else {
            throw err;
          }
        }
        const updated = extractRecord(res?.data, payload);
        setCategories((prev) =>
          prev.map((item) =>
            String(item._id || item.id) === String(editingId)
              ? { ...item, ...updated }
              : item
          )
        );
        setFeedback({ type: "success", text: "Category updated." });
      } else {
        const res = await api.post("/categories", payload);
        const created = extractRecord(res?.data, payload);
        setCategories((prev) => [created, ...prev]);
        setFeedback({ type: "success", text: "Category created." });
      }
      closeModal();
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Failed to save category.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    setDeletingId(id);
    setFeedback(null);

    try {
      await api.delete(`/categories/${id}`);
      setCategories((prev) =>
        prev.filter((c) => String(c._id || c.id) !== String(id))
      );
      setFeedback({ type: "success", text: "Category deleted." });
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Delete failed.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const stats = useMemo(() => {
    const total = categories.length;
    const projectCount = categories.filter((c) => c.type === "project").length;
    const serviceCount = categories.filter((c) => c.type === "service").length;
    const bothCount = categories.filter((c) => c.type === "both").length;
    return { total, projectCount, serviceCount, bothCount };
  }, [categories]);

  const tabs = useMemo(
    () => [
      { key: "all", label: "All", count: categories.length },
      { key: "project", label: "Project", count: stats.projectCount },
      { key: "service", label: "Service", count: stats.serviceCount },
      { key: "both", label: "Both", count: stats.bothCount },
    ],
    [categories.length, stats]
  );

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return categories.filter((cat) => {
      const tabMatch = activeTab === "all" || cat.type === activeTab;
      const searchMatch =
        !q ||
        String(cat.name || "").toLowerCase().includes(q) ||
        String(cat.slug || "").toLowerCase().includes(q);
      return tabMatch && searchMatch;
    });
  }, [categories, activeTab, search]);

  return (
    <div className="space-y-5">
      <div
        className="animate-dash-in flex flex-wrap items-start justify-between gap-4"
        style={{ animationDelay: "0ms" }}
      >
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">
            Categories
          </h1>
          <p className="mt-0.5 text-xs text-slate-400">
            Create, organize, and control dynamic categories for projects and services
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2CEAA3] px-4 py-2 text-xs font-semibold text-[#041318] transition hover:bg-[#49F2B2] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>Add Category</span>
        </button>
      </div>

      <div
        className="animate-dash-in flex justify-end"
        style={{ animationDelay: "70ms" }}
      >
        <div className="flex w-full items-center gap-2 rounded-lg border border-white/10 bg-[#09171E] px-3 py-1.5 text-xs text-slate-300 transition focus-within:border-teal-400/45 sm:w-64">
          <Search className="h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search categories..."
            className="w-full bg-transparent text-white placeholder-slate-400 outline-none"
          />
        </div>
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
        <CategoryStatsRow {...stats} />
      </div>

      <div className="animate-dash-in" style={{ animationDelay: "210ms" }}>
        <CategoryTableCard
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          categories={filteredCategories}
          loading={loading}
          deletingId={deletingId}
          onEdit={openEditModal}
          onDelete={handleDelete}
        />
      </div>

      <CategoryModalForm
        open={modalOpen}
        editingId={editingId}
        formState={formState}
        submitting={submitting}
        onFieldChange={handleFieldChange}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}