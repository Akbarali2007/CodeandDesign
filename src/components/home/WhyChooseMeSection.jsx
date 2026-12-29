"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Palette } from "lucide-react";

const PILLARS = [
  {
    title: "Graphic Design",
    description:
      "I'm a professional dedicated to transforming ideas into impactful digital experiences in digital branding, visual identity, and graphic design.",
    Icon: Palette,
    accent: "from-[#2CEAA3]/18 via-teal-400/10 to-transparent",
    orbColor: "bg-[#2CEAA3]/15",
    delay: "0s",
  },
  {
    title: "Web Development",
    description:
      "I'm a professional dedicated to transforming ideas into interactive, responsive, and high-performance web applications and digital experiences.",
    Icon: Code2,
    accent: "from-[#38BDF8]/18 via-emerald-400/10 to-transparent",
    orbColor: "bg-[#38BDF8]/15",
    delay: "1.8s",
  },
];

export default function WhyChooseMeSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="mt-20">
      <h2
        className={`text-center font-heading text-2xl font-bold text-white transition-all duration-700 sm:text-3xl ${
          visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        Why Choose Me
      </h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {PILLARS.map(({ title, description, Icon, accent, orbColor, delay }, idx) => (
          <div
            key={title}
            style={{
              animationDelay: visible ? `${idx * 140}ms` : "0ms",
            }}
            className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#0D1520]/90 p-7 text-center shadow-lg transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-teal-400/45 hover:shadow-[0_18px_40px_-14px_rgba(20,184,166,0.3)] ${
              visible ? "pillar-card-enter opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            {/* Infinite drifting background glow orb */}
            <div
              aria-hidden="true"
              style={{ animationDelay: delay }}
              className={`pillar-orb-drift pointer-events-none absolute -top-10 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full blur-2xl ${orbColor}`}
            />

            {/* Infinite top-edge glowing light sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
            >
              <span
                style={{ animationDelay: delay }}
                className="pillar-border-sweep block h-full w-1/2 bg-gradient-to-r from-transparent via-[#2CEAA3]/80 to-transparent"
              />
            </div>

            {/* Hover radial glow */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
            />

            {/* Icon with infinite float + pulse ring */}
            <div className="relative mx-auto flex h-12 w-12 items-center justify-center">
              <span
                aria-hidden="true"
                style={{ animationDelay: delay }}
                className="pillar-icon-ring pointer-events-none absolute inset-0 rounded-xl border border-teal-400/35"
              />
              <div
                style={{ animationDelay: delay }}
                className="pillar-icon-float relative flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-300 ring-1 ring-teal-400/20 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-teal-400/15 group-hover:text-[#2CEAA3] group-hover:ring-teal-300/45"
              >
                <Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-105" />
              </div>
            </div>

            <h3 className="relative mt-4 font-heading text-lg font-bold text-white transition-colors duration-300 group-hover:text-teal-200">
              {title}
            </h3>
            <p className="relative mt-2 text-xs leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300 sm:text-sm">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}