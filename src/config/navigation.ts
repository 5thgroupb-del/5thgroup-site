import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Route paths (without the locale prefix) and homepage section anchors.
 * Change a path here and every link updates.
 */
export const routes = {
  home: "",
  projects: "/projects",
  packages: "/packages",
  contact: "/contact",
  terms: "/terms",
  privacy: "/privacy",
  accessibility: "/accessibility",
} as const;

export type RouteKey = keyof typeof routes;

/** Homepage section ids — used both as anchors and as section `id`s. */
export const homeSections = {
  services: "services",
  process: "process",
  projects: "projects",
  about: "about",
  contact: "contact",
} as const;

/** Build a localized URL: href("he", "/projects") → "/he/projects"; href("en", "", "about") → "/en#about" */
export function href(locale: Locale, path: string = "", hash?: string) {
  return `/${locale}${path}${hash ? `#${hash}` : ""}`;
}

export type NavItem = {
  key: keyof Pick<Dictionary["nav"], "home" | "services" | "process" | "projects" | "packages" | "about" | "contact">;
  path: string;
  hash?: string;
};

/**
 * Main navigation (header + mobile menu), in display order.
 * "Contact" is reached through the header CTA button, so it is not repeated here.
 */
export const mainNav: NavItem[] = [
  { key: "home", path: routes.home },
  { key: "services", path: routes.home, hash: homeSections.services },
  { key: "process", path: routes.home, hash: homeSections.process },
  { key: "projects", path: routes.projects },
  { key: "packages", path: routes.packages },
  { key: "about", path: routes.home, hash: homeSections.about },
];

/** Footer navigation column. */
export const footerNav: NavItem[] = [
  { key: "home", path: routes.home },
  { key: "projects", path: routes.projects },
  { key: "packages", path: routes.packages },
  { key: "about", path: routes.home, hash: homeSections.about },
  { key: "contact", path: routes.contact },
];
