import type { Localized } from "@/i18n/config";

/**
 * ============================================================================
 *  LEGAL PAGES — Terms of Use, Privacy Policy, Accessibility Statement
 * ============================================================================
 *  ⚠ DRAFTS. These texts are general initial drafts written from what the
 *  website actually does. They are NOT legal advice, have not been reviewed by
 *  a lawyer, and do not claim compliance with any law or standard. They must
 *  be reviewed and completed before publication. While `draft` is true, every
 *  legal page shows a visible notice saying so.
 *
 *  Missing facts are written as "[להשלמה: …]" / "[To be completed: …]" and are
 *  highlighted on the page. Replace each one with verified information.
 *
 *  Tokens replaced on the page from src/config/business.ts:
 *    {business} = business name · {email} = email · {phone} = phone
 *  Links to other pages: {terms} {privacy} {accessibility} {contact}.
 *
 *  Accessibility Statement rule (D-31): describe only features that exist;
 *  no WCAG / conformance-level / testing claims unless independently verified.
 * ============================================================================
 */
export type LegalSection = {
  heading: Localized;
  /** Paragraphs. A paragraph starting with "• " is shown as a list item. */
  body: Localized<string[]>;
};

export type LegalDocument = {
  title: Localized;
  intro: Localized;
  sections: LegalSection[];
};

export const legalContent = {
  /** Set to false only after a qualified review of all three documents. */
  draft: true,
  draftNotice: {
    he: "טיוטה ראשונית שטרם נבדקה משפטית. אין לראות בה ייעוץ משפטי, ויש לבדוק ולהשלים אותה לפני פרסום האתר.",
    en: "Initial draft, not yet legally reviewed. It is not legal advice and must be reviewed and completed before the website is published.",
  },
  eyebrow: { he: "מידע משפטי", en: "Legal" },
  lastUpdatedLabel: { he: "עדכון אחרון:", en: "Last updated:" },
  lastUpdated: { he: "[להשלמה: תאריך]", en: "[To be completed: date]" },
  linkText: {
    terms: { he: "תנאי השימוש", en: "Terms of Use" },
    privacy: { he: "מדיניות הפרטיות", en: "Privacy Policy" },
    accessibility: { he: "הצהרת הנגישות", en: "Accessibility Statement" },
    contact: { he: "עמוד יצירת הקשר", en: "Contact page" },
  },
};

