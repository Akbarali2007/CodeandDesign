"use client";

import { useState } from "react";
import Link from "next/link";

const ORBIT_3D_TOOLS = [
  { name: "VS Code", short: "VS", icon: "/5.png", color: "text-sky-300" },
  { name: "MongoDB", short: "DB", icon: "/3.png", color: "text-emerald-300" },
  { name: "Node.js", short: "JS", icon: "/1.png", color: "text-lime-300" },
  { name: "Next.js", short: "N", icon: "/4.png", color: "text-white" },
  { name: "React", short: "RS", icon: "/8.png" },
  { name: "Photoshop", short: "Ps", icon: "/7.png", color: "text-cyan-300" },
  { name: "Illustrator", short: "Ai", icon: "/6.png", color: "text-amber-300" },
  { name: "Canva", short: "Cv", icon: "/2.png", color: "text-teal-200" },
  { name: "Figma", short: "FG", icon: "/9.png" },
  { name: "XD", short: "XD", icon: "/10.png" },
];

function OrbitToolBadge({ tool }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      title={tool.name}
      aria-label={tool.name}
      className={`flex h-10 w-10 items-center justify-center font-heading text-xs font-extrabold sm:h-11 sm:w-11 ${tool.color || ""}`}
    >
      {!failed && tool.icon ? (
        <img
          src={tool.icon}
          alt={tool.name}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
        />
      ) : (
        <span>{tool.short}</span>
      )}
    </div>
  );
}

export default function HeroSection({ profile, fallbackBio }) {
  const bio = profile?.bio || fallbackBio;
  const tagline =
    profile?.tagline || "Specialized in Graphic Design & Web Development.";
  const avatarUrl = profile?.avatar?.url;
  const total = ORBIT_3D_TOOLS.length;

  return (
    <section className="relative grid items-center gap-10 lg:grid-cols-12">
      {/* Subtle drifting grid + ambient glow */}
      <div
        aria-hidden="true"
        className="hero-grid-drift pointer-events-none absolute -inset-x-6 -inset-y-8 -z-20 rounded-3xl opacity-35 [background-image:radial-gradient(rgba(45,212,191,0.22)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="hero-ambient-orb pointer-events-none absolute -left-20 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-teal-500/15 blur-3xl"
      />

      <div className="lg:col-span-7">
        <h1
          style={{ animationDelay: "80ms" }}
          className="hero-item-enter font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl"
        >
          Creative Designer
          <br />
          <span className="hero-gradient-text bg-gradient-to-r from-[#2CEAA3] via-[#38BDF8] to-[#2CEAA3] bg-clip-text text-transparent">
            &amp; Web Developer
          </span>
        </h1>
        <p
          style={{ animationDelay: "180ms" }}
          className="hero-item-enter mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base"
        >
          {bio}
        </p>

        <div
          style={{ animationDelay: "280ms" }}
          className="hero-item-enter mt-6 flex flex-wrap items-center gap-3"
        >
          <Link
            href="/portfolio"
            className="hero-cta-sheen relative overflow-hidden rounded-lg bg-gradient-to-r from-[#0F766E] to-[#10B981] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(16,185,129,0.28)] transition hover:brightness-110 active:scale-[0.98]"
          >
            View My Work
          </Link>
          <Link
            href="/contact"
            className="hero-outline-pulse rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-teal-400/50 hover:bg-white/10 active:scale-[0.98]"
          >
            Contact Me
          </Link>
        </div>

        <p
          style={{ animationDelay: "380ms" }}
          className="hero-item-enter mt-5 flex items-center gap-2 text-xs text-slate-400"
        >
          <span
            aria-hidden="true"
            className="hero-status-ping inline-block h-2 w-2 rounded-full bg-[#2CEAA3]"
          />
          <span>{tagline}</span>
        </p>
      </div>

      <div className="hero-enter flex justify-center py-12 lg:col-span-5 lg:justify-end">
        <div className="hero-3d-scene relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
          {/* Animated Glow Aura behind Avatar */}
          <div
            aria-hidden="true"
            className="hero-avatar-glow pointer-events-none absolute -inset-6 z-0 rounded-full bg-[radial-gradient(circle,rgba(44,234,163,0.34)_0%,rgba(56,189,248,0.18)_48%,transparent_74%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="hero-sonar-ring pointer-events-none absolute inset-1 z-10 rounded-full border border-[#2CEAA3]/35"
          />

          {/* 3D Tilted Orbit Track Ring */}
          <div
            aria-hidden="true"
            className="hero-3d-ring pointer-events-none absolute -inset-12 rounded-full border border-dashed border-teal-400/35 shadow-[0_0_35px_rgba(20,184,166,0.16)] sm:-inset-14"
          />

          {/* Center Avatar */}
          <div className="hero-avatar-float relative z-20 flex h-full w-full items-center justify-center rounded-full p-[3px]">
            <span
              aria-hidden="true"
              className="hero-orbit-ring absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(44,234,163,0.85),rgba(56,189,248,0.2),rgba(20,184,166,0.15),rgba(44,234,163,0.85))]"
            />
            <div className="relative z-10 h-full w-full overflow-hidden rounded-full border border-teal-400/30 bg-gradient-to-b from-teal-500/20 to-[#0B131E] p-1.5 shadow-[0_0_50px_rgba(20,184,166,0.22)]">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={profile?.fullName || "Code & Design"}
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#0D1622] text-center">
                  <span className="font-heading text-2xl font-extrabold text-teal-300">
                    C &amp; D
                  </span>
                  <span className="mt-1 text-[11px] text-slate-400">
                    Design &amp; Engineering
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* 3D Orbiting Stack Icons */}
          <div className="hero-3d-orbit-stage pointer-events-none absolute inset-0 z-30">
            {ORBIT_3D_TOOLS.map((tool, index) => {
              const duration = 30;
              const delay = -((duration / total) * index);
              return (
                <div
                  key={tool.name}
                  style={{
                    animationDuration: `${duration}s`,
                    animationDelay: `${delay}s`,
                  }}
                  className="hero-3d-node absolute left-1/2 top-1/2"
                >
                  <OrbitToolBadge tool={tool} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}