import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { href, routes } from "@/config/navigation";
import { projectCategories, projects, projectsContent } from "@/content/projects";
import { seo } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { projectCardData } from "@/components/projects/ProjectCard";
import { ProjectFilter } from "@/components/projects/ProjectFilter";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({ locale, path: routes.projects, title: seo.projects.title[locale], description: seo.projects.description[locale] });
}

export default async function ProjectsPage() {
  const locale = await getLocale();
  const t = projectsContent.page;
  // Filter buttons only for categories that actually have projects ("All" is always shown).
  const categories = projectCategories.filter((category) => projects.some((project) => project.category === category.id));

  return (
    <Section spacing="default">
      <SectionHeading level={1} eyebrow={t.eyebrow[locale]} title={t.title[locale]} intro={t.intro[locale]} />
      <ProjectFilter
        items={projects.map((project) => projectCardData(project, locale))}
        categories={categories.map((category) => ({ id: category.id, label: category.title[locale] }))}
        locale={locale}
        contactHref={href(locale, routes.contact)}
        labels={{
          filter: t.filterLabel[locale],
          all: t.all[locale],
          countOne: t.countOne[locale],
          countMany: t.countMany[locale],
          list: t.listLabel[locale],
          visitWebsite: t.visitWebsite[locale],
          newTab: getDictionary(locale).a11y.opensInNewTab,
          emptyTitle: t.emptyTitle[locale],
          emptyText: t.emptyText[locale],
          emptyShowAll: t.emptyShowAll[locale],
          emptyContact: t.emptyContact[locale],
        }}
      />
    </Section>
  );
}
