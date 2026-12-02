import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { SiteImageAsset } from "@/config/images";
import styles from "./SiteImage.module.css";

type SiteImageProps = {
  image: SiteImageAsset | undefined | null;
  locale: Locale;
  /** CSS aspect-ratio of the frame, e.g. "4 / 3". Prevents layout shift. */
  ratio?: string;
  /** Responsive `sizes` hint — keep accurate so the right file size is served. */
  sizes?: string;
  /** Above-the-fold images only (hero). Everything else lazy-loads. */
  preload?: boolean;
  /** Gentle zoom on hover of the closest `.group-hover` ancestor / self. */
  zoomOnHover?: boolean;
  /** Use when the image is purely decorative (alt=""). */
  decorative?: boolean;
  rounded?: boolean;
  className?: string;
};

/**
 * Optimized image in a fixed-ratio frame (AVIF/WebP via next/image, lazy by default).
 * Missing image → neutral placeholder block instead of a broken image.
 */
export function SiteImage({
  image,
  locale,
  ratio = "4 / 3",
  sizes = "(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 600px",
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
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        className={styles.img}
      />
    </div>
  );
}
