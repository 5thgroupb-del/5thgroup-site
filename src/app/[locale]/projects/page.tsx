// TEMPORARY placeholder route — real page built in a later phase.
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { ComingSoon } from "@/components/layout/ComingSoon";

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary(await getLocale());
  return { title: dict.pages.projects, robots: { index: false, follow: true } };
}

export default async function Page() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  return <ComingSoon locale={locale} dict={dict} title={dict.pages.projects} />;
}
