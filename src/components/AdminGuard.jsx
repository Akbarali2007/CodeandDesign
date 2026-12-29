"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import api from "@/services/api";

export default function AdminGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState("checking"); // "checking" | "authorized" | "denied"

  const redirectToLogin = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("cd_token");
      } catch {
        // Ignore storage errors
      }
    }
    setStatus("denied");
    const target = `/login?next=${encodeURIComponent(pathname || "/dashboard")}`;
    router.replace(target);
  }, [router, pathname]);

  useEffect(() => {
    let active = true;

    const verifyAdmin = async () => {
      try {
        const { data } = await api.get("/auth/me");
        if (!active) return;

        if (data && data.role === "admin") {
          setStatus("authorized");
        } else {
          redirectToLogin();
        }
      } catch {
        if (!active) return;
        redirectToLogin();
      }
    };

    verifyAdmin();

    return () => {
      active = false;
    };
  }, [redirectToLogin]);

  if (status !== "authorized") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#060B11] px-4 text-slate-300">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0B121B] px-6 py-4 text-xs font-medium tracking-wide shadow-lg">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
          <span>Checking administrator authorization...</span>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}