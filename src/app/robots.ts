import type { MetadataRoute } from "next";
import { BRAND } from "@/data/site-content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${BRAND.siteUrl}/sitemap.xml`,
  };
}
