import type { MetadataRoute } from "next";
import { site } from "@/lib/data";
import { workParams } from "@/lib/work";

// Home plus one entry per case study. lastModified is omitted so the build stays deterministic.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...workParams().map(({ slug }) => ({ url: `${site.url}/work/${slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
