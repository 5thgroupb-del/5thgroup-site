import type { Metadata } from "next";
import { getLocale } from "@/i18n/server";
import { routes } from "@/config/navigation";
import { privacy } from "@/content/legal";
import { seo } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { LegalDocument } from "@/components/legal/LegalDocument";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({ locale, path: routes.privacy, title: seo.privacy.title[locale], description: seo.privacy.description[locale] });
}

export default async function PrivacyPage() {
  return <LegalDocument doc={privacy} locale={await getLocale()} />;
}
