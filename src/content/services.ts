import type { LucideIcon } from "lucide-react";
import { Blocks, LayoutTemplate, MousePointerClick, ShoppingBag } from "lucide-react";
import type { Localized } from "@/i18n/config";

/**
 * ============================================================================
 *  SERVICES — the four service categories
 * ============================================================================
 *  Used by the homepage Services section, the footer, and (Phase 4) the
 *  project filter. The ids double as project categories.
 *
 *  Each card answers three questions in plain language:
 *  what it is (`description`), what it is for (`purpose`), and how it helps
 *  the customer (`benefit`). Edit the wording here.
 * ============================================================================
 */
export type ServiceId = "landing" | "business" | "store" | "custom";

export type Service = {
  id: ServiceId;
  icon: LucideIcon;
  title: Localized;
  /** Short singular label used as a project's "product type". */
  productType: Localized;
  description: Localized;
  purpose: Localized;
  benefit: Localized;
};

export const services: Service[] = [
  {
    id: "landing",
    icon: MousePointerClick,
    title: { he: "דפי נחיתה", en: "Landing Pages" },
    productType: { he: "דף נחיתה", en: "Landing page" },
    description: {
      he: "עמוד יחיד וממוקד, שבנוי סביב מסר אחד ופעולה אחת.",
      en: "A single, focused page built around one message and one action.",
    },
    purpose: {
      he: "להשקת מוצר, לקמפיין או לאיסוף פניות.",
      en: "For a product launch, a campaign, or collecting enquiries.",
    },
    benefit: {
      he: "הופך מבקרים לפניות, בזמן קצר ובתקציב נגיש.",
      en: "Turns visitors into enquiries, quickly and on an accessible budget.",
    },
  },
  {
    id: "business",
    icon: LayoutTemplate,
    title: { he: "אתרי תדמית לעסקים", en: "Business Websites" },
    productType: { he: "אתר תדמית", en: "Business website" },
    description: {
      he: "אתר מלא שמציג את העסק, השירותים והדרך ליצור קשר.",
      en: "A complete website that presents the business, its services and how to get in touch.",
    },
    purpose: {
      he: "לבנות נוכחות דיגיטלית מקצועית ואמינה.",
      en: "To build a professional, trustworthy online presence.",
    },
    benefit: {
      he: "לקוחות מבינים מהר מי אתם, וקל להם לפנות.",
      en: "Customers quickly understand who you are, and contacting you is easy.",
    },
  },
  {
    id: "store",
    icon: ShoppingBag,
    title: { he: "חנויות אונליין", en: "Online Stores" },
    productType: { he: "חנות אונליין", en: "Online store" },
    description: {
      he: "חנות עם קטלוג מוצרים, סל קניות ותשלום מאובטח.",
      en: "A store with a product catalogue, shopping cart and secure checkout.",
    },
    purpose: {
      he: "למכור מוצרים ברשת, בכל שעה.",
      en: "To sell products online, at any hour.",
    },
    benefit: {
      he: "ערוץ מכירה נוסף שקל לנהל ולעדכן בעצמכם.",
      en: "An extra sales channel that is easy to manage and update yourself.",
    },
  },
  {
    id: "custom",
    icon: Blocks,
    title: { he: "פתרונות דיגיטליים מותאמים", en: "Custom Digital Solutions" },
    productType: { he: "פתרון מותאם", en: "Custom solution" },
    description: {
      he: "מערכות ניהול תוכן ולקוחות, זימון תורים, מאגרי מידע, אחסון וחיבורים בין מערכות.",
      en: "Content and customer management, appointment booking, databases, hosting and system integrations.",
    },
    purpose: {
      he: "לפתור צורך עסקי שאין לו פתרון מדף.",
      en: "To solve a business need that off-the-shelf tools don't cover.",
    },
    benefit: {
      he: "חוסך עבודה ידנית ומסדר את התהליכים בעסק.",
      en: "Saves manual work and brings order to everyday processes.",
    },
  },
];

export const serviceById = (id: ServiceId) => services.find((service) => service.id === id)!;
