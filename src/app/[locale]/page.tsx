/**
 * TEMPORARY — Phase 1 design-foundation preview.
 * Shows tokens and shared components in both directions for review.
 * Replaced by the real homepage in Phase 3. Not indexed.
 */
import type { Metadata } from "next";
import { Compass, Gem, Handshake, ShieldCheck, Sprout } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { Logo } from "@/components/brand/Logo";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card, type CardTone } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";
import { SiteImage } from "@/components/ui/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./foundation.module.css";

export const metadata: Metadata = {
  title: "Design foundation (preview)",
  robots: { index: false, follow: false },
};

const swatches = [
  ["Warm Ivory", "#F5F2EA", "--palette-ivory"],
  ["Soft Sand", "#EAE5D9", "--palette-sand"],
  ["Forest Green", "#244735", "--palette-forest"],
  ["Sage Green", "#82977D", "--palette-sage"],
  ["Muted Olive", "#B2AD79", "--palette-olive"],
  ["Deep Charcoal", "#242722", "--palette-charcoal"],
  ["Warm Gray", "#77786F", "--palette-warm-gray"],
  ["Warm Gray (text)", "#64655D", "--palette-warm-gray-text"],
  ["Light Stone", "#D8D4C9", "--palette-stone"],
  ["White", "#FFFFFF", "--palette-white"],
] as const;

const copy = {
  he: {
    eyebrow: "תצוגה זמנית · שלב 1",
    title: "אנחנו הופכים רעיונות לחוויות דיגיטליות.",
    lead: "מתכנון אסטרטגי ועד פיתוח ועיצוב מתקדם — אנחנו בונים אתרים שמחברים בין חוויית משתמש, יצירתיות ותוצאות עסקיות.",
    primary: "דברו איתנו",
    secondary: "לפרויקטים",
    loading: "שולח…",
    disabled: "לא זמין",
    cards: ["ליווי אישי", "אמינות וביטחון", "עיצוב יוקרתי", "צמיחה דיגיטלית"],
    cardBody: "טקסט הדגמה לכרטיס. התוכן הסופי יתווסף בשלב 3.",
    sectionTitle: "רכיבים משותפים",
    sectionIntro: "כפתורים, כרטיסים, אייקונים ותמונות — ממבט אחד.",
    imageAlt: "תמונה חסרה — מציין מקום",
    logoLabel: "5THGROUP — דף הבית",
  },
  en: {
    eyebrow: "Temporary preview · Phase 1",
    title: "We turn ideas into digital experiences.",
    lead: "From strategic planning to advanced design and development — we build websites that connect user experience, creativity and business results.",
    primary: "Let's talk",
    secondary: "View projects",
    loading: "Sending…",
    disabled: "Unavailable",
    cards: ["Personal guidance", "Reliability & trust", "Premium design", "Digital growth"],
    cardBody: "Demo card text. Final content is added in Phase 3.",
    sectionTitle: "Shared components",
    sectionIntro: "Buttons, cards, icons and images at a glance.",
    imageAlt: "Missing image — placeholder",
    logoLabel: "5THGROUP — home page",
  },
} satisfies Record<Locale, unknown>;

const cardIcons = [Handshake, ShieldCheck, Gem, Sprout];
// Cards 1 & 3 share one shade, 2 & 4 another (spec pattern).
const alternating: CardTone[] = ["white", "sand", "white", "sand"];

export default async function FoundationPreview() {
  const locale = await getLocale();
  const t = copy[locale];
  const other = locale === "he" ? "en" : "he";

  return (
    <main id="main">
      <Section tone="ivory" spacing="compact">
        <div className={styles.topbar}>
          <Logo href={`/${locale}`} label={t.logoLabel} />
          <a href={`/${other}`} className="t-caption" hrefLang={other} lang={other}>
            {other === "en" ? "English" : "עברית"}
          </a>
        </div>
      </Section>

      <Section tone="ivory" spacing="compact">
        <Reveal>
          <SectionHeading level={1} eyebrow={t.eyebrow} title={t.title} intro={t.lead} />
        </Reveal>
        <div className={styles.row}>
          <Button href={`/${locale}`} arrow fullWidthOnMobile>
            {t.primary}
          </Button>
          <Button href={`/${locale}`} variant="secondary" fullWidthOnMobile>
            {t.secondary}
          </Button>
          <Button loading>{t.loading}</Button>
          <Button variant="secondary" disabled>
            {t.disabled}
          </Button>
        </div>
      </Section>

      <Section tone="white" labelledBy="foundation-components">
        <SectionHeading id="foundation-components" eyebrow="02" title={t.sectionTitle} intro={t.sectionIntro} />
        <div className={styles.cards}>
          {t.cards.map((title, i) => (
            <Reveal key={title} delay={i * 80}>
              <Card tone={alternating[i]} interactive padding="lg" className={styles.card}>
                <IconBadge icon={cardIcons[i]} tone="soft" />
                <h3 className="t-h3">{title}</h3>
                <p className="t-caption">{t.cardBody}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className={styles.split}>
          <SiteImage
            image={{ src: null, width: 1200, height: 900, alt: { he: copy.he.imageAlt, en: copy.en.imageAlt }, demo: true }}
            locale={locale}
            ratio="4 / 3"
          />
          <div className={styles.typeScale}>
            <p className="t-display">Aa אב</p>
            <p className="t-h2">Section heading · כותרת</p>
            <p className="t-h3">Card heading · כותרת כרטיס</p>
            <p className="t-lead">Lead text 18–20px · טקסט מוביל</p>
            <p>Body 16px · טקסט גוף</p>
            <p className="t-caption">Caption 14px · כיתוב</p>
          </div>
        </div>
      </Section>

      <Section tone="sand" spacing="compact">
        <ul role="list" className={styles.swatches}>
          {swatches.map(([name, hex, token]) => (
            <li key={token} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${token})` }} />
              <span className="t-caption" dir="ltr">
                {name} · {hex}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="forest" spacing="compact">
        <div className={styles.row}>
          <IconBadge icon={Compass} tone="onDark" />
          <Button href={`/${locale}`} onDark arrow>
            {t.primary}
          </Button>
          <Button href={`/${locale}`} variant="secondary" onDark>
            {t.secondary}
          </Button>
          <Logo href={`/${locale}`} label={t.logoLabel} onDark />
        </div>
      </Section>
    </main>
  );
}
