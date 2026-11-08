import type { MetadataRoute } from "next";
import { site } from "./data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: "2026-11-08",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
