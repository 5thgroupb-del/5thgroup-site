import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { images, type SiteImageAsset } from "@/config/images";
import { projectCategoryById, projectStatusLabels, type Project, type ProjectCategory } from "@/content/projects";
import { SiteImage } from "@/components/ui/SiteImage";
import styles from "./ProjectCard.module.css";

/** Serializable card data, built on the server and passed to client lists. */
export type ProjectCardData = {
  slug: string;
  category: ProjectCategory;
  /** The project's own website (external, opens in a new tab). */
  href: string;
  name: string;
  /** Main category label, e.g. "Landing page". */
  type: string;
  /** Secondary label, e.g. "Live Website". */
  status: string;
  summary: string;
  image: SiteImageAsset | undefined;
};

export function projectCardData(project: Project, locale: Locale): ProjectCardData {
  return {
    slug: project.slug,
    category: project.category,
    href: project.websiteUrl,
    name: project.name[locale],
    type: projectCategoryById(project.category).productType[locale],
    status: projectStatusLabels[project.status][locale],
    summary: project.summary[locale],
    image: images[project.image],
  };
}

type ProjectCardProps = {
  project: ProjectCardData;
  locale: Locale;
  viewLabel: string;
  /** Screen-reader note that the link opens in a new tab. */
  newTabLabel: string;
  /** Keep the page outline logical: h3 under a section h2, h2 directly under the page h1. */
  headingLevel?: 2 | 3;
  sizes: string;
  /** Image frame aspect ratio. */
  ratio?: string;
};

/**
 * Borderless, "floating" project card: image, product type, name, summary.
 * The whole card links to the project's website in a new tab.
 * Used by the homepage carousel and the Projects page grid.
 */
export function ProjectCard({
  project,
  locale,
  viewLabel,
  newTabLabel,
  headingLevel = 3,
  sizes,
  ratio = "4 / 5",
}: ProjectCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <a href={project.href} target="_blank" rel="noopener noreferrer" className={`${styles.card} group-hover`}>
      <SiteImage
        image={project.image}
        locale={locale}
        ratio={ratio}
        sizes={sizes}
        zoomOnHover
        className={styles.image}
      />
      <div className={styles.body}>
        <div className={styles.meta}>
          <p className={styles.type}>{project.type}</p>
          <p className={styles.status}>{project.status}</p>
        </div>
        <Heading className={styles.name}>{project.name}</Heading>
        <p className={styles.summary}>{project.summary}</p>
        <span className={styles.more}>
          {viewLabel}
          <ArrowRight className={`${styles.moreArrow} flip-rtl`} size={16} strokeWidth={1.75} aria-hidden="true" />
          <span className="sr-only">{newTabLabel}</span>
        </span>
      </div>
    </a>
  );
}
