"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resolveImageUrl } from "@/utils/media";

function RelatedProjectCard({ item }) {
  const [imgFailed, setImgFailed] = useState(false);
  const slugOrId = item.slug || item._id;
  const img = !imgFailed ? resolveImageUrl(item) : "";

  return (
    <Link
      href={`/portfolio/${slugOrId}`}
      className="group overflow-hidden rounded-xl border border-white/10 bg-[#0D1520]/85 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/45"
    >
      <div className="aspect-video w-full overflow-hidden bg-[#060E14]">
        {img ? (
          <img
            src={img}
            alt={item.title}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-950/70 via-[#09121C] to-[#060E14] text-[11px] text-slate-400">
            No Preview
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 p-4">
        <div>
          <h3 className="font-heading text-sm font-bold text-white group-hover:text-teal-200">
            {item.title}
          </h3>
          <p className="mt-0.5 text-[11px] text-slate-400">
            {typeof item.category === "string"
              ? item.category
              : item.category?.name || "Project"}
          </p>
        </div>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-teal-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}

export default function RelatedProjectsSection({ projects = [] }) {
  if (!projects.length) return null;

  return (
    <section className="mt-16">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold text-white">
          More Projects.
        </h2>
        <Link
          href="/portfolio"
          className="text-xs font-medium text-teal-300 transition hover:text-[#2CEAA3]"
        >
          View All
        </Link>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((item) => (
          <RelatedProjectCard key={item._id || item.slug || item.title} item={item} />
        ))}
      </div>
    </section>
  );
}