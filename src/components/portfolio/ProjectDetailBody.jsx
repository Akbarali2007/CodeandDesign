import { Briefcase, Calendar, CheckCircle2, Clock, Layers, User } from "lucide-react";

export default function ProjectDetailBody({ project }) {
  const tools = Array.isArray(project?.techStack)
    ? project.techStack
    : Array.isArray(project?.tools)
    ? project.tools
    : [];

  const highlights = Array.isArray(project?.highlights)
    ? project.highlights
    : Array.isArray(project?.features)
    ? project.features
    : [];

  const overviewText =
    project?.fullDescription ||
    project?.description ||
    project?.shortDescription ||
    project?.summary ||
    "Full-stack design and engineering case study focused on performance, clarity, and responsive UX.";

  const formattedDate = project?.year
    ? String(project.year)
    : project?.createdAt
    ? new Date(project.createdAt).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : "2026";

  return (
    <section className="mt-12 grid gap-6 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-8">
        <div className="rounded-2xl border border-white/10 bg-[#0D1520]/85 p-6">
          <h2 className="font-heading text-lg font-bold text-white">
            Project Overview
          </h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-300">
            {overviewText}
          </p>
        </div>

        {(project.challenge || project.solution) && (
          <div className="grid gap-5 sm:grid-cols-2">
            {project.challenge && (
              <div className="rounded-2xl border border-white/10 bg-[#0D1520]/85 p-5">
                <h3 className="font-heading text-sm font-bold text-teal-200">
                  The Challenge
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {project.challenge}
                </p>
              </div>
            )}
            {project.solution && (
              <div className="rounded-2xl border border-white/10 bg-[#0D1520]/85 p-5">
                <h3 className="font-heading text-sm font-bold text-[#2CEAA3]">
                  The Solution
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {project.solution}
                </p>
              </div>
            )}
          </div>
        )}

        {highlights.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#0D1520]/85 p-6">
            <h2 className="font-heading text-lg font-bold text-white">
              Key Deliverables
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {highlights.map((item, idx) => (
                <li
                  key={`${item}-${idx}`}
                  className="flex items-start gap-2.5 text-xs text-slate-300 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2CEAA3]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <aside className="space-y-5 lg:col-span-4">
        <div className="rounded-2xl border border-white/10 bg-[#09121C] p-5">
          <h2 className="font-heading text-sm font-bold text-white">
            Project Details
          </h2>

          <dl className="mt-4 space-y-3.5 text-xs">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
              <dt className="flex items-center gap-2 text-slate-400">
                <User className="h-3.5 w-3.5 text-teal-300" />
                Client
              </dt>
              <dd className="font-medium text-white">
                {project.client || project.clientName || "Confidential Client"}
              </dd>
            </div>

            {project.role && (
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                <dt className="flex items-center gap-2 text-slate-400">
                  <Briefcase className="h-3.5 w-3.5 text-teal-300" />
                  Role
                </dt>
                <dd className="font-medium text-white">{project.role}</dd>
              </div>
            )}

            {project.duration && (
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                <dt className="flex items-center gap-2 text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-teal-300" />
                  Duration
                </dt>
                <dd className="font-medium text-white">{project.duration}</dd>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
              <dt className="flex items-center gap-2 text-slate-400">
                <Calendar className="h-3.5 w-3.5 text-teal-300" />
                Timeline
              </dt>
              <dd className="font-medium text-white">{formattedDate}</dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-slate-400">
                <Layers className="h-3.5 w-3.5 text-teal-300" />
                Status
              </dt>
              <dd className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                {project.status || "Completed"}
              </dd>
            </div>
          </dl>
        </div>

        {tools.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#09121C] p-5">
            <h2 className="font-heading text-sm font-bold text-white">
              Tools &amp; Stack
            </h2>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-teal-400/25 bg-teal-500/10 px-2.5 py-1 text-[11px] font-medium text-teal-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}
      </aside>
    </section>
  );
}