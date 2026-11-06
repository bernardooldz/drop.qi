import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // A API do cron não é conteúdo.
      disallow: ["/api/"],
    },
    sitemap: new URL("/sitemap.xml", siteUrl()).toString(),
  };
}
