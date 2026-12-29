"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Briefcase,
  FolderKanban,
  Home,
  Loader2,
  LogOut,
  Menu,
  MessageSquare,
  MessageSquareQuote,
  Settings,
  Tags,
  X,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import api from "@/services/api";

const SIDEBAR_LINKS = [
  { label: "Overview", href: "/dashboard", icon: Home },
  { label: "Portfolio Projects", href: "/dashboard/projects", icon: FolderKanban },
  { label: "Services", href: "/dashboard/service", icon: Briefcase },
  { label: "Categories", href: "/dashboard/categories", icon: Tags },
  { label: "Client Inquiries", href: "/dashboard/inquiries", icon: MessageSquare },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "Testimonial", href: "/dashboard/testimonial", icon: MessageSquareQuote },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

function SidebarContent({
  pathname,
  loggingOut,
  onLogout,
  onNavigate,
  showClose = false,
  onClose,
}) {
  return (
    <>
      <div>
        <div className="mb-6 flex items-center justify-between px-2">
          <div className="transition-transform duration-200 hover:translate-x-0.5">
            <BrandLogo href="/" />
          </div>
          {showClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sidebar"
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className="space-y-1.5">
          {SIDEBAR_LINKS.map((item, idx) => {
            const Icon = item.icon;
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                style={{ animationDelay: `${idx * 35}ms` }}
                className={`animate-dash-in group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium transition-all duration-200 active:scale-[0.98] ${
                  active
                    ? "border border-teal-400/40 bg-gradient-to-r from-teal-500/20 to-emerald-500/10 text-white shadow-[0_0_20px_rgba(20,184,166,0.15)]"
                    : "border border-transparent text-slate-300 hover:translate-x-0.5 hover:bg-white/5 hover:text-white"
                }`}
              >
                {active && (
                  <span className="nav-active-pill absolute bottom-2 left-1 top-2 w-1 rounded-full bg-[#2CEAA3]" />
                )}
                <Icon
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    active
                      ? "scale-105 text-[#2CEAA3]"
                      : "text-teal-300/80 group-hover:scale-110 group-hover:text-teal-300"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <button
        type="button"
        onClick={onLogout}
        disabled={loggingOut}
        className="group mt-6 flex w-full items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-300 transition-all duration-200 hover:border-red-400/35 hover:bg-red-500/20 hover:text-red-200 active:scale-[0.98] disabled:opacity-60"
      >
        {loggingOut ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <LogOut className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        )}
        <span>{loggingOut ? "Logging out..." : "Logout"}</span>
      </button>
    </>
  );
}

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await api.post("/auth/logout");
    } catch {
      // Ignore network errors and clear local token anyway
    } finally {
      if (typeof window !== "undefined") {
        try {
          localStorage.removeItem("cd_token");
        } catch {
          // Ignore storage errors
        }
      }
      setMobileOpen(false);
      router.replace("/login");
    }
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="animate-dash-in flex w-full items-center justify-between rounded-2xl border border-white/10 bg-[#09121C] px-4 py-3 lg:hidden">
        <BrandLogo href="/" />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center gap-2 rounded-xl border border-teal-400/30 bg-teal-500/10 px-3 py-2 text-xs font-medium text-teal-200 transition hover:bg-teal-500/20"
        >
          <Menu className="h-4 w-4" />
          <span>Menu</span>
        </button>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />
          <aside className="nav-drawer-reveal relative z-10 flex h-full w-72 max-w-[85vw] flex-col justify-between overflow-y-auto border-r border-white/10 bg-[#09121C] p-4 shadow-2xl">
            <SidebarContent
              pathname={pathname}
              loggingOut={loggingOut}
              onLogout={handleLogout}
              onNavigate={() => setMobileOpen(false)}
              showClose
              onClose={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Desktop Sticky Sidebar */}
      <aside className="animate-dash-in hidden shrink-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#09121C] p-4 transition-colors duration-300 lg:sticky lg:top-4 lg:flex lg:h-[calc(100vh-2rem)] lg:w-60">
        <SidebarContent
          pathname={pathname}
          loggingOut={loggingOut}
          onLogout={handleLogout}
        />
      </aside>
    </>
  );
}