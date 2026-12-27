import type { MetadataRoute } from "next";
import { SITE, allArtworks } from "@/data/artworks";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || SITE.defaultSiteUrl).replace(/\/$/, "");
  const staticRoutes = ["", "/painting", "/digital", "/about", "/order", "/work"].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const artworkRoutes = allArtworks.map((work) => ({
    url: `${base}/artwork/${encodeURIComponent(work.slug)}`,
    changeFrequency: "monthly" as const,
    priority: work.type === "painting" ? 0.9 : 0.7,
  }));

  return [...staticRoutes, ...artworkRoutes];
}
