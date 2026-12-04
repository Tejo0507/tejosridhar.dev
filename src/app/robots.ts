import type { MetadataRoute } from "next";
import { site } from "@/content/seo";

// Search engines and AI answer engines are welcome; the JSON API is not for crawling.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${site}/sitemap.xml`,
    host: site,
  };
}
