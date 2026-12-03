# 5THGROUP — Project Decisions

_Last updated: 2026-12-03 (end of Phase 8, awaiting review). The specification is not stored in the repository; these documents summarize it. Source of truth: the "5THGROUP — Master Development Prompt" specification._

Status legend: **Approved** = from the spec or confirmed by the user · **Proposed** = awaiting user approval.

## 0. User-approved decisions (Phase 0 review, 2026-12-02)

1. Language routes `/he` and `/en`; `/` redirects to `/he`. **Approved.**
2. Hosting: Vercel. **Approved.**
3. Email: Resend, configured in Phase 6. **Approved.**
4. Git: local repo initialized in Phase 1, meaningful commits at milestones, **no push without explicit approval**. **Approved.**
5. Images: carefully selected, high-quality temporary stock images (Natural Premium direction), saved locally, sources and licenses documented, clearly marked replaceable. **Approved.**
6. Business details: centralized, clearly marked placeholders. **Approved.**
7. Additional user instructions: Next.js App Router; simple implementation; lightweight translations (no complex validation or testing system); the contact form never reports success unless delivery succeeded; accessibility settings change nothing until the visitor activates them; minimal testing.

With the above, technical decisions T1–T12 below are treated as **Approved**.

## 0a. Phase 1 decisions

| # | Decision | Status |
|---|---|---|
| D-1 | **Accessible secondary-text shade.** Warm Gray `#77786F` measures 3.99:1 on Ivory and 3.55:1 on Sand, below the WCAG AA 4.5:1 minimum for normal text. A darker shade of the same hue, `#64655D` (5.27:1 Ivory / 4.69:1 Sand / 5.90:1 White), is used for small secondary text (`--color-text-muted`). The original `#77786F` remains for large text and decorative use (`--color-text-subtle`). Sage and Olive are not used for text on light backgrounds (2.0–3.2:1). This is not a new hue. | **Approved by user 2026-12-02** |
| D-2 | Functional error color `#9B2C1F` (6.6:1 on Ivory) for form validation only. Derived `--palette-forest-deep #1B3628` for button hover. Both are functional, not brand colors. | Implemented (Phase 1 approved) |
| D-3 | Stock images are sourced per section in Phases 3–4 (where their context is known) rather than in bulk in Phase 1. Phase 1 delivers the registry (`src/config/images.ts`), the credits doc, and the missing-image fallback. | Approved by user 2026-12-02 |
| D-4 | Next.js 16.5 scaffold defaults kept: `cacheComponents` + `partialPrefetching`. Consequence: `dynamicParams` is unavailable, so every page and layout resolves the locale via `getLocale()` (`src/i18n/server.ts`), which calls `notFound()` for unknown locales. | Implemented |
| D-5 | `/` → `/he` implemented as a `next.config.ts` redirect (307, temporary), so the default can change later without browsers caching it. No proxy/middleware needed so far. Extended in Phase 2 (D-13). | Implemented |
| D-6 | Type weights: Hebrew 400/600/700 (display 700, headings 600); English 400/500/600 (display 500, headings 600). Negative letter-spacing only for English. | Implemented |
| D-7 | Font sizes are fluid (`clamp`) between mobile and desktop values matching the spec scale (hero 40→72px, section 32→48px, card 20→24px, lead 17→20px). | Implemented |
| D-8 | The scroll reveal is CSS-driven: the `Reveal` component sets `data-visible` via IntersectionObserver. Content is only hidden when `html.js` is present (inline script), and never under reduced motion. | Implemented |
| D-9 | The placeholder logo is a DM Sans "5THGROUP" wordmark rendered as text. Setting `brandLogo.src` in `src/config/brand.ts` switches every logo instance to the real file. | Implemented |

## 0b. Phase 2 decisions (approved with Phase 2, 2026-12-02)

