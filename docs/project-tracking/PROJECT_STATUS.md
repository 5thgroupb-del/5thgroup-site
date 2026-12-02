# 5THGROUP — Project Status

_Last updated: 2026-12-02_

## Current phase

**Phase 3 — Homepage: COMPLETE. Waiting for user approval before Phase 4.**

## Overall completion

| Phase | Name | Status |
|---|---|---|
| 0 | Project audit and development plan | Completed · approved |
| 1 | Foundation and global design system | Completed · approved (incl. D-1) |
| 2 | Global components and multilingual infrastructure | Completed · approved |
| 3 | Homepage | Completed · awaiting approval |
| 4 | Projects and dynamic project pages | Not started |
| 5 | Packages and pricing | Not started |
| 6 | Contact and form integration | Not started |
| 7 | SEO, legal pages (incl. Accessibility Statement, D-31), final content | Not started |
| 8 | Final polish and critical QA | Not started |

## Completed in Phase 3

The Phase 1 design preview at `/he` and `/en` is replaced by the real homepage (`src/app/[locale]/page.tsx`). The sections appear in the specified order, and the footer comes from the layout.

1. **Hero** (`src/components/home/Hero.tsx`): background photo with an ivory wash behind the copy, the spec's heading and supporting text, primary CTA → Contact, secondary CTA → Projects, and four feature cards (1 & 3 white, 2 & 4 Forest Green) with icons. The photo is mirrored in English so the copy stays over its quiet side (D-22).
2. **Process** (`Process.tsx`): the spec's heading and subtitle, four numbered steps with icon, heading and text. Horizontal timeline on desktop, vertical below 1200px (D-23).
3. **Projects carousel** (`ProjectsSection.tsx`, `ProjectCarousel.tsx`): 10 random projects per browser session, drag/swipe/scroll plus previous/next buttons, no autoplay. Each card has an image, product type, name and summary, and links to its project page. A link to all projects follows the carousel (D-24).
4. **Services** (`Services.tsx`): four equal cards (white / sand alternating), each with title, description, purpose and benefit. 4 in a row on desktop, 2×2 on tablet, 1 column on mobile (D-26).
5. **About** (`About.tsx`): image and text side by side; honest one-person framing (D-27). This is the target of every "About" link.
6. **Contact** (`ContactSection.tsx`): phone, email, optional address (hidden while `null`), Call and WhatsApp buttons, all from `src/config/business.ts` (placeholders). Beside them is the **shared contact form** (`src/components/contact/ContactForm.tsx`) with validation, loading, failure, reset and a honeypot (D-28).

Content and data:
- `src/content/home.ts`: all homepage copy in Hebrew and English.
- `src/content/services.ts`: extended with icon, product type, description, purpose and benefit.
- `src/content/projects.ts`: **12 fictional demo projects** (`demo: true`), 3 per category (D-25).
- `src/config/images.ts` + `docs/IMAGE_CREDITS.md`: 14 temporary Unsplash images with authors, sources and license (D-21).
- Dictionaries: new `contactForm` section (labels, topics, errors, success and failure messages).

Also added:
- Temporary project-detail placeholder pages (`/he/projects/<slug>`, noindex), so carousel links work before Phase 4.
- Unknown project slugs return a real 404 (`next.config.ts` rewrite, D-29).
- `<Image priority>` replaced by `preload` (Next 16 deprecation, D-30).

## Verification performed (Phase 3)

| Check | Result |
|---|---|
| `tsc` / `eslint` / `next build` | Pass. Homepage and all 24 project placeholder pages prerendered |
| HTTP statuses (production server) | `/` 307; `/he`, `/en`, `/he/contact`, `/he/projects`, `/en/projects/still-yoga` 200; `/he/projects/nope`, `/he/projects/harbor-cafe/extra`, `/en/projects/harbor-cafe-x`, `/fr`, `/he/nothing` 404 |
| Interactive checks via headless Chrome (DevTools protocol script) | **57/57 pass**. Section order; one `h1`; absolute page title; hero image preloaded and loaded; hero card shades (1=3, 2=4) and single row on desktop; CTA targets; process horizontal on desktop and vertical on mobile, numbered 01–04; carousel shows 10 unique projects, stored per session, same after reload, new selection in a new session; every card complete; previous/next buttons scroll and disable at the ends (RTL and LTR); mouse drag scrolls and does not open a card; card click opens its page; header "About" anchor scrolls to the section; services 4 equal cards with alternating shades, 2×2 on tablet, 1 column on mobile; About side by side; contact links (tel, mailto, WhatsApp new tab); form: empty submit flags name/phone/message, focus moves to the first invalid field, errors linked with `aria-describedby`, invalid phone/email rejected, loading state disables submit, **with no delivery endpoint the form shows the failure message and never success**, input kept after failure, honeypot hidden, reset clears; English direction and mirrored hero; no horizontal overflow on tablet (820) or mobile (390); mobile carousel card width; full-width mobile CTAs; no JS errors |
| Accessibility settings on the new sections | All five options on at maximum (text 137.5%, contrast, links, readable font, stop animations): no horizontal overflow at 390px or 1440px; screenshots reviewed |
| Screenshots reviewed | Desktop HE and EN (full page), tablet EN (full page), mobile HE (full page), carousel, form error and failure states, accessibility options on |
| Browser console | No JS errors. One expected 404: `/api/contact` (the Phase 6 route does not exist yet) |

Bugs found and fixed during verification:
1. The carousel started scrolled after the session selection was swapped in. The browser re-snapped to the previously first card; fixed by resetting the scroll position.
2. The carousel's edge padding was overridden by the global list reset (specificity).
3. Process steps were misaligned when one step's text was longer (grid rows stretched).
4. Unknown project slugs returned 200 (soft 404) because of Cache Components streaming; fixed with the rewrite in D-29.

Each fix was re-verified.

Not verified:
- Real mobile devices, Safari/iOS and Firefox, and screen readers.
- A real WhatsApp chat or phone call (placeholder number).
- Actual email delivery (Phase 6).
- The dev server (the production server was used).

## In progress

- None.

## Pending

- User approval of Phase 3.
- Phases 4–8.

## Known issues / notes

1. **Contact form delivery is not connected yet (Phase 6).** Every valid submission currently shows the failure message ("we couldn't send your enquiry… contact us by phone or WhatsApp"). This is intentional: success is never shown without delivery.
2. **All 12 projects and all 14 images are temporary demo content.** The projects are fictional businesses. They must be replaced (or removed) before publication.
3. The Projects, Packages, Contact, Terms and Privacy pages and the project detail pages are still temporary placeholders (Phases 4–7).
4. On 404 pages the browser additionally requests `/favicon.ico` (404). This is harmless; a `.ico` can be added with the final logo.
5. Hero copy and the Process heading/subtitle use the spec's suggested texts (marked in the spec as initial texts that may be refined). Other homepage copy was written in Phase 3 and is open to the user's edits in `src/content/home.ts`.
6. On mobile, the floating WhatsApp and accessibility buttons can overlap content edges while scrolling (inherent to floating buttons; they stay small and in the corners).

## Exact next recommended action

The user reviews Phase 3: run `npm run dev`, then open `/he` and `/en`. Try the carousel (drag, buttons, swipe on a phone), the header anchors, and the form's validation and failure message. Then approve it.

Then **Phase 4 — Projects and dynamic project pages**:
- Projects page with category filter and empty state.
- The reusable detail template (industry, hero visual, description, challenge, goals, solution, gallery, technologies, contact CTA), replacing the placeholder route.
- Optional detail fields added to the 12 demo projects.
