# 5THGROUP — Project Status

_Last updated: 2026-12-03 (end of Phase 7)_

## Current phase

**Phase 7 — SEO, legal pages and final content: COMPLETE. Waiting for user approval before Phase 8.**

Git:
- Local repository with no remote. Nothing has been pushed; pushing requires explicit approval.
- Commits:
  - `6148518` Phase 1
  - `9de5fc3` Phase 2
  - `5109245` Phase 3
  - `ba359c7` Phase 4
  - `20b5ba7` Phase 5
  - `30d7da5` Phase 6
  - `4a7333e` docs-only handoff review
  - the Phase 7 commit: its hash is in the Phase 7 report and in `git log`

## Overall completion

| Phase | Name | Status |
|---|---|---|
| 0 | Project audit and development plan | Completed · approved |
| 1 | Foundation and global design system | Completed · approved (incl. D-1) |
| 2 | Global components and multilingual infrastructure | Completed · approved |
| 3 | Homepage | Completed · approved 2026-12-03 |
| 4 | Projects and dynamic project pages | Completed · approved 2026-12-03 (`ba359c7`) |
| 5 | Packages and pricing | Completed · accepted 2026-12-03 (`20b5ba7`) |
| 6 | Contact and form integration | Completed · approved 2026-12-03 (`30d7da5`). Real delivery stays inactive until the Resend details exist (accepted by the user) |
| 7 | SEO, legal pages (incl. Accessibility Statement, D-31), final content | Completed · awaiting approval |
| 8 | Final polish and critical QA | Not started |

## Completed in Phase 7

1. **SEO metadata** (D-46):
   - **Texts:** every page has its own title and meta description in both languages, all in `src/content/seo.ts`. Project detail pages use the project's name and summary.
   - **Builder:** `pageMetadata()` in `src/lib/seo.ts` adds a self-referencing canonical (query strings like `?type=` dropped) and hreflang `he-IL` / `en` / `x-default` (→ Hebrew).
   - **Open Graph and Twitter:** title, description, URL, locale and alternate locale, and a 1200×630 share image, plus a large-image Twitter card.
2. **Technical SEO** (D-45):
   - `/sitemap.xml`: 19 pages × 2 languages = 38 URLs with hreflang alternates. No `lastModified`, because there are no real dates.
   - `/robots.txt`.
   - **Until `NEXT_PUBLIC_SITE_URL` is set**, every page is `noindex, nofollow` and robots.txt is `Disallow: /`, so placeholder URLs can never be indexed. With the domain set, robots allows crawling (except `/api/`) and lists the sitemap.
3. **Structured data** (D-47): a Schema.org Organization + WebSite on the homepage. Phone, email, logo and social profiles are added only once they are real; placeholders never appear in it.
4. **Legal pages** (D-48): Terms of Use (`/terms`), Privacy Policy (`/privacy`) and Accessibility Statement (`/accessibility`), in Hebrew and English.
   - **Structure:** shared component `src/components/legal/LegalDocument.tsx`, with the content in `src/content/legal.ts`.
   - **Draft notice:** each page shows a visible notice: initial draft, not legally reviewed, not legal advice, to be reviewed before publication.
   - **Missing facts:** 12 per language, highlighted as "[להשלמה: …]" / "[To be completed: …]".
   - **Business details:** inserted from `business.ts`, together with links to the other legal pages and Contact.
   - **Privacy Policy:** describes only what the site really does.
   - **Accessibility Statement (D-31):** lists only implemented features and the real panel options, states known limitations (no external professional review, not tested with every screen reader or browser), and makes no WCAG, conformance-level or compliance claim.
   - **Footer:** the legal navigation now links all three pages.
