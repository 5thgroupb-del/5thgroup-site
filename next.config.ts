import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Off for Cloudflare Workers: the OpenNext adapter does not fully support
  // Cache Components yet (pages hung in the Workers runtime). partialPrefetching
  // requires cacheComponents, so it is off too.
  cacheComponents: false,
  partialPrefetching: false,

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
