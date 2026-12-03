import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { images, type SiteImageAsset } from "@/config/images";
import { href, routes } from "@/config/navigation";
import type { Project } from "@/content/projects";
import { serviceById, type ServiceId } from "@/content/services";
import { SiteImage } from "@/components/ui/SiteImage";
import styles from "./ProjectCard.module.css";

/** Serializable card data, built on the server and passed to client lists. */
export type ProjectCardData = {
  slug: string;
  category: ServiceId;
  href: string;
  name: string;
  /** Product type label, e.g. "Landing page". */
  type: string;
  summary: string;
  image: SiteImageAsset | undefined;
};

export function projectCardData(project: Project, locale: Locale): ProjectCardData {
  return {
    slug: project.slug,
    category: project.category,
    href: href(locale, `${routes.projects}/${project.slug}`),
    name: project.name[locale],
    type: serviceById(project.category).productType[locale],
    summary: project.summary[locale],
    image: images[project.image],
  };
}

type ProjectCardProps = {
  project: ProjectCardData;
  locale: Locale;
  viewLabel: string;
  /** Keep the page outline logical: h3 under a section h2, h2 directly under the page h1. */
  headingLevel?: 2 | 3;
  sizes: string;
};

/**
 * Borderless, "floating" project card: image, product type, name, summary.
 * Used by the homepage carousel and the Projects page grid.
 */
export function ProjectCard({ project, locale, viewLabel, headingLevel = 3, sizes }: ProjectCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link href={project.href} className={`${styles.card} group-hover`}>
      <SiteImage image={project.image} locale={locale} ratio="4 / 5" sizes={sizes} zoomOnHover className={styles.image} />
      <div className={styles.body}>
        <p className={styles.type}>{project.type}</p>
        <Heading className={styles.name}>{project.name}</Heading>
        <p className={styles.summary}>{project.summary}</p>
        <span className={styles.more}>
          {viewLabel}
          <ArrowRight className={`${styles.moreArrow} flip-rtl`} size={16} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
