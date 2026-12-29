"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, GitBranch, Sparkles } from "lucide-react";
import { resolveImageUrl } from "@/utils/media";

export default function ProjectDetailHero({ project }) {
  const categoryLabel =
    typeof project?.category === "string"
      ? project.category
      : project?.category?.name || "Case Study";

  const resolvedUrl = resolveImageUrl(project);
  const [imgSrc, setImgSrc] = useState(resolvedUrl);

  useEffect(() => {
    setImgSrc(resolvedUrl);
  }, [resolvedUrl]);

  const repoHref = project?.repoUrl || project?.githubUrl;
  const summaryText = project?.shortDescription || project?.summary || "";

  return (
    <section className="hero-enter space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-teal-400/40 hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-teal-300" />
          Back to Portfolio
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-500/10 px-3 py-1 text-[11px] font-semibold text-teal-200">
          <Sparkles className="h-3 w-3 text-[#2CEAA3]" />
          {categoryLabel}
        </span>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h1>

          {summaryText ? (
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {summaryText}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta-sheen relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-[#0F766E] to-[#10B981] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(16,185,129,0.28)] transition hover:brightness-110"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Preview
              </a>
            )}

            {repoHref && (
              <a
                href={repoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-teal-400/50 hover:bg-white/10"
              >
                <GitBranch className="h-3.5 w-3.5" />
                Source Code
              </a>
            )}

            <Link
              href="/contact"
              className="hero-outline-pulse inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0D1520] px-4 py-2.5 text-xs font-semibold text-teal-200 transition hover:border-teal-400/50"
            >
              Request Similar Project
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="portfolio-card-float overflow-hidden rounded-2xl border border-white/10 bg-[#0D1520]/90 p-2 shadow-[0_24px_60px_-24px_rgba(20,184,166,0.3)]">
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-[#060E14]">
              {imgSrc ? (
                <img
                  src={imgSrc}
                  alt={project.title}
                  onError={() => setImgSrc("")}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-950/70 via-[#09121C] to-[#060E14] text-xs font-medium text-slate-400">
                  No Preview Image
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}