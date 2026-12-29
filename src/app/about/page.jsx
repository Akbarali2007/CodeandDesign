import {
  CheckCircle2,
  Code2,
  Layers,
  Palette,
  Sparkles,
} from "lucide-react";
import { FALLBACK_PROFILE } from "@/data/fallbackdata";
import AboutStorySection from "@/components/about/AboutStorySection";
import ExpertiseSection from "@/components/about/ExpertiseSection";
import ToolsStripSection from "@/components/about/ToolsStripSection";
import TestimonialsSection from "@/components/about/TestimonialsSection";

const EXPERTISE_ITEMS = [
  {
    title: "UI/UX Design",
    subtitle: "UI/UX Design, Wireframing, Frontend Design",
    icon: Palette,
  },
  {
    title: "Brand Strategy",
    subtitle: "Responsive Web Design, Brand Identity Strategy",
    icon: Sparkles,
  },
  {
    title: "Frontend Development (React, Next.js)",
    subtitle: "React.js, Next.js, Tailwind CSS, REST APIs",
    icon: Code2,
  },
  {
    title: "Responsive Web Design",
    subtitle: "Fluid Grids, Mobile-First UI, Motion Graphics",
    icon: Layers,
  },
  {
    title: "Graphic Design",
    subtitle: "Brand Marks, Print & Digital Mockups",
    icon: CheckCircle2,
  },
];

const TOOLS = [
  { name: "AfterEffect", short: "EF", icon: "/12.png" },
  { name: "PremunPro", short: "PR", icon: "/13.png" },
  { name: "Figma", short: "FG", icon: "/9.png" },
  { name: "Photoshop", short: "Ps", icon: "/7.png" },
  { name: "Illustrator", short: "Ai", icon: "/6.png" },
  { name: "Canva", short: "CN", icon: "/2.png" },
  { name: "XD", short: "XD", icon: "/10.png" },
  { name: "Next.js", short: "N", icon: "/4.png" },
  { name: "React", short: "RS", icon: "/8.png" },
  { name: "Node.js", short: "JS", icon: "/1.png" },
  { name: "VS Code", short: "VS", icon: "/5.png" },
  { name: "MongoDB", short: "DB", icon: "/3.png" },
  { name: "WordPress", short: "WP", icon: "/11.png" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-8xl px-4 py-12 sm:px-15 sm:py-16">
      <div className="hero-item-enter text-center">
        <h1 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
          About Me
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          My Journey, My Passion, My Expertise.
        </p>
      </div>

      <AboutStorySection
        title={FALLBACK_PROFILE.aboutTitle}
        paragraphs={FALLBACK_PROFILE.aboutParagraphs}
        badgeText="7+ Years Experience"
      />

      <ExpertiseSection items={EXPERTISE_ITEMS} />

      <ToolsStripSection tools={TOOLS} />

      <TestimonialsSection />
    </div>
  );
}