"use client";

import { useState } from "react";
import Link from "next/link";
import { resolveImageUrl } from "@/services/api";

function getImageUrl(project) {
  const raw =
    project?.thumbnail?.url ||
    (typeof project?.thumbnail === "string" ? project.thumbnail : "") ||
    project?.image?.url ||
    project?.image ||
    project?.coverImage?.url ||
    project?.coverImage ||
    project?.images?.[0]?.url ||
    project?.images?.[0] ||
    "";

  if (typeof raw !== "string" || !raw.trim()) return "";

  try {
    return resolveImageUrl(raw.trim());
  } catch {
    return raw.trim();
  }
}

export default function PortfolioCard({ project, index = 0 }) {
  const [imgFailed, setImgFailed] = useState(false);

  const imageUrl = getImageUrl(project);
  const showImage = Boolean(imageUrl) && !imgFailed;

  const techStack = Array.isArray(project?.techStack)
    ? project.techStack
    : Array.isArray(project?.technologies)
    ? project.technologies
    : [];

  const href = project?.slug
    ? `/portfolio/${project.slug}`
    : `/portfolio/${project?._id || project?.id}`;

  return (
    <article
      style={{ animationDelay: `${index * 80}ms` }}
      className="portfolio-card-enter service-card-sweep group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0D1520]/90 p-4 transition hover:-translate-y-1 hover:border-teal-400/40"
    >
      <div>
        <div className="portfolio-img-frame h-44">
          <Link href={href} className="portfolio-img-inner">
            {showImage ? (
              <img
                src={imageUrl}
                alt={project.title || "Project thumbnail"}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            ) : (
              <span className="portfolio-card-float rounded-md border border-teal-400/30 bg-teal-500/10 px-3 py-1 font-heading text-xs font-semibold text-teal-200">
                {project.category || "Project"}
              </span>
            )}
          </Link>
        </div>

        <div className="mt-4 flex items-start justify-between gap-2">
          <Link href={href} className="hover:text-teal-300">
            <h2 className="font-heading text-base font-bold text-white transition">
              {project.title}
            </h2>
          </Link>
          {project.category && (
            <span className="shrink-0 rounded-md border border-teal-400/20 bg-teal-500/10 px-2 py-0.5 text-[10px] font-medium text-teal-300">
              {project.category}
            </span>
          )}
        </div>

        {techStack.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {techStack.map((tag, idx) => (
              <span
                key={`${tag}-${idx}`}
                className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-400">
          {project.shortDescription || project.description || ""}
        </p>
      </div>
    </article>
  );
}