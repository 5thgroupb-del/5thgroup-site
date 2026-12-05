import { getDictionary } from "@/i18n/dictionaries";
import { CONTACT_REASONS, readContactValues, validateContact, type ContactReason } from "@/lib/contact";

/**
 * POST /api/contact — forwards a validated contact form submission to Formspree.
 *
 * Configuration (server-only environment variable, never exposed to the browser):
 *   FORMSPREE_ENDPOINT  the form's endpoint from the Formspree dashboard,
 *                       e.g. https://formspree.io/f/xxxxxxxx
 * See README → "Contact form delivery".
 *
 * Request to Formspree (documented AJAX submission): POST, form-encoded fields,
 * `Accept: application/json`. Formspree answers 2xx on acceptance; errors carry
 * `{ errors: [{ message }] }`, and 429 means its rate limit was hit.
 *
 * Responses: { ok: true } (200) ONLY after Formspree accepted the submission.
 * Everything else is { ok: false, error } with a 4xx/5xx status, and the form
 * shows its failure state. There is no "simulate success" mode.
 */

const MAX_BODY = 20_000; // characters; the form's own limits stay well below this
const FORMSPREE_PREFIX = "https://formspree.io/f/";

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

  // Honeypot: people never see this field. Rejected honestly (no fake success), never forwarded.
  if (typeof body.website === "string" && body.website.trim() !== "") return fail(400, "rejected");

  const values = readContactValues((key) => body[key]);
  if (Object.keys(validateContact(values)).length > 0) return fail(422, "invalid");
  const reason = CONTACT_REASONS.includes(values.reason as ContactReason) ? (values.reason as ContactReason) : null;
  const locale = body.locale === "en" ? "en" : "he";

  // ---- Configuration ----------------------------------------------------
  const endpoint = process.env.FORMSPREE_ENDPOINT?.trim();
  if (!endpoint || !endpoint.startsWith(FORMSPREE_PREFIX)) {
    console.warn(
      `[contact] NOT SENT — FORMSPREE_ENDPOINT is ${endpoint ? `not a ${FORMSPREE_PREFIX}… URL` : "not set"}.`,
    );
    return fail(503, "not_configured");
  }

  // ---- Compose (only the validated, trimmed fields are forwarded) ---------
  const fields = new URLSearchParams({
    name: values.name,
    phone: values.phone,
    ...(values.email ? { email: values.email } : {}),
    reason: reason ? getDictionary("he").contactForm.reasons[reason] : "—",
    message: values.message,
    language: locale,
  });

  // ---- Send ---------------------------------------------------------------
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: fields,
      signal: AbortSignal.timeout(10_000),
    });

    if (response.ok) return Response.json({ ok: true });

    const result = (await response.json().catch(() => null)) as { errors?: { message?: unknown }[] } | null;
    const detail = Array.isArray(result?.errors) ? result.errors.map((e) => String(e?.message ?? "")).join("; ") : "";
    console.error(`[contact] NOT SENT — Formspree answered ${response.status}${detail ? `: ${detail}` : ""}`);
    return response.status === 429 ? fail(429, "rate_limited") : fail(502, "delivery_failed");
  } catch (error) {
    console.error("[contact] NOT SENT — request to Formspree failed:", error instanceof Error ? error.name : error);
    return fail(502, "delivery_failed");
  }
}
