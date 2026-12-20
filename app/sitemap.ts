import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// O Cofre fica de fora: o conteúdo existe só no navegador de cada pessoa.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();

  return [
    { url: new URL("/", base).toString(), lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: new URL("/landingpage", base).toString(), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: new URL("/calendario", base).toString(), lastModified: now, changeFrequency: "daily", priority: 0.6 },
  ];
}
