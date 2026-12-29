"use client";

import { useEffect, useState } from "react";
import { FALLBACK_SERVICES } from "@/data/fallbackdata";
import { servicesApi } from "@/services/api";
import ServicesGrid from "@/components/services/ServicesGrid";
import ServicesSkeleton from "@/components/services/ServicesSkeleton";
import WhyChooseSection from "@/components/services/WhyChooseSection";
import ServicesCtaSection from "@/components/services/ServicesCtaSection";

function unwrapServices(res) {
  const payload = res?.data;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.services)) return payload.services;
  return [];
}

export default function ServicesClient() {
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function loadServices() {
      try {
        const res = await servicesApi.getAll(undefined, {
          signal: controller.signal,
        });
        if (controller.signal.aborted || cancelled) return;

        const list = unwrapServices(res);
        if (list.length > 0) {
          setServices(list);
        }
      } catch {
        // Keep FALLBACK_SERVICES on error or abort
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadServices();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return (
    <div className="hero-enter mx-auto max-w-8xl px-4 py-12 sm:px-15 sm:py-16">
      <div className="hero-item-enter text-center">
        <h1 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
          Our Services
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Comprehensive digital solutions tailored to your needs.
        </p>
      </div>

      {loading ? <ServicesSkeleton /> : <ServicesGrid services={services} />}

      <WhyChooseSection />
      <ServicesCtaSection />
    </div>
  );
}