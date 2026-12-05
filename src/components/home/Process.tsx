import type { Locale } from "@/i18n/config";
import { homeSections } from "@/config/navigation";
import { homeContent } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { IconBadge } from "@/components/ui/IconBadge";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./Process.module.css";

/** Four numbered stages. Horizontal timeline ≥1200px, vertical below. */
export function Process({ locale }: { locale: Locale }) {
  const t = homeContent.process;

  return (
    <Section id={homeSections.process} tone="ivory" labelledBy="process-title" className={styles.ambient}>
      <Reveal>
        <SectionHeading
          id="process-title"
          eyebrow={t.eyebrow[locale]}
          title={t.title[locale]}
          intro={t.intro[locale]}
        />
      </Reveal>

      <ol role="list" className={styles.timeline}>
        {t.steps.map((step, index) => (
          <Reveal as="li" key={step.title.en} delay={index * 90} className={styles.step}>
            <div className={styles.marker}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.line} aria-hidden="true" />
            </div>
            <div className={styles.body}>
              <IconBadge icon={step.icon} tone="soft" size="sm" />
              <h3 className="t-h3">{step.title[locale]}</h3>
              <p className={styles.text}>{step.text[locale]}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
