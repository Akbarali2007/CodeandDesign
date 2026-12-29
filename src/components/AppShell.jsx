"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AppShell({ children }) {
  const pathname = usePathname() ?? "";

  // Dashboard (aur optional /login) par Navbar aur Footer dono hide karein
  const hideChrome =
    pathname.startsWith("/dashboard") || pathname.startsWith("/login");

  if (hideChrome) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
    </div>
  );
}