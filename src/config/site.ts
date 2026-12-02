/**
 * Site-level technical settings.
 *
 * PRODUCTION DOMAIN: not confirmed yet. Set `NEXT_PUBLIC_SITE_URL` in the
 * environment (e.g. in Vercel project settings) once the domain is known.
 * Do not hard-code a guessed domain here.
 */
export const siteConfig = {
  name: "5THGROUP",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  /** True until NEXT_PUBLIC_SITE_URL is set — used later to keep SEO tags honest. */
  isDomainPlaceholder: !process.env.NEXT_PUBLIC_SITE_URL,
} as const;
