# 5THGROUP — Project Status

_Last updated: 2026-12-03 (end of Phase 6; handoff review)_

## Current phase

**Phase 6 — Contact and form integration: COMPLETE (code and configuration). Waiting for user approval before Phase 7.**

Real email delivery is implemented but **not active**: it needs the Resend details listed under "Blockers". Until they are set, every form submission shows the failure message. This is honest; success is never shown without delivery.

Git:
- Local repository with no remote. Nothing has been pushed; pushing requires explicit approval.
- Commits: `6148518` Phase 1, `9de5fc3` Phase 2, `5109245` Phase 3, `ba359c7` Phase 4, `20b5ba7` Phase 5, `30d7da5` Phase 6. Working tree clean at handoff.

## Overall completion

| Phase | Name | Status |
|---|---|---|
| 0 | Project audit and development plan | Completed · approved |
| 1 | Foundation and global design system | Completed · approved (incl. D-1) |
| 2 | Global components and multilingual infrastructure | Completed · approved |
| 3 | Homepage | Completed · approved 2026-12-03 |
| 4 | Projects and dynamic project pages | Completed · approved 2026-12-03 (commit `ba359c7`) |
| 5 | Packages and pricing | Completed · accepted 2026-12-03: the user started Phase 6 (commit `20b5ba7`) |
| 6 | Contact and form integration | Completed · awaiting approval (delivery needs Resend credentials) |
| 7 | SEO, legal pages (incl. Accessibility Statement, D-31), final content | Not started |
| 8 | Final polish and critical QA | Not started |

## Completed in Phase 6

1. **Contact page** (`src/app/[locale]/contact/page.tsx`) replaces the placeholder (D-41).
   - It reuses the homepage Contact section, now `src/components/contact/ContactSection.tsx`: eyebrow, main heading (**h1** on this page), supporting text, phone, email, address (hidden while `business.address` is `null`), "Call now" and WhatsApp buttons, and the **shared** contact form (form title h2).
   - Page title and meta description per language; not `noindex`. Full SEO is Phase 7.
   - The homepage section is unchanged (h2 heading, h3 form title).
