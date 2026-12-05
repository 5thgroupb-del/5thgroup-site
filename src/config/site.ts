/**
 * Site-level technical settings.
 *
 * PRODUCTION DOMAIN: https://5thgroup.co.il (confirmed). It is the base of
 * every canonical URL, hreflang alternate, sitemap entry, Open Graph URL and
 * structured-data URL. `NEXT_PUBLIC_SITE_URL` may override it (e.g. for a
 * test build); leave it unset in production.
 */
const PRODUCTION_URL = "https://5thgroup.co.il";

export const siteConfig = {
  name: "5THGROUP",
  url: (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_URL).replace(/\/$/, ""),
} as const;
