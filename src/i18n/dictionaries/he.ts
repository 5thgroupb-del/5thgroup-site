/**
 * Hebrew interface strings (default language).
 * The shape of this object defines `Dictionary`; en.ts must match it exactly,
 * so a missing or extra key is a TypeScript error.
 *
 * Page content (services, projects, packages, legal) lives in src/content/.
 */
export const he = {
  meta: {
    siteDescription: "5THGROUP — עיצוב ופיתוח אתרים ופתרונות דיגיטליים לעסקים קטנים ובינוניים.",
  },

  a11y: {
    skipToContent: "דלג לתוכן הראשי",
    homeLink: "5THGROUP — לדף הבית",
    opensInNewTab: "(נפתח בכרטיסייה חדשה)",
  },

  nav: {
    label: "ניווט ראשי",
    home: "בית",
    services: "שירותים",
    process: "תהליך",
    projects: "פרויקטים",
    packages: "חבילות",
    about: "אודות",
    contact: "צור קשר",
    cta: "צרו קשר",
    openMenu: "פתיחת תפריט",
    closeMenu: "סגירת תפריט",
    menuTitle: "תפריט",
  },

  language: {
    label: "בחירת שפה",
    switchTo: "Switch to English",
    current: "עברית",
    short: "עב",
  },

  footer: {
    description:
      "סטודיו לטכנולוגיה יצירתית: אתרים, חנויות ופתרונות דיגיטליים לעסקים קטנים ובינוניים — בליווי אישי ובמחירים נגישים.",
    navTitle: "ניווט",
    servicesTitle: "שירותים",
    contactTitle: "יצירת קשר",
    phone: "טלפון",
    email: "אימייל",
    whatsapp: "וואטסאפ",
    address: "כתובת",
    social: "רשתות חברתיות",
    rights: "כל הזכויות שמורות.",
    terms: "תנאי שימוש",
    privacy: "מדיניות פרטיות",
    legalNav: "קישורים משפטיים",
  },

  whatsapp: {
    buttonLabel: "שליחת הודעה בוואטסאפ",
  },

  accessibility: {
    open: "פתיחת הגדרות נגישות",
    close: "סגירת הגדרות נגישות",
    title: "הגדרות נגישות",
    intro: "ההגדרות נשמרות בדפדפן זה בלבד.",
    textSize: "גודל טקסט",
    decrease: "הקטנת טקסט",
    increase: "הגדלת טקסט",
    contrast: "ניגודיות גבוהה",
    underlineLinks: "הדגשת קישורים",
    readableFont: "גופן קריא",
    stopAnimations: "עצירת אנימציות",
    reset: "איפוס הגדרות",
    on: "פעיל",
    off: "כבוי",
  },

  notFound: {
    title: "הדף לא נמצא",
    text: "ייתכן שהקישור שגוי או שהדף הועבר. אפשר לחזור לדף הבית או לפנות אלינו ישירות.",
    home: "לדף הבית",
    contact: "צרו קשר",
  },

  /** Shared contact form (homepage Contact section; Contact page in Phase 6). */
  contactForm: {
    name: "שם מלא",
    phone: "טלפון",
    email: "אימייל",
    reason: "נושא הפנייה",
    reasonPlaceholder: "בחרו נושא (לא חובה)",
    reasons: {
      landing: "דף נחיתה",
      business: "אתר תדמית",
      store: "חנות אונליין",
      custom: "פתרון דיגיטלי מותאם",
      packages: "שאלה על חבילות ומחירים",
      other: "אחר",
    },
    message: "הודעה",
    required: "שדה חובה",
    optional: "לא חובה",
    requiredNote: "שדות המסומנים ב-* הם שדות חובה.",
    honeypot: "אין למלא שדה זה",
    submit: "שליחת פנייה",
    submitting: "שולח…",
    reset: "ניקוי הטופס",
    errors: {
      nameRequired: "נא למלא שם.",
      phoneRequired: "נא למלא מספר טלפון.",
      phoneInvalid: "נא למלא מספר טלפון תקין (ספרות בלבד, 9–15 ספרות).",
      emailInvalid: "כתובת האימייל אינה תקינה.",
      messageRequired: "נא לכתוב הודעה.",
      summary: "יש לתקן את השדות המסומנים לפני השליחה.",
    },
    success: {
      title: "הפנייה נשלחה.",
      text: "תודה! קיבלנו את ההודעה ונחזור אליכם בהקדם.",
    },
    failure: {
      title: "לא הצלחנו לשלוח את הפנייה.",
      text: "הפרטים שמילאתם נשמרו בטופס. אפשר לנסות שוב, או לפנות אלינו בטלפון או בוואטסאפ.",
    },
  },

  /** TEMPORARY — shown on pages that are built in later phases. */
  comingSoon: {
    eyebrow: "בבנייה",
    text: "העמוד הזה נמצא בפיתוח ויושק בקרוב.",
    back: "חזרה לדף הבית",
  },

  pages: {
    projects: "פרויקטים",
    packages: "חבילות ומחירים",
    contact: "צור קשר",
    terms: "תנאי שימוש",
    privacy: "מדיניות פרטיות",
  },
};

/** Recursively widen literal types to string, keeping the exact key shape. */
type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };
export type Dictionary = Widen<typeof he>;
