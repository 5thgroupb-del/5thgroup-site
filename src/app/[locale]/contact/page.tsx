import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { homeContent } from "@/content/home";
import { ContactSection } from "@/components/contact/ContactSection";

/*
 * Contact page: the same contact details and shared form as the homepage
 * Contact section, with the heading as the page's h1.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: getDictionary(locale).pages.contact,
    description: homeContent.contact.pageDescription[locale],
  };
}

export default async function ContactPage() {
  const locale = await getLocale();
  return <ContactSection locale={locale} dict={getDictionary(locale)} level={1} />;
}
