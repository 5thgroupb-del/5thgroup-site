import type { Metadata } from "next";
import { Check, Info } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { href, routes } from "@/config/navigation";
import { whatsappUrl } from "@/config/whatsapp";
import { currency, packages, packagesContent } from "@/content/packages";
import { serviceById } from "@/content/services";
import { seo } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import styles from "./page.module.css";

/*
 * Packages & Pricing. Every card is generated from src/content/packages.ts;
 * the card markup lives here because only this page uses it (D-32).
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({ locale, path: routes.packages, title: seo.packages.title[locale], description: seo.packages.description[locale] });
}

function formatPrice(locale: Locale, amount: number, signed = false) {
  return new Intl.NumberFormat(locale === "he" ? "he-IL" : "en-IL", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
    signDisplay: signed ? "always" : "auto",
  }).format(amount);
}

export default async function PackagesPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = packagesContent.page;
  const c = packagesContent.card;

  return (
    <Section spacing="default">
      <SectionHeading level={1} eyebrow={t.eyebrow[locale]} title={t.title[locale]} intro={t.intro[locale]} />
      {packages.some((item) => item.demo) ? (
        <p className={styles.notice}>
          <Info size={18} strokeWidth={1.75} aria-hidden="true" />
          {t.demoNotice[locale]}
        </p>
      ) : null}

      <ul role="list" aria-label={t.listLabel[locale]} className={styles.grid}>
        {packages.map((item, index) => {
          const name = item.name[locale];
          const titleId = `package-${item.id}`;
          return (
            <li key={item.id} className={styles.item}>
              <Card tone={index % 2 === 0 ? "white" : "sand"} padding="lg" className={styles.card}>
                <div className={styles.top}>
                  <div className={styles.topRow}>
                    <IconBadge icon={serviceById(item.service).icon} tone={index % 2 === 0 ? "soft" : "outline"} />
                    {item.popular ? <span className={styles.popular}>{c.popular[locale]}</span> : null}
                  </div>
                  <h2 id={titleId} className="t-h3">
                    {name}
                  </h2>
                  <p className={styles.description}>{item.description[locale]}</p>
                </div>

                <div className={styles.pricing}>
                  <p className={styles.price}>
                    <span className={styles.from}>{c.from[locale]}</span>
                    {/* Hebrew writes "החל מ-2,400" without a space; English needs one. */}
                    {locale === "en" ? " " : null}
                    <span className={styles.amount}>{formatPrice(locale, item.price)}</span>
                  </p>
                  {item.previousPrice ? (
                    <p className={styles.previous}>
                      {c.insteadOf[locale]} <s>{formatPrice(locale, item.previousPrice)}</s>
                    </p>
                  ) : null}
                  {/* Annual price (yprice / ypreviousPrice), same presentation as the price above. */}
                  <p className={`${styles.price} ${styles.yearly}`}>
                    <span className={styles.from}>{c.yfrom[locale]}</span>
                    {locale === "en" ? " " : null}
                    <span className={styles.amount}>{formatPrice(locale, item.yprice)}</span>
                  </p>
                  {item.ypreviousPrice ? (
                    <p className={styles.previous}>
                      {c.yinsteadOf[locale]} <s>{formatPrice(locale, item.ypreviousPrice)}</s>
                    </p>
                  ) : null}
                </div>

                <div className={styles.block}>
                  <h3 className={styles.blockTitle}>{c.included[locale]}</h3>
                  <ul role="list" className={styles.included}>
                    {item.included.map((feature) => (
                      <li key={feature.en}>
                        <Check size={18} strokeWidth={1.75} aria-hidden="true" className={styles.check} />
                        {feature[locale]}
                      </li>
                    ))}
                  </ul>
                </div>

                {item.addOns?.length ? (
                  <div className={styles.block}>
                    <h3 className={styles.blockTitle}>{c.addOns[locale]}</h3>
                    <ul role="list" className={styles.addOns}>
                      {item.addOns.map((addOn) => (
                        <li key={addOn.name.en}>
                          <span>{addOn.name[locale]}</span>
                          <span className={styles.addOnPrice}>{formatPrice(locale, addOn.price, true)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className={styles.actions}>
                  <Button
                    href={whatsappUrl(locale, "package", { package: name })}
                    external
                    icon={<WhatsappIcon />}
                    ariaLabel={`${c.whatsapp[locale]}: ${name} ${dict.a11y.opensInNewTab}`}
                    className={styles.action}
                  >
                    {c.whatsapp[locale]}
                  </Button>
                  <Button
                    href={href(locale, routes.contact)}
                    variant="secondary"
                    arrow
                    ariaLabel={`${c.contact[locale]}: ${name}`}
                    className={styles.action}
                  >
                    {c.contact[locale]}
                  </Button>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
