import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/services`, priority: 0.9 },
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, priority: 0.7 })),
  ];
}
