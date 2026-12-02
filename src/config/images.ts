import type { Localized } from "@/i18n/config";

/**
 * ============================================================================
 *  IMAGE REGISTRY — every site image is declared here
 * ============================================================================
 *  Components reference images by key (e.g. `images.hero`), never by path.
 *  To replace an image: drop the new file in /public/images/ and update
 *  `src`, `width`, `height` and `alt` below. Nothing else needs to change.
 *
 *  `demo: true` marks a TEMPORARY stock image that must be replaced or
 *  re-confirmed before publication. Source and license are recorded in
 *  `credit` and summarised in docs/IMAGE_CREDITS.md.
 *
 *  Phase 1 status: the registry structure is in place, but no stock images
 *  have been selected yet. They are added in Phases 3–4 as each section
 *  is built. Until then, <SiteImage> renders a neutral placeholder.
 * ============================================================================
 */

export type ImageCredit = {
  author: string;
  /** Page where the image was obtained. */
  sourceUrl: string;
  license: "Unsplash License" | "Pexels License" | "Own work" | string;
};

export type SiteImageAsset = {
  /** Path under /public, e.g. "/images/hero/studio.webp". `null` = not supplied yet. */
  src: string | null;
  width: number;
  height: number;
  alt: Localized;
  demo: boolean;
  credit?: ImageCredit;
};

export const images = {
  // Populated in Phase 3 (homepage) and Phase 4 (projects).
} satisfies Record<string, SiteImageAsset>;

export type ImageKey = keyof typeof images;
