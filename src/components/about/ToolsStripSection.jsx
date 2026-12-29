"use client";

import { useState } from "react";

function ToolBadge({ tool }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      title={tool.name}
      aria-label={tool.name}
      className="group flex h-12 shrink-0 items-center justify-center px-2 transition-transform duration-300 hover:-translate-y-1 hover:scale-110"
    >
      {!failed && tool.icon ? (
        <img
          src={tool.icon}
          alt={tool.name}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-9 w-9 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)] sm:h-10 sm:w-10"
        />
      ) : (
        <span className="font-heading text-xs font-bold text-teal-200">
          {tool.short}
        </span>
      )}
    </div>
  );
}

export default function ToolsStripSection({ tools = [] }) {
  const normalizedTools = tools.map((tool) =>
    typeof tool === "string"
      ? { name: tool, short: tool, icon: null }
      : tool
  );

  if (normalizedTools.length === 0) return null;

  return (
    <section className="mt-14">
      <h2 className="font-heading text-xl font-bold text-white">Tools.</h2>

      <div className="tools-marquee relative mt-5 overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="tools-marquee-track flex w-max">
          {[0, 1, 2].map((dupIndex) => (
            <div key={dupIndex} className="flex shrink-0 items-center gap-7 pr-7 sm:gap-9 sm:pr-9">
              {normalizedTools.map((tool, idx) => (
                <ToolBadge
                  key={`${dupIndex}-${tool.name}-${idx}`}
                  tool={tool}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}