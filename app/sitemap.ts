import type { MetadataRoute } from "next";
import { siteConfig } from "@/shared/config/site";
import { phases } from "@/modules/roadmap/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/roadmap", "/fde", "/progress"].map((p) => ({ url: `${siteConfig.url}${p}` }));
  const phasePages = phases.map((p) => ({ url: `${siteConfig.url}/phases/${p.slug}` }));
  return [...pages, ...phasePages];
}
