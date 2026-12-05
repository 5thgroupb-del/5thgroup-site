import { Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { images } from "@/config/images";
import { homeSections, href, routes } from "@/config/navigation";
import { homeContent } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SiteImage } from "@/components/ui/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./About.module.css";

/** The site's only About content (target of every "About" link). */
export function About({ locale }: { locale: Locale }) {
  const t = homeContent.about;

  return (
    <Section id={homeSections.about} tone="sand" labelledBy="about-title" className={styles.ambient}>
      <div className={`grid-12 ${styles.layout}`}>
        <Reveal variant="fade" className={styles.media}>
          <SiteImage
            image={images.about}
            locale={locale}
            ratio="5 / 4"
            sizes="(max-width: 767px) 100vw, (max-width: 1199px) 40vw, 600px"
            className={styles.image}
          />
        </Reveal>

        <div className={styles.copy}>
          <Reveal>
            <SectionHeading id="about-title" eyebrow={t.eyebrow[locale]} title={t.title[locale]} className={styles.heading} />
          </Reveal>
          {t.paragraphs.map((paragraph) => (
            <p key={paragraph.en} className={styles.paragraph}>
              {paragraph[locale]}
            </p>
          ))}
          <ul role="list" className={styles.points}>
            {t.points.map((point) => (
              <li key={point.en}>
                <Check size={18} strokeWidth={1.75} aria-hidden="true" className={styles.check} />
                {point[locale]}
              </li>
            ))}
          </ul>
          <Button href={href(locale, routes.packages)} variant="secondary" arrow fullWidthOnMobile>
            {t.cta[locale]}
          </Button>
        </div>
      </div>
    </Section>
  );
}
