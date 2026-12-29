import { Suspense } from "react";
import ServicesClient from "@/components/services/ServicesClient";
import ServicesSkeleton from "@/components/services/ServicesSkeleton";

function ServicesFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
          Our Services
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Comprehensive digital solutions tailored to your needs.
        </p>
      </div>
      <ServicesSkeleton />
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<ServicesFallback />}>
      <ServicesClient />
    </Suspense>
  );
}