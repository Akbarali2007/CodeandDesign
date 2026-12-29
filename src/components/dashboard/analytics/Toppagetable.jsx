"use client";

export default function Toppagetable({ rows = [] }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#09171E] p-5 xl:col-span-6">
      <h2 className="font-heading text-base font-bold text-white">
        Top Performing Projects &amp; Pages
      </h2>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/10 text-slate-400">
              <th className="pb-2.5 font-medium">Page / Project</th>
              <th className="pb-2.5 font-medium">Views</th>
              <th className="pb-2.5 font-medium">Avg. Time</th>
              <th className="pb-2.5 text-right font-medium">Bounce Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-6 text-center text-slate-400">
                  No analytics rows available.
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr key={row.title || idx} className="text-slate-200">
                  <td className="py-2.5 font-medium text-white">
                    {idx + 1}. {row.title}
                  </td>
                  <td className="py-2.5 text-slate-300">{row.views}</td>
                  <td className="py-2.5 text-slate-300">{row.avgTime}</td>
                  <td className="py-2.5 text-right text-slate-300">
                    {row.bounceRate}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}