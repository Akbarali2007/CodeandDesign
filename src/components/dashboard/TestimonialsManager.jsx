"use client";

import { useEffect, useState } from "react";
import { testimonialsApi } from "@/services/api";
import TestimonialForm from "./testimonials/TestimonialForm";
import TestimonialFilters from "./testimonials/TestimonialFilters";
import TestimonialCard from "./testimonials/TestimonialCard";

const EMPTY_FORM = {
  clientName: "",
  role: "",
  company: "",
  quote: "",
  rating: 5,
  avatarUrl: "",
  order: 0,
  featured: true,
};

function unwrapTestimonials(res) {
  const payload = res?.data;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function unwrapItem(res) {
  const payload = res?.data;
  return payload?.data && typeof payload.data === "object" ? payload.data : payload;
}

export default function TestimonialsManager() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  async function loadItems() {
    try {
      setLoading(true);
      setError("");
      const res = await testimonialsApi.getAll();
      setItems(unwrapTestimonials(res));
    } catch (err) {
      setError(
        err?.friendlyMessage ||
          err?.response?.data?.message ||
          "Failed to load testimonials."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  function startEdit(item) {
    setEditingId(item._id);
    setForm({
      clientName: item.clientName || "",
      role: item.role || "",
      company: item.company || "",
      quote: item.quote || "",
      rating: item.rating ?? 5,
      avatarUrl: item.avatarUrl || "",
      order: item.order ?? 0,
      featured: Boolean(item.featured),
    });
    setStatusMsg("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setStatusMsg("");

    if (!form.clientName.trim() || !form.role.trim() || !form.quote.trim()) {
      setError("Client name, role, and quote are required.");
      return;
    }

    const payload = {
      clientName: form.clientName.trim(),
      role: form.role.trim(),
      company: form.company.trim(),
      quote: form.quote.trim(),
      rating: Number(form.rating) || 5,
      avatarUrl: form.avatarUrl.trim(),
      order: Number(form.order) || 0,
      featured: Boolean(form.featured),
    };

    try {
      setSaving(true);
      if (editingId) {
        const res = await testimonialsApi.update(editingId, payload);
        const updated = unwrapItem(res);
        setItems((prev) =>
          prev.map((item) => (item._id === editingId ? updated : item))
        );
        setStatusMsg("Testimonial updated successfully.");
      } else {
        const res = await testimonialsApi.create(payload);
        const created = unwrapItem(res);
        setItems((prev) => [created, ...prev]);
        setStatusMsg("Testimonial added successfully.");
      }
      resetForm();
    } catch (err) {
      setError(
        err?.friendlyMessage ||
          err?.response?.data?.message ||
          "Failed to save testimonial."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) {
      return;
    }

    setError("");
    setStatusMsg("");
    try {
      await testimonialsApi.remove(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) resetForm();
      setStatusMsg("Testimonial deleted.");
    } catch (err) {
      setError(
        err?.friendlyMessage ||
          err?.response?.data?.message ||
          "Failed to delete testimonial."
      );
    }
  }

  async function handleToggleFeatured(item) {
    setError("");
    try {
      const res = await testimonialsApi.update(item._id, {
        featured: !item.featured,
      });
      const updated = unwrapItem(res);
      setItems((prev) =>
        prev.map((row) => (row._id === item._id ? updated : row))
      );
    } catch (err) {
      setError(
        err?.friendlyMessage ||
          err?.response?.data?.message ||
          "Failed to update visibility."
      );
    }
  }

  const featuredCount = items.filter((i) => i.featured).length;
  const filteredItems = items.filter((item) => {
    if (filter === "featured") return item.featured;
    if (filter === "hidden") return !item.featured;
    return true;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">
          Testimonials Manager
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Add, edit, feature, reorder, or delete client testimonials.
        </p>
      </div>

      <TestimonialForm
        form={form}
        editingId={editingId}
        saving={saving}
        error={error}
        statusMsg={statusMsg}
        onChange={setForm}
        onSubmit={handleSubmit}
        onCancelEdit={resetForm}
      />

      <TestimonialFilters
        filter={filter}
        total={items.length}
        featuredCount={featuredCount}
        onChange={setFilter}
      />

      {loading ? (
        <p className="text-sm text-slate-400">Loading testimonials...</p>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#0D1520]/70 p-6 text-center text-sm text-slate-400">
          No testimonials found for this filter.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredItems.map((item) => (
            <TestimonialCard
              key={item._id}
              item={item}
              onEdit={startEdit}
              onDelete={handleDelete}
              onToggleFeatured={handleToggleFeatured}
            />
          ))}
        </div>
      )}
    </div>
  );
}