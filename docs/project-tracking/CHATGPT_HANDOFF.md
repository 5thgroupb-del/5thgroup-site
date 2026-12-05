# 5THGROUP — ChatGPT Handoff

_Last updated: 2026-12-04 · Current state: phases 0–8 implemented; post-Phase-8 change requests in progress. Current item: hero/header "Organic Premium" (D-58), awaiting the user's visual review. Not published._

## 1. Project overview

5THGROUP is a **one-person** business offering website development and digital solutions (landing pages, business sites, online stores, CMS/CRM, databases, booking, hosting, custom integrations) for small and medium businesses. Positioning: **"Creative Technology"**. The deliverable is a premium, bilingual (Hebrew RTL default + English LTR), responsive marketing website, built in phases 0–8 with user approval between each phase, now followed by smaller user change requests.

## 2. Key requirements and constraints

- Pages: Home, Projects (filter; cards link to each project's own website — detail pages removed, D-52), Packages, Contact, Terms, Privacy, and an Accessibility Statement (Phase 7, approved D-31: footer link; based only on implemented features; no WCAG/conformance/testing claims unless independently verified). "About" is a homepage section only.
- Homepage order: Hero → Process → Projects carousel (10 random, drag/scroll, autoplay every 4 s, D-53) → Services (4 cards) → About → Contact → Footer.
- Design: "Natural Premium / Modern Editorial". Palette: Ivory #F5F2EA, Sand #EAE5D9, Forest #244735, Sage #82977D, Olive #B2AD79, Charcoal #242722, Warm Gray #77786F (large/decorative only), **#64655D for small secondary text (approved D-1)**, Stone #D8D4C9, White. Fonts: Heebo (HE), DM Sans (EN). Note: the implemented global tokens use sand #eeeeee, forest #4d7761 and sage #91a18d; the hero/header "Organic Premium" layer (D-58) uses its own hero-only palette (Sand #EAE5D9, Sage #82977D, Forest #244735, Olive #B2AD79, Ivory #F5F2EA).
- Contact form: Formspree via the server route `/api/contact` (D-60; was Resend in Phase 6). **Never show success unless delivery actually succeeded.**
- **Excluded**: any analytics or tracking, DB/CMS/auth, fabricated business facts, testimonials, clients, numbers, or domain.
- Demo content is marked temporary; real details are placeholders in `src/config/business.ts`.
- Minimal, purposeful testing. GitHub remote `origin` exists — **no commit or push without explicit approval for that specific task** (approval does not carry over). Never touch the user's own uncommitted edits.
- Don't add libraries; don't invent business facts; no WCAG/compliance claims; don't change unrelated files or design.
- **Lean architecture (D-32)**:
  - Keep the code proportional to a simple business site.
  - No single-use components for trivial elements.
  - No new abstractions, providers, hooks, utilities, libraries or state management without a concrete need.
  - Centralize content and configuration.
  - Split files only when it clearly helps.

## 3. What is implemented (verified)

**Phase 1 (approved)**: Next.js 16.5 App Router (Cache Components + Partial Prefetching) + TypeScript + CSS Modules; design tokens (`src/styles/tokens.css`), global styles; Heebo/DM Sans via `next/font`; components Container, Section, SectionHeading, Button, Card, IconBadge, SiteImage (with missing-image fallback), Reveal, Logo (placeholder wordmark); config for site, business, brand, images.

**Phase 2 (approved)**:
- Typed dictionaries `src/i18n/dictionaries/{he,en}.ts` (en must match the he shape).
- Routes: `/he`, `/en` + `/projects`, `/packages`, `/contact`, `/terms`, `/privacy` (placeholders at first; all replaced by real pages in Phases 4–7, `ComingSoon` deleted; `/accessibility` added in Phase 7). Paths live in `src/config/navigation.ts`.
- Layout `src/app/[locale]/layout.tsx`: skip link, Header, `<main id="main">`, Footer, floating WhatsApp, accessibility panel, pre-paint script.
- Header: sticky floating bar, translucent → nearly opaque on scroll (no size change; colours and width updated in D-55/D-58, uncommitted), active underline, hamburger below 1200px (focus trap, Escape, scroll lock), CTA → Contact.
- Language switcher: same path in the other language, keeps `#anchor`, `NEXT_LOCALE` cookie; `/` redirects to the remembered language (default `/he`).
- Footer: 4 columns, Forest Green, placeholder contact details, legal links, cached copyright year.
- WhatsApp: `src/config/whatsapp.ts` (`whatsappUrl(locale, key, vars)`; templates `general`, `package` with `{package}`, `project` with `{project}` (Phase 4), `contact`).
- Accessibility panel: text size 87.5–137.5%, high contrast, highlight links, readable font, stop animations, reset; localStorage + `data-a11y-*` on `<html>`; CSS in `src/styles/accessibility.css`.
- 404: localized `app/[locale]/not-found.tsx` + `[...rest]` catch-all; non-locale URLs rewritten to the Hebrew 404 (status 404).

**Phase 3 (approved 2026-12-03)**: real homepage at `src/app/[locale]/page.tsx`, sections in `src/components/home/`:
- Hero: photo with an ivory wash, spec copy, CTAs to Contact and Projects, 4 feature cards (1 & 3 white, 2 & 4 forest); the photo is mirrored in English.
- Process: horizontal timeline ≥1200px, vertical below.
- Projects carousel: 10 random projects per session via sessionStorage; native scroll-snap, mouse drag, prev/next buttons; autoplay every 4 s with pauses and a pause/play button (D-53).
- Services: 4 equal cards, white/sand, each with what/purpose/benefit.
- About: image + text, honest one-person framing.
- Contact: details and Call/WhatsApp buttons from `business.ts`, plus the **shared form** `src/components/contact/ContactForm.tsx` (the section itself moved to `src/components/contact/ContactSection.tsx` in Phase 6).
- Content lives in `src/content/home.ts`, `services.ts` (extended) and `projects.ts` (**12 fictional demo projects**). The 14 temporary Unsplash images are registered in `src/config/images.ts` and `docs/IMAGE_CREDITS.md`.
- The form POSTs to `/api/contact` and shows success **only** on a 2xx response with `{ ok: true }` (route added in Phase 6).
- Unknown project slugs return a real 404 via a `next.config.ts` rewrite generated from the project list (D-29).

**Phase 4 (approved 2026-12-03, commit `ba359c7`; the detail pages below were later removed, D-52)**:
- **Projects page** `src/app/[locale]/projects/page.tsx`:
  - Product-type filter (`src/components/projects/ProjectFilter.tsx`): All plus the 4 service categories, as toggle buttons with a live count.
  - The selection is kept in the URL as `?type=`, applied client-side after hydration (D-34).
  - Card grid: 3, 2 or 1 columns.
  - Empty state with "Show all" and a contact link.
- **Detail template** `src/app/[locale]/projects/[slug]/page.tsx` + `page.module.css` (D-33):
  - Back link, intro and main visual.
  - Story: About, Challenge, Goals, Solution.
  - Details panel: industry, product type, technology tags.
  - Optional gallery, and a contact CTA card (Contact + WhatsApp `project` template).
  - Every section is optional and renders only if its data exists.
- **Shared card** `src/components/projects/ProjectCard.tsx` (+ `projectCardData()`), used by the homepage carousel and the Projects page (D-35).
- **Data** `src/content/projects.ts`:
  - 12 fictional demo projects with optional detail fields; some are deliberately left out.
  - Page/detail labels in `projectsContent`.
  - **Type-only imports**, because `next.config.ts` loads this file.
- **Images**: 8 temporary Unsplash gallery images (licenses checked), making **22 images** in total in `src/config/images.ts` and `docs/IMAGE_CREDITS.md`.

**Phase 5 (accepted 2026-12-03, commit `20b5ba7`)**:
- **Packages & Pricing page** `src/app/[locale]/packages/page.tsx` + `page.module.css` (D-38):
  - h1 and intro, a visible "temporary example prices" notice while any package is `demo: true` (D-37), then the package cards.
  - Card: service icon, name (h2), explanation, "החל מ-" / "From" price, "במקום" / "Instead of" previous price smaller and crossed out, "Included in the starting price" list, "Optional add-ons" with costs, WhatsApp CTA (`package` template) and Contact CTA, both with accessible names that include the package (D-40).
  - 1 column on mobile, 2×2 on tablet and desktop; white/sand alternating.
  - The card markup lives in the route file (single use, D-32).
- **Data** `src/content/packages.ts` (D-39): 4 illustrative demo packages (one per service category), all `demo: true`; `currency` ("ILS"); prices as numbers, formatted with `Intl.NumberFormat`; labels in `packagesContent`.

**Phase 6 (approved 2026-12-03, commit `30d7da5`)**:
- **Contact page** `src/app/[locale]/contact/page.tsx` reuses `src/components/contact/ContactSection.tsx` with `level={1}` (h1 heading, h2 form title); the homepage uses level 2 (D-41). Text in `src/content/home.ts` (`contact`, incl. `pageDescription`).
- **Delivery** `src/app/api/contact/route.ts` (D-42, D-43):
  - Validates, then sends a plain-text email via the Resend REST API with `fetch` (no `resend` package).
  - Uses `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (server-only). Reply-to is the visitor's email.
  - `{ ok: true }` only when Resend returns 2xx with an email id; otherwise `{ ok: false, error }` (400/413/422/502/503).
  - Without configuration: 503 `not_configured` + server log "NOT SENT". **No simulate mode.**
- **Shared rules** `src/lib/contact.ts` (D-44): one validation for form and server, length limits, reasons list; honeypot rejected honestly (400).
- Setup steps: README → "Contact form delivery (Resend)" and `.env.example`.
- **Real delivery is not active yet**: the Resend account/API key, recipient inbox and a verified sending domain/address are still needed.
- _Superseded 2026-12-05: delivery now goes to Formspree (D-60); see "Post-Phase-8" below._

**Phase 7 (approved 2026-12-03, commit `7120c6a`)**:
- **SEO** (D-45–D-47):
  - Titles and descriptions for every page and language in `src/content/seo.ts`. Project pages use the name and summary.
  - `pageMetadata()` in `src/lib/seo.ts` adds canonical, hreflang (he-IL/en/x-default→he), Open Graph (1200×630 `public/images/og/default.jpg`) and a Twitter card.
  - `src/app/sitemap.ts` (38 URLs, hreflang, no fake dates) and `src/app/robots.ts`.
  - **Until `NEXT_PUBLIC_SITE_URL` is set: every page noindex + robots `Disallow: /`.** _Superseded 2026-12-05 by D-59: the domain `https://5thgroup.co.il` is built in and the site is indexable._
  - Homepage JSON-LD (Organization + WebSite) with contact, logo and socials only when real.
- **Legal pages** (D-48): `/terms`, `/privacy`, `/accessibility`.
  - Content in `src/content/legal.ts`, rendered by `src/components/legal/LegalDocument.tsx`.
  - Visible draft notice while `legalContent.draft` is true; missing facts highlighted as "[To be completed: …]".
  - Privacy describes only real behaviour. The Accessibility Statement follows D-31.
  - Footer legal links: Terms, Privacy, Accessibility Statement.
- **Cleanup** (D-49): `ComingSoon` and the unused dictionary keys removed; content reviewed in both languages; README "Before publication" checklist.

**Phase 8 (implemented; not formally approved — the user moved on to change requests)**: a systematic review of the whole site. The one product issue it found was fixed:
- **Problem:** 404 pages requested `/favicon.ico`, which returned 404.
- **Fix:** `src/app/favicon.ico` generated from the placeholder mark (D-50). No other code changes (D-51).
- **README:** stale text fixed and exact publishing steps added under "Deployment".

**Post-Phase-8 change requests (committed `bbdb835`, `8ee5cb6`, pushed to `origin/main`)**:
- D-52: no project detail pages; cards open `websiteUrl` in a new tab; main category (filter) + status label ("אתר באוויר" / "אתר קונספטואלי").
- D-53: homepage carousel uses the Projects-page card (3:2); autoplay every 4 s with pauses, reduced-motion handling and a pause/play button.
- D-54: responsive images — change the path in `src/config/images.ts`; quality 90 everywhere; `fit` option; correct `sizes`; hero preloaded with high priority.
- Packages: yearly price fields and a "Popular" label. Official logo in the header (`public/brand/`). Softer card shadows.

**Post-Phase-8, NOT committed (2026-12-04)**:
- D-55: header bar width = hero frame width via the `--frame-inset` token (tokens.css, Hero.module.css, Header.module.css). Verified 16/16. Awaiting approval to commit.
- D-56: project-card `contain` tried and reverted; the user crops project images to 3:2 manually.
- D-57: hero glow + grain background tried and fully removed (grain/noise excluded).
- D-58 (**current item**): hero colour focuses on the **section background behind the photo frame** (photo never tinted), soft top/bottom fade, `transform`-only ambient motion (38 s / 53 s; off with reduced motion and the accessibility menu), header ivory/sage tint. All tuning in tokens.css → "Hero & header Organic Premium". Limitation: at ≤ 1464px only the 12px margin around the frame shows colour.
- D-59 (2026-12-05): production domain `https://5thgroup.co.il` in `src/config/site.ts`; noindex and robots blocking removed. Verified on a production build.
- D-60 (2026-12-05): contact delivery via Formspree (`FORMSPREE_ENDPOINT`, server-only); Resend removed from code and docs. Verified against a simulated Formspree; a real test submission is pending the endpoint.
- `.env.local` (git-ignored) still holds the three obsolete Resend variables; the user removes them and adds `FORMSPREE_ENDPOINT`. Never print or commit its values.
- The user's own uncommitted edits: `src/config/business.ts` (real email), `src/config/images.ts` and `src/content/projects.ts` (real projects), two replaced project images.

## 4. Not implemented

- Not deployed. GitHub remote exists; last pushed commit `8ee5cb6`.
- Real delivery is inactive until `FORMSPREE_ENDPOINT` is set (locally and on Vercel).

## 5. Architecture and dependencies

- Dependencies: `next` 16.5, `react` 19.3, `lucide-react` 1.86. Dev: `typescript`, `eslint`, `eslint-config-next`. No form-provider package: Formspree is called with `fetch` (D-60).
- 89 files under `src/` (components with their CSS Modules, routes, config, content, i18n, styles).
- `src/app/[locale]/` holds the routes; `src/app/api/contact/route.ts` is the form endpoint.
- `src/components/{brand,layout,floating,motion,ui,home,contact,projects,legal}`
- `src/config/` (site, business, brand, images, navigation, whatsapp)
- `src/content/` (home, services, projects, packages, seo, legal)
- `src/i18n/` (config, server, dictionaries) · `src/lib/` (accessibility, contact rules, seo) · `src/styles/`.
- `src/app/sitemap.ts`, `src/app/robots.ts`; page metadata always via `pageMetadata()`.
- **Rules for new code**: every page/layout gets the locale via `getLocale()` (`src/i18n/server.ts`); pages must not render `<main>`; use `useId` for form field ids (Next keeps hidden routes in the DOM with Activity); avoid raw `new Date()`/`Math.random()` during server prerender (use `"use cache"` or client-only code); with Cache Components a `notFound()` after awaiting dynamic params streams a 200, so return real 404s by checking before render (rewrite, D-29); `<Image>` uses `preload`, not the deprecated `priority`; the global `ul[role="list"]` reset sets `padding: 0`, so list padding in modules needs higher specificity; `src/content/projects.ts` must keep type-only imports (`next.config.ts` loads it, D-35).

## 6. Key decisions

See PROJECT_DECISIONS.md. Most relevant: T1–T12 (stack), D-1 (text shade, approved), D-10–D-20 (Phase 2 infrastructure), D-21–D-30 (Phase 3: images, hero, process, carousel randomness, demo projects, services, about, contact-form success rule, project 404s, `preload`), D-31 (Accessibility Statement in Phase 7), D-32 (lean architecture, standing rule), D-33–D-36 (Phase 4: detail template, URL-backed filter and empty state, shared card / type-only imports, demo detail content and gallery images), D-37–D-40 (Phase 5: visibly marked demo prices, packages layout, package data and price formatting, package CTAs), D-41–D-44 (Phase 6: Contact page reuses the section, Resend via fetch, no simulate mode, shared validation and spam prevention), D-45–D-49 (Phase 7: no indexing until the domain is set, centralized SEO, homepage-only structured data without placeholders, draft legal pages and Accessibility Statement, cleanup), D-50–D-51 (Phase 8: `app/favicon.ico` for 404 pages; critical fixes only).

Post-Phase-8: D-52–D-54 (committed), D-55–D-58 (uncommitted; D-58 under review).

Git: remote `origin` (`https://github.com/5thgroupb-del/5thgroup-site.git`, branch `main`). Commits `6148518` (Phase 1), `9de5fc3` (Phase 2), `5109245` (Phase 3), `ba359c7` (Phase 4), `20b5ba7` (Phase 5), `30d7da5` (Phase 6), `4a7333e` (docs-only handoff review), `7120c6a` (Phase 7), the Phase 8 commit, `fd56aee`, `bbdb835` (D-54), `8ee5cb6` (D-52/D-53) — all pushed; local `main` = `origin/main`. The working tree has uncommitted changes (PROJECT_STATUS.md → Git).

Sources: the original "5THGROUP — Master Development Prompt" is **not stored in the repository**; sections 1–2 of PROJECT_DECISIONS.md summarize it, and its Phase 8 list is copied in section 10 below. The browser check scripts used for verification are not in the repository either (minimal-testing rule); section 7 records their results.

## 7. Verification actually performed

- Phase 1: build/lint/tsc, routes, screenshots (approved; not repeated).
- Phase 2: tsc, eslint, `next build` pass; HTTP status matrix correct (200 / 307 / 404); **35/35** headless-Chrome interactive checks pass (header scroll, RTL order, skip link, language switch with path and anchor, cookie, accessibility panel incl. persistence and reset, mobile menu focus trap/Escape/scroll lock/navigation, a11y panel on mobile, 404s, footer columns, no overflow on mobile/tablet); screenshots reviewed; no JS console errors.
- Phase 3:
  - tsc, eslint and `next build` pass; the HTTP status matrix is correct, including real 404s for unknown project slugs.
  - **57/57** headless-Chrome checks pass: section order; hero; process layouts; carousel randomness per session, buttons, drag, links and RTL/LTR direction; services grid and shades; about; contact links; form validation, focus, loading, **failure-not-success without the endpoint**, values kept, honeypot, reset; no overflow at 390/820px; no JS errors.
  - All accessibility options were tested at maximum on the homepage, with no overflow.
  - Screenshots were reviewed for desktop HE/EN, tablet and mobile.
- Phase 4:
  - tsc, eslint and `next build` pass. HTTP: Projects pages and all 24 detail pages return 200; unknown or extra-segment slugs return 404.
  - **61/61** headless-Chrome checks pass: filter, count and live region, URL state, deep link, invalid value, back-navigation keeps the filter, keyboard and focus; detail sections, headings, optional sections left out, gallery, CTA links, RTL/LTR layouts and arrows; homepage carousel links; tablet and mobile layouts; accessibility options at maximum with no overflow; no JS errors.
  - **11/11** empty-state checks on a temporary build with an empty category (data restored and verified afterwards).
  - Phase 3 regression **57/57**.
  - Screenshots reviewed.
- Phase 5:
  - tsc, eslint and `next build` pass. HTTP: `/he/packages` and `/en/packages` 200, `/he/packages/x` 404.
  - **84/84** headless-Chrome checks pass: page structure and headings, demo notice, every card's prices ("החל מ-"/"From", crossed-out smaller "במקום"/"Instead of"), included list, add-on costs, WhatsApp message per package and language, new tab, accessible names, Contact links; desktop 2×2 in RTL/LTR with aligned buttons, tablet 2 columns, mobile 1 column; keyboard focus; navigation and language switcher; accessibility options at maximum with no overflow at 390/820/1440; no JS errors.
  - Regression: Phase 4 **61/61**, Phase 3 **57/57**.
  - Screenshots reviewed.
- Phase 6:
  - tsc, eslint and `next build` pass. HTTP: `/he/contact`, `/en/contact` 200, `/he/contact/x` 404.
  - API via curl: 405/400/400/400 (honeypot)/422 ×5/413, and a valid submission without configuration → 503 `not_configured` with a "NOT SENT" server log. Against the real Resend API with an invalid key: Resend 401 → route 502 `delivery_failed`. No secrets or Resend URL in the browser bundle.
  - **51/51** headless-Chrome checks: page structure, contact links, fields, honeypot, validation and focus, failure from the real route with input kept, mocked success/loading/duplicate prevention/failure variants/retry, reset, keyboard order, navigation, tablet/mobile, accessibility options at maximum; no JS errors.
  - Regressions: Phase 3 **57/57**, Phase 4 **61/61**, Phase 5 **84/84**.
  - Screenshots reviewed.
- Phase 7:
  - tsc, eslint and `next build` pass. HTTP: robots.txt and sitemap.xml 200; legal pages 200 in both languages; their sub-paths 404.
  - **Test A (no domain, committed default):** robots `Disallow: /`, all pages noindex, sitemap 38 URLs; **230/230** headless-Chrome checks:
    - per page and language: title, description, one h1, lang/dir, self canonical, hreflang, Open Graph and Twitter, robots, alt attributes, no leftover dev text, no untranslated Hebrew sentences;
    - all 18 titles and 18 descriptions unique;
    - JSON-LD valid and placeholder-free;
    - legal pages: structure, draft notice, highlighted gaps, tokens and links, no compliance claims, real panel options and limitations;
    - footer links and language switch; no overflow at 390/820/1440 incl. accessibility options at maximum.
  - **Test B (`NEXT_PUBLIC_SITE_URL=https://example.com`, test build only):** robots allows crawling and lists the sitemap; pages indexable; **230/230**; regressions Phase 4 **61/61**, Phase 5 **84/84**, Phase 6 **51/51**.
  - Final build: Phase 3 **57/57**.
  - Screenshots reviewed.
- Phase 8 (production build without a domain, the committed default):
  - tsc, eslint and `next build` pass.
  - The no-index safeguard is still active: every page `noindex`, robots `Disallow: /`.
  - **Full-site crawl 271/271**, covering 13 pages × 2 languages × desktop and mobile:
    - per page: no failed requests, no console errors, no overflow, one h1, skip link, no broken images, accessible names, no duplicate ids;
    - across the site: all internal links resolve, external links well-formed, anchor targets exist;
    - 404 pages: no failed assets, noindex;
    - the skip link stays hidden until focused.
  - Regressions: Phase 3 **57/57**, Phase 4 **61/61**, Phase 5 **84/84**, Phase 6 **51/51**, Phase 7 **230/230**. The Phase 3–6 suites were first corrected for an outdated selector and for the domain-dependent noindex.
  - Dev server: key pages 200, 404s, and a form POST → 503 `not_configured`.
  - Screenshots of all pages were reviewed.
- Post-Phase-8 (production build, headless Chrome; full details in PROJECT_STATUS.md):
  - tsc, eslint, build pass after every change.
  - D-55: 16/16 (header = hero frame width, 2560 → 320px, HE/EN, before/after scroll).
  - D-58: photo frame pixels 0% changed by the effect (on vs off, across the motion cycle); with the layers removed the frame equals a pre-effect reference (0%); colour visible outside the frame (mean Δ 12–22/255); no hard edge at the section's top/bottom; 2 animations, 0 under reduced motion / "stop animations"; header width and height unchanged; no overflow; no console errors.
  - The Phase 8 crawl and the Phase 3–7 suites were **not re-run** after D-52–D-58.
- Not verified: Google Rich Results / social preview debuggers (need a public URL), legal correctness of the drafts, a real successful email delivery (no credentials), real devices, Safari/Firefox, screen readers, real WhatsApp/phone, Vercel deployment.

## 8. Known issues / open questions

- **Broken project link (user's uncommitted edit):** AM Air Conditioning in `src/content/projects.ts` has `websiteUrl: "am-hvac.vercel.app"`, without `https://`, so it resolves as a relative path.
- Several current project images are not 3:2 (some portrait) and are centre-cropped until the user replaces them (D-56).
- **D-58 open question:** at ≤ 1464px the hero photo fills the section, so the colour shows only in the 12px margin around the frame. The user chooses: accept, tune, revert, or give it room (a wider margin around the frame / colour behind the header area / focuses repositioned for the side areas on wide screens). Any of these changes dimensions or scope and needs approval.
- With the D-58 animated layers present, Chrome anti-aliases the hero text edges slightly differently. There is no visible difference.
- The hero eyebrow's contrast is about 3.9–4.0 (below 4.5 for small text). This predates D-58.
- Real delivery needs `FORMSPREE_ENDPOINT` (`.env.local` locally, Vercel env vars in production); until then the form honestly fails (503 `not_configured`). No CAPTCHA and no own rate limiting; Formspree limits each form to 20 submissions per minute and filters spam (D-60).
- The Privacy Policy (`src/content/legal.ts`) still names Resend; the user updates the legal text.
- Demo content: 10 of 13 projects are `demo: true`; packages and prices are illustrative (visibly marked); stock images; the favicon and the share image are placeholders. The header logo is real.
- Legal pages are drafts (12 highlighted gaps per language). The site is indexable on `https://5thgroup.co.il` (D-59).
- A `?type=` link briefly shows All before the filter applies; the language switcher does not keep `?type=`. On mobile, the floating buttons can cover content edges.
- The Phase 8 crawl and the regression suites were not re-run after D-52–D-58.

## 9. Remaining tasks

1. User review of D-58 and a decision (see §8).
2. Explicit approval to commit (and separately to push) D-55 + D-58, and the user's own edits.
3. Fix the AM Air Conditioning `websiteUrl` (add `https://`). This needs the user's go-ahead, because it is the user's edit.
4. Launch prerequisites (external input, never invented): remaining business details in `src/config/business.ts`, then `isPlaceholder: false`; final favicon (`src/app/icon.svg`, `src/app/favicon.ico`); Formspree endpoint (`FORMSPREE_ENDPOINT`) and one real test submission; Privacy Policy text updated for Formspree; real projects, packages, prices and images; legal review, then `legalContent.draft: false`; approval to deploy (README → "Deployment").

## 10. Exact next step

**The user reviews the D-58 "Organic Premium" hero/header in the browser** (`npm run dev`, `/he` and `/en`, desktop and mobile). Then the user either tunes it via `src/styles/tokens.css` → "Hero & header Organic Premium", picks a visibility option, or asks for a revert. Nothing is committed or pushed until the user explicitly approves.

## 11. Ready-to-copy prompt for a new ChatGPT conversation

```
I'm building the 5THGROUP business website: Next.js 16.5 App Router (Cache Components enabled) + TypeScript + CSS Modules, bilingual Hebrew RTL (default, /he) and English LTR (/en). Phases 0–8 are implemented; I now give smaller change requests one at a time. Hosting: Vercel (not deployed yet). Contact form: Formspree via /api/contact (server-side forwarding). Production domain: https://5thgroup.co.il. GitHub remote: origin/main (last pushed commit 8ee5cb6).

Below are the three tracking documents (PROJECT_STATUS.md, PROJECT_DECISIONS.md, CHATGPT_HANDOFF.md). They are the source of truth for what is implemented, decided and next. The original Master Development Prompt is not in the repository; the documents summarize it.

Rules:
- No commit or push unless I explicitly approve it for that specific task (approval never carries over). Never touch my own uncommitted edits.
- Follow approved decisions and never change them silently. Don't change unrelated files or design.
- Don't invent business facts. No analytics or tracking. No new libraries or dependencies.
- The contact form must never show success unless delivery succeeded. Never print or commit secrets (.env.local is git-ignored).
- No WCAG, conformance or testing claims (D-31). Accessibility settings change nothing until the visitor activates them.
- Keep the architecture lean (D-32); keep content and configuration centralized; tuning values for visual effects live in src/styles/tokens.css.
- Verify for real: tsc, eslint, next build, and browser checks in HE/EN at desktop and mobile widths, including visual checks, not just code. Report actual results, and update the three docs when asked.
- Respect reduced motion (OS setting and the site's accessibility menu, data-a11y-motion).

Code conventions:
- Every page and layout gets the locale via getLocale() from src/i18n/server.ts; pages don't render <main>.
- Interface strings in src/i18n/dictionaries (he.ts defines the shape); page content in src/content/.
- src/content/projects.ts keeps type-only imports (next.config.ts loads it). There are no project detail pages (D-52); cards open websiteUrl in a new tab.
- Images: change the path in src/config/images.ts; <SiteImage> uses next/image with fill in a fixed-ratio frame, quality 90 (D-54). Project images are prepared by me at 3:2 (D-56).
- Contact rules in src/lib/contact.ts; FORMSPREE_ENDPOINT is a server-only environment variable. Metadata via pageMetadata() from src/lib/seo.ts.

Current state (2026-12-04):
- Uncommitted: D-55 (header width = hero frame, verified), D-58 (hero colour focuses on the section background behind the photo frame, so the photo is never tinted, plus slow transform-only motion and a header ivory/sage tint; verified), plus my own edits (real email, real projects and images).
- D-58 is waiting for my visual review. Its limitation: at ≤ 1464px only the 12px margin around the frame shows colour.
- Known bug: the AM Air Conditioning websiteUrl lacks https:// (my edit).

Next: I review D-58 locally and decide whether to tune it (tokens.css → "Hero & header Organic Premium"), give it more room, or revert it. Then I decide what to commit and push.

[paste the three documents here]
```
