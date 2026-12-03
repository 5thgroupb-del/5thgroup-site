/**
 * Locale configuration — the single source of truth for supported languages.
 * Routes are `/he/...` and `/en/...`; `/` redirects to `/he` (see next.config.ts).
 * Interface strings live in ./dictionaries; page content in src/content/.
 */
export const locales = ["he", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "he";

export const localeDirection: Record<Locale, "rtl" | "ltr"> = {
  he: "rtl",
  en: "ltr",
};

/** BCP 47 tags used for `hreflang` / Open Graph locale. */
export const localeTag: Record<Locale, string> = {
  he: "he-IL",
  en: "en",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** A string available in every supported language. Used across all content files. */
export type Localized<T = string> = Record<Locale, T>;
