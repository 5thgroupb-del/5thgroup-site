import type { NextConfig } from "next";
import { projects } from "./src/content/projects";

// Slugs are lowercase letters, digits and hyphens, so they are safe inside a regex.
const projectSlugs = projects.map((project) => project.slug).join("|");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  images: {
    // Serve AVIF first, WebP as fallback.
    formats: ["image/avif", "image/webp"],
    // Allowed `quality` values. Every site image uses 90 (SiteImage default);
    // any other requested value is rounded to the nearest allowed one.
    qualities: [90],
  },

  async rewrites() {
    return {
      // Runs after static files and real routes. Any URL whose first segment is not a
      // supported locale (e.g. /fr, /abc/def) is served by the localized 404 page in
      // the default language (via the [locale]/[...rest] catch-all) with a 404 status.
      afterFiles: [
        // Unknown project slugs → localized 404 with a real 404 status. (With Cache
        // Components a notFound() inside the page streams after a 200 shell, so the
        // check has to happen here, before rendering.) Built from src/content/projects.ts.
        {
          source: `/:locale(he|en)/projects/:slug((?!(?:${projectSlugs})$)[^/]+)/:rest*`,
          destination: "/:locale/page-not-found",
        },
        {
          source: "/:first((?!(?:he|en|_next|api)(?:/|$))[^/]+)/:rest*",
          destination: "/he/page-not-found",
        },
      ],
    };
  },

  async redirects() {
    return [
      // Returning visitors: restore the last language they read
      // (cookie set by the language switcher, src/components/layout/LanguageSwitcher.tsx).
      {
        source: "/",
        has: [{ type: "cookie", key: "NEXT_LOCALE", value: "en" }],
        destination: "/en",
        permanent: false,
      },
      // Approved decision: "/" → "/he" (Hebrew is the default language).
      // Temporary (307) so the default can change later without cached redirects.
      { source: "/", destination: "/he", permanent: false },
    ];
  },
};

export default nextConfig;
