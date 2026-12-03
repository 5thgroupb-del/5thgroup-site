import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { routes } from "@/config/navigation";
import { accessibility } from "@/content/legal";
import { seo } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/legal/LegalDocument";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({ locale, path: routes.accessibility, title: seo.accessibility.title[locale], description: seo.accessibility.description[locale] });
}

export default async function AccessibilityPage() {
  return <LegalDocument doc={accessibility} locale={await getLocale()} />;
}
