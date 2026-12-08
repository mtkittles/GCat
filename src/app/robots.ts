import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  /* Googlebot-Image pomija pliki logo (przezroczyste — w Grafice Google biała część znika); zostają podglądy stron i rysunki. */
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/szukaj", "/keystatic", "/api/"] },
      { userAgent: "Googlebot-Image", disallow: ["/brand/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml` };
}
