"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PortfolioPreviewSection({ projects = [] }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const visibleProjects = Array.isArray(projects) ? projects.slice(0, 3) : [];
  const remainingCount = Math.max((projects?.length || 0) - 3, 0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="mt-20">
      <div className="flex items-center justify-between">
        <h2
          className={`mx-auto font-heading text-2xl font-bold text-white transition-all duration-700 sm:text-3xl ${
            visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          My Portfolio
        </h2>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((item, idx) => {
          const href = item?.slug ? `/portfolio/${item.slug}` : "/portfolio";

          return (
            <div
              key={item._id || item.slug || item.title}
              style={{ animationDelay: visible ? `${idx * 130}ms` : "0ms" }}
              className={visible ? "portfolio-card-enter" : "translate-y-6 opacity-0"}
            >
              <Link
                href={href}
                style={{ animationDelay: `${idx * 0.45}s` }}
                className="portfolio-card-float group block overflow-hidden rounded-xl border border-white/10 bg-[#0D1520]/90 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-400/45 hover:shadow-[0_18px_40px_-14px_rgba(20,184,166,0.28)]"
              >
                <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-[#132235] to-[#091019] p-4">
                  {item?.thumbnail?.url ? (
                    <img
                      src={item.thumbnail.url}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 font-heading text-xs font-semibold text-teal-200">
                      {item.category}
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="font-heading text-sm font-bold text-white transition-colors group-hover:text-teal-300">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                    {item.shortDescription}
                  </p>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/portfolio"
          className="show-more-pulse group inline-flex items-center gap-2 rounded-lg border border-teal-400/35 bg-gradient-to-r from-[#0F766E] to-[#10B981] px-5 py-2.5 text-xs font-semibold text-white transition hover:brightness-110 active:scale-[0.98]"
        >
          <span>Show More</span>
          {remainingCount > 0 && (
            <span className="rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-bold text-teal-100">
              +{remainingCount}
            </span>
          )}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}