import type { MetadataRoute } from "next";
import { SITE_CONFIG, isSpanishEnabled } from "@/config/site";
import { SERVICE_SLUGS } from "@/content/services";
import { hasPortfolioItems } from "@/content/portfolio";
import { localizePath } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl || "http://localhost:3000";
  const lastModified = new Date();
  const spanishEnabled = isSpanishEnabled();
  const includePortfolio = hasPortfolioItems();

  const paths = [
    "/",
    "/services",
    ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
    ...(includePortfolio ? ["/portfolio"] : []),
    "/about",
    "/contact",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const path of paths) {
    entries.push({
      url: `${baseUrl}${localizePath("en", path)}`,
      lastModified,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path === "/services" ? 0.9 : 0.8,
    });

    if (spanishEnabled) {
      entries.push({
        url: `${baseUrl}${localizePath("es", path)}`,
        lastModified,
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? 0.95 : 0.75,
      });
    }
  }

  return entries;
}
