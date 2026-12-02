import Image from "next/image";
import Link from "next/link";
import { brandLogo } from "@/config/brand";
import styles from "./Logo.module.css";

type LogoProps = {
  /** Destination — the localized homepage, e.g. "/he". */
  href: string;
  /** Light version for dark backgrounds (footer). */
  onDark?: boolean;
  /** Accessible link label, e.g. "5THGROUP — home page". */
  label: string;
  className?: string;
};

/**
 * Brand logo, always linking to the homepage.
 * Logo file is configured in src/config/brand.ts. While no file is set,
 * a typographic placeholder wordmark is rendered.
 */
export function Logo({ href, onDark = false, label, className }: LogoProps) {
  const src = onDark ? (brandLogo.srcOnDark ?? brandLogo.src) : brandLogo.src;

  return (
    <Link
      href={href}
      aria-label={label}
      className={[styles.logo, onDark && styles.onDark, className].filter(Boolean).join(" ")}
    >
      {src ? (
        <Image src={src} alt="" width={brandLogo.width} height={brandLogo.height} priority />
      ) : (
        // PLACEHOLDER wordmark — replaced automatically once brandLogo.src is set.
        <span className={styles.wordmark} aria-hidden="true" dir="ltr">
          <span className={styles.numeral}>5</span>
          <span>TH</span>
          <span className={styles.group}>GROUP</span>
        </span>
      )}
    </Link>
  );
}
