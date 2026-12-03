import type { Localized } from "@/i18n/config";
import type { ServiceId } from "./services";

/**
 * ============================================================================
 *  PACKAGES — Packages & Pricing page data + labels
 * ============================================================================
 *  ⚠ EVERY PACKAGE AND PRICE BELOW IS AN ILLUSTRATIVE DEMO (`demo: true`).
 *  Names, descriptions, included features, add-ons and prices are placeholders
 *  that show how the page looks. They are NOT real offers or commercial
 *  commitments, and must be replaced with real packages before publication.
 *  While any package has `demo: true`, the page shows a visible notice that
 *  the prices are temporary examples.
 *
 *  Add a package = add one object to `packages`. Delete = remove it.
 *  Prices are whole numbers in `currency` (no symbol, no commas); the page
 *  formats them for each language.
 *
 *  Required: id, demo, service, name, description, price, included.
 *  Optional: previousPrice (the crossed-out "instead of" price), addOns.
 * ============================================================================
 */
export const currency = "ILS";

export type PackageAddOn = {
  name: Localized;
  /** Additional cost, in `currency`. */
  price: number;
};

export type Package = {
  /** Unique id (lowercase, hyphens). */
  id: string;
  demo: boolean;
  /** Related service category; its icon is shown on the card. */
  service: ServiceId;
  name: Localized;
  /** One or two sentences: what the package is and who it suits. */
  description: Localized;
  /** Starting price ("from"), in `currency`. */
  price: number;
  /** Previous / reference price, shown smaller and crossed out. */
  previousPrice?: number;
  /** Starting price ("from"), in `currency`for year fee. */
  yprice: number;
  /** Previous / reference price, shown smaller and crossed out. */
  ypreviousPrice?: number;
  /** What the starting price includes. */
  included: Localized[];
  /** Optional extras and their additional cost. */
  addOns?: PackageAddOn[];
  /** Shows the "Popular" label on the card. */
  popular?: boolean;
};

