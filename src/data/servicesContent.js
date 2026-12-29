import {
  Code2,
  Layers,
  Palette,
  Search,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

export const SERVICE_ICONS = [
  Palette,
  Code2,
  Sparkles,
  Smartphone,
  Layers,
  Search,
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: "expert-team",
    title: "Expert Team",
    desc: "Dedicated design and engineering craft tailored to your product goals.",
    icon: Users,
  },
  {
    id: "tailored-solutions",
    title: "Tailored Solutions",
    desc: "Custom architecture and visual systems built around your exact brand.",
    icon: Sparkles,
  },
  {
    id: "proven-results",
    title: "Proven Results",
    desc: "Clean performance, high usability, and measurable conversion impact.",
    icon: TrendingUp,
  },
];

export const SERVICES_CTA = {
  heading: "Ready to Start Your Project?",
  description:
    "Share your idea, timeline, and goals—let's build a clean, high-impact digital product together.",
  ctaLabel: "Get a Quote",
  ctaHref: "/contact",
};