5. **Content review and cleanup** (D-49):
   - Both languages reviewed on every page: no leftover development text, no untranslated interface sentences in Hebrew, every image has an `alt` attribute (the hero background is intentionally decorative), and one h1 per page.
   - One Hebrew Privacy sentence was rephrased to avoid awkward mixed-direction punctuation.
   - `ComingSoon` and the unused dictionary keys (`comingSoon`, `pages`, `meta`) were deleted, and stale "Phase N" source comments were updated.
   - README now has a "Before publication — replace or confirm" checklist, and `.env.example` explains the domain variable.

### Files changed in Phase 7

Created:
- `src/content/seo.ts`
- `src/lib/seo.ts`
- `src/app/sitemap.ts`
- `src/app/robots.ts`
- `src/content/legal.ts`
- `src/components/legal/LegalDocument.tsx` + `.module.css`
- `src/app/[locale]/accessibility/page.tsx`
- `public/images/og/default.jpg`

Deleted:
- `src/components/layout/ComingSoon.tsx`

Modified:
- Pages and layout: the `[locale]` layout (defaults + noindex rule), the homepage (metadata + JSON-LD), Projects, the project detail template, Packages, Contact, Terms and Privacy (now real pages).
- `Footer.tsx` (Accessibility Statement link) and `navigation.ts` (`routes.accessibility`).
- Data and config:
  - `images.ts`: `ogDefault`
  - `home.ts`, `projects.ts`, `packages.ts`: meta texts moved out
  - the dictionaries: removed keys and a new footer label
  - comments only in `whatsapp.ts`, `services.ts` and `i18n/config.ts`
- Docs: `README.md`, `.env.example`, `docs/IMAGE_CREDITS.md`, the three tracking docs.

`src/` has 90 files. No new dependencies.

## Verification performed (Phase 7)

| Check | Result |
|---|---|
| `tsc` / `eslint` / `next build` | Pass. Legal pages are static; `robots.txt` and `sitemap.xml` are prerendered |
| HTTP | `/robots.txt` 200 text/plain · `/sitemap.xml` 200 application/xml · `/he` and `/en` `/terms`, `/privacy`, `/accessibility` 200 · `/he/terms/x`, `/he/accessibility/x` 404 |
| **Test A: no domain set** (the committed default) | robots.txt `Disallow: /`; every page `noindex, nofollow`; sitemap 38 URLs. **Phase 7 browser checks 230/230** |
| **Test B: `NEXT_PUBLIC_SITE_URL=https://example.com`** (reserved test domain, build only, not committed) | robots.txt allows `/`, disallows `/api/`, lists the sitemap; sitemap and canonical URLs use the domain; pages indexable. **Phase 7 checks 230/230**; regressions Phase 4 **61/61**, Phase 5 **84/84**, Phase 6 **51/51** |
| Regressions on the final build | Homepage (Phase 3) **57/57** |
| Screenshots reviewed | Accessibility Statement HE desktop, Privacy HE desktop and mobile, Terms EN desktop, Accessibility Statement HE mobile with every accessibility option at maximum |
| Browser console | No JS errors |

The Phase 7 browser checks (9 representative pages × 2 languages, plus legal pages) cover:
- **Every page:** title and description, one visible h1, `lang`/`dir`, canonical equals the page itself, hreflang he-IL/en/x-default, Open Graph fields and image, Twitter card, robots matching the domain setting, every image has an `alt` attribute, no leftover development text, Hebrew pages without untranslated sentences.
- **Uniqueness:** all 18 titles and all 18 descriptions are unique.
- **Other pages:** a filtered Projects URL keeps a clean canonical; the 404 page is noindex.
- **JSON-LD (homepage, both languages):** valid JSON, Organization + WebSite, correct URL, no placeholder phone/email/logo. Inner pages carry no JSON-LD.
- **Legal pages (3 × 2 languages):**
  - h1 then h2 sections; the visible draft notice; highlighted missing facts including the last-updated date; tokens replaced, with email, phone and Contact links.
  - No WCAG, compliance or legal-advice claims.
  - The Accessibility Statement lists the real panel options and the known limitations; the Privacy Policy names the real storage and Resend; Terms links to Privacy and Accessibility.
