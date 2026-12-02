import type { Locale } from "@/i18n/config";
import { images } from "@/config/images";
import { href, routes } from "@/config/navigation";
import { homeContent } from "@/content/home";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SiteImage } from "@/components/ui/SiteImage";
import styles from "./Hero.module.css";

/**
 * Homepage hero: background photo with the copy over its quiet side,
 * two CTAs, and four feature cards near the bottom (1 & 3 / 2 & 4 shades).
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = homeContent.hero;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.frame}>
        <SiteImage
          image={images.hero}
          locale={locale}
          ratio="auto"
          sizes="100vw"
          preload
          decorative
          rounded={false}
          className={styles.media}
        />
        <div className={styles.wash} aria-hidden="true" />

        <Container className={styles.content}>
          <div className={styles.copy}>
            <p className={`t-eyebrow ${styles.eyebrow}`} lang="en" dir="ltr">
              {t.eyebrow[locale]}
            </p>
            <h1 id="hero-title" className={`t-display ${styles.title}`}>
              {t.title[locale]}
            </h1>
            <p className={`t-lead ${styles.text}`}>{t.text[locale]}</p>
            <div className={styles.actions}>
              <Button href={href(locale, routes.contact)} arrow fullWidthOnMobile>
                {t.primaryCta[locale]}
              </Button>
              <Button href={href(locale, routes.projects)} variant="secondary" fullWidthOnMobile className={styles.secondary}>
                {t.secondaryCta[locale]}
              </Button>
            </div>
          </div>

          <ul role="list" className={styles.features} aria-label={t.featuresLabel[locale]}>
            {t.features.map(({ icon: Icon, title, text }, index) => (
              <li key={title.en} className={styles.feature} data-shade={index % 2 === 0 ? "light" : "dark"}>
                <Icon className={styles.featureIcon} size={22} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className={styles.featureTitle}>{title[locale]}</p>
                  <p className={styles.featureText}>{text[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
