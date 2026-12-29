import Link from "next/link";
import { SERVICES_CTA } from "@/data/servicesContent";

export default function ServicesCtaSection({ content = SERVICES_CTA }) {
  return (
    <section className="about-para-enter relative mt-16 overflow-hidden rounded-2xl border border-white/10 bg-[#0C141F] px-6 py-10 text-center">
      <div aria-hidden="true" className="cta-grid-drift" />

      <div className="relative z-10">
        <h2 className="font-heading text-2xl font-bold text-white">
          {content.heading}
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-xs text-slate-300 sm:text-sm">
          {content.description}
        </p>
        <Link
          href={content.ctaHref}
          className="show-more-pulse mt-5 inline-block rounded-lg bg-[#0F766E] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0D9488]"
        >
          {content.ctaLabel}
        </Link>
      </div>
    </section>
  );
}