/* ------------------------------------------------------------------------ */
/*  Terms of Use                                                            */
/* ------------------------------------------------------------------------ */
export const terms: LegalDocument = {
  title: { he: "תנאי שימוש", en: "Terms of Use" },
  intro: {
    he: "תנאים אלה חלים על השימוש באתר {business}. השימוש באתר מהווה הסכמה להם.",
    en: "These terms apply to your use of the {business} website. By using the website you agree to them.",
  },
  sections: [
    {
      heading: { he: "מי מפעיל את האתר", en: "Who runs this website" },
      body: {
        he: [
          "האתר מופעל על ידי {business}, עסק המספק שירותי עיצוב ופיתוח אתרים ופתרונות דיגיטליים.",
          "[להשלמה: שם העסק הרשמי, סוג העסק ומספר מזהה (עוסק / ח.פ.), וכתובת למשלוח דואר]",
        ],
        en: [
          "The website is run by {business}, a business that provides website design, development and digital solutions.",
          "[To be completed: registered business name, business type and registration number, and postal address]",
        ],
      },
    },
    {
      heading: { he: "מטרת האתר", en: "Purpose of the website" },
      body: {
        he: ["האתר מציג את השירותים של {business}, דוגמאות לעבודות, חבילות ודרכים ליצירת קשר."],
        en: ["The website presents the services of {business}, examples of work, packages and ways to get in touch."],
      },
    },
    {
      heading: { he: "מידע, דוגמאות ומחירים", en: "Information, examples and prices" },
      body: {
        he: [
          "המידע באתר, כולל תיאורי חבילות ומחירים, הוא מידע כללי. הוא אינו הצעת מחיר ואינו התחייבות.",
          "תנאי כל התקשרות, כולל היקף העבודה, המחיר ולוחות הזמנים, נקבעים בנפרד ובכתב.",
          "[להשלמה: האם המחירים כוללים מע\"מ, ותנאים נוספים שהעסק מבקש לציין]",
        ],
        en: [
          "Information on the website, including package descriptions and prices, is general information. It is not a price offer or a commitment.",
          "The terms of any engagement, including scope, price and timing, are agreed separately in writing.",
          "[To be completed: whether prices include VAT, and any other terms the business wants to state]",
        ],
      },
    },
    {
      heading: { he: "קניין רוחני", en: "Intellectual property" },
      body: {
        he: [
          "הטקסטים, העיצוב והסימנים של האתר שייכים ל-{business} או נמצאים בשימושו ברשות. חלק מהתמונות הן של צלמים אחרים ומשמשות לפי תנאי הרישיון שלהן.",
          "אין להעתיק, לפרסם או להשתמש בתוכן האתר למטרה מסחרית ללא אישור בכתב.",
        ],
        en: [
          "The website's texts, design and marks belong to {business} or are used with permission. Some images are by other photographers and are used under their licence terms.",
          "Do not copy, republish or commercially use the website's content without written permission.",
        ],
      },
    },
    {
      heading: { he: "שימוש מותר", en: "Acceptable use" },
      body: {
        he: [
          "• אין להשתמש באתר למטרה בלתי חוקית או באופן שעלול לפגוע בו או במשתמשים אחרים.",
          "• אין לשלוח דרך טופס יצירת הקשר מידע כוזב, פרסומי או פוגעני.",
          "• אין לנסות לשבש את פעילות האתר או לגשת לחלקים שאינם מיועדים לציבור.",
        ],
        en: [
          "• Do not use the website for unlawful purposes or in a way that could harm it or other users.",
          "• Do not send false, promotional or abusive content through the contact form.",
          "• Do not try to disrupt the website or access parts of it that are not public.",
        ],
      },
    },
    {
      heading: { he: "קישורים ושירותים חיצוניים", en: "External links and services" },
      body: {
        he: [
          "האתר כולל קישורים לשירותים חיצוניים, למשל וואטסאפ. השימוש בהם כפוף לתנאים ולמדיניות הפרטיות שלהם, ו-{business} אינו אחראי לתוכן שלהם.",
        ],
        en: [
          "The website links to external services, such as WhatsApp. Their use is subject to their own terms and privacy policies, and {business} is not responsible for their content.",
        ],
      },
    },
    {
      heading: { he: "אחריות", en: "Liability" },
      body: {
        he: [
          "אנחנו משתדלים שהמידע באתר יהיה מדויק ועדכני, אך האתר מוצג כמות שהוא (AS IS), וייתכנו בו טעויות או הפסקות זמינות.",
          "[להשלמה: נוסח הגבלת האחריות — לבדיקה משפטית]",
        ],
        en: [
          "We try to keep the information on the website accurate and up to date, but the website is provided as is, and it may contain errors or be temporarily unavailable.",
          "[To be completed: limitation of liability wording — for legal review]",
        ],
      },
    },
    {
      heading: { he: "פרטיות ונגישות", en: "Privacy and accessibility" },
      body: {
        he: ["השימוש במידע אישי מתואר ב{privacy}. התאמות הנגישות באתר מתוארות ב{accessibility}."],
        en: ["How personal information is used is described in the {privacy}. The website's accessibility features are described in the {accessibility}."],
      },
    },
    {
      heading: { he: "שינויים בתנאים", en: "Changes to these terms" },
      body: {
        he: ["התנאים עשויים להתעדכן מעת לעת. הנוסח המחייב הוא זה שמופיע באתר, ותאריך העדכון האחרון מצוין בראש העמוד."],
        en: ["These terms may be updated from time to time. The version on the website applies, and the date of the last update is shown at the top of the page."],
      },
    },
    {
      heading: { he: "הדין החל", en: "Governing law" },
      body: {
        he: ["[להשלמה: הדין החל ומקום השיפוט — לבדיקה משפטית]"],
        en: ["[To be completed: governing law and jurisdiction — for legal review]"],
      },
    },
    {
      heading: { he: "יצירת קשר", en: "Contact" },
      body: {
        he: ["לשאלות על תנאים אלה: {email} · {phone}, או דרך {contact}."],
        en: ["Questions about these terms: {email} · {phone}, or through the {contact}."],
      },
    },
  ],
};

