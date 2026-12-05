import type { Localized } from "@/i18n/config";

/**
 * ============================================================================
 *  BUSINESS DETAILS — ALL VALUES BELOW ARE PLACEHOLDERS
 * ============================================================================
 *  Replace each value marked `PLACEHOLDER` with real information before
 *  publication. Every component reads from this file; nothing else needs
 *  to change.
 *
 *  - The phone / WhatsApp numbers are deliberately fake (000 0000).
 *  - `example.com` is a reserved domain and cannot receive real email.
 *  - Social links are empty until real accounts exist; empty links are hidden.
 * ============================================================================
 */
export const business = {
  /** Brand name as displayed in text. */
  name: "5THGROUP",

  /** PLACEHOLDER — Display format of the phone number. */
  phoneDisplay: "052-251-2546",
  /** PLACEHOLDER — E.164 format used for `tel:` links. */
  phoneE164: "+972522512546",

  /** PLACEHOLDER — WhatsApp number in international format, digits only (no +, no spaces). */
  whatsappNumber: "972522512546",

  /** PLACEHOLDER — Public business email. */
  email: "5thgroupb@gmail.com",

  /** PLACEHOLDER — Optional physical address. `null` hides it everywhere. */
  address: null as Localized | null,

  /** PLACEHOLDER — Social profiles. Leave a value empty ("") to hide it. */
  social: {
    instagram: "",
    facebook: "https://www.facebook.com/profile.php?id=61597179542171",
    linkedin: "",
  },

  /** True while the values above are placeholders. Set to false after replacing them. */
  isPlaceholder: true,
} as const;
