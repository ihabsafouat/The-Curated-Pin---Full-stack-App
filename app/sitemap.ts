import type { MetadataRoute } from "next";
import { articles, categoryInfo } from "./content";
import { absoluteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["/", "/case-studies", "/editorial-policy", "/contact", "/privacy", "/terms"];
  return [
    ...staticRoutes.map((route) => ({ url: absoluteUrl(route), lastModified: now, changeFrequency: route === "/" ? "weekly" as const : "monthly" as const, priority: route === "/" ? 1 : 0.6 })),
    ...Object.keys(categoryInfo).map((slug) => ({ url: absoluteUrl(`/category/${slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...articles.map((article) => ({ url: absoluteUrl(`/article/${article.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.75 })),
  ];
}
