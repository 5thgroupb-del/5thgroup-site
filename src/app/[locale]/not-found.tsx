import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { href, routes } from "@/config/navigation";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/Button";
import styles from "./not-found.module.css";

/** Localized 404, rendered inside the header/footer layout. Next.js adds noindex. */
export default async function NotFound() {
  const locale = await getLocale();
  const t = getDictionary(locale).notFound;

  return (
    <Section spacing="default">
      <SectionHeading level={1} eyebrow="404" title={t.title} intro={t.text} />
      <div className={styles.actions}>
        <Button href={href(locale)} arrow fullWidthOnMobile>
          {t.home}
        </Button>
        <Button href={href(locale, routes.contact)} variant="secondary" fullWidthOnMobile>
          {t.contact}
        </Button>
      </div>
    </Section>
  );
}
