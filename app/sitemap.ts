import type { MetadataRoute } from "next";
import { siteConfig } from "@/shared/config/site";
import { phases } from "@/modules/roadmap/data";

const LAST_MODIFIED = new Date("2026-12-17");

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteConfig.url}/roadmap`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/fde`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/progress`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const phasePages: MetadataRoute.Sitemap = phases.map((p) => ({
    url: `${siteConfig.url}/phases/${p.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...corePages, ...phasePages];
}
