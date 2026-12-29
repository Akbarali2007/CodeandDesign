"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonialsApi } from "@/services/api";

const PAGE_SIZE = 2;

function extractTestimonials(payload) {
  const root = payload?.data ?? payload ?? {};
  if (Array.isArray(root)) return root;
  if (Array.isArray(root.testimonials)) return root.testimonials;
  if (Array.isArray(root.items)) return root.items;
  if (Array.isArray(root.data)) return root.data;
  return [];
}

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState([]);
  const [pageIndex, setPageIndex] = useState(0);
  const [slideDir, setSlideDir] = useState("next");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadTestimonials = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await testimonialsApi.getAll();
        if (!active) return;

        const list = extractTestimonials(res?.data).filter(
          (item) => item && item.isActive !== false
        );
        setTestimonials(list);
        setPageIndex(0);
      } catch (err) {
        if (!active) return;
        setError(
          err?.friendlyMessage || "Testimonials could not be loaded right now."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    loadTestimonials();

    return () => {
      active = false;
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(testimonials.length / PAGE_SIZE));
  const safePageIndex = Math.min(pageIndex, totalPages - 1);
  const hasMultiplePages = testimonials.length > PAGE_SIZE;

  const visibleTestimonials = useMemo(() => {
    const start = safePageIndex * PAGE_SIZE;
    return testimonials.slice(start, start + PAGE_SIZE);
  }, [testimonials, safePageIndex]);

  const handlePrev = () => {
    setSlideDir("prev");
    setPageIndex((prev) => (prev <= 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideDir("next");
    setPageIndex((prev) => (prev + 1 >= totalPages ? 0 : prev + 1));
  };

  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
            Testimonials
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            What clients say about working together
          </p>
        </div>

        {!loading && !error && hasMultiplePages && (
          <div className="flex items-center gap-2">
            <span className="mr-1 text-[11px] text-slate-400">
              {safePageIndex + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0D1520]/90 text-slate-200 transition hover:border-teal-400/50 hover:bg-teal-500/15 hover:text-teal-300 active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0D1520]/90 text-slate-200 transition hover:border-teal-400/50 hover:bg-teal-500/15 hover:text-teal-300 active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[0, 1].map((n) => (
            <div
              key={n}
              className="animate-pulse rounded-xl border border-white/10 bg-[#0D1520]/80 p-6"
            >
              <div className="h-5 w-5 rounded bg-teal-400/20" />
              <div className="mt-4 space-y-2">
                <div className="h-3 w-full rounded bg-white/10" />
                <div className="h-3 w-5/6 rounded bg-white/10" />
              </div>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-teal-500/20" />
                <div className="space-y-1.5">
                  <div className="h-3 w-24 rounded bg-white/10" />
                  <div className="h-2.5 w-32 rounded bg-white/5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="mt-6 rounded-xl border border-rose-500/25 bg-rose-500/10 p-4 text-xs text-rose-200">
          {error}
        </div>
      ) : testimonials.length === 0 ? (
        <div className="mt-6 rounded-xl border border-white/10 bg-[#0D1520]/70 p-6 text-center text-xs text-slate-400">
          No testimonials published yet.
        </div>
      ) : (
        <>
          <div
            key={`${safePageIndex}-${slideDir}`}
            className="mt-6 grid gap-6 md:grid-cols-2"
          >
            {visibleTestimonials.map((t, idx) => {
              const name = t.clientName || t.name || "Client";
              const role = t.role || t.company || t.designation || "";
              const quote = t.quote || t.message || t.content || "";
              const rating = Number(t.rating) || 0;
              const avatarUrl = t.avatar?.url || t.avatarUrl || "";
              const slideClass =
                slideDir === "prev"
                  ? "hero-item-enter"
                  : "portfolio-card-enter";

              return (
                <article
                  key={t._id || `${name}-${safePageIndex}-${idx}`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                  className={`${slideClass} group relative overflow-hidden rounded-xl border border-white/10 bg-[#0D1520]/90 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-400/50 hover:shadow-[0_14px_34px_rgba(20,184,166,0.16)]`}
                >
                  {/* Infinite ambient aura */}
                  <div
                    style={{ animationDelay: `${idx * 1.4}s` }}
                    className="testimonial-aura-infinite pointer-events-none absolute -bottom-14 -right-14 h-40 w-40 rounded-full bg-teal-400/15 blur-2xl"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <Quote
                      style={{ animationDelay: `${idx * 0.7}s` }}
                      className="testimonial-quote-infinite h-5 w-5 text-teal-400/80 transition-colors duration-300 group-hover:text-teal-300"
                    />

                    {rating > 0 && (
                      <div className="flex items-center gap-1">
                        {Array.from({ length: Math.min(5, rating) }).map(
                          (_, sIdx) => (
                            <Star
                              key={sIdx}
                              style={{ animationDelay: `${sIdx * 0.22}s` }}
                              className="testimonial-star-glow h-3.5 w-3.5 fill-amber-400 text-amber-400"
                            />
                          )
                        )}
                      </div>
                    )}
                  </div>

                  <p className="relative z-10 mt-3 text-xs leading-relaxed text-slate-300 transition-colors duration-300 group-hover:text-slate-100 sm:text-sm">
                    &ldquo;{quote}&rdquo;
                  </p>

                  <div className="relative z-10 mt-5 flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-teal-400/25 bg-teal-500/20 font-heading text-xs font-bold text-teal-300 transition-transform duration-300 group-hover:scale-105 group-hover:border-teal-300/60">
                      {avatarUrl ? (
                        <img
                          src={avatarUrl}
                          alt={name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        name.charAt(0).toUpperCase()
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">
                        {name}
                      </div>
                      {role && (
                        <div className="text-[11px] text-slate-400">{role}</div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {hasMultiplePages && (
            <div className="mt-5 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const isActive = idx === safePageIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to testimonials page ${idx + 1}`}
                    onClick={() => {
                      setSlideDir(idx >= safePageIndex ? "next" : "prev");
                      setPageIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-teal-300 shadow-[0_0_10px_rgba(45,212,191,0.6)]"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </>
      )}
    </section>
  );
}