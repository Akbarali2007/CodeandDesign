"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import api from "@/services/api";
import InquiriesHeader from "@/components/dashboard/inquiries/InquiriesHeader";
import InquiriesList from "@/components/dashboard/inquiries/InquiriesList";

const normalizeMessages = (data) => {
  if (Array.isArray(data?.messages)) return data.messages;
  if (Array.isArray(data?.inquiries)) return data.inquiries;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data)) return data;
  return [];
};

const extractMessageRecord = (data, fallback) => {
  const rec = data?.message || data?.inquiry || data?.data || data;
  if (rec && typeof rec === "object" && (rec._id || rec.id)) return rec;
  return fallback;
};

export default function InquiriesDashboardClient() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const fetchMessages = useCallback(async ({ silent = false, signal } = {}) => {
    if (silent) setRefreshing(true);
    else setLoading(true);

    try {
      const res = await api.get("/messages", { signal });
      if (signal?.aborted) return;
      setMessages(normalizeMessages(res?.data));
      setFeedback(null);
    } catch (err) {
      if (signal?.aborted || err?.name === "CanceledError") return;
      setFeedback({
        type: "error",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Failed to load client inquiries.",
      });
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchMessages({ signal: controller.signal });
    return () => controller.abort();
  }, [fetchMessages]);

  const toggleRead = async (msg) => {
    const id = msg?._id || msg?.id;
    if (!id || updatingId === id) return;

    const nextIsRead = !Boolean(msg.isRead);
    const previousMessages = messages;

    setUpdatingId(id);
    setFeedback(null);
    setMessages((prev) =>
      prev.map((m) =>
        (m._id || m.id) === id ? { ...m, isRead: nextIsRead } : m
      )
    );

    try {
      const endpoint = nextIsRead
        ? `/messages/${id}/read`
        : `/messages/${id}/unread`;

      const res = await api.patch(endpoint);

      const updated = extractMessageRecord(res?.data, {
        ...msg,
        isRead: nextIsRead,
      });

      setMessages((prev) =>
        prev.map((m) =>
          (m._id || m.id) === id ? { ...m, ...updated } : m
        )
      );
    } catch (err) {
      setMessages(previousMessages);
      setFeedback({
        type: "error",
        text:
          err?.response?.data?.message ||
          err?.message ||
          "Could not update inquiry status.",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.isRead).length,
    [messages]
  );

  return (
    <div className="animate-dash-in space-y-4 rounded-2xl border border-white/10 bg-[#09171E] p-5">
      <InquiriesHeader
        loading={loading}
        refreshing={refreshing}
        unreadCount={unreadCount}
        onRefresh={() => fetchMessages({ silent: true })}
      />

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

      <InquiriesList
        messages={messages}
        loading={loading}
        updatingId={updatingId}
        onToggleRead={toggleRead}
      />
    </div>
  );
}