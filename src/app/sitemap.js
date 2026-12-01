import { getPublishedProjects } from "@/lib/data";

/**
 * Next.js App Router sitemap.
 * Generates XML sitemap entries for all static pages + published project slugs.
 * Automatically picked up at /sitemap.xml
 */
export default function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://prashantjatav.vercel.app";

  const staticRoutes = [
    { url: baseUrl, priority: 1.0, changeFrequency: "weekly" },
    { url: `${baseUrl}/projects`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${baseUrl}/about`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${baseUrl}/skills`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${baseUrl}/experience`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${baseUrl}/contact`, priority: 0.6, changeFrequency: "yearly" },
  ];

  const projects = getPublishedProjects();
  const projectRoutes = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: p.year ? new Date(`${p.year}-01-01`) : undefined,
  }));

  return [...staticRoutes, ...projectRoutes];
}
