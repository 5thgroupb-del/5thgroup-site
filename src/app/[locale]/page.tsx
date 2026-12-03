import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { homeContent } from "@/content/home";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { Services } from "@/components/home/Services";
import { About } from "@/components/home/About";
import { ContactSection } from "@/components/contact/ContactSection";

// Full per-page SEO (canonical, hreflang, Open Graph, schema) is added in Phase 7.
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: { absolute: homeContent.meta.title[locale] },
    description: getDictionary(locale).meta.siteDescription,
  };
}

/** Homepage — section order fixed by the specification. Footer comes from the layout. */
export default async function HomePage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} />
      <Process locale={locale} />
      <ProjectsSection locale={locale} />
      <Services locale={locale} />
      <About locale={locale} />
      <ContactSection locale={locale} dict={dict} />
    </>
  );
}
