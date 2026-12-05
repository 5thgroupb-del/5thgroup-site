import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** /robots.txt — every page and asset may be crawled; only the form endpoint is excluded. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