2. **Email delivery** (`src/app/api/contact/route.ts`, D-42):
   - `POST /api/contact` validates the submission and sends a plain-text email through the Resend REST API (`fetch`, no new dependency), using `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (server-only).
   - Answers `{ ok: true }` **only** when Resend accepted the email (2xx with an email id). Otherwise it answers `{ ok: false, error }`: `invalid` 400/422, `rejected` 400 (honeypot), `too_large` 413, `not_configured` 503, `delivery_failed` 502. `GET` returns 405.
   - Without configuration: 503 plus the server log line `[contact] NOT SENT — email delivery is not configured (missing: …)` (D-43). No simulate mode.
   - The visitor's email, when given, becomes the email's reply-to address.
3. **Validation and spam prevention** (`src/lib/contact.ts`, D-44): one set of rules for the form and the server, length limits (also `maxLength` on the inputs), honeypot, body-size limit, single-line name, plain-text email only.
4. **Form** (`src/components/contact/ContactForm.tsx`): now uses the shared rules. States are unchanged (D-28): idle, validation error, submitting (button disabled, `aria-busy`, "sending" label, duplicate submissions ignored), success (only after `{ ok: true }`, then the form resets), failure (input kept, retry possible).
5. **Configuration docs**: `.env.example` explains the three variables. README has a new "Contact form delivery (Resend)" section with the setup steps and updated "where to edit" rows.

### Files changed in Phase 6

Created:
- `src/app/api/contact/route.ts`
- `src/lib/contact.ts`

Moved:
- `src/components/home/ContactSection.tsx` + `.module.css` → `src/components/contact/` (+ `level` prop)

Modified:
- `src/app/[locale]/contact/page.tsx` (real page)
- `src/app/[locale]/page.tsx` (import path)
- `src/components/contact/ContactForm.tsx` (shared rules, `maxLength`)
- `src/content/home.ts` (`contact.pageDescription`)
- `src/components/layout/ComingSoon.tsx` (comment only)
- `.env.example`, `README.md`, the three tracking docs

`src/` now has 83 files. No new npm dependencies.

## Verification performed (Phase 6)

| Check | Result |
|---|---|
| `tsc` / `eslint` / `next build` | Pass. `/he/contact` and `/en/contact` are static; `/api/contact` is dynamic |
| HTTP | `/he/contact`, `/en/contact` 200 · `/he/contact/x` 404 |
| API (curl, no Resend settings) | GET 405 · invalid JSON 400 · JSON array 400 · honeypot 400 `rejected` · missing name / bad phone / bad email / newline in name / message over 5000 → 422 · body over 20,000 → 413 · valid → **503 `not_configured`** and the server log says "NOT SENT", naming the 3 missing variables |
| API against the **real Resend API with a deliberately invalid key** (made-up test data) | Resend answered 401 "API key is invalid" → route 502 `delivery_failed`, logged "NOT SENT — Resend answered 401" |
| Secrets in the browser bundle | None: no `RESEND_API_KEY`, `CONTACT_TO_EMAIL` or `api.resend.com` in `.next/static` |
| Phase 6 browser checks (headless Chrome, DevTools protocol script) | **51/51 pass**. See the coverage list below |
| Regressions | Phase 3 homepage **57/57**, Phase 4 projects **61/61**, Phase 5 packages **84/84** |
| Screenshots reviewed | Contact HE and EN desktop, HE tablet, HE mobile, HE mobile with every accessibility option at maximum and validation errors shown |

The Phase 6 browser checks cover:
- **Page (HE and EN)**: one h1 and the form title h2; title, description, indexable, direction; phone link and call button (`tel:`), email (`mailto:`), WhatsApp link (contact message in the page language, new tab, labelled); address hidden; fields name\*, phone\*, email, reason (6 options), message\*; honeypot hidden and unfocusable; submit and reset; desktop two columns in reading order.
- **Validation**: an empty submit marks name, phone and message, shows the summary alert and focuses the first field; errors are linked with `aria-describedby`; editing clears that field's error; invalid phone and email are flagged; nothing is sent while fields are invalid.
- **Real route (not configured)**: failure message, never success; input kept; retry possible; focus moves to the message. English page shows the English failure text.
- **Mocked responses in the browser (UI only, no delivery claimed)**:
  - A slow `{ ok: true }` shows the loading state (disabled, `aria-busy`, "sending"); a second submit is ignored (1 request); then the success message, and the form resets.
  - `200 { ok: false }`, `200` with a non-JSON body, `500` and a network error all show failure with the input kept.
  - Retrying after a failure can succeed.
- **Reset** clears values, errors and messages.
- **Keyboard**: tab order name → phone → email → reason → message → submit → reset (honeypot skipped).
- **Navigation**: header CTA and footer link go to the Contact page; the language switcher keeps the page; the homepage section keeps its h2/h3.
- **Layouts**: tablet and mobile stack the form below the details, controls ≥44px, no overflow (HE and EN).
- **Accessibility settings**: every option at maximum (with validation errors shown at 390px), no overflow at 390, 820 and 1440px.
- No JS errors (the expected 503/500 network messages from the tests are excluded).

Test tooling note: the headless-Chrome check scripts (`p3`–`p6`) live in the session's temporary scratchpad, **not in the repository** (per the minimal-testing rule). They are not available to a new session; the results above are the record.

Issues found and fixed during Phase 6 (all in the test scripts, not the product):
1. The honeypot check measured the input instead of its 1px clipped wrapper.
2. After client-side navigation Next keeps the previous page hidden in the DOM, so the h1 check now counts visible headings only.
3. The Phase 3 homepage check "button disabled while sending" sampled after 30ms. The real route now answers faster than that, so it now records whether the button was disabled at any point.

Not verified:
- **A real successful delivery to an inbox** (no Resend credentials; see Blockers).
- Real mobile devices, Safari/iOS and Firefox, screen readers.
- A real WhatsApp chat or phone call (placeholder number).
- The dev server, and the deployed site on Vercel (not deployed).

## In progress

- None. No code was changed after commit `30d7da5`; only this handoff review of the docs.

## Pending

- User approval of Phase 6.
- Enabling real delivery once the Resend details exist (configuration only, no code change).
- Phases 7–8. Phase 7 includes the Accessibility Statement (D-31). All work follows the lean-architecture rule (D-32).

## Blockers

Not blocking Phase 7, but **required to turn on real email delivery**:
1. A Resend account and an API key → `RESEND_API_KEY`.
2. The business inbox that should receive enquiries → `CONTACT_TO_EMAIL`.
3. A sending address on a domain verified in Resend (needs the production domain and access to its DNS) → `CONTACT_FROM_EMAIL`. For a first test only, `onboarding@resend.dev` works, but then Resend delivers only to the Resend account's own email address.
4. The three variables set in `.env.local` (local) and in Vercel's environment variables (production), then one real test submission.

Before launch, the real business details are also needed: phone, WhatsApp number, public email, address (optional), domain, logo, real packages and prices, real projects and images. They are placeholders in `src/config/business.ts` and the content files.

## Known issues / notes

1. **Real delivery is not active** until the Resend details above are set. Until then every valid submission (homepage and Contact page) shows the failure message, and the server logs "NOT SENT".
2. No CAPTCHA and no rate limiting; spam prevention is the honeypot plus server validation and limits (D-44). If spam becomes a problem, Vercel's firewall rules or a CAPTCHA can be added.
3. The email contact details shown on the site (`hello@example.com`, `050-000-0000`) are placeholders and do not work.
4. **All packages and prices are illustrative demo content** (`demo: true`). The page says so visibly until every package is marked `demo: false`.
5. **All 12 projects and all 22 images are temporary demo content.** The projects are fictional.
6. Terms and Privacy are still temporary placeholders (Phase 7). The Contact page does not know which package or project the visitor came from.
7. **Phase 4 limitation (kept):** opening a filtered Projects link (`?type=`) briefly shows all projects before the filter applies (D-34).
8. **Phase 4 limitation (kept):** switching language on a filtered Projects page resets the filter to All.
9. The header "Projects" link is marked current on project detail pages too (intended).
10. On 404 pages the browser also requests `/favicon.ico` (404); harmless.
11. On mobile, the floating WhatsApp and accessibility buttons can overlap the edges of the content while scrolling.
12. There is no "next/previous project" navigation (not in the spec).

## Exact next recommended action

The user reviews Phase 6:
- Run `npm run dev`, open `/he/contact` and `/en/contact`, and try the validation and a submission (it will show the failure message until Resend is configured).
- Optionally enable delivery now: follow README → "Contact form delivery (Resend)", set the three variables in `.env.local`, restart, and send one test enquiry.
- Then approve.

Then **Phase 7 — SEO, legal pages and final content**: per-page metadata, sitemap, robots, canonical and hreflang, Open Graph, Schema.org; Terms of Use, Privacy Policy and the Accessibility Statement (D-31, footer link, no unverified claims); final content pass with placeholders clearly marked. Follow D-32.
