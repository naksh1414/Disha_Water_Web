import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { getProducts, getSolutions } from "@/lib/content/store";
import { slug } from "@/lib/content/slug";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [solutions, products] = await Promise.all([getSolutions(), getProducts()]);
  const detail = [...solutions.map((s) => `/solutions/${slug(s.title)}`), ...products.map((p) => `/products/${slug(p.category)}`)];
  return [...ROUTES, "/privacy-policy", "/terms-and-conditions", ...detail].map((r) => ({ url: SITE.url + r, changeFrequency: "monthly", priority: r === "/" ? 1 : detail.includes(r) ? 0.8 : 0.7 }));
}
