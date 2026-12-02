import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  images: {
    // Serve AVIF first, WebP as fallback.
    formats: ["image/avif", "image/webp"],
  },

  async redirects() {
    return [
      // Approved decision: "/" → "/he" (Hebrew is the default language).
      // Temporary (307) so the default can change later without cached redirects.
      { source: "/", destination: "/he", permanent: false },
    ];
  },
};

export default nextConfig;
