import type { Metadata } from "next";
import { localeTag, locales, defaultLocale, type Locale } from "@/i18n/config";
import { brandLogo } from "@/config/brand";
import { business } from "@/config/business";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";

/**
 * Builds a page's metadata: title, description, canonical URL, hreflang
 * alternates (+ x-default → Hebrew), Open Graph and Twitter card.
 * Relative URLs resolve against `metadataBase` (NEXT_PUBLIC_SITE_URL), set in
 * the [locale] layout. Page texts live in src/content/seo.ts.
 */
type PageMetadataInput = {
  locale: Locale;
  /** Path without the locale prefix, e.g. "" or "/projects". */
  path: string;
  title: string;
  description: string;
  /** Use the title as is (homepage) instead of "<title> | 5THGROUP". */
  absoluteTitle?: boolean;
};

const ogLocale: Record<Locale, string> = { he: "he_IL", en: "en" };

export function pageMetadata({ locale, path, title, description, absoluteTitle = false }: PageMetadataInput): Metadata {
  const url = `/${locale}${path}`;
  const og = images.ogDefault;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeTag[l], `/${l}${path}`])),
        "x-default": `/${defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: absoluteTitle ? title : `${title} | ${siteConfig.name}`,
      description,
      url,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: og.src ? [{ url: og.src, width: og.width, height: og.height, alt: og.alt[locale] }] : undefined,
    },
    twitter: { card: "summary_large_image" },
  };
}

/**
 * Schema.org data for the homepage: the organization and the website.
 * Phone, email, logo and social profiles are included only once they are real
 * (business.isPlaceholder false / brandLogo.src set / non-empty links), so
 * placeholders never reach search engines as facts.
 */
export function homeJsonLd(locale: Locale, description: string) {
  const sameAs = Object.values(business.social).filter(Boolean);
  const organization = {
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: business.name,
    url: `${siteConfig.url}/${locale}`,
    description,
    ...(brandLogo.src ? { logo: `${siteConfig.url}${brandLogo.src}` } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(!business.isPlaceholder
      ? { contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: business.phoneE164, email: business.email, availableLanguage: ["Hebrew", "English"] } }
      : {}),
  };
  const website = {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: business.name,
    url: `${siteConfig.url}/${locale}`,
    inLanguage: localeTag[locale],
    publisher: { "@id": organization["@id"] },
  };
  // "<" escaped so the JSON cannot close the <script> element.
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": [organization, website] });
  return json.replace(/</g, String.raw`\u003c`);
}
