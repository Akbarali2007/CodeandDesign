import Link from "next/link";
import { ExternalLink, Pencil, Trash2 } from "lucide-react";

export default function RecentProjectsTable({
  projects = [],
  onDeleteProject,
  deletingId = null,
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0D1622]/90 p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-heading text-sm font-bold text-white">
          Manage Portfolio Projects
        </h2>
        <Link
          href="/dashboard/projects"
          className="text-xs font-medium text-teal-300 hover:underline"
        >
          All Projects
        </Link>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/10 text-slate-400">
              <th className="pb-3 font-medium">Thumbnail</th>
              <th className="pb-3 font-medium">Project Title</th>
              <th className="pb-3 font-medium">Category</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 text-right font-medium">Quick Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {projects.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-400">
                  No matching projects found.
                </td>
              </tr>
            ) : (
              projects.map((item) => {
                const statusText = item.status || "Published";
                const isPublished =
                  String(statusText).toLowerCase() === "published";
                const itemId = item._id || item.id;

                return (
                  <tr key={itemId || item.title} className="text-slate-200">
                    <td className="py-3">
                      {item?.thumbnail?.url ? (
                        <img
                          src={item.thumbnail.url}
                          alt={item.title}
                          className="h-8 w-12 rounded object-cover"
                        />
                      ) : (
                        <div className="h-8 w-12 rounded bg-teal-500/15" />
                      )}
                    </td>
                    <td className="py-3 font-medium text-white">
                      {item.title}
                    </td>
                    <td className="py-3 text-slate-300">{item.category}</td>
                    <td className="py-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-200">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isPublished ? "bg-emerald-400" : "bg-teal-300"
                          }`}
                        />
                        {statusText}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex justify-end gap-2 text-slate-400">
                        <Link
                          href={
                            itemId
                              ? `/dashboard/projects?edit=${encodeURIComponent(itemId)}`
                              : "/dashboard/projects"
                          }
                          aria-label={`Edit ${item.title}`}
                          className="transition hover:text-teal-300"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          disabled={deletingId === itemId}
                          onClick={() => onDeleteProject?.(item)}
                          aria-label={`Delete ${item.title}`}
                          className="transition hover:text-rose-400 disabled:opacity-40"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        <Link
                          href={
                            item?.slug
                              ? `/portfolio/${item.slug}`
                              : "/portfolio"
                          }
                          aria-label={`View ${item.title}`}
                          className="transition hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}