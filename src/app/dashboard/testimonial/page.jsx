export const instant = false;
import TestimonialsManager from "@/components/dashboard/TestimonialsManager";

export default function DashboardTestimonialsPage() {
  return (
    <div className="animate-dash-in p-4 sm:p-6">
      <TestimonialsManager />
    </div>
  );
}