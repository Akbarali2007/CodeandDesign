export default async function sitemap() {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com"
  ).replace(/\/+$/, "");

  const apiUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
  ).replace(/\/+$/, "");

  const now = new Date();

  const staticRoutes = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  let projectRoutes = [];
  try {
    const res = await fetch(`${apiUrl}/projects?limit=100`, {
      next: { revalidate: 300 },
    });

    if (res.ok) {
      const data = await res.json();
      const projects = Array.isArray(data?.projects)
        ? data.projects
        : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data)
            ? data
            : [];

      const seenSlugs = new Set();
      projectRoutes = projects
        .filter((p) => {
          const slug = String(p?.slug || "").trim();
          if (!slug || seenSlugs.has(slug)) return false;
          seenSlugs.add(slug);
          return true;
        })
        .map((project) => ({
          url: `${baseUrl}/portfolio/${project.slug}`,
          lastModified: project.updatedAt
            ? new Date(project.updatedAt)
            : project.createdAt
              ? new Date(project.createdAt)
              : now,
          changeFrequency: "monthly",
          priority: 0.8,
        }));
    }
  } catch {
    // Fallback to static routes if API is unreachable
  }

  return [...staticRoutes, ...projectRoutes];
}