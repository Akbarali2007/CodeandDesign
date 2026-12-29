export const instant = false;

import { Suspense } from "react";
import ProjectsDashboardClient from "@/components/dashboard/projects/ProjectsDashboardClient";

export default function DashboardProjectsPage() {
  return (
    <Suspense fallback={null}>
      <ProjectsDashboardClient />
    </Suspense>
  );
}