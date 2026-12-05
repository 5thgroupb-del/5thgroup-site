"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type MouseEvent } from "react";
import { Globe } from "lucide-react";
import { locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import styles from "./LanguageSwitcher.module.css";

/** Cookie read by the "/" redirect in next.config.ts to restore the last language. */
const LOCALE_COOKIE = "NEXT_LOCALE";

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

type Props = {
  locale: Locale;
  labels: Dictionary["language"];
  /** Label of the other language (its own `short` value), e.g. "EN" on Hebrew pages. */
  otherShort: string;
  className?: string;
};

/**
 * Switches to the same page in the other language (/he/projects ↔ /en/projects),
 * keeping any #section anchor, and remembers the choice in a cookie.
 * Prefetch is off: the switch is rarely clicked, and prefetching the other
 * language added background work during every page load.
 */
export function LanguageSwitcher({ locale, labels, otherShort, className }: Props) {
  const pathname = usePathname() ?? `/${locale}`;
  const router = useRouter();
  const other = locales.find((l) => l !== locale) ?? locale;
  const target = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${other}`);

  // Remember whichever language the visitor is currently reading.
  useEffect(() => rememberLocale(locale), [locale]);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    rememberLocale(other);
    const hash = window.location.hash;
    if (hash) {
      event.preventDefault();
      router.push(`${target}${hash}`);
    }
  }

  return (
    <Link
      href={target}
      prefetch={false}
      hrefLang={other}
      lang={other}
      onClick={handleClick}
      aria-label={labels.switchTo}
      className={[styles.switcher, className].filter(Boolean).join(" ")}
    >
      <Globe size={17} strokeWidth={1.5} aria-hidden="true" />
      <span>{otherShort}</span>
    </Link>
  );
}
