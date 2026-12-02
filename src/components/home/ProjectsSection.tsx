import type { Locale } from "@/i18n/config";
import { images } from "@/config/images";
import { homeSections, href, routes } from "@/config/navigation";
import { homeContent } from "@/content/home";
import { projects } from "@/content/projects";
import { serviceById } from "@/content/services";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCarousel, type CarouselProject } from "./ProjectCarousel";
import styles from "./ProjectsSection.module.css";

/** How many projects the homepage shows (spec: 10 random, or all if fewer). */
const HOMEPAGE_PROJECT_COUNT = 10;

export function ProjectsSection({ locale }: { locale: Locale }) {
  const t = homeContent.projects;

  const items: CarouselProject[] = projects.map((project) => ({
    slug: project.slug,
    href: href(locale, `${routes.projects}/${project.slug}`),
    name: project.name[locale],
    type: serviceById(project.category).productType[locale],
    summary: project.summary[locale],
    image: images[project.image],
  }));

  return (
    <section id={homeSections.projects} aria-labelledby="projects-title" className={styles.section}>
      <Container>
        <Reveal>
          <SectionHeading id="projects-title" eyebrow={t.eyebrow[locale]} title={t.title[locale]} intro={t.intro[locale]} />
        </Reveal>
      </Container>

      <ProjectCarousel
        items={items}
        count={HOMEPAGE_PROJECT_COUNT}
        locale={locale}
        labels={{
          region: t.carouselLabel[locale],
          previous: t.previous[locale],
          next: t.next[locale],
          viewProject: t.viewProject[locale],
        }}
      />

      <Container className={styles.footer}>
        <Button href={href(locale, routes.projects)} variant="secondary" arrow fullWidthOnMobile>
          {t.allProjects[locale]}
        </Button>
      </Container>
    </section>
  );
}
