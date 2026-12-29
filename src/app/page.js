"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { FALLBACK_PROJECTS, FALLBACK_PROFILE } from "@/data/fallbackdata";
import HeroSection from "@/components/home/HeroSection";
import WhyChooseMeSection from "@/components/home/WhyChooseMeSection";
import PortfolioPreviewSection from "@/components/home/PortfolioPreviewSection";

export default function HomePage() {
  const [profile, setProfile] = useState(FALLBACK_PROFILE);
  const [featuredProjects, setFeaturedProjects] = useState(
    FALLBACK_PROJECTS.slice(0, 6)
  );

  useEffect(() => {
    let active = true;

    const loadHomeData = async () => {
      try {
        const [profileRes, projectsRes] = await Promise.allSettled([
          api.get("/profile"),
          api.get("/projects", {
            params: { featured: "true", limit: 6, sort: "order" },
          }),
        ]);

        if (!active) return;

        if (
          profileRes.status === "fulfilled" &&
          profileRes.value?.data &&
          typeof profileRes.value.data === "object"
        ) {
          const apiProfile = profileRes.value.data;
          setProfile((prev) => ({
            ...prev,
            ...apiProfile,
            bio: apiProfile.bio || prev.bio,
            tagline: apiProfile.tagline || prev.tagline,
          }));
        }

        if (projectsRes.status === "fulfilled") {
          const list = Array.isArray(projectsRes.value?.data?.projects)
            ? projectsRes.value.data.projects
            : Array.isArray(projectsRes.value?.data)
              ? projectsRes.value.data
              : [];

          if (list.length > 0) {
            setFeaturedProjects(list.slice(0, 6));
          }
        }
      } catch {
        // Keep fallback data silently when backend is unreachable
      }
    };

    loadHomeData();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-8xl px-4 py-12 sm:px-15 sm:py-16">
      <HeroSection profile={profile} fallbackBio={FALLBACK_PROFILE.bio} />
      <WhyChooseMeSection />
      <PortfolioPreviewSection projects={featuredProjects} />
    </div>
  );
}