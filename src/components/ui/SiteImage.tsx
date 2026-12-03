import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { SiteImageAsset } from "@/config/images";
import styles from "./SiteImage.module.css";

type SiteImageProps = {
  image: SiteImageAsset | undefined | null;
  locale: Locale;
  /** CSS aspect-ratio of the frame, e.g. "4 / 3" ("auto" = the frame is sized by CSS). Prevents layout shift. */
  ratio?: string;
  /**
   * How the picture fills the frame. "cover" (default) fills it and crops the
   * overflow; "contain" shows the whole picture inside it (letterboxed).
   */
  fit?: "cover" | "contain";
  /** Responsive `sizes` hint — keep it matching the frame's real width so the right file is served. */
  sizes?: string;
  /** Image quality; must be listed in `images.qualities` (next.config.ts). */
  quality?: number;
  /** Above-the-fold images only (hero): preloaded with high priority. Everything else lazy-loads. */
  preload?: boolean;
  /** Gentle zoom on hover of the closest `.group-hover` ancestor / self. */
  zoomOnHover?: boolean;
  /** Use when the image is purely decorative (alt=""). */
  decorative?: boolean;
  rounded?: boolean;
  className?: string;
};

/**
 * Optimized image in a fixed-ratio frame (AVIF/WebP via next/image).
 *
 * Any source file works, whatever its size or orientation: the frame's shape
 * comes from `ratio` (or the component's CSS), the picture is fitted to it with
 * `object-fit`, and next/image serves a resized copy that matches `sizes`.
 * So replacing an image only means changing its path in src/config/images.ts.
 * Missing image → neutral placeholder block instead of a broken image.
 */
export function SiteImage({
  image,
  locale,
  ratio = "4 / 3",
  fit = "cover",
  sizes = "(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 600px",
  quality = 90,
  preload = false,
  zoomOnHover = false,
  decorative = false,
  rounded = true,
  className,
}: SiteImageProps) {
  const classes = [styles.frame, rounded && styles.rounded, zoomOnHover && styles.zoom, className]
    .filter(Boolean)
    .join(" ");

  if (!image?.src) {
    return (
      <div
        className={`${classes} ${styles.placeholder}`}
        style={{ aspectRatio: ratio }}
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : image?.alt[locale]}
        aria-hidden={decorative || undefined}
      >
        <ImageOff size={28} strokeWidth={1.25} aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={classes} style={{ aspectRatio: ratio }}>
      <Image
        src={image.src}
        alt={decorative ? "" : image.alt[locale]}
        fill
        sizes={sizes}
        quality={quality}
        // `preload` already makes the image eager; the others lazy-load.
        preload={preload}
        loading={preload ? undefined : "lazy"}
        fetchPriority={preload ? "high" : undefined}
        className={`${styles.img} ${fit === "contain" ? styles.contain : ""}`}
      />
    </div>
  );
}