| # | Decision |
|---|---|
| D-10 | **Translations**: `src/i18n/dictionaries/he.ts` defines the shape; `en.ts` is typed as `Dictionary`, so a missing or extra key is a TypeScript error. No library and no extra validation tooling. Interface strings live there; page content goes in `src/content/` as `Localized` objects. |
| D-11 | **Navigation**: header links (in order) are Home, Services (#services), Process (#process), Projects, Packages, About (#about). "Contact" is reached through the header **CTA button**, not repeated as a link. The footer navigation includes Contact. Section anchors are never marked "active"; pages are (`aria-current="page"` plus a thin underline). Paths are centralized in `src/config/navigation.ts`. |
| D-12 | **Header breakpoints**: full navigation at ≥1200px (spec "desktop"). Below 1200px a hamburger menu is used, so tablet uses the hamburger. The CTA stays in the bar from 768px up; below 768px it is the last item in the menu. The header is a slightly rounded floating bar (12px radius), transparent at the top and solid ivory with a hairline border after 8px of scroll. Height is constant (88px mobile / 96px desktop, including outer spacing). |
| D-13 | **Remembered language**: the switcher keeps the current path and `#anchor` (/he/projects ↔ /en/projects) and stores a `NEXT_LOCALE` cookie. `/` redirects to `/en` when that cookie is `en`, otherwise to `/he`. Implemented with `next.config.ts` redirects; still no proxy. |
| D-14 | **Mobile menu**: full-height panel under the bar. Focus moves to the first link and is trapped inside the header while open. Escape closes it and returns focus to the toggle. Page scroll is locked. Any link click closes it. It auto-closes when resized to desktop. Floating buttons are hidden while it is open. |
| D-15 | **404 handling**: `app/[locale]/not-found.tsx` is a localized 404 inside the normal layout. `app/[locale]/[...rest]` catches unknown paths under a valid locale. URLs whose first segment is not `he`/`en` (e.g. `/fr`) are rewritten (`afterFiles`) to the **Hebrew** 404 with status 404. `global-not-found` was tried and **rejected**: `/fr` matches the dynamic `[locale]` route, so it never triggers. |
| D-16 | **Floating buttons**: WhatsApp at the bottom inline-end corner (left in Hebrew, right in English), accessibility at the bottom inline-start corner. The WhatsApp button uses **Forest Green** with a white glyph (not WhatsApp brand green), to stay on-palette. The glyph is from Simple Icons (CC0). Message templates live in `src/config/whatsapp.ts`; the number comes from `src/config/business.ts`. |
| D-17 | **Accessibility panel options**: text size (87.5% · 100% · 112.5% · 125% · 137.5%), high contrast, highlight links, readable font (Arial with wider spacing), stop animations, and reset. Stored in localStorage (`5thgroup-a11y`), applied as `data-a11y-*` attributes on `<html>` by an inline pre-paint script (no flash). CSS lives only in `src/styles/accessibility.css`. **Nothing changes until the visitor turns an option on.** |
| D-18 | **Placeholder routes**: `/projects`, `/packages`, `/contact`, `/terms`, `/privacy` exist now (so navigation, active state and language switching can be verified), each showing a temporary "in progress" body (`ComingSoon` component, noindex). They were replaced in Phases 4–7; `ComingSoon` was removed in Phase 7 (D-49). |
| D-19 | **Copyright year** comes from a `"use cache"` function, because Cache Components forbids raw `new Date()` during prerender. |
| D-20 | Skip link ("skip to main content") is the first focusable element. `<main id="main">` is rendered by the layout, so pages must **not** render their own `<main>`. |

## 0c. Phase 3 decisions (approved with Phase 3, 2026-12-03)

| # | Decision |
|---|---|
| D-21 | **Stock images**: 14 Unsplash photos (hero, About, 12 demo projects), chosen for the Natural Premium direction (architecture, interiors, natural materials, daylight). Each photo page was checked and states "Free to use under the Unsplash License"; no Unsplash+ (paid) images. Stored locally as WebP under `public/images/` (hero 2400px, others ≤1400px long side, about 1.2 MB in total), registered in `src/config/images.ts` with `demo: true` and credits, and listed in `docs/IMAGE_CREDITS.md`. Sponsored search results were not used. |
| D-22 | **Hero**: a rounded photo frame under the header (same 12px inset as the header bar). The copy sits on the photo's quiet side over an ivory wash that guarantees text contrast. In English the photo is mirrored, so the copy is again over the quiet side. Four feature cards at the bottom: cards 1 & 3 white, cards 2 & 4 Forest Green. Each card has a one-line explanation (spec required title + icon only). In one row on desktop, 2×2 on tablet and mobile. The eyebrow shows the positioning "Creative Technology" in English in both languages. |
| D-23 | **Process**: ordered list of four steps (number, icon, heading, text). A horizontal timeline at ≥1200px; vertical timeline below 1200px (tablet too, so the step text stays readable). Numbers use Warm Gray `#77786F`, allowed because they are large text (D-1). |
| D-24 | **Projects carousel**: native horizontal scroll with scroll-snap (touch, trackpad, keyboard via focusing card links), mouse drag, and previous/next buttons that disable at either end. No library. Autoplay added 2026-12-04 (user request, see D-53). **Random selection** of up to 10 projects happens once per browser session (stored in `sessionStorage`), so the order stays stable while the visitor browses and changes in a new session. The server renders the first 10 in data order; the client swaps in the session selection after hydration and resets the scroll position. A drag never counts as a click on a card. |
| D-25 | **Demo projects**: 12 **fictional** businesses in `src/content/projects.ts` (3 per category), all `demo: true`. A project's category is one of the four service ids, so the "product type" label comes from `services.ts`. Phase 3 holds only card fields; Phase 4 adds the optional detail fields. No visible "demo" label is shown on the site; the data file and docs mark them as temporary (spec: identified in data and documentation). |
| D-26 | **Services**: four equal cards. Each answers "what it is", "what it's for" and "how it helps" in plain language. Cards 1 & 3 white, 2 & 4 Soft Sand. Four in a row at ≥1200px, 2×2 on tablet, one column on mobile. Custom Digital Solutions lists CMS, CRM, booking, databases, hosting and integrations. |
| D-27 | **About**: image beside text (two columns from 768px). The copy states that the studio is personally run and that the client works directly with the person who plans, designs and builds the site, so the business does not appear larger than it is. Wording avoids gendered Hebrew forms for the owner. A secondary CTA links to Packages. |
| D-28 | **Contact form (shared component, `src/components/contact/ContactForm.tsx`)**: name*, phone*, email, topic (optional select), message*, honeypot, submit, reset. Client-side validation with inline messages linked by `aria-describedby`; focus moves to the first invalid field; phone accepts 9–15 digits with spaces, dashes, brackets or "+". The form POSTs JSON to `/api/contact` and shows **success only when the response is 2xx with `{ ok: true }`**. Any other outcome shows the failure message and keeps the visitor's input. **Until the Phase 6 route exists, every valid submission shows the failure state** (honest, never a false success). Form strings live in the dictionaries (`contactForm`) because the Contact page (Phase 6) reuses them. |
| D-29 | **Project detail URLs** (placeholder replaced by the real template in Phase 4; the rewrite stays): originally a temporary placeholder route `/[locale]/projects/[slug]` (noindex) so carousel links resolve. Unknown slugs get a **real 404** through a `next.config.ts` rewrite generated from the project list. Reason: with Cache Components, `notFound()` inside the page runs after a 200 shell has been sent (Next.js docs, "Status codes"). Still no proxy/middleware. |
| D-30 | Next.js 16 deprecated `<Image priority>`; `SiteImage` and `Logo` use `preload` instead (hero image preloaded and eager, all others lazy). |
| D-31 | **Accessibility statement (approved by the user, 2026-12-02)**: a dedicated Accessibility Statement page will be added in Phase 7 alongside the legal pages, with a footer link. Content must be based only on implemented features and verified information; **no claim of WCAG compliance, a conformance level, or completed accessibility testing** unless independently verified; unknown business/contact details remain clearly marked placeholders. |

## 0d. Standing rule (user instruction, 2026-12-03)

| # | Decision |
|---|---|
| D-32 | **Keep the architecture lean.** Keep the architecture proportional to a simple business website:<br>• Prefer a few well-organized files.<br>• No separate component for a trivial element used once.<br>• Group closely related code.<br>• Keep content and configuration centralized.<br>• Reuse only where it has real benefit.<br>• No new abstraction layers, providers, hooks, utilities, libraries or state management without a concrete need.<br>• No files created only to look "professional".<br>• Before adding a file or dependency, check whether an existing file or native feature handles it cleanly.<br>• Do not minimize file count either: split when there is a clear technical or maintenance benefit.<br>Applies to all work from Phase 4 on. A review of the existing code against this rule was started and then interrupted by the user before any finding or change. No code was changed. At that time `src/` had 74 files (components with their CSS Modules, routes, config, content): mostly one component per file, and content and configuration centralized in `src/content/` and `src/config/`. |


## 0e. Phase 4 decisions (approved with Phase 4, 2026-12-03, commit `ba359c7`)

| # | Decision |
|---|---|
| D-33 | **Project detail template**:<br>• Layout, top to bottom: back link, intro (product type, name as h1, summary), main visual (3:2, preloaded), story column (About, Challenge, Goals, Solution), details panel (industry, product type, technology/capability tags), optional gallery (4:5 tiles, 2 columns from tablet), contact CTA card.<br>• Placement: the details panel sits beside the story at ≥1200px (sticky) and below it on smaller screens.<br>• Optional fields: every detail field (`description`, `challenge`, `goals`, `solution`, `gallery`, `technologies`) is optional; its section renders only when the field has content.<br>• Contact CTA: a "Let's talk" button to Contact, and a WhatsApp button with a new `project` template naming the project.<br>• The CTA is a rounded Forest Green card on ivory, so it stays distinct from the Forest Green footer.<br>• The template lives in the route file itself, because only that route uses it (D-32).<br>• Detail pages and the Projects page are no longer `noindex`; per-page SEO is completed in Phase 7. |
| D-34 | **Projects filter**:<br>• Options: All plus the four service categories (spec names).<br>• Controls: toggle buttons (`aria-pressed`) in a labelled group, with the count in a polite live region.<br>• URL: the selection is kept as `?type=<serviceId>` (via `history.replaceState`, which Next.js supports), so it survives visiting a project and going back, and can be shared. Unknown values mean All.<br>• Rendering: the server always renders All, and the client applies the URL after hydration (a small `useSyncExternalStore` store). This keeps the page fully static, with no Suspense boundary and no server search params.<br>• Empty state: a message, a "Show all projects" button (focus returns to "All") and a contact link.<br>• Grid: 3 columns on desktop, 2 on tablet, 1 on mobile, with the same borderless card as the homepage carousel. |
| D-35 | **Shared project card**: `src/components/projects/ProjectCard.tsx` (component + `projectCardData()` helper) is used by the homepage carousel and the Projects page, so there is one card design. `src/content/projects.ts` must keep **type-only imports**: `next.config.ts` loads it to build the slug list for the 404 rewrite, and the config loader cannot resolve runtime `@/` imports (verified: the build fails). |
| D-36 | **Demo detail content and gallery images**:<br>• All 12 demo projects have detail fields written as briefs and goals; no results, numbers or client claims.<br>• Some fields are deliberately left out, to show the optional sections.<br>• 8 temporary Unsplash gallery images (2 each for 4 projects), with licenses checked on each photo page. |

## 0f. Phase 5 decisions (approved: the user started Phase 6 after the Phase 5 report, 2026-12-03, commit `20b5ba7`)

| # | Decision |
|---|---|
| D-37 | **Demo prices.** The spec requires demo pricing ("Generate illustrative demo package names, descriptions, and prices where information is missing. Mark all illustrative prices and content as temporary. Do not imply that demo prices are final commercial commitments."). Section 5 already approved demo prices flagged `demo: true`. So the page shows **illustrative example prices** (not invented "real" prices):<br>• Every package has `demo: true`, and the data file header says the names, features, add-ons and prices are placeholders.<br>• While any package is `demo: true`, the page shows a **visible notice** under the intro: "The packages and prices on this page are temporary examples only, not a price offer." It disappears automatically once every package is `demo: false`.<br>• No timelines, guarantees, support periods, VAT statements or payment terms are stated. |
| D-38 | **Packages page layout**:<br>• Page heading (h1) and intro, the demo notice, then a labelled list of package cards.<br>• Four demo packages, one per service category (the service's icon is shown on the card).<br>• Card, top to bottom: icon, name (h2), short explanation; "החל מ-" / "From" starting price (large) with the "במקום" / "Instead of" previous price smaller and crossed out (`<s>`) underneath; "Included in the starting price" check list (h3); "Optional add-ons" with each additional cost (h3); WhatsApp CTA (primary) and Contact CTA (secondary), kept at the bottom of the card.<br>• Cards alternate white / sand (as Services). 1 column on mobile; **2×2 on tablet and desktop**, because four columns would be too narrow for the feature lists and two buttons.<br>• No extra sections (no comparison table, FAQ or bottom CTA): they are not in the spec. |
| D-39 | **Package data** (`src/content/packages.ts`): `packages` (required: id, demo, service, name, description, price, included; optional: previousPrice, addOns) plus `currency` ("ILS") and the page labels (`packagesContent`). Prices are stored as plain numbers and formatted per language with `Intl.NumberFormat` (`he-IL` / `en-IL`), e.g. "‏2,400 ₪" in Hebrew and "₪2,400" in English. The card markup lives in the route file, because only this page uses it (D-32). |
| D-40 | **Package CTAs**: the WhatsApp button uses the existing `package` template with the package name, opens in a new tab and has an accessible name "Message on WhatsApp: <package> (opens in a new tab)". The Contact button links to `/<locale>/contact` with the accessible name "Contact us: <package>", so the four cards' buttons are distinguishable for screen-reader users. Both accessible names start with the visible text. The Contact page does not receive the package name; that would need Phase 6 form changes and is not in the spec. |

## 0g. Phase 6 decisions (approved 2026-12-03, commit `30d7da5`; real delivery may stay inactive until the Resend details exist)

| # | Decision |
|---|---|
| D-41 | **Contact page reuses the homepage Contact section.** The section already held every element the spec lists for the Contact page (heading, supporting text, phone, email, optional address, WhatsApp link, the shared form). It moved from `components/home/` to `src/components/contact/ContactSection.tsx` and gained a `level` prop: the Contact page renders it with the heading as **h1** and the form title as h2; the homepage keeps h2 / h3. The text stays in `src/content/home.ts` (`contact`), plus a new `pageDescription` for the page's meta description. No new content file or page-specific component (D-32). |
| D-42 | **Delivery: `POST /api/contact` (`src/app/api/contact/route.ts`) → Resend REST API with `fetch`.** This replaces the planned `resend` npm package (T7): one POST request does not justify a dependency (D-32). Server-only environment variables `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (T6). The email is **plain text only** (nothing the visitor types is rendered as HTML), with Hebrew/English labels, the visitor's email as `reply_to` when given, and a 10-second timeout. The route answers `{ ok: true }` **only when Resend returns 2xx with an email `id`**; any other outcome is `{ ok: false, error }` with a 4xx/5xx status, and the form shows the failure state (D-28 unchanged). |
| D-43 | **No "simulate" mode.** T6 mentioned an optional `CONTACT_DEV_MODE=simulate`. It was **not implemented**, because a simulated success would show the visitor "sent" without delivery. Instead, while any of the three variables is missing, the route returns 503 `not_configured` and logs `[contact] NOT SENT — email delivery is not configured (missing: …)` on the server. The development configuration is documented in `.env.example` and README ("Contact form delivery"), including `onboarding@resend.dev` for a first test (Resend then delivers only to the Resend account's own address). Server logs never include the visitor's details. |
| D-44 | **Validation and spam prevention.** The rules live in `src/lib/contact.ts` and are used by both the form and the route, so they cannot drift: name 2–100 characters on one line; phone 9–15 digits (spaces, dashes, brackets, "+" allowed, ≤30 characters); email optional but valid (≤254); message required (≤5000); reason must be one of the six options, otherwise ignored. Inputs carry matching `maxLength`. The route also rejects bodies over 20,000 characters (413), invalid JSON (400) and a filled **honeypot** (400 `rejected`). A filled honeypot is rejected honestly instead of faking success. No CAPTCHA and no rate limiting (no storage to count requests; would need a service): recorded as a known limitation. |

## 0h. Phase 7 decisions (approved 2026-12-03, commit `7120c6a`)

| # | Decision |
|---|---|
| D-45 | **No indexing until the domain is confirmed.** Canonical, hreflang, sitemap and Open Graph URLs are built from `NEXT_PUBLIC_SITE_URL` (spec: use the production domain only once confirmed; no invented domain). While it is unset, the `[locale]` layout sets `robots: noindex, nofollow` on every page and `robots.txt` returns `Disallow: /`, so URLs on the placeholder host (`http://localhost:3000`) can never be indexed. Setting the variable and rebuilding enables indexing: `robots.txt` then allows `/`, disallows `/api/` and points to the sitemap. Verified both ways. |
| D-46 | **Centralized SEO.** All page titles and meta descriptions (7 static pages × 2 languages) live in `src/content/seo.ts`; project detail pages use the project's name and summary. One builder, `pageMetadata()` in `src/lib/seo.ts`, used by every page, adds: title ("<page> \| 5THGROUP"; homepage absolute), description, canonical (self, without query strings), hreflang `he-IL` / `en` / `x-default` (→ Hebrew), Open Graph (type, site name, title, description, URL, locale `he_IL` / `en` + alternate, image) and a `summary_large_image` Twitter card. The default share image is a 1200×630 JPG crop of the licensed hero photo (`public/images/og/default.jpg`, `images.ogDefault`). The previous scattered meta texts (`projectsContent.meta`, `packagesContent.meta`, `homeContent.meta`, `contact.pageDescription`, dictionary `meta.siteDescription`) were moved here. `sitemap.xml` lists all 19 pages × 2 languages with hreflang alternates and **no `lastModified`** (no real dates to report). |
| D-47 | **Structured data: homepage only.** A Schema.org `@graph` with `Organization` and `WebSite` (name, URL, description, language). `contactPoint` (phone/email), `logo` and `sameAs` are added automatically **only when real**: `business.isPlaceholder` false, `brandLogo.src` set, social links filled. No `LocalBusiness` (no address), and no schema for projects or packages (demo content). `<` is escaped in the JSON. |
| D-48 | **Legal pages: Terms of Use, Privacy Policy, Accessibility Statement** (`/terms`, `/privacy`, `/accessibility`), all three linked in the footer's legal navigation.<br>• **Content:** in `src/content/legal.ts`. One shared component, `src/components/legal/LegalDocument.tsx`, has three uses (D-32).<br>• **Drafts:** they are drafts (`legalContent.draft: true`), and each page shows a visible notice that the text is an initial draft, not legally reviewed, not legal advice, and must be reviewed before publication (spec section 16).<br>• **Missing facts:** written as "[להשלמה: …]" / "[To be completed: …]" (12 per language) and highlighted on the page, e.g. legal entity and registration number, governing law, VAT, retention periods, hosting provider, accessibility contact person, last-updated date.<br>• **Business details:** come from `business.ts` via tokens, so they stay in sync.<br>• **The Privacy Policy describes only real behaviour:** the form fields and Resend delivery; WhatsApp hand-off; the `NEXT_LOCALE` cookie (1 year), accessibility settings in localStorage and the carousel order in sessionStorage; no analytics, ads or tracking; fonts and images self-hosted.<br>• **The Accessibility Statement follows D-31:** it lists only implemented features and the real panel options, states that no external professional accessibility review has been done and that not every screen reader or browser was tested, and makes no WCAG, conformance-level or legal-compliance claim. |
| D-49 | **Cleanup.** `ComingSoon` was deleted, along with the now-unused dictionary keys `comingSoon`, `pages` and `meta`; every route is real. Stale "Phase N" source comments were updated. README gained a "Before publication — replace or confirm" checklist. |

## 0i. Phase 8 decisions (implemented, awaiting review)

| # | Decision |
|---|---|
| D-50 | **`app/favicon.ico` for 404 pages.** 404 pages do not get the `[locale]` layout's metadata, so they carry no icon link, and browsers fall back to requesting `/favicon.ico`. That request returned 404 and logged a console error. Fix: a `src/app/favicon.ico` (16/32/48 px) generated from the existing placeholder mark in `src/app/icon.svg` (Next.js file convention; no code). An explicit `icons` entry in the layout metadata was tried and reverted, because it did not reach 404 pages. Both icon files are placeholders and must be replaced together with the final logo. |
| D-51 | **Phase 8 scope.** Only critical issues are fixed. The review found no other functional, visual, responsive, accessibility, SEO or content defect needing a code change. The known limitations (PROJECT_STATUS.md) are kept as documented rather than redesigned. |
| D-52 | **Project detail pages removed (user request, 2026-12-03).** `/[locale]/projects/[slug]` and its slug rewrite in `next.config.ts` are gone; old detail URLs fall to the `[locale]/[...rest]` 404. Each card (Projects page and homepage carousel) links to the project's own site, `websiteUrl` in `projects.ts` (default `https://5thgroup.co.il`), in a new tab (`rel="noopener noreferrer"`), labelled "כניסה לאתר" / "Visit Website". Categories (updated 2026-12-04): the main `category` is the service type and drives the filter, which shows only categories that have projects, plus "All"; a separate `status` field (`"live"` "אתר באוויר" / "Live Website", `"conceptual"` "אתר קונספטואלי" / "Conceptual Project") is shown under it on the card in smaller, lighter text and is not a filter. Projects page card images are landscape 3:2 at quality 90 (`images.qualities: [75, 90]`); the carousel keeps 4:5. The detail-only project fields (description, challenge, goals, solution, gallery, technologies) are kept in the data but not displayed. |
| D-53 | **Homepage projects carousel: same card as the Projects page + autoplay (user request, 2026-12-04).** Cards use 3:2 images at quality 90 and show category + status, like the Projects page. Autoplay advances one card every 4 s with a smooth scroll (scroll-snap), and returns to the first card after the last. It stops while a mouse is over the carousel or a keyboard user has focus inside it; after drag, touch, wheel, the buttons or keys the next move comes 4 s later. A pause/play button ("השהה קרוסלה" / "הפעל קרוסלה", "Pause carousel" / "Play carousel") stops it until play is pressed; hover and interactions never undo that pause, and play resumes with the next move 4 s later. It is off with reduced motion (system setting or the site's accessibility menu), even after play, and while the tab is hidden. Timers and listeners are removed on unmount. |
| D-54 | **Responsive images (user request, 2026-12-04).** Replacing an image = changing its `src` in `src/config/images.ts`; the file can be any size or orientation, with no manual resizing. `<SiteImage>` renders next/image with `fill` inside a frame whose shape comes from the component (`ratio` or CSS), so each area keeps its own aspect ratio (hero = CSS-sized frame, About 5:4, project cards and carousel 3:2); `object-fit: cover` crops without stretching, and a `fit="contain"` option shows the whole picture where cropping is not wanted. All site images use quality 90 (`images.qualities: [90]`). Each component's `sizes` matches its real frame width (About corrected). The hero is preloaded with `fetchPriority="high"`; everything else lazy-loads. `width`/`height` in the registry are optional (only the OG image needs them). |

---

## 1. Approved requirements (summary of spec)

- A premium, responsive, bilingual (Hebrew RTL / English LTR) business website for 5THGROUP. The business offers web development and digital solutions for SMBs. Positioning: "Creative Technology". It is operated by **one person**, and the site must not imply a larger business.
- Primary pages: Home, Projects, Packages, Contact. Also a dynamic project detail page, Terms of Use, and Privacy Policy. "About" is a homepage section only.
- Homepage order is fixed: Hero → Process → Projects carousel → Services (4 cards) → About → Contact → Footer.
- "Natural Premium / Modern Editorial / Digital Craftsmanship" design system with the fixed palette and typography (Heebo / DM Sans).
- Global sticky header (stable on scroll), footer, floating WhatsApp button, and a floating accessibility button with a working settings panel.
- Centralized data: business info, translations, services, projects, packages, WhatsApp messages, SEO, legal.
- Contact form: validation, real states (idle / submitting / success / failure / validation), honeypot, no secrets in the frontend.
- SEO: per-page/per-language titles and descriptions, sitemap, robots, canonical, hreflang, Open Graph, Schema.org.
- Phased development with approval between phases. Tracking docs in `docs/project-tracking/` must be kept current.
- Minimal, purposeful testing.

## 2. Explicit exclusions (Approved)

- **No analytics, Google Analytics, conversion tracking, or performance measurement systems** (final).
- No backend database, CMS, authentication, or user accounts.
- No fabricated clients, testimonials, results, certifications, phone numbers, social accounts, domain, or legal facts.
- No autoplay carousel (superseded for the homepage projects carousel by D-53).
- No separate "Who We Are" page.
- No extra homepage sections without approval.
- No heavy animation libraries unless genuinely needed.
- No complex testing infrastructure or per-component automated tests.

## 3. Technical / architectural decisions (Approved 2026-12-02)

| # | Decision | Rationale |
|---|---|---|
| T1 | **Next.js (latest stable, App Router) + TypeScript + React** | The spec prefers TS + React. It provides static generation for all pages, a built-in metadata API (titles, canonical, hreflang, OG), `sitemap.ts` / `robots.ts`, `next/font` (self-hosted, `display: swap`), `next/image` (AVIF/WebP, lazy loading), and a route handler for the contact form without a separate backend. |
| T2 | **Styling: CSS Modules + global CSS custom properties (design tokens)**. No Tailwind or UI kit. | The design is bespoke. Tokens map 1:1 to the spec. CSS logical properties (`margin-inline-start` etc.) give automatic RTL/LTR. No extra dependency. |
| T3 | **i18n: `app/[locale]/...` route segment plus a lightweight in-house dictionary** (`src/i18n/he.ts`, `en.ts`, typed by a shared interface). No i18n library. | Two languages and static content do not justify a library. A typed dictionary means a missing translation becomes a build error, which prevents partial translation. |
| T4 | **Language routing: `/he/...` and `/en/...`; `/` redirects to `/he`**. Language choice is remembered via a cookie and the URL. | Separate routes support hreflang and canonical. **Approved.** |
| T5 | **Content in typed TS data files** under `src/content/` (projects, packages, services, process, business config, WhatsApp, SEO, legal). Each entry is bilingual (`{ he, en }`) and has a `demo: true` flag where temporary. | Easy to edit. Adding a project = adding one object; detail pages are generated with `generateStaticParams`. |
| T6 | **Contact form delivery: Next.js Route Handler (`/api/contact`) → Resend email API**, configured via env vars `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Without credentials, the endpoint returns an explicit "not configured" error (the optional simulate mode was dropped in Phase 6, D-43). | Keeps secrets server-side. Never shows a false success. Requires hosting with serverless support (Vercel recommended). |
| T7 | **Dependencies kept minimal**: `next`, `react`, `react-dom`, `typescript`, `lucide-react` (tree-shaken line icons), ~~`resend`~~ not needed: Phase 6 calls the Resend REST API with `fetch` (D-42). Nothing else unless justified. | Spec principle: avoid unnecessary dependencies. |
| T8 | **Carousel: native horizontal scroll + CSS scroll-snap + pointer-drag, with prev/next buttons**. No library. | Works with touch, trackpad, mouse drag, and keyboard. Light JS. Random selection of 10 projects happens once per session (sessionStorage seed) on the client to avoid hydration mismatch. |
| T9 | **Animations: CSS transitions + a single small `IntersectionObserver` reveal hook**. Everything is disabled under `prefers-reduced-motion`. | No animation library needed. |
| T10 | **Accessibility panel state: local React state + `localStorage`, applied as `data-*` attributes / CSS variables on `<html>`** (text scale, high contrast, underline links, readable font, reduce motion). Defaults leave the design untouched. | Real, working controls. No global state library. |
| T11 | **Placeholders**: one `src/config/business.ts` holds logo path, phone, WhatsApp, email, address, socials, and domain. All are marked `PLACEHOLDER`. The domain comes from env `NEXT_PUBLIC_SITE_URL`. | One place to replace. Nothing is invented. |
| T12 | **Hosting: Vercel (recommended)**. GitHub repo for version control. | Native Next.js support, serverless form route, env var management. **Approved.** |

## 4. UX/UI decisions (Approved from spec unless noted)

- Palette, typography scale, layout widths (1440 / 1200), paddings (64 / 32 / 20), section spacing 112–144px, buttons (6px radius), cards (8px radius, Light Stone border, no heavy shadows).
- Breakpoints: mobile ≤767, tablet 768–1199, desktop ≥1200.
- Header: logo on the right in RTL, centered nav, CTA on the left, language switcher, sticky, background becomes solid on scroll with no height change.
- Hero: background image with the text, primary CTA → Contact, secondary CTA → Projects, 4 feature cards (1 and 3 / 2 and 4 alternate shades).
- Process: horizontal timeline on desktop, vertical on mobile.
- Services: 4 equal cards, alternating shades, 2×2 on tablet. Proposed grouping: (1) Landing pages, (2) Business websites, (3) Online stores, (4) Custom digital solutions (CMS, CRM, databases, booking, hosting, integrations).
- Images: local, optimized placeholder imagery (architecture, interiors, natural materials). Final images are to be supplied by the user. Temporary stock images approved (decision 5); sourced in Phases 3–4 (D-3).

## 5. Content and language decisions

- All content is bilingual from the start (Approved).
- Demo projects, packages, and prices are flagged `demo: true` and listed in docs as temporary (Approved).
- Hebrew suggested copy from the spec is used as initial text (Approved).
- 12 fictional demo projects, 3 per category, so the carousel's "10 random" behaviour is visible (implemented in Phase 3, D-25).

## 6. Rejected alternatives

| Alternative | Reason rejected |
|---|---|
| Astro + React islands | Also a good fit, but the spec prefers React components throughout. Next.js covers metadata, i18n routing, and the serverless form route in one tool. |
| Tailwind / component libraries (shadcn, MUI) | Bespoke editorial design. Tokens in CSS variables are simpler to keep faithful to the spec. |
| next-intl / i18next | Overkill for 2 static-content languages. |
| Swiper / Embla carousel | Native scroll-snap meets every requirement. |
| Framer Motion / GSAP | Not needed for subtle reveals. |
| Headless CMS / database | Explicitly excluded; content lives in code. |
| Formspree / client-side form keys | A server route keeps credentials out of the frontend and gives full control over states. |

## 7. Approved changes log

| Date | Change | Reason |
|---|---|---|
| 2026-12-02 | Phase 0 plan approved; decisions 1–6 confirmed (section 0) | User review |
| 2026-12-02 | Phase 1 approved, including D-1 (#64655D for small secondary text; #77786F for large/decorative) and D-3 | User review |
| 2026-12-02 | Branded bilingual 404 scheduled into Phase 2 (implemented, D-15) | User review of Phase 1 |
| 2026-12-02 | T7 dependency note: `lucide-react` installed at v1.86 (current major) | Latest stable at install time |
| 2026-12-02 | Phase 2 approved | User review |
| 2026-12-02 | Accessibility Statement page added to Phase 7 scope, with footer link and strict no-unverified-claims rule (D-31) | User decision |
| 2026-12-03 | Lean-architecture rule added as a standing rule (D-32) | User instruction |
| 2026-12-03 | Phase 3 approved; Phase 4 implemented (D-33–D-36) | User review |
| 2026-12-03 | Phase 4 approved (commit `ba359c7`); Phase 5 implemented (D-37–D-40) | User review |
| 2026-12-03 | Phase 5 accepted (the user started Phase 6; commit `20b5ba7`); Phase 6 implemented (D-41–D-44). T7 changed: no `resend` package, the REST API is called with `fetch` (D-42). T6's optional simulate mode dropped (D-43) | User instruction / D-32 / never a false success |
| 2026-12-03 | Phase 6 approved (commit `30d7da5`; delivery may stay inactive until credentials exist); Phase 7 implemented (D-45–D-49) | User review |
| 2026-12-03 | Phase 7 approved (commit `7120c6a`); Phase 8 implemented (D-50, D-51) | User review |
