import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Gem,
  Handshake,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import type { Localized } from "@/i18n/config";

/**
 * ============================================================================
 *  HOMEPAGE CONTENT (Hebrew + English)
 * ============================================================================
 *  Section order is fixed by the specification:
 *  Hero → Process → Projects → Services → About → Contact.
 *  Services come from src/content/services.ts, projects from projects.ts.
 *
 *  Hero and Process headings are the spec's suggested copy (initial texts,
 *  may be refined). Nothing here states clients, numbers or results.
 * ============================================================================
 */

type FeatureCard = { icon: LucideIcon; title: Localized; text: Localized };
type ProcessStep = { icon: LucideIcon; title: Localized; text: Localized };

export const homeContent = {
  meta: {
    title: {
      he: "5THGROUP — עיצוב ופיתוח אתרים לעסקים",
      en: "5THGROUP — Website Design & Development for Businesses",
    },
  },

  hero: {
    eyebrow: { he: "Creative Technology", en: "Creative Technology" },
    title: {
      he: "אנחנו הופכים רעיונות לחוויות דיגיטליות.",
      en: "We turn ideas into digital experiences.",
    },
    text: {
      he: "מתכנון אסטרטגי ועד פיתוח ועיצוב מתקדם — אנחנו בונים אתרים שמחברים בין חוויית משתמש, יצירתיות ותוצאות עסקיות.",
      en: "From strategic planning to advanced design and development — we build websites that connect user experience, creativity and business results.",
    },
    primaryCta: { he: "בואו נדבר", en: "Let's talk" },
    secondaryCta: { he: "לפרויקטים", en: "View projects" },
    featuresLabel: { he: "מה מקבלים", en: "What you get" },
    /** Spec order. Cards 1 & 3 share one shade, 2 & 4 another. */
    features: [
      {
        icon: Handshake,
        title: { he: "ליווי אישי", en: "Personal guidance" },
        text: { he: "איש קשר אחד, מההתחלה ועד הסוף", en: "One point of contact, start to finish" },
      },
      {
        icon: ShieldCheck,
        title: { he: "אמינות וביטחון", en: "Reliability & trust" },
        text: { he: "תהליך שקוף ועמידה בהתחייבויות", en: "A transparent process you can rely on" },
      },
      {
        icon: Gem,
        title: { he: "עיצוב יוקרתי", en: "Premium design" },
        text: { he: "עיצוב מוקפד שמותאם למותג שלכם", en: "Careful design tailored to your brand" },
      },
      {
        icon: Sprout,
        title: { he: "צמיחה דיגיטלית", en: "Digital growth" },
        text: { he: "אתר שבנוי לגדול יחד עם העסק", en: "A website built to grow with your business" },
      },
    ] satisfies FeatureCard[],
  },

  process: {
    eyebrow: { he: "תהליך", en: "Process" },
    title: { he: "תהליך עבודה שקוף ויעיל", en: "A clear, efficient process" },
    intro: { he: "מובילים אתכם צעד אחר צעד", en: "We guide you step by step" },
    steps: [
      {
        icon: Search,
        title: { he: "היכרות ואפיון", en: "Discovery" },
        text: {
          he: "מכירים את העסק, המטרות, קהל היעד והדרישות.",
          en: "Understanding the business, goals, target audience and requirements.",
        },
      },
      {
        icon: PenTool,
        title: { he: "אסטרטגיה ועיצוב", en: "Strategy & Design" },
        text: {
          he: "מתכננים את הפתרון, בונים את המבנה ומגדירים את כיוון העיצוב וחוויית המשתמש.",
          en: "Planning the solution, defining the structure and shaping the UX/UI direction.",
        },
      },
      {
        icon: Code2,
        title: { he: "פיתוח", en: "Development" },
        text: {
          he: "בונים את האתר, מטמיעים את היכולות הנדרשות ומתאימים לכל גודל מסך.",
          en: "Building the site, implementing the required features and adapting it to every screen size.",
        },
      },
      {
        icon: Rocket,
        title: { he: "השקה ושיפור", en: "Launch & Optimization" },
        text: {
          he: "בודקים את מה שחשוב, מעלים את האתר לאוויר ומלווים גם אחרי ההשקה.",
          en: "Checking what matters, publishing the site and following up after launch.",
        },
      },
    ] satisfies ProcessStep[],
  },

  projects: {
    eyebrow: { he: "עבודות", en: "Work" },
    title: { he: "הפרויקטים שלנו", en: "Our projects" },
    intro: {
      he: "מבחר עבודות מתחומים שונים — כל אחת נבנתה סביב הצורך של העסק.",
      en: "A selection of work from different fields — each one built around the business's needs.",
    },
    carouselLabel: { he: "קרוסלת פרויקטים", en: "Projects carousel" },
    previous: { he: "הפרויקט הקודם", en: "Previous project" },
    next: { he: "הפרויקט הבא", en: "Next project" },
    viewProject: { he: "לפרטי הפרויקט", en: "View project" },
    allProjects: { he: "לכל הפרויקטים", en: "All projects" },
  },

  services: {
    eyebrow: { he: "תחומי עבודה", en: "Areas of work" },
    title: { he: "מה אנחנו בונים", en: "What we build" },
    intro: {
      he: "ארבעה סוגי פתרונות, שכל אחד מהם מותאם לשלב ולמטרה של העסק.",
      en: "Four kinds of solutions, each matched to a business's stage and goal.",
    },
    purposeLabel: { he: "למה זה משמש", en: "What it's for" },
    benefitLabel: { he: "איך זה עוזר", en: "How it helps" },
  },

  about: {
    eyebrow: { he: "אודות", en: "About" },
    title: { he: "טכנולוגיה יצירתית, בליווי אישי.", en: "Creative technology, with a personal touch." },
    paragraphs: [
      {
        he: "5THGROUP הוא סטודיו דיגיטלי בניהול אישי, שמשלב עיצוב מוקפד, פיתוח מקצועי וחשיבה אסטרטגית.",
        en: "5THGROUP is a personally run digital studio that combines careful design, professional development and strategic thinking.",
      },
      {
        he: "לאורך כל הפרויקט אתם עובדים ישירות מול מי שמתכנן, מעצב ובונה את האתר — בלי מתווכים, עם תקשורת זמינה ומחירים נגישים.",
        en: "Throughout the project you work directly with the person who plans, designs and builds your site — no middlemen, with responsive communication and accessible pricing.",
      },
    ] satisfies Localized[],
    points: [
      { he: "קשר ישיר וזמין", en: "Direct, responsive contact" },
      { he: "עיצוב ופיתוח באותן ידיים", en: "Design and development in the same hands" },
      { he: "פתרונות בגודל הנכון לעסק", en: "Solutions sized to the business" },
    ] satisfies Localized[],
    cta: { he: "לחבילות ולמחירים", en: "Packages & pricing" },
  },

  contact: {
    eyebrow: { he: "צור קשר", en: "Contact" },
    title: { he: "בואו נדבר על הפרויקט שלכם", en: "Let's talk about your project" },
    intro: {
      he: "ספרו לנו בכמה מילים מה אתם צריכים, ונחזור אליכם.",
      en: "Tell us in a few words what you need, and we'll get back to you.",
    },
    phone: { he: "טלפון", en: "Phone" },
    email: { he: "אימייל", en: "Email" },
    address: { he: "כתובת", en: "Address" },
    call: { he: "התקשרו עכשיו", en: "Call now" },
    whatsapp: { he: "כתבו בוואטסאפ", en: "Message on WhatsApp" },
    formTitle: { he: "שליחת פנייה", en: "Send an enquiry" },
    /** Contact page meta description (the page reuses this section's text). */
    pageDescription: {
      he: "צרו קשר עם 5THGROUP: טלפון, אימייל, וואטסאפ או טופס פנייה, לגבי אתר, חנות או פתרון דיגיטלי לעסק.",
      en: "Contact 5THGROUP by phone, email, WhatsApp or the enquiry form about a website, store or digital solution for your business.",
    },
  },
};
