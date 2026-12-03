# 5THGROUP — Project Status

_Last updated: 2026-12-03 (end of Phase 8)_

## Current phase

**Phase 8 — Final polish and critical QA: COMPLETE. Waiting for user review.** All planned phases (0–8) are implemented. The site is not published; launch needs the items under "Launch prerequisites".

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
  - `7120c6a` Phase 7
  - the Phase 8 commit: its hash is in the Phase 8 report and in `git log`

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
| 7 | SEO, legal pages (incl. Accessibility Statement, D-31), final content | Completed · approved 2026-12-03 (`7120c6a`) |
| 8 | Final polish and critical QA | Completed · awaiting review |

## Completed in Phase 8

A systematic review of the whole site against the spec's Phase 8 list:
- visual consistency, responsive layouts, navigation, RTL/LTR;
- contact form, project filtering and detail pages, packages and WhatsApp links;
- accessibility controls; loading/success/failure/empty/disabled states;
- SEO essentials, broken assets and console errors, production build.

It found **one product issue**, which is fixed:

1. **Broken asset on 404 pages** (D-50): 404 pages do not receive the layout's metadata, so they have no icon link. Browsers then request `/favicon.ico`, which returned 404 and logged a console error.
   - **Fix:** added `src/app/favicon.ico` (16/32/48 px), generated from the existing placeholder "5" mark in `src/app/icon.svg`.
   - **Result:** `/favicon.ico` now returns 200 on every page, and normal pages link both icons.
   - **Rejected:** an explicit `icons` entry in the layout metadata was tried and reverted; it had no effect on 404 pages.

Documentation:
- **README:** removed a stale line about Phase 6; fixed a blank line that split the "Where to edit things" table; added the favicon and share image to the "Before publication" list; added exact publishing steps under "Deployment".
- **Tracking docs and handoff:** updated to the final state.

Nothing else was changed: no new features, design changes or dependencies. `src/` has 91 files.

### Files changed in Phase 8

- Created: `src/app/favicon.ico`
- Modified: `README.md`, the three tracking docs

## Verification performed (Phase 8)

All checks below ran on the production build **without** `NEXT_PUBLIC_SITE_URL`, which is the committed default.

| Check | Result |
|---|---|
| `tsc --noEmit` / `eslint .` / `next build` | Pass |
| No-index safeguard (D-45) | Every page `noindex, nofollow`; 404 pages `noindex`; `/robots.txt` = `Disallow: /`. **Still active.** |
| **Full-site crawl** (new): 13 pages × 2 languages × desktop 1440 and mobile 390 | **271/271** (details below) |
| Regression suites (Phases 3–7) | Phase 3 **57/57** · Phase 4 **61/61** · Phase 5 **84/84** · Phase 6 **51/51** · Phase 7 **230/230** |
| Dev server (`npm run dev`) | All 13 page types 200 (both languages); unknown path 404; `/` 307; `/favicon.ico`, `/robots.txt`, `/sitemap.xml` 200; valid form POST → 503 `not_configured` (no false success) |
| Screenshots reviewed | All 13 pages on desktop (EN) and on mobile (HE and EN) |

The full-site crawl checked every page:
- no failed network requests (a favicon request now counts as a failure);
- no console errors;
- no horizontal overflow;
- exactly one visible h1;
- a skip link to `#main`;
- no broken images;
- every visible link and button has an accessible name;
- no duplicate visible ids.

It also checked across the whole site:
- all unique internal links resolve;
- external links are only the WhatsApp, `tel:` and `mailto:` placeholder links;
- every in-page anchor target exists;
- three 404 URLs (`/he/nothing-here`, `/en/projects/nope`, `/fr`): no failed asset requests, `noindex`, one h1;
- the skip link stays off-screen until focused and is on-screen when focused (desktop and mobile).

Test-script corrections, not product bugs:
- The Phase 3 suite selected the hero as `main section:first-child`; since Phase 7 the homepage JSON-LD `<script>` is the first child of `<main>`. The selector was changed to `first-of-type`.
- The "indexable" checks in the Phase 4–6 suites now follow the domain setting: they expect `noindex` without a domain, as D-45 intends.

Not verified:
- Real devices, Safari and Firefox, screen readers.
- A real successful email (no Resend credentials).
- A Vercel deployment.
- Search-engine and social-preview validators (they need a public URL).
- Legal correctness of the drafts.

## In progress

- None.

## Pending

- User review of Phase 8.
- The launch prerequisites below, then publishing (README → "Deployment").

## Launch prerequisites (external input needed; nothing here may be invented)

1. **Production domain** → `NEXT_PUBLIC_SITE_URL` in Vercel, then redeploy. Until then nothing is indexable.
2. **Business details** in `src/config/business.ts`: phone, WhatsApp number, email, address (if any) and social links; then `isPlaceholder: false`.
3. **Logo and favicon:** logo file in `public/brand/` + `src/config/brand.ts`; replace `src/app/icon.svg` and `src/app/favicon.ico`.
4. **Resend credentials** (Vercel environment variables):
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`: the recipient inbox
   - `CONTACT_FROM_EMAIL`: a sender on a domain verified in Resend
5. **Real content:**
   - projects in `src/content/projects.ts` (12 fictional, `demo: true`);
   - packages and prices in `src/content/packages.ts` (4 illustrative, `demo: true`);
   - images in `src/config/images.ts` and `docs/IMAGE_CREDITS.md` (23 temporary stock images, including the share image), or confirmation to keep specific stock images.
6. **Legal review:** a qualified reviewer checks the Terms, Privacy and Accessibility Statement and fills the 12 "[To be completed: …]" items per language; then set `legalContent.draft: false`.
7. **Approval to push** to GitHub and to deploy.

## Known issues / limitations

1. Not indexable until the domain is set (by design, D-45).
2. Legal pages are drafts, with visible notices and highlighted missing facts.
3. Real email delivery is inactive until the Resend details are set. Every valid submission shows the failure message (never a false success).
4. All projects, packages, prices and images are demo content. Business contact details are placeholders.
5. No CAPTCHA or rate limiting on the form (D-44).
6. A filtered Projects link (`?type=`) briefly shows all projects before the filter applies (D-34).
7. Switching language on a filtered Projects page resets the filter.
8. The Contact page does not know which package or project the visitor came from.
9. On mobile, the floating WhatsApp and accessibility buttons can cover content edges while scrolling.
10. The Open Graph image and the favicon files are placeholders.

## Exact next recommended action

The user reviews Phase 8:
1. Run `npm run dev` and open `/he` and `/en`.
2. Optionally confirm that `/favicon.ico` loads and that a 404 page such as `/he/xyz` shows the icon in the tab.
3. Then provide the launch prerequisites when available.
4. Publishing follows README → "Deployment", only after explicit approval to push and deploy.
