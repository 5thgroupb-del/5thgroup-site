import type { Locale } from "@/i18n/config";
import { homeSections } from "@/config/navigation";
import { homeContent } from "@/content/home";
import { services } from "@/content/services";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./Services.module.css";

/** Four equal service cards: cards 1 & 3 white, 2 & 4 sand. 2×2 on tablet. */
export function Services({ locale }: { locale: Locale }) {
  const t = homeContent.services;

  return (
    <Section id={homeSections.services} tone="ivory" labelledBy="services-title" className={styles.ambient}>
      <Reveal>
        <SectionHeading id="services-title" eyebrow={t.eyebrow[locale]} title={t.title[locale]} intro={t.intro[locale]} />
      </Reveal>

      <ul role="list" className={styles.grid}>
        {services.map((service, index) => (
          <Reveal as="li" key={service.id} delay={index * 80} className={styles.item}>
            <Card tone={index % 2 === 0 ? "white" : "sand"} padding="md" quietHover className={styles.card}>
              <IconBadge icon={service.icon} tone={index % 2 === 0 ? "soft" : "outline"} />
              <h3 className="t-h3">{service.title[locale]}</h3>
              <p className={styles.description}>{service.description[locale]}</p>
              <dl className={styles.details}>
                <div>
                  <dt>{t.purposeLabel[locale]}</dt>
                  <dd>{service.purpose[locale]}</dd>
                </div>
                <div>
                  <dt>{t.benefitLabel[locale]}</dt>
                  <dd>{service.benefit[locale]}</dd>
                </div>
              </dl>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