/* ------------------------------------------------------------------------ */
/*  Privacy Policy — describes what the website actually does               */
/* ------------------------------------------------------------------------ */
export const privacy: LegalDocument = {
  title: { he: "מדיניות פרטיות", en: "Privacy Policy" },
  intro: {
    he: "מדיניות זו מסבירה איזה מידע האתר של {business} אוסף, לאיזו מטרה, ואיך אפשר לפנות אלינו בנושא.",
    en: "This policy explains what information the {business} website collects, why, and how you can contact us about it.",
  },
  sections: [
    {
      heading: { he: "מי אחראי למידע", en: "Who is responsible for the information" },
      body: {
        he: ["האתר מופעל על ידי {business}, האחראי למידע שנאסף בו. ניתן לפנות אלינו בכתובת {email} או בטלפון {phone}.", "[להשלמה: שם העסק הרשמי, מספר מזהה וכתובת]"],
        en: ["The website is run by {business}, which is responsible for the information collected through it. You can contact us at {email} or by phone on {phone}.", "[To be completed: registered business name, registration number and address]"],
      },
    },
    {
      heading: { he: "מידע שאתם מוסרים בטופס יצירת הקשר", en: "Information you give us in the contact form" },
      body: {
        he: [
          "כשאתם שולחים פנייה, נמסרים: שם, טלפון, ההודעה שכתבתם, ואם בחרתם למלא — גם אימייל ונושא הפנייה, וכן שפת האתר שבה מילאתם את הטופס.",
          "המידע משמש רק כדי לחזור אליכם ולטפל בפנייה.",
          "הפנייה נשלחת כהודעת אימייל לתיבת הדואר של העסק באמצעות Resend, שירות לשליחת אימיילים.",
        ],
        en: [
          "When you send an enquiry, we receive your name, phone number and message, and, if you choose to fill them in, your email address and the reason for your enquiry, as well as the website language you used.",
          "This information is used only to reply to you and handle your enquiry.",
          "The enquiry is sent as an email to the business inbox through Resend, an email delivery service.",
        ],
      },
    },
    {
      heading: { he: "וואטסאפ, טלפון ואימייל", en: "WhatsApp, phone and email" },
      body: {
        he: [
          "לחיצה על כפתור וואטסאפ פותחת את וואטסאפ עם הודעה מוכנה, שאפשר לערוך לפני השליחה. השיחה בוואטסאפ כפופה למדיניות הפרטיות של וואטסאפ.",
          "פנייה בטלפון או באימייל נעשית ישירות מהמכשיר שלכם, והאתר אינו שומר אותה.",
        ],
        en: [
          "The WhatsApp buttons open WhatsApp with a prepared message that you can edit before sending. The WhatsApp conversation is subject to WhatsApp's privacy policy.",
          "Calls and emails are made directly from your device; the website does not store them.",
        ],
      },
    },
    {
      heading: { he: "מידע שנשמר בדפדפן שלכם", en: "Information stored in your browser" },
      body: {
        he: [
          "האתר שומר בדפדפן שלכם רק את מה שנדרש לפעולתו:",
          "• עוגייה בשם NEXT_LOCALE — השפה שבחרתם, כדי לפתוח את האתר באותה שפה בביקור הבא (נשמרת עד שנה).",
          "• הגדרות הנגישות שבחרתם (localStorage), כדי שיישמרו בין ביקורים.",
          "• סדר הצגת הפרויקטים בדף הבית (sessionStorage), שנמחק כשסוגרים את הדפדפן.",
          "המידע הזה נשאר במכשיר שלכם ואינו משמש למעקב. אפשר למחוק אותו בכל עת בהגדרות הדפדפן.",
        ],
        en: [
          "The website stores only what it needs to work in your browser:",
          "• A cookie named NEXT_LOCALE: the language you chose, so the website opens in that language next time (kept for up to one year).",
          "• The accessibility settings you chose (localStorage), so they are kept between visits.",
          "• The order of the projects shown on the homepage (sessionStorage), deleted when you close the browser.",
          "This information stays on your device and is not used for tracking. You can delete it at any time in your browser settings.",
        ],
      },
    },
    {
      heading: { he: "ללא מעקב ופרסום", en: "No tracking or advertising" },
      body: {
        he: [
          "האתר אינו משתמש בכלי ניתוח תנועה (analytics), בעוגיות פרסום או בפיקסלים למעקב. הגופנים והתמונות נטענים מהאתר עצמו ולא משירותים חיצוניים.",
        ],
        en: [
          "The website does not use analytics, advertising cookies or tracking pixels. Fonts and images are loaded from the website itself, not from external services.",
        ],
      },
    },
    {
      heading: { he: "אירוח האתר", en: "Website hosting" },
      body: {
        he: [
          "כמו כל אתר, שרת האירוח עשוי לעבד מידע טכני — כמו כתובת IP וסוג הדפדפן — כדי להציג את העמודים ולהגן על השירות.",
          "[להשלמה: ספק האירוח ומשך שמירת יומני השרת]",
        ],
        en: [
          "Like any website, the hosting server may process technical information, such as IP address and browser type, to deliver pages and protect the service.",
          "[To be completed: hosting provider and how long server logs are kept]",
        ],
      },
    },
    {
      heading: { he: "שיתוף ושמירת מידע", en: "Sharing and keeping information" },
      body: {
        he: [
          "המידע שמסרתם אינו נמכר. הוא מועבר רק לספקי השירות הנדרשים להפעלת האתר ולשליחת הפניות, או כשהדבר נדרש לפי דין.",
          "[להשלמה: כמה זמן נשמרות פניות, והיכן]",
        ],
        en: [
          "Information you give us is not sold. It is shared only with the service providers needed to run the website and deliver enquiries, or when required by law.",
          "[To be completed: how long enquiries are kept, and where]",
        ],
      },
    },
    {
      heading: { he: "הזכויות שלכם", en: "Your rights" },
      body: {
        he: [
          "אפשר לפנות אלינו כדי לבקש לעיין במידע שמסרתם, לתקן אותו או למחוק אותו.",
          "[להשלמה: התאמה לדין החל — לבדיקה משפטית]",
        ],
        en: [
          "You can contact us to ask to see, correct or delete the information you gave us.",
          "[To be completed: alignment with the applicable law — for legal review]",
        ],
      },
    },
    {
      heading: { he: "שינויים במדיניות", en: "Changes to this policy" },
      body: {
        he: ["המדיניות עשויה להתעדכן. תאריך העדכון האחרון מצוין בראש העמוד."],
        en: ["This policy may be updated. The date of the last update is shown at the top of the page."],
      },
    },
    {
      heading: { he: "יצירת קשר", en: "Contact" },
      body: {
        he: ["לשאלות בנושא פרטיות: {email} · {phone}, או דרך {contact}."],
        en: ["Privacy questions: {email} · {phone}, or through the {contact}."],
      },
    },
  ],
};

