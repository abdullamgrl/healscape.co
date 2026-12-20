import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/*
 * Crawling stays allowed even before launch: search engines must be able to read a page
 * to see its "noindex" tag (set in layout.tsx until SITE_INDEXABLE=true).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
