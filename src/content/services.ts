import type { Localized } from "@/i18n/config";

/**
 * The four service categories (homepage Services section + footer).
 * Phase 2: titles only (used by the footer).
 * Phase 3 extends each entry with description, purpose, benefit and icon.
 */
export type Service = {
  id: "landing" | "business" | "store" | "custom";
  title: Localized;
};

export const services: Service[] = [
  { id: "landing", title: { he: "דפי נחיתה", en: "Landing Pages" } },
  { id: "business", title: { he: "אתרי תדמית לעסקים", en: "Business Websites" } },
  { id: "store", title: { he: "חנויות אונליין", en: "Online Stores" } },
  { id: "custom", title: { he: "פתרונות דיגיטליים מותאמים", en: "Custom Digital Solutions" } },
];
