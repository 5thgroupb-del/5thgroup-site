// TEMPORARY placeholder route — the real project detail template is built in Phase 4.
// It exists now so the homepage carousel links resolve instead of returning 404.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { getProject, projects } from "@/content/projects";
import { ComingSoon } from "@/components/layout/ComingSoon";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  const project = getProject(slug);
  return { title: project?.name[locale], robots: { index: false, follow: true } };
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  const project = getProject(slug);
  if (!project) notFound();
  return <ComingSoon locale={locale} dict={getDictionary(locale)} title={project.name[locale]} />;
}
