import type { MetadataRoute } from "next";
import { products } from "@/lib/site-data";
import { infoPages } from "@/lib/pages-data";

const BASE = "https://www.stonova.design";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/sss"].map((r) => ({
    url: `${BASE}${r}`,
    changeFrequency: "monthly" as const,
    priority: r === "" ? 1 : 0.6,
  }));

  const productRoutes = products.map((p) => ({
    url: `${BASE}/urun/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const infoRoutes = infoPages.map((p) => ({
    url: `${BASE}/sayfa/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  return [...staticRoutes, ...productRoutes, ...infoRoutes];
}
