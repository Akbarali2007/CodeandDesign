"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import api from "@/services/api";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let active = true;

    const checkAdminAuth = async () => {
      try {
        const hasToken =
          typeof window !== "undefined" &&
          Boolean(localStorage.getItem("cd_token"));

        const { data } = await api.get("/auth/me", {
          ...(hasToken ? {} : {}),
        });

        if (active) {
          setIsAdmin(data?.role === "admin");
        }
      } catch {
        if (active) {
          setIsAdmin(false);
        }
      }
    };

    checkAdminAuth();

    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isDashboardActive = pathname.startsWith("/dashboard");
  const ctaHref = isAdmin ? "/dashboard" : "/contact";
  const ctaLabel = isAdmin ? "Dashboard" : "Hire Me";

  const ctaClasses = isAdmin
    ? `hero-cta-sheen relative overflow-hidden rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 active:scale-[0.98] ${
        isDashboardActive
          ? "bg-gradient-to-r from-[#0F766E] to-[#10B981] ring-2 ring-teal-300/60 shadow-[0_0_24px_rgba(16,185,129,0.35)]"
          : "bg-gradient-to-r from-[#0F766E] to-[#10B981] shadow-[0_0_24px_rgba(16,185,129,0.28)]"
      }`
    : "hero-cta-sheen relative overflow-hidden rounded-lg bg-gradient-to-r from-[#0F766E] to-[#10B981] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(16,185,129,0.28)] transition hover:brightness-110 active:scale-[0.98]";

  return (
    <header
      className={`nav-enter fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/15 bg-[#05090F]/72 shadow-[0_10px_34px_rgba(0,0,0,0.42)] backdrop-blur-xl"
          : "border-white/10 bg-[#060B11]/45 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-8xl items-center justify-between px-5 sm:px-12">
        <div className="nav-item-enter" style={{ animationDelay: "60ms" }}>
          <BrandLogo href="/" />
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item, index) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                style={{ animationDelay: `${120 + index * 55}ms` }}
                className={`nav-item-enter text-xs font-medium transition ${
                  active
                    ? "text-teal-300"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div
          className="nav-item-enter hidden md:block"
          style={{ animationDelay: "340ms" }}
        >
          <Link href={ctaHref} className={ctaClasses}>
            {ctaLabel}
          </Link>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="nav-item-enter inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition hover:border-teal-400/40 hover:text-white md:hidden"
          style={{ animationDelay: "180ms" }}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="nav-drawer-reveal border-t border-white/10 bg-[#060B11]/90 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, idx) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className={`nav-item-stagger rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-teal-500/15 text-teal-300"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 border-t border-white/10 pt-3">
            <Link
              href={ctaHref}
              onClick={() => setMenuOpen(false)}
              className={`block w-full text-center ${ctaClasses}`}
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}