import type { MetadataRoute } from "next";
import { reader } from "@/lib/keystatic-reader";

const BASE = "https://atlasdigitaltrading.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await reader.collections.posts.all();
  const news = await reader.collections.news.all();
  const newsEntries: MetadataRoute.Sitemap = news.map(({ slug, entry }) => ({
    url: `${BASE}/news/${slug}`,
    lastModified: new Date(entry.publishedDate as string),
    changeFrequency: "yearly",
    priority: 0.8,
  }));
  const postEntries: MetadataRoute.Sitemap = posts.map(({ slug, entry }) => ({
    url: `${BASE}/insights/${slug}`,
    lastModified: new Date(entry.publishedDate as string),
    changeFrequency: "yearly",
    priority: 0.6,
  }));
  return [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/atlasx`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/atlas-desk`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/atlas-tca`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/atlas-infrastructure`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/intelligence`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/pro`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/insights`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/best-execution`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/news`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    ...newsEntries,
    ...postEntries,
  ];
}
