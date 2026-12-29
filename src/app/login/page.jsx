"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/services/api";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPathParam = searchParams.get("next") || "/dashboard";
  const safeNextPath = nextPathParam.startsWith("/dashboard")
    ? nextPathParam
    : "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const checkAlreadyLoggedIn = async () => {
      try {
        const { data } = await api.get("/auth/me");
        if (active && data?.role === "admin") {
          router.replace(safeNextPath);
        }
      } catch {
        // Not logged in yet
      }
    };
    checkAlreadyLoggedIn();
    return () => {
      active = false;
    };
  }, [router, safeNextPath]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await api.post("/auth/login", {
        email: email.trim(),
        password,
      });

      if (!data || data.role !== "admin") {
        setError("Access denied: Only administrator accounts can access the dashboard.");
        setLoading(false);
        return;
      }

      if (data.token && typeof window !== "undefined") {
        try {
          localStorage.setItem("cd_token", data.token);
        } catch {
          // Ignore storage errors
        }
      }

      router.replace(safeNextPath);
    } catch (err) {
      setError(
        err?.friendlyMessage ||
          err?.response?.data?.message ||
          "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#060B11] px-4 py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0B121B] p-6 text-white shadow-xl"
      >
        <h1 className="text-lg font-semibold">Admin Dashboard Login</h1>
        <p className="mt-1 text-xs text-slate-400">
          Restricted area. Administrator credentials required.
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
            {error}
          </div>
        )}

        <div className="mt-4 space-y-3">
          <div>
            <label className="block text-xs text-slate-300">Email</label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-white/10 bg-[#060B11] px-3 py-2 text-sm text-white outline-none focus:border-teal-400"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-300">Password</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-white/10 bg-[#060B11] px-3 py-2 text-sm text-white outline-none focus:border-teal-400"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-5 w-full rounded-lg bg-gradient-to-r from-[#0F766E] to-[#10B981] py-2.5 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[75vh] items-center justify-center bg-[#060B11] text-xs text-slate-400">
          Loading login...
        </div>
      }
    >
      <LoginFormInner />
    </Suspense>
  );
}