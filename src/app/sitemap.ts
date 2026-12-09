import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/services", priority: 0.9 },
    { path: "/why-co-coaching", priority: 0.8 },
    { path: "/pricing", priority: 0.9 },
    { path: "/faq", priority: 0.7 },
    { path: "/get-a-quote", priority: 0.9 },
    { path: "/contact", priority: 0.7 },
  ].map((r) => ({ url: `${SITE_URL}${r.path}`, lastModified: now, changeFrequency: "monthly", priority: r.priority }));
}
