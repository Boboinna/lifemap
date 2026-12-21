import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteConfig.publicPaths.map((p) => ({ url: `${siteConfig.url}${p === "/" ? "" : p}`, lastModified: new Date() }));
}
