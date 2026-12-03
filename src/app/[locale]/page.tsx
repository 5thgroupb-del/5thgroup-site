import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { seo } from "@/content/seo";
import { homeJsonLd, pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { Services } from "@/components/home/Services";
import { About } from "@/components/home/About";
import { ContactSection } from "@/components/contact/ContactSection";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    locale,
    path: "",
    title: seo.home.title[locale],
    description: seo.home.description[locale],
    absoluteTitle: true,
  });
}

/** Homepage — section order fixed by the specification. Footer comes from the layout. */
export default async function HomePage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeJsonLd(locale, seo.home.description[locale]) }} />
      <Hero locale={locale} />
      <Process locale={locale} />
      <ProjectsSection locale={locale} />
      <Services locale={locale} />
      <About locale={locale} />
      <ContactSection locale={locale} dict={dict} />
    </>
  );
}
