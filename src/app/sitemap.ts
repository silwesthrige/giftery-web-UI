import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

const pages = [
  { path: "", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/products", priority: 0.9 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy-policy", priority: 0.5 },
  { path: "/terms", priority: 0.4 },
  { path: "/delivery-returns", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-15");
  return pages.map((p) => ({
    url: `${site.url}${p.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
