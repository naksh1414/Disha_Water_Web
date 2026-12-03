import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/nav";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({ url: SITE.url + r, changeFrequency: "monthly", priority: r === "/" ? 1 : 0.7 }));
}
