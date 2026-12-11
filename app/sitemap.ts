import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/doctors", "/services", ...services.map((s) => `/services/${s.slug}`), "/results", "/prices", "/book", "/privacy", "/terms"];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
