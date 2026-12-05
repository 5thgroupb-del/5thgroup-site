import { Mail, MapPin, Phone } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { business } from "@/config/business";
import { homeSections } from "@/config/navigation";
import { whatsappUrl } from "@/config/whatsapp";
import { homeContent } from "@/content/home";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import { ContactForm } from "@/components/contact/ContactForm";
import styles from "./ContactSection.module.css";

/**
 * Two columns: contact details + call / WhatsApp buttons, and the shared form.
 * Used by the homepage Contact section (level 2) and the Contact page (level 1).
 * All details come from src/config/business.ts (PLACEHOLDERS until replaced).
 */
export function ContactSection({ locale, dict, level = 2 }: { locale: Locale; dict: Dictionary; level?: 1 | 2 }) {
  const FormTitle = level === 1 ? "h2" : "h3";
  const t = homeContent.contact;

  return (
    <Section
      id={homeSections.contact}
      tone="ivory"
      labelledBy="contact-title"
      // Ambient background on the homepage only (level 2), not on the Contact page.
      className={level === 2 ? styles.ambient : undefined}
    >
      <div className={styles.layout}>
        <div className={styles.info}>
          <SectionHeading level={level} id="contact-title" eyebrow={t.eyebrow[locale]} title={t.title[locale]} intro={t.intro[locale]} className={styles.heading} />

          <dl className={styles.details}>
            <div className={styles.detail}>
              <dt>
                <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                {t.phone[locale]}
              </dt>
              <dd>
                <a href={`tel:${business.phoneE164}`} dir="ltr">
                  {business.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className={styles.detail}>
              <dt>
                <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                {t.email[locale]}
              </dt>
              <dd>
                <a href={`mailto:${business.email}`} dir="ltr">
                  {business.email}
                </a>
              </dd>
            </div>
            {business.address ? (
              <div className={styles.detail}>
                <dt>
                  <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
                  {t.address[locale]}
                </dt>
                <dd>{business.address[locale]}</dd>
              </div>
            ) : null}
          </dl>

          <div className={styles.buttons}>
            <Button href={`tel:${business.phoneE164}`} icon={<Phone />} fullWidthOnMobile>
              {t.call[locale]}
            </Button>
            <Button
              href={whatsappUrl(locale, "contact")}
              external
              variant="secondary"
              icon={<WhatsappIcon />}
              ariaLabel={`${t.whatsapp[locale]} ${dict.a11y.opensInNewTab}`}
              fullWidthOnMobile
            >
              {t.whatsapp[locale]}
            </Button>
          </div>
        </div>

        <Card tone="white" padding="lg" className={styles.formCard}>
          <FormTitle className={`t-h3 ${styles.formTitle}`}>{t.formTitle[locale]}</FormTitle>
          <ContactForm locale={locale} labels={dict.contactForm} />
        </Card>
      </div>
    </Section>
  );
}
