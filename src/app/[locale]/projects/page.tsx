import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { href, routes } from "@/config/navigation";
import { projects, projectsContent } from "@/content/projects";
import { seo } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/content/services";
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

  return (
    <Section spacing="default">
      <SectionHeading level={1} eyebrow={t.eyebrow[locale]} title={t.title[locale]} intro={t.intro[locale]} />
      <ProjectFilter
        items={projects.map((project) => projectCardData(project, locale))}
        categories={services.map((service) => ({ id: service.id, label: service.title[locale] }))}
        locale={locale}
        contactHref={href(locale, routes.contact)}
        labels={{
          filter: t.filterLabel[locale],
          all: t.all[locale],
          countOne: t.countOne[locale],
          countMany: t.countMany[locale],
          list: t.listLabel[locale],
          viewProject: t.viewProject[locale],
          emptyTitle: t.emptyTitle[locale],
          emptyText: t.emptyText[locale],
          emptyShowAll: t.emptyShowAll[locale],
          emptyContact: t.emptyContact[locale],
        }}
      />
    </Section>
  );
}
