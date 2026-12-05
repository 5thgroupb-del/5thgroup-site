import type { Metadata } from "next";
import { Check, Info } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocale } from "@/i18n/server";
import { href, routes } from "@/config/navigation";
import { whatsappUrl } from "@/config/whatsapp";
import { annualContent, annualPlans, currency, packages, packagesContent } from "@/content/packages";
import { serviceById } from "@/content/services";
import { seo } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import type { SiteImageAsset } from "@/config/images";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { SiteImage } from "@/components/ui/SiteImage";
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

/** Packages hero photo (decorative; the page heading sits over its open side). */
const heroImage: SiteImageAsset = {
  src: "/images/packages/Modern Workspace with Floating Analytics UI.png",
  alt: { he: "", en: "" },
  demo: false,
};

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
  const a = annualContent;

  return (
    <>
      {/* Hero: the existing page heading over the photo's open side (≥768px);
          on phones the photo is a short banner with the heading below it. */}
      <section className={styles.hero} aria-labelledby="packages-title">
        <div className={styles.heroFrame}>
          <SiteImage
            image={heroImage}
            locale={locale}
            ratio="auto"
            sizes="100vw"
            preload
            decorative
            rounded={false}
            className={styles.heroMedia}
          />
          <div className={styles.heroShade} aria-hidden="true" />
          <Container className={styles.heroContent}>
            <SectionHeading
              level={1}
              id="packages-title"
              eyebrow={t.eyebrow[locale]}
              title={t.title[locale]}
              intro={t.intro[locale]}
              className={styles.heroHeading}
            />
          </Container>
        </div>
      </section>

      <Section spacing="default" className={styles.afterHero}>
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
                <Card tone={index % 2 === 0 ? "white" : "sand"} padding="lg" quietHover className={styles.card}>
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

      {/* Annual website services: ongoing yearly plans after launch — a separate,
          informational section (no purchase flow), not more development packages. */}
      <Section spacing="default" labelledBy="annual-title" className={styles.annual}>
        <SectionHeading id="annual-title" title={a.title[locale]} intro={a.intro[locale]} />
        <ul role="list" aria-label={a.listLabel[locale]} className={styles.annualGrid}>
          {annualPlans.map((plan) => (
            <Card
              key={plan.id}
              as="li"
              tone="ivory"
              padding="lg"
              quietHover
              className={`${styles.annualCard} ${plan.accent ? styles.annualAccent : ""}`}
            >
              <div className={styles.annualHead}>
                <h3 className={`t-h3 ${styles.annualName}`} lang="en" dir="ltr">
                  {plan.name[locale]}
                </h3>
                <p className={styles.annualSubtitle}>{plan.subtitle[locale]}</p>
              </div>

              <div className={styles.annualPricing}>
                <p className={styles.annualPriceLabel}>{a.priceLabel[locale]}</p>
                {plan.price === null ? (
                  <p className={styles.annualPending}>{a.pricePending[locale]}</p>
                ) : (
                  <p className={styles.annualPrice}>
                    <span className={styles.amount}>{formatPrice(locale, plan.price)}</span>{" "}
                    <span className={styles.annualPer}>{a.perYear[locale]}</span>
                  </p>
                )}
                <p className={styles.annualBilling}>{a.billing[locale]}</p>
              </div>

              <div className={styles.block}>
                <h4 className={styles.blockTitle}>{plan.listIntro ? plan.listIntro[locale] : a.included[locale]}</h4>
                <ul role="list" className={styles.included}>
                  {plan.included.map((feature) => (
                    <li key={feature.en}>
                      <Check size={18} strokeWidth={1.75} aria-hidden="true" className={styles.check} />
                      {feature[locale]}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </ul>
      </Section>
    </>
  );
}
