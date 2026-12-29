"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpDown, Filter, Plus, Search } from "lucide-react";
import api from "@/services/api";
import ServiceStatsRow from "@/components/dashboard/services/ServiceStatsRow";
import ServiceOfferingsList from "@/components/dashboard/services/ServiceOfferingsList";
import ServiceModalForm from "@/components/dashboard/services/ServiceModalForm";

const STATUSES = ["Active", "Draft", "Inactive"];
const PAGE_SIZE = 6;

const INITIAL_FORM = {
  title: "",
  summary: "",
  category: "",
  priceLabel: "",
  monthlyValue: "",
  turnaround: "14-21 Days",
  status: "Active",
  subStatus: "",
  deliverablesInput: "",
  featured: true,
  order: 0,
};

const toSlug = (text = "") =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const normalizeServices = (data) => {
  if (Array.isArray(data?.services)) return data.services;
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
  const rec = data?.service || data?.data || data;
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

const parsePriceNumber = (service) => {
  if (service?.monthlyValue != null && service.monthlyValue !== "") {
    return Number(service.monthlyValue) || 0;
  }
  const match = String(
    service?.startingPrice || service?.priceLabel || service?.price || ""
  ).match(/[\d,.]+/);
  if (!match) return 0;
  return Number(match[0].replace(/,/g, "")) || 0;
};

export default function ServicesDashboardClient() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [search, setSearch] = useState("");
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
        params: { type: "service" },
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

  const fetchServices = useCallback(async ({ silent = false, signal } = {}) => {
    if (!silent) setLoading(true);
    try {
      const res = await api.get("/services", { signal });
      if (signal?.aborted) return;
      const list = normalizeServices(res?.data);
      setServices(list);
      setCategories((prev) => {
        if (prev.length > 0) return prev;
        const derived = list
          .map((s) => String(s?.category || "").trim())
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
          "Failed to load services.",
      });
    } finally {
      if (!silent && !signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchServices({ signal: controller.signal });
    fetchCategories({ signal: controller.signal });
    return () => controller.abort();
  }, [fetchServices, fetchCategories]);

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setFormState({
      ...INITIAL_FORM,
      category: categoryNames[0] || "",
    });
    setFeedback(null);
    setModalOpen(true);
  };

  const openEditModal = useCallback(
    (service) => {
      const id = service?._id || service?.id;
      if (!id) return;
      const serviceCat = String(service.category || "").trim();
      if (
        serviceCat &&
        !categoryNames.some((c) => c.toLowerCase() === serviceCat.toLowerCase())
      ) {
        setCategories((prev) => [
          ...prev,
          { _id: serviceCat.toLowerCase(), name: serviceCat },
        ]);
      }

      setEditingId(id);
      setFormState({
        title: service.title || "",
        summary: service.summary || "",
        category: serviceCat || categoryNames[0] || "",
        priceLabel:
          service.startingPrice ||
          service.priceLabel ||
          (service.price != null ? `$${service.price}+` : ""),
        monthlyValue:
          service.monthlyValue != null ? String(service.monthlyValue) : "",
        turnaround: service.turnaround || "14-21 Days",
        status: STATUSES.includes(service.status) ? service.status : "Active",
        subStatus: service.subStatus || "",
        deliverablesInput: Array.isArray(service.deliverables)
          ? service.deliverables.join(", ")
          : service.deliverables || "",
        featured: service.featured ?? true,
        order: service.order ?? 0,
      });
      setFeedback(null);
      setModalOpen(true);
    },
    [categoryNames]
  );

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
        type: "service",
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
    const summary = String(formState.summary || "").trim();
    const selectedCategory = String(
      formState.category || categoryNames[0] || ""
    ).trim();

    if (!title) return;
    if (!summary) {
      setFeedback({
        type: "error",
        text: "Service summary is required.",
      });
      return;
    }
    if (!selectedCategory) {
      setFeedback({
        type: "error",
        text: "Please select or add a category from the database first.",
      });
      return;
    }

    const deliverables = formState.deliverablesInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const priceLabel = formState.priceLabel.trim() || "Custom";

    const payload = {
      title,
      summary,
      category: selectedCategory,
      startingPrice: priceLabel,
      priceLabel,
      monthlyValue: Number(formState.monthlyValue) || 0,
      turnaround: formState.turnaround.trim() || "1-2 Weeks",
      status: formState.status,
      subStatus: formState.subStatus.trim(),
      deliverables,
      featured: Boolean(formState.featured),
      order: Number(formState.order) || 0,
    };

    setSubmitting(true);
    setFeedback(null);

    try {
      if (editingId) {
        let res;
        try {
          res = await api.put(`/services/${editingId}`, payload);
        } catch (err) {
          if (err?.response?.status === 404 || err?.response?.status === 405) {
            res = await api.patch(`/services/${editingId}`, payload);
          } else {
            throw err;
          }
        }
        const updated = extractRecord(res?.data, payload);
        setServices((prev) =>
          prev.map((item) =>
            String(item._id || item.id) === String(editingId)
              ? { ...item, ...updated }
              : item
          )
        );
        setFeedback({ type: "success", text: "Service updated." });
      } else {
        const res = await api.post("/services", payload);
        const created = extractRecord(res?.data, payload);
        setServices((prev) => [created, ...prev]);
        setFeedback({ type: "success", text: "Service created." });
      }
      closeModal();
      setFormState({
        ...INITIAL_FORM,
        category: categoryNames[0] || "",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Failed to save service.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (service) => {
    const id = service?._id || service?.id;
    if (!id) return;
    const nextStatus =
      String(service.status).toLowerCase() === "active" ? "Draft" : "Active";

    try {
      let res;
      try {
        res = await api.patch(`/services/${id}`, { status: nextStatus });
      } catch {
        res = await api.put(`/services/${id}`, { status: nextStatus });
      }
      const updated = extractRecord(res?.data, {
        ...service,
        status: nextStatus,
      });
      setServices((prev) =>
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
      await api.delete(`/services/${id}`);
      setServices((prev) =>
        prev.filter((s) => String(s._id || s.id) !== String(id))
      );
      setFeedback({ type: "success", text: "Service deleted." });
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
    const total = services.length;
    const active = services.filter(
      (s) => String(s.status || "").toLowerCase() === "active"
    ).length;
    const inactiveOrDraft = services.filter((s) =>
      ["draft", "inactive"].includes(String(s.status || "").toLowerCase())
    ).length;
    const monthlyRevenue = services
      .filter((s) => String(s.status || "").toLowerCase() === "active")
      .reduce((sum, s) => sum + parsePriceNumber(s), 0);

    return { total, active, inactiveOrDraft, monthlyRevenue };
  }, [services]);

  const filteredAndSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = services.filter((s) => {
      const statusMatch =
        statusFilter === "all" ||
        String(s.status || "").toLowerCase() === statusFilter;
      const deliverablesStr = Array.isArray(s.deliverables)
        ? s.deliverables.join(" ")
        : String(s.deliverables || "");
      const searchMatch =
        !q ||
        String(s.title || "").toLowerCase().includes(q) ||
        String(s.summary || "").toLowerCase().includes(q) ||
        String(s.category || "").toLowerCase().includes(q) ||
        deliverablesStr.toLowerCase().includes(q);
      return statusMatch && searchMatch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "title") {
        return String(a.title || "").localeCompare(String(b.title || ""));
      }
      if (sortBy === "price-high") {
        return parsePriceNumber(b) - parsePriceNumber(a);
      }
      const da = new Date(a.createdAt || 0).getTime();
      const db = new Date(b.createdAt || 0).getTime();
      return sortBy === "oldest" ? da - db : db - da;
    });
  }, [services, statusFilter, search, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSorted.length / PAGE_SIZE)
  );
  const safePage = Math.min(page, totalPages);
  const paginatedServices = useMemo(() => {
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
            Manage Services
          </h1>
          <p className="mt-0.5 text-xs text-slate-400">
            Configure, price, and monitor your service offerings
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2CEAA3] px-4 py-2 text-xs font-semibold text-[#041318] transition hover:bg-[#49F2B2] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>Add New Service</span>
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
            placeholder="Search services..."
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
            <option value="active" className="bg-[#09171E]">
              Active
            </option>
            <option value="draft" className="bg-[#09171E]">
              Draft
            </option>
            <option value="inactive" className="bg-[#09171E]">
              Inactive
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
            <option value="price-high" className="bg-[#09171E]">
              Sort: Price High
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
        <ServiceStatsRow {...stats} />
      </div>

      <div className="animate-dash-in" style={{ animationDelay: "210ms" }}>
        <ServiceOfferingsList
          services={paginatedServices}
          totalMatching={filteredAndSorted.length}
          totalAll={services.length}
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

      <ServiceModalForm
        open={modalOpen}
        editingId={editingId}
        categories={categoryNames}
        statuses={STATUSES}
        formState={formState}
        submitting={submitting}
        creatingCategory={creatingCategory}
        onFieldChange={handleFieldChange}
        onCreateCategory={handleCreateCategory}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}