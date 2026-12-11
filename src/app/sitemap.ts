import type { MetadataRoute } from "next";
import { BRAND } from "@/data/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/platform",
    "/technology",
    "/autonomous-defense",
    "/solutions",
    "/integrations",
    "/trust",
    "/resources",
    "/about",
    "/contact",
    "/request-demo",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${BRAND.siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
