import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * /robots.txt. While the production domain is not confirmed
 * (NEXT_PUBLIC_SITE_URL unset), all crawling is blocked, matching the
 * site-wide `noindex` set in the [locale] layout.
 */
export default function robots(): MetadataRoute.Robots {
  if (siteConfig.isDomainPlaceholder) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
