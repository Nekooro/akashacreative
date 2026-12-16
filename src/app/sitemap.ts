import type { MetadataRoute } from "next";
import { site } from "@/data/static/site";
import { worksRepository } from "@/lib/repositories/works.repo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const works = await worksRepository.list();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/what-we-do`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/works`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const workRoutes: MetadataRoute.Sitemap = works.map((work) => ({
    url: `${site.url}/works/${work.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...workRoutes];
}
