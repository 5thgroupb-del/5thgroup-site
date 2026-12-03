import type { Locale, Localized } from "@/i18n/config";
import { business } from "./business";

/**
 * ============================================================================
 *  WHATSAPP — number and pre-filled message templates
 * ============================================================================
 *  The number comes from src/config/business.ts (`whatsappNumber`, PLACEHOLDER).
 *  Edit message wording here. `{package}` / `{project}` are replaced with the
 *  package or project name.
 * ============================================================================
 */
export const whatsappMessages = {
  general: {
    he: "היי 5THGROUP, הגעתי דרך האתר ואשמח לשמוע פרטים נוספים.",
    en: "Hi 5THGROUP, I found you through your website and would like to know more.",
  },
  /** Used by package cards (Phase 5). */
  package: {
    he: "היי 5THGROUP, אני מתעניין/ת בחבילת \"{package}\" ואשמח לקבל פרטים נוספים.",
    en: "Hi 5THGROUP, I'm interested in the \"{package}\" package and would like more details.",
  },
  /** Used by project detail pages (Phase 4). `{project}` = project name. */
  project: {
    he: "היי 5THGROUP, ראיתי באתר את הפרויקט \"{project}\" ואשמח לשמוע על פתרון דומה לעסק שלי.",
    en: "Hi 5THGROUP, I saw the \"{project}\" project on your website and would like to hear about something similar for my business.",
  },
  /** Used by the contact section (Phase 3/6). */
  contact: {
    he: "היי 5THGROUP, אשמח לתאם שיחה קצרה לגבי פרויקט חדש.",
    en: "Hi 5THGROUP, I'd like to schedule a short call about a new project.",
  },
} satisfies Record<string, Localized>;

export type WhatsappMessageKey = keyof typeof whatsappMessages;

/**
 * Build a WhatsApp click-to-chat URL (https://wa.me/<number>?text=<message>).
 * Hebrew text is UTF-8 percent-encoded, which WhatsApp displays correctly.
 */
export function whatsappUrl(
  locale: Locale,
  key: WhatsappMessageKey = "general",
  vars: Record<string, string> = {},
) {
  const text = Object.entries(vars).reduce(
    (msg, [name, value]) => msg.replaceAll(`{${name}}`, value),
    whatsappMessages[key][locale],
  );
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