- **Navigation:** footer legal links in both languages; the language switcher keeps the legal page; footer link navigation works.
- **Layout and accessibility settings:** no overflow at 390 / 820 / 1440px, also with every accessibility option at maximum.

Issues found and fixed during Phase 7:
1. The JSON-LD `<` escape was first written so that it did nothing; it was rewritten and verified to output a literal `<`.
2. A Hebrew Privacy sentence started with the Latin brand name, which placed the punctuation awkwardly; it was rephrased.
3. Test-script issues, not product bugs:
   - The `alt` check treated the decorative hero image (`alt=""`, intended since Phase 3) as missing.
   - The JSON-LD placeholder check matched the test domain `example.com`.
   - The earlier "indexable" checks in the Phase 4–6 suites fail without a domain by design (D-45), so those suites were run on the test-domain build.

Not verified:
- Search-engine and social-preview validators (Google Rich Results, Facebook/LinkedIn debuggers): they need a public URL.
- Real devices, Safari/Firefox, screen readers; the dev server; a Vercel deployment.
- Legal correctness of the drafts (requires a qualified review).

## In progress

- None.

## Pending

- User approval of Phase 7.
- Phase 8 — final polish and critical QA.
- Before publication: everything in README → "Before publication — replace or confirm".

## Blockers

None for Phase 8. Before launch:
1. Confirmed production domain → `NEXT_PUBLIC_SITE_URL` (until then nothing is indexable).
2. Real business details in `src/config/business.ts` (phone, WhatsApp, email, address if any, socials), then `isPlaceholder: false`.
3. Final logo and favicon.
4. Resend: API key, recipient inbox, sender on a verified domain (real delivery).
5. Real projects, packages and prices, and images (or confirmation to keep specific stock images).
6. Legal review of the three documents, with every "[To be completed: …]" filled, then `legalContent.draft: false`.

## Known issues / notes

1. **Not indexable yet by design** (D-45) until the domain is set.
2. **Legal pages are drafts** with visible notices and highlighted missing facts.
3. **Real email delivery is inactive** until the Resend details are set. Every valid submission shows the failure message (never a false success).
4. **Demo content:** 12 fictional projects, 4 illustrative packages and prices (with a visible notice), and 23 temporary stock images. Business contact details are placeholders.
5. No CAPTCHA or rate limiting on the form (D-44).
6. **Phase 4 limitation (kept):** a filtered Projects link (`?type=`) briefly shows all projects before the filter applies (D-34).
7. **Phase 4 limitation (kept):** switching language on a filtered Projects page resets the filter.
8. The Contact page does not know which package or project the visitor came from.
9. On 404 pages the browser also requests `/favicon.ico` (404); harmless until a final favicon set exists.
10. On mobile, the floating WhatsApp and accessibility buttons can overlap content edges while scrolling.
11. Open Graph image and favicon are placeholders (hero stock crop / "5" mark).

## Exact next recommended action

The user reviews Phase 7:
- Run `npm run dev` and open `/he/terms`, `/he/privacy`, `/he/accessibility` and the English versions.
- Read the drafts, note the highlighted missing facts, and check the footer links.
- Optionally view the page source of any page for the title, description, canonical, hreflang and Open Graph tags, and open `/robots.txt` and `/sitemap.xml`.
- Then approve.

Then **Phase 8 — Final polish and critical QA** (spec list):
- A focused final review of: visual consistency, responsive layouts, main navigation, RTL/LTR, the contact form, project filtering and detail pages, packages and WhatsApp links, accessibility controls, loading/success/failure/empty/disabled states, SEO essentials, broken assets and console errors, and the production build.
- Fix critical problems only. No new design concepts and no unnecessary repeated testing.
- Update README and guides, update all tracking docs, prepare the final ChatGPT handoff.
- Final report: completed phases, features, file/config locations, verification results, remaining placeholders, required external services and credentials, limitations, and exact instructions for continuing or publishing.
