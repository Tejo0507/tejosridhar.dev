import type { MetadataRoute } from "next";
import { description } from "@/content/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tejo Sridhar | AI/ML Engineer",
    short_name: "Tejo Sridhar",
    description,
    start_url: "/",
    display: "browser",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
