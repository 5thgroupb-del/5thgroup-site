import { getDictionary } from "@/i18n/dictionaries";
import { CONTACT_REASONS, readContactValues, validateContact, type ContactReason } from "@/lib/contact";

/**
 * POST /api/contact — delivers a contact form submission by email via Resend.
 *
 * Configuration (server-only environment variables, never exposed to the browser):
 *   RESEND_API_KEY      Resend API key (re_…)
 *   CONTACT_TO_EMAIL    business inbox that receives the enquiries
 *   CONTACT_FROM_EMAIL  sender on a domain verified in Resend, e.g. "5THGROUP <website@your-domain>"
 * See README → "Contact form delivery".
 *
 * Responses: { ok: true } (200) ONLY after Resend accepted the email.
 * Everything else is { ok: false, error } with a 4xx/5xx status, and the form
 * shows its failure state. There is no "simulate success" mode.
 */

const RESEND_URL = "https://api.resend.com/emails";
const MAX_BODY = 20_000; // characters; the form's own limits stay well below this

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  // ---- Parse and validate -------------------------------------------------
  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return fail(413, "too_large");
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fail(400, "invalid");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "invalid");
  }

  // Honeypot: people never see this field. Rejected honestly (no fake success).
  if (typeof body.website === "string" && body.website.trim() !== "") return fail(400, "rejected");

  const values = readContactValues((key) => body[key]);
  if (Object.keys(validateContact(values)).length > 0) return fail(422, "invalid");
  const reason = CONTACT_REASONS.includes(values.reason as ContactReason) ? (values.reason as ContactReason) : null;
  const locale = body.locale === "en" ? "en" : "he";

  // ---- Configuration ----------------------------------------------------
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    const missing = [!apiKey && "RESEND_API_KEY", !to && "CONTACT_TO_EMAIL", !from && "CONTACT_FROM_EMAIL"].filter(Boolean);
    console.warn(`[contact] NOT SENT — email delivery is not configured (missing: ${missing.join(", ")}).`);
    return fail(503, "not_configured");
  }

  // ---- Compose (plain text only, so nothing the visitor types is rendered as HTML) ----
  const reasons = getDictionary("he").contactForm.reasons;
  const text = [
    "פנייה חדשה מהאתר / New website enquiry",
    "",
    `שם / Name: ${values.name}`,
    `טלפון / Phone: ${values.phone}`,
    `אימייל / Email: ${values.email || "—"}`,
    `נושא / Reason: ${reason ? reasons[reason] : "—"}`,
    `שפת האתר / Site language: ${locale}`,
    "",
    "הודעה / Message:",
    values.message,
  ].join("\n");

  // ---- Send ---------------------------------------------------------------
  try {
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `פנייה חדשה מהאתר / New enquiry: ${values.name}`,
        text,
        ...(values.email ? { reply_to: values.email } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const result = (await response.json().catch(() => null)) as { id?: unknown; name?: unknown; message?: unknown } | null;

    if (response.ok && typeof result?.id === "string") return Response.json({ ok: true });

    console.error(`[contact] NOT SENT — Resend answered ${response.status}: ${String(result?.name ?? "")} ${String(result?.message ?? "")}`.trim());
    return fail(502, "delivery_failed");
  } catch (error) {
    console.error("[contact] NOT SENT — request to Resend failed:", error instanceof Error ? error.name : error);
    return fail(502, "delivery_failed");
  }
}
