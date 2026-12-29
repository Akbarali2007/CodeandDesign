export default function robots() {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com"
  ).replace(/\/+$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/dashboard/", "/login"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}