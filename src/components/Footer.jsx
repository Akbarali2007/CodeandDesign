"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaGithub,
  FaBehance,
  FaDribbble,
  FaYoutube,
  FaTiktok,
  FaWhatsapp,
  FaGlobe,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import BrandLogo from "./BrandLogo";
import { profileApi } from "@/services/api";

const SOCIAL_ICON_MAP = {
  facebook: { label: "Facebook", Icon: FaFacebookF },
  instagram: { label: "Instagram", Icon: FaInstagram },
  twitter: { label: "X (Twitter)", Icon: FaXTwitter },
  linkedin: { label: "LinkedIn", Icon: FaLinkedinIn },
  github: { label: "GitHub", Icon: FaGithub },
  behance: { label: "Behance", Icon: FaBehance },
  dribbble: { label: "Dribbble", Icon: FaDribbble },
  youtube: { label: "YouTube", Icon: FaYoutube },
  tiktok: { label: "TikTok", Icon: FaTiktok },
  whatsapp: { label: "WhatsApp", Icon: FaWhatsapp },
  website: { label: "Website", Icon: FaGlobe },
};

function normalizeHref(raw, key) {
  const val = String(raw || "").trim();
  if (!val) return "";
  if (/^https?:\/\//i.test(val) || /^mailto:/i.test(val) || /^tel:/i.test(val)) {
    return val;
  }
  if (key === "whatsapp") {
    const digits = val.replace(/\D/g, "");
    return digits ? `https://wa.me/${digits}` : "";
  }
  return `https://${val}`;
}

function buildSocialLinks(socials) {
  if (!socials || typeof socials !== "object") return [];

  const list = [];

  for (const [key, { label, Icon }] of Object.entries(SOCIAL_ICON_MAP)) {
    const href = normalizeHref(socials[key], key);
    if (href) {
      list.push({ key, label, href, Icon });
    }
  }

  if (Array.isArray(socials.customLinks)) {
    socials.customLinks.forEach((item, idx) => {
      const label = String(item?.label || "").trim() || "Social Link";
      const href = normalizeHref(item?.url, "custom");
      if (href) {
        list.push({
          key: `custom-${idx}`,
          label,
          href,
          Icon: FaArrowUpRightFromSquare,
        });
      }
    });
  }

  return list;
}

const FOOTER_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

export default function Footer() {
  const [ownerName, setOwnerName] = useState("");
  const [socialLinks, setSocialLinks] = useState([]);

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const res = await profileApi.get();
        if (!active) return;

        const root = res?.data?.data ?? res?.data ?? {};
        const profile = root?.profile ?? root?.user ?? root;

        const name = profile?.fullName || profile?.name || "";
        if (name) setOwnerName(name);

        setSocialLinks(buildSocialLinks(profile?.socials));
      } catch {
        // Keep footer functional even if profile API is unreachable
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#05090F]">
      {/* Animated Background Layers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="footer-bg-mesh absolute -inset-24 opacity-60 blur-3xl" />
        <div className="footer-bg-dots absolute inset-0 opacity-35" />
        <div className="footer-orb-one absolute -left-20 top-2 h-56 w-56 rounded-full bg-teal-400/25 blur-3xl" />
        <div className="footer-orb-two absolute -bottom-24 right-6 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="footer-orb-one absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-2xl" />
      </div>

      {/* Top Scanning Beam */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] overflow-hidden bg-white/5">
        <div className="footer-beam-line h-full w-1/3 bg-gradient-to-r from-transparent via-teal-300 to-transparent" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex max-w-8xl flex-col justify-between gap-8 px-4 py-10 sm:flex-row sm:items-center sm:px-12">
        <div className="space-y-4">
          <div className="inline-block transition duration-300 hover:scale-[1.02]">
            <BrandLogo href="/" />
          </div>

          {socialLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5">
              {socialLinks.map(({ key, label, href, Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  aria-label={label}
                  className="group relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0D1520]/85 text-slate-300 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-teal-400/60 hover:bg-teal-500/15 hover:text-teal-300 hover:shadow-[0_0_18px_rgba(45,212,191,0.3)]"
                >
                  <span className="pointer-events-none absolute inset-0 rounded-lg border border-teal-300/0 transition duration-300 group-hover:animate-ping group-hover:border-teal-300/25" />
                  <Icon className="relative z-10 h-4 w-4" />
                </a>
              ))}
            </div>
          )}

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Code &amp; Design. All rights reserved.
            {ownerName ? ` Designed with precision by ${ownerName}.` : ""}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-xs text-slate-300"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group inline-flex items-center gap-1.5 transition duration-200 hover:translate-x-1 hover:text-teal-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400/40 transition duration-300 group-hover:scale-125 group-hover:bg-teal-300 group-hover:shadow-[0_0_8px_rgba(45,212,191,0.8)]" />
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}