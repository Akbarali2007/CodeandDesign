import { Suspense } from "react";
import ProjectDetailClient from "@/components/portfolio/ProjectDetailClient";
import ProjectDetailSkeleton from "@/components/portfolio/ProjectDetailSkeleton";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com"
).replace(/\/+$/, "");

const apiUrl = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

async function getProject(slug) {
  if (!slug) return null;
  try {
    const res = await fetch(
      `${apiUrl}/projects/slug/${encodeURIComponent(slug)}`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data?.project || data?.data || data || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug ?? "";
  const project = await getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = project.seoTitle || project.title || "Project";
  const description =
    project.seoDescription ||
    project.shortDescription ||
    "Creative design and web development case study.";
  const imageUrl = project?.thumbnail?.url || `${siteUrl}/og-image.jpg`;
  const canonicalPath = `/portfolio/${project.slug || slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: `${siteUrl}${canonicalPath}`,
      title,
      description,
      images: [{ url: imageUrl, alt: project.title || title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

async function ProjectDetailLoader({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug ?? "";
  const project = await getProject(slug);

  const schema = project
    ? {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        description: project.shortDescription || "",
        url: `${siteUrl}/portfolio/${project.slug || slug}`,
        image: project?.thumbnail?.url || undefined,
      }
    : null;

  return (
    <>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      <ProjectDetailClient slug={slug} />
    </>
  );
}

export default function PortfolioDetailPage({ params }) {
  return (
    <Suspense fallback={<ProjectDetailSkeleton />}>
      <ProjectDetailLoader params={params} />
    </Suspense>
  );
}