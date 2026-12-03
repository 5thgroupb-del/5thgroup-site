import type { Localized } from "@/i18n/config";

/**
 * ============================================================================
 *  SEO — page titles and meta descriptions (Hebrew / English)
 * ============================================================================
 *  One entry per page. `title` is shown as "<title> | 5THGROUP", except the
 *  homepage, whose title is used as is. Project detail pages take their title
 *  and description from src/content/projects.ts (name + summary).
 *
 *  Canonical URLs, hreflang, Open Graph and robots rules are built from these
 *  by src/lib/seo.ts. The domain comes from NEXT_PUBLIC_SITE_URL
 *  (src/config/site.ts); until it is set, every page is `noindex`.
 * ============================================================================
 */
export type PageSeo = { title: Localized; description: Localized };

export const seo = {
  home: {
    title: {
      he: "5THGROUP — עיצוב ופיתוח אתרים לעסקים",
      en: "5THGROUP — Website Design & Development for Businesses",
    },
    description: {
      he: "5THGROUP — עיצוב ופיתוח אתרים, חנויות אונליין ופתרונות דיגיטליים לעסקים קטנים ובינוניים, בליווי אישי.",
      en: "5THGROUP — website design and development, online stores and digital solutions for small and medium-sized businesses, with personal service.",
    },
  },
  projects: {
    title: { he: "פרויקטים", en: "Projects" },
    description: {
      he: "פרויקטים לדוגמה של 5THGROUP: דפי נחיתה, אתרי תדמית, חנויות אונליין ופתרונות דיגיטליים מותאמים.",
      en: "Example projects by 5THGROUP: landing pages, business websites, online stores and custom digital solutions.",
    },
  },
  packages: {
    title: { he: "חבילות ומחירים", en: "Packages & Pricing" },
    description: {
      he: "חבילות ומחירים לדוגמה של 5THGROUP: דפי נחיתה, אתרי תדמית, חנויות אונליין ופתרונות דיגיטליים מותאמים.",
      en: "Example packages and prices from 5THGROUP: landing pages, business websites, online stores and custom digital solutions.",
    },
  },
  contact: {
    title: { he: "צור קשר", en: "Contact" },
    description: {
      he: "צרו קשר עם 5THGROUP: טלפון, אימייל, וואטסאפ או טופס פנייה, לגבי אתר, חנות או פתרון דיגיטלי לעסק.",
      en: "Contact 5THGROUP by phone, email, WhatsApp or the enquiry form about a website, store or digital solution for your business.",
    },
  },
  terms: {
    title: { he: "תנאי שימוש", en: "Terms of Use" },
    description: {
      he: "תנאי השימוש באתר 5THGROUP.",
      en: "The terms of use of the 5THGROUP website.",
    },
  },
  privacy: {
    title: { he: "מדיניות פרטיות", en: "Privacy Policy" },
    description: {
      he: "מדיניות הפרטיות של אתר 5THGROUP: איזה מידע נאסף, למה, ואיך פונים בנושא.",
      en: "The 5THGROUP website privacy policy: what information is collected, why, and how to get in touch about it.",
    },
  },
  accessibility: {
    title: { he: "הצהרת נגישות", en: "Accessibility Statement" },
    description: {
      he: "הצהרת הנגישות של אתר 5THGROUP: התאמות הנגישות באתר, מגבלות ידועות ודרכי פנייה.",
      en: "The 5THGROUP website accessibility statement: accessibility features, known limitations and how to contact us.",
    },
  },
} satisfies Record<string, PageSeo>;
