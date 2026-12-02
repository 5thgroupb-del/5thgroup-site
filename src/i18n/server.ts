import { notFound } from "next/navigation";
import { locale as localeParam } from "next/root-params";
import { isLocale, type Locale } from "./config";

/**
 * Current locale for Server Components, read from the `[locale]` root segment.
 * Unknown locales (e.g. /fr) trigger the not-found UI.
 *
 * With Cache Components `dynamicParams` is unavailable, and layouts and pages
 * render in parallel — so every page/layout must resolve the locale through
 * this helper rather than trusting the raw param.
 */
export async function getLocale(): Promise<Locale> {
  const value = await localeParam();
  if (!isLocale(value)) notFound();
  return value;
}