export const packages: Package[] = [
  {
    id: "landing-page",
    demo: true,
    service: "landing",
    name: { he: "דף נחיתה", en: "Landing Page" },
    description: {
      he: "עמוד ממוקד אחד להשקה, לקמפיין או לאיסוף פניות.",
      en: "One focused page for a launch, a campaign or collecting enquiries.",
    },
    price: 499,
    previousPrice: 1999,
    yprice: 399,
    ypreviousPrice: 700,
    included: [
      { he: "עיצוב מותאם למותג", en: "Design tailored to your brand" },
      { he: "עיצוב לוגו מותאם ללקוח", en: "logo design" },
      { he: "התאמה למובייל, לטאבלט ולמחשב", en: "Adapted for mobile, tablet and desktop" },
      { he: "טופס יצירת קשר וכפתור וואטסאפ", en: "Contact form and WhatsApp button" },
      { he: "הגדרות SEO בסיסיות", en: "Basic SEO settings" },
    ],
    addOns: [
      { name: { he: "גרסה בשפה נוספת", en: "Additional language version" }, price: 600 },
      { name: { he: "כתיבת תוכן לעמוד", en: "Page copywriting" }, price: 450 },
    ],
  },
  {
    id: "business-website",
    demo: true,
    popular: true,
    service: "business",
    name: { he: "אתר תדמית", en: "Business Website" },
    description: {
      he: "אתר מלא שמציג את העסק, השירותים והדרך ליצור קשר.",
      en: "A complete website that presents your business, services and how to get in touch.",
    },
    price: 1199,
    previousPrice: 4500,
    yprice: 499,
    ypreviousPrice: 700,
    included: [
      { he: "עד 10 עמודים", en: "Up to 10 pages" },
      { he: "עיצוב מותאם למותג", en: "Design tailored to your brand" },
      { he: "התאמה למובייל, לטאבלט ולמחשב", en: "Adapted for mobile, tablet and desktop" },
      { he: "טופס יצירת קשר וכפתור וואטסאפ", en: "Contact form and WhatsApp button" },
      { he: "הגדרות SEO בסיסיות", en: "Basic SEO settings" },
    ],
    addOns: [
      { name: { he: "עמוד נוסף", en: "Additional page" }, price: 450 },
      { name: { he: "גרסה בשפה נוספת", en: "Additional language version" }, price: 1200 },
      { name: { he: "בלוג או עמוד עדכונים", en: "Blog or news page" }, price: 900 },
    ],
  },
  {
    id: "online-store",
    demo: true,
    service: "store",
    name: { he: "חנות אונליין", en: "Online Store" },
    description: {
      he: "חנות עם קטלוג מוצרים, סל קניות ותשלום מאובטח.",
      en: "A store with a product catalogue, shopping cart and secure checkout.",
    },
    price: 1599,
    previousPrice: 10500,
    yprice: 999,
    ypreviousPrice: 2400,
    included: [
      { he: "קטלוג מוצרים וקטגוריות", en: "Product catalogue and categories" },
      { he: "סל קניות וחיבור לסליקה", en: "Shopping cart and payment integration" },
      { he: "ממשק לניהול מוצרים והזמנות", en: "Product and order management" },
      { he: "התאמה למובייל, לטאבלט ולמחשב", en: "Adapted for mobile, tablet and desktop" },
    ],
    addOns: [
      { name: { he: "העלאת מוצרים לחנות", en: "Product upload service" }, price: 800 },
      { name: { he: "חיבור לחברת משלוחים", en: "Shipping provider integration" }, price: 1100 },
    ],
  },
  {
    id: "custom-solution",
    demo: true,
    service: "custom",
    name: { he: "פתרון מותאם", en: "Custom Solution" },
    description: {
      he: "מערכת שנבנית סביב צורך עסקי מסוים: זימון תורים, ניהול לקוחות, מאגרי מידע או חיבור בין מערכות.",
      en: "A system built around a specific business need: booking, customer management, databases or connecting systems.",
    },
    price: 6500,
    previousPrice: 7900,
    yprice: 2800,
    ypreviousPrice: 4800,
    included: [
      { he: "אפיון הצורך והתהליך", en: "Mapping the need and the process" },
      { he: "פיתוח המערכת", en: "Building the system" },
      { he: "ממשק ניהול פשוט", en: "A simple management interface" },
      { he: "הדרכה על השימוש במערכת", en: "Training on using the system" },
    ],
    addOns: [
      { name: { he: "חיבור למערכת חיצונית", en: "External system integration" }, price: 1500 },
      { name: { he: "הגדרת אחסון ושרתים", en: "Hosting and server setup" }, price: 900 },
    ],
  },
];

export const packagesContent = {
  page: {
    eyebrow: { he: "חבילות", en: "Packages" },
    title: { he: "חבילות ומחירים", en: "Packages & Pricing" },
    intro: {
      he: "כל חבילה מתחילה ממחיר בסיס ברור, ואפשר להוסיף לה רק את מה שהעסק שלכם צריך.",
      en: "Each package starts from a clear base price, and you can add only what your business needs.",
    },
    /** Shown while any package has `demo: true`. */
    demoNotice: {
      he: "המחירים המוצגים בעמוד זה הם מחירים ראשוניים לצורך התרשמות בלבד, ואינם מהווים הצעת מחיר רשמית או התחייבות למחיר סופי. המחיר הסופי ייקבע בהתאם לדרישות הלקוח, היקף הפרויקט ומורכבותו, ועשוי להשתנות בהתאם לכך.",
      en: "The packages and prices on this page are temporary examples only, not a price offer.",
    },
    listLabel: { he: "רשימת החבילות", en: "Package list" },
  },
  card: {
    /** Before the starting price. */
    from: { he: "דמי הקמה חד פעמיים החל מ - ", en: "From" },
    /** Before the previous price. */
    insteadOf: { he: "במקום", en: "Instead of" },
    yfrom: { he: "דמי דומיין, אחסון ושירות שנתי מ - ", en: "From" },
    yinsteadOf: { he: "במקום", en: "Instead of" },
    included: { he: "כלול במחיר", en: "Included in the starting price" },
    addOns: { he: "תוספות לבחירה", en: "Optional add-ons" },
    /** Label on packages with `popular: true`. */
    popular: { he: "פופולרי", en: "Popular" },
    whatsapp: { he: "כתבו בוואטסאפ", en: "Message on WhatsApp" },
    contact: { he: "צרו קשר", en: "Contact us" },
  },
};
