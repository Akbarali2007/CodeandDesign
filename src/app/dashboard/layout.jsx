import AdminGuard from "@/components/AdminGuard";
import DashboardSidebar from "@/components/DashboardSidebar";
import { DashboardThemeProvider } from "@/components/dashboard/ThemeProvider";

export const metadata = {
  title: {
    default: "Dashboard",
    template: "%s | Dashboard",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function DashboardLayout({ children }) {
  return (
    <AdminGuard>
      <DashboardThemeProvider defaultTheme="dark">
        <div className="dash-shell min-h-screen w-full bg-[#050C12] px-3 py-4 text-slate-100 transition-colors duration-300 sm:px-5 sm:py-6 lg:px-6">
          <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-start lg:gap-5">
            <DashboardSidebar />
            <div className="min-w-0 flex-1 space-y-5">{children}</div>
          </div>
        </div>
      </DashboardThemeProvider>
    </AdminGuard>
  );
}