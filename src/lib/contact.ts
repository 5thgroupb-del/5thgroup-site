/**
 * Contact form rules, shared by the form (client) and /api/contact (server),
 * so both always validate the same way. Returns error keys; the form maps
 * them to the visitor's language (contactForm.errors in the dictionaries).
 */
export const CONTACT_REASONS = ["landing", "business", "store", "custom", "packages", "other"] as const;
export type ContactReason = (typeof CONTACT_REASONS)[number];

export type ContactField = "name" | "phone" | "email" | "message";
export type ContactErrorKey = "nameRequired" | "phoneRequired" | "phoneInvalid" | "emailInvalid" | "messageRequired";

/** Upper limits (characters). Generous for people, small enough to stop abuse. */
export const CONTACT_MAX = { name: 100, phone: 30, email: 254, message: 5000 } as const;

export type ContactValues = Record<ContactField | "reason", string>;

export function validateContact(values: ContactValues): Partial<Record<ContactField, ContactErrorKey>> {
  const errors: Partial<Record<ContactField, ContactErrorKey>> = {};
  const { name, phone, email, message } = values;

  if (name.length < 2 || name.length > CONTACT_MAX.name || /[\r\n]/.test(name)) errors.name = "nameRequired";

  const digits = phone.replace(/[\s\-().+]/g, "");
  if (!phone) errors.phone = "phoneRequired";
  else if (phone.length > CONTACT_MAX.phone || !/^[+\d\s\-().]+$/.test(phone) || !/^\d{9,15}$/.test(digits))
    errors.phone = "phoneInvalid";

  if (email && (email.length > CONTACT_MAX.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)))
    errors.email = "emailInvalid";

  if (!message || message.length > CONTACT_MAX.message) errors.message = "messageRequired";

  return errors;
}

/** Trimmed string values from FormData or a parsed JSON body. */
export function readContactValues(get: (key: string) => unknown): ContactValues {
  const value = (key: string) => {
    const raw = get(key);
    return typeof raw === "string" ? raw.trim() : "";
  };
  return { name: value("name"), phone: value("phone"), email: value("email"), reason: value("reason"), message: value("message") };
}
