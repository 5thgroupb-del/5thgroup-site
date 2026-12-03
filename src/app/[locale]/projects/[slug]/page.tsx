import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { images } from "@/config/images";
import { href, routes } from "@/config/navigation";
import { whatsappUrl } from "@/config/whatsapp";
import { getProject, projects, projectsContent } from "@/content/projects";
import { serviceById } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SiteImage } from "@/components/ui/SiteImage";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import styles from "./page.module.css";

/*
 * Reusable project detail template. Every page is generated from
 * src/content/projects.ts; optional sections render only when their field is
 * filled in. Unknown slugs get a real 404 via the rewrite in next.config.ts.
 */

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  const project = getProject(slug);
  return project
    ? pageMetadata({ locale, path: `${routes.projects}/${slug}`, title: project.name[locale], description: project.summary[locale] })
    : {};
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  const project = getProject(slug);
  if (!project) notFound();

  const dict = getDictionary(locale);
  const t = projectsContent.detail;
  const type = serviceById(project.category).productType[locale];
  const name = project.name[locale];

  // Main column sections, in reading order; empty ones are skipped.
  const story = [
    { id: "about", title: t.about, text: project.description },
    { id: "challenge", title: t.challenge, text: project.challenge },
    { id: "goals", title: t.goals, list: project.goals },
    { id: "solution", title: t.solution, text: project.solution },
  ].filter((section) => section.text || section.list?.length);
  const technologies = project.technologies ?? [];
  const gallery = project.gallery ?? [];

  return (
    <article>
      {/* ---- Intro + main visual -------------------------------------- */}
      <Section spacing="compact">
        <Link href={href(locale, routes.projects)} className={styles.back}>
          <ArrowLeft className="flip-rtl" size={18} strokeWidth={1.75} aria-hidden="true" />
          {t.back[locale]}
        </Link>
        <header className={styles.header}>
          <p className="t-eyebrow">{type}</p>
          <h1 className="t-display">{name}</h1>
          <p className="t-lead">{project.summary[locale]}</p>
        </header>
        <SiteImage
          image={images[project.image]}
          locale={locale}
          ratio="3 / 2"
          sizes="(max-width: 1199px) 100vw, 1200px"
          preload
          className={styles.hero}
        />
      </Section>

      {/* ---- Story + details ----------------------------------------- */}
      <Section spacing="compact">
        <div className={styles.body}>
          <div className={styles.story}>
            {story.map((section) => (
              <section key={section.id} className={styles.block} aria-labelledby={`project-${section.id}`}>
                <h2 id={`project-${section.id}`} className="t-h3">
                  {section.title[locale]}
                </h2>
                {section.text ? <p>{section.text[locale]}</p> : null}
                {section.list?.length ? (
                  <ul role="list" className={styles.goals}>
                    {section.list.map((goal) => (
                      <li key={goal.en}>
                        <Check size={18} strokeWidth={1.75} aria-hidden="true" className={styles.check} />
                        {goal[locale]}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <aside className={styles.aside} aria-label={t.detailsLabel[locale]}>
            <dl className={styles.facts}>
              <div>
                <dt>{t.industry[locale]}</dt>
                <dd>{project.industry[locale]}</dd>
              </div>
              <div>
                <dt>{t.type[locale]}</dt>
                <dd>{type}</dd>
              </div>
            </dl>
            {technologies.length ? (
              <div className={styles.tech}>
                <h2 id="project-technologies" className={styles.techTitle}>
                  {t.technologies[locale]}
                </h2>
                <ul role="list" aria-labelledby="project-technologies" className={styles.tags}>
                  {technologies.map((item) => (
                    <li key={item.en}>{item[locale]}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </Section>

      {/* ---- Gallery (optional) -------------------------------------- */}
      {gallery.length ? (
        <Section spacing="compact" labelledBy="project-gallery">
          <h2 id="project-gallery" className={`t-h3 ${styles.galleryTitle}`}>
            {t.gallery[locale]}
          </h2>
          <ul role="list" className={styles.gallery}>
            {gallery.map((key) => (
              <li key={key}>
                <SiteImage image={images[key]} locale={locale} ratio="4 / 5" sizes="(max-width: 767px) 100vw, 600px" />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* ---- Contact CTA --------------------------------------------- */}
      <Section spacing="compact" labelledBy="project-cta" className={styles.ctaSection}>
        <Card tone="forest" padding="lg" className={styles.cta}>
          <h2 id="project-cta" className="t-h2">
            {t.ctaTitle[locale]}
          </h2>
          <p className="t-lead">{t.ctaText[locale]}</p>
          <div className={styles.ctaButtons}>
            <Button href={href(locale, routes.contact)} onDark arrow fullWidthOnMobile>
              {t.ctaContact[locale]}
            </Button>
            <Button
              href={whatsappUrl(locale, "project", { project: name })}
              external
              variant="secondary"
              onDark
              icon={<WhatsappIcon />}
              ariaLabel={`${t.ctaWhatsapp[locale]} ${dict.a11y.opensInNewTab}`}
              fullWidthOnMobile
            >
              {t.ctaWhatsapp[locale]}
            </Button>
          </div>
        </Card>
      </Section>
    </article>
  );
}
