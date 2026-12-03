import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { routes } from "@/config/navigation";
import { terms } from "@/content/legal";
import { seo } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/legal/LegalDocument";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({ locale, path: routes.terms, title: seo.terms.title[locale], description: seo.terms.description[locale] });
}

export default async function TermsPage() {
  return <LegalDocument doc={terms} locale={await getLocale()} />;
}
