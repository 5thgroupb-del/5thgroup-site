import type { MetadataRoute } from "next";
import { defaultLocale, localeTag, locales } from "@/i18n/config";
import { routes } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";

/**
 * /sitemap.xml — every page in both languages, with hreflang alternates.
 * No `lastModified`: there are no real modification dates to report.
 * URLs use NEXT_PUBLIC_SITE_URL; until it is set, robots.txt blocks crawling.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    routes.home,
    routes.projects,
    ...projects.map((project) => `${routes.projects}/${project.slug}`),
    routes.packages,
    routes.contact,
    routes.terms,
    routes.privacy,
    routes.accessibility,
  ];
  const url = (locale: string, path: string) => `${siteConfig.url}/${locale}${path}`;

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: url(locale, path),
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [localeTag[l], url(l, path)])),
          "x-default": url(defaultLocale, path),
        },
      },
    })),
  );
}