/* ------------------------------------------------------------------------ */
/*  Accessibility Statement — D-31: only implemented features, no claims     */
/* ------------------------------------------------------------------------ */
export const accessibility: LegalDocument = {
  title: { he: "הצהרת נגישות", en: "Accessibility Statement" },
  intro: {
    he: "אנחנו רוצים שהאתר של {business} יהיה נוח לשימוש לכל אחד ואחת. כאן מתוארות התאמות הנגישות הקיימות באתר, המגבלות הידועות, ודרכי הפנייה.",
    en: "We want the {business} website to be easy to use for everyone. This page describes the website's accessibility features, known limitations and how to contact us.",
  },
  sections: [
    {
      heading: { he: "התאמות באתר", en: "Accessibility features" },
      body: {
        he: [
          "• מבנה עמודים עם כותרות מסודרות, אזורים מסומנים וקישור \"דלג לתוכן הראשי\".",
          "• ניווט מלא במקלדת, עם סימון ברור של הרכיב שבפוקוס.",
          "• טקסט חלופי לתמונות בעלות משמעות.",
          "• טופס יצירת קשר עם תוויות לכל שדה, סימון שדות חובה והודעות שגיאה ברורות.",
          "• תמיכה בעברית (מימין לשמאל) ובאנגלית (משמאל לימין).",
          "• כשבמכשיר מוגדרת העדפה להפחתת תנועה, האנימציות באתר מבוטלות.",
          "• העיצוב מותאם למסכים בגדלים שונים, ממובייל ועד מחשב.",
        ],
        en: [
          "• Pages with a clear heading structure, labelled regions and a \"skip to main content\" link.",
          "• Full keyboard navigation, with a clear indicator of the focused element.",
          "• Text alternatives for meaningful images.",
          "• A contact form with a label for every field, marked required fields and clear error messages.",
          "• Support for Hebrew (right to left) and English (left to right).",
          "• When your device asks for reduced motion, the website's animations are turned off.",
          "• Layouts that adapt to screens of different sizes, from mobile to desktop.",
        ],
      },
    },
    {
      heading: { he: "תפריט הגדרות הנגישות", en: "The accessibility settings menu" },
      body: {
        he: [
          "כפתור הנגישות שבפינת המסך פותח תפריט שבו אפשר:",
          "• להגדיל או להקטין את הטקסט (87.5% עד 137.5%).",
          "• להפעיל ניגודיות גבוהה.",
          "• להדגיש קישורים.",
          "• לעבור לגופן קריא.",
          "• לעצור אנימציות.",
          "• לאפס את כל ההגדרות.",
          "ההגדרות נשמרות בדפדפן שלכם לביקורים הבאים. כל עוד לא בוחרים הגדרה, האתר מוצג בעיצוב הרגיל.",
        ],
        en: [
          "The accessibility button in the corner of the screen opens a menu where you can:",
          "• Make text larger or smaller (87.5% to 137.5%).",
          "• Turn on high contrast.",
          "• Highlight links.",
          "• Switch to a more readable font.",
          "• Stop animations.",
          "• Reset all settings.",
          "Your settings are saved in your browser for future visits. Until you choose a setting, the website keeps its normal design.",
        ],
      },
    },
    {
      heading: { he: "מגבלות ידועות", en: "Known limitations" },
      body: {
        he: [
          "האתר עדיין לא עבר בדיקת נגישות מקצועית חיצונית, ולא נבדק עם כל קוראי המסך והדפדפנים. ייתכן שחלקים מסוימים אינם נגישים במלואם.",
          "תוכן ושירותים חיצוניים, כמו וואטסאפ, אינם בשליטתנו.",
          "[להשלמה: מגבלות נוספות שיתגלו בבדיקה]",
        ],
        en: [
          "The website has not yet had an external professional accessibility review, and it has not been tested with every screen reader and browser. Some parts may not be fully accessible.",
          "External content and services, such as WhatsApp, are not under our control.",
          "[To be completed: further limitations found during a review]",
        ],
      },
    },
    {
      heading: { he: "נתקלתם בבעיה?", en: "Found a problem?" },
      body: {
        he: [
          "אם משהו באתר אינו נגיש לכם, נשמח לשמוע ולעזור: {email} · {phone}, או דרך {contact}. כדאי לציין באיזה עמוד מדובר ומה הבעיה.",
          "[להשלמה: שם האחראי/ת על הנגישות ופרטי קשר ישירים]",
        ],
        en: [
          "If something on the website is not accessible to you, please let us know and we will help: {email} · {phone}, or through the {contact}. It helps to mention the page and the problem.",
          "[To be completed: name and direct contact details of the person responsible for accessibility]",
        ],
      },
    },
  ],
};
