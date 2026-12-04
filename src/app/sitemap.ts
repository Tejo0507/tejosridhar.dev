import type { MetadataRoute } from "next";
import { site } from "@/content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [`${site}/opengraph-image`, `${site}/about/tejo.webp`],
    },
  ];
}
