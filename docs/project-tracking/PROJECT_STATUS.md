# 5THGROUP — Project Status

_Last updated: 2026-12-03 (end of Phase 4)_

## Current phase

**Phase 4 — Projects and dynamic project pages: COMPLETE. Waiting for user approval before Phase 5.**

Git:
- Local repository with no remote. Nothing has been pushed; pushing requires explicit approval.
- Commits: `6148518` Phase 1, `9de5fc3` Phase 2, `5109245` Phase 3, then the Phase 4 commit. Its hash is reported in the Phase 4 completion report and is visible with `git log`.

## Overall completion

| Phase | Name | Status |
|---|---|---|
| 0 | Project audit and development plan | Completed · approved |
| 1 | Foundation and global design system | Completed · approved (incl. D-1) |
| 2 | Global components and multilingual infrastructure | Completed · approved |
| 3 | Homepage | Completed · approved 2026-12-03 |
| 4 | Projects and dynamic project pages | Completed · awaiting approval |
| 5 | Packages and pricing | Not started |
| 6 | Contact and form integration | Not started |
| 7 | SEO, legal pages (incl. Accessibility Statement, D-31), final content | Not started |
| 8 | Final polish and critical QA | Not started |

## Completed in Phase 4

1. **Projects page** (`src/app/[locale]/projects/page.tsx`) replaces the placeholder.
   - Page heading and intro, then a product-type filter: All plus the four service categories, using the spec's category names from `services.ts`.
   - Live project count. Grid of borderless project cards (image, product type, name, summary, link): 3 columns on desktop, 2 on tablet, 1 on mobile.
   - **Filter** (`src/components/projects/ProjectFilter.tsx`, client):
     - Toggle buttons (`aria-pressed`) in a labelled group. The count is in a polite live region.
     - The selection is kept in the URL (`?type=store`), so a filtered list can be shared and the filter survives going to a project and back. Unknown values fall back to All. The server renders All, and the client applies the URL value after hydration (D-34).
   - **Empty state**: shown when a category has no projects, with a message, a "Show all projects" button (focus returns to the "All" option) and a link to Contact.
2. **Reusable project detail template** (`src/app/[locale]/projects/[slug]/page.tsx` + `page.module.css`) replaces the placeholder.
   - Back link to all projects. Product type eyebrow, project name (h1) and summary. Main visual (preloaded).
   - Story column: About the project, The challenge, Goals (check list) and The solution. A details panel holds the industry, the product type and technology/capability tags; it sits beside the story on desktop and below it on smaller screens.
   - Optional image gallery (2 columns from tablet up). A contact CTA in a rounded Forest Green card, with a "Let's talk" button to Contact and a WhatsApp button whose message names the project.
   - **Every detail section is optional** and renders only when its field exists (D-33).
   - Page title and description come from the project data. Pages are no longer `noindex`; full SEO is Phase 7.
3. **Project data** (`src/content/projects.ts`):
   - All 12 fictional demo projects now have the optional detail fields: `description`, `challenge`, `goals`, `solution`, `gallery` and `technologies`.
   - Some fields are deliberately left out to show the template coping: north-roastery has no challenge; long-table and clear-advisory have no goals; only 4 projects have galleries.
   - The wording describes briefs and goals, never measured results.
   - Projects page and detail labels live in the same file (`projectsContent`).
4. **Shared project card** (`src/components/projects/ProjectCard.tsx`):
   - Used by the homepage carousel and the Projects page grid. Card styles moved out of the carousel CSS.
   - `projectCardData()` builds the card data.
   - `projects.ts` keeps type-only imports, because `next.config.ts` loads it (D-35).
5. **Gallery images**:
   - 8 new temporary Unsplash photos, 2 each for harbor-cafe, line-architects, shelf-ceramics and still-yoga.
   - Each license was checked on its photo page ("Free to use under the Unsplash License"; none is Unsplash+).
   - Stored as WebP (≤1400px) in `public/images/projects/gallery/`, about 575 KB in total. Registered in `src/config/images.ts` (`demo: true`) and listed in `docs/IMAGE_CREDITS.md`.
6. WhatsApp: new `project` message template (`{project}`) in `src/config/whatsapp.ts`.

The homepage carousel is unchanged in behaviour and now links to the real detail pages.

### Files changed in Phase 4

Created:
- `src/components/projects/ProjectCard.tsx` + `.module.css`
- `src/components/projects/ProjectFilter.tsx` + `.module.css`
- `src/app/[locale]/projects/[slug]/page.module.css`
- `public/images/projects/gallery/` (8 WebP files)

Modified:
- `src/app/[locale]/projects/page.tsx` (real page)
- `src/app/[locale]/projects/[slug]/page.tsx` (real template)
- `src/content/projects.ts`
- `src/config/images.ts`, `src/config/whatsapp.ts`
- `src/components/home/ProjectCarousel.tsx` + `.module.css` (now uses ProjectCard)
- `src/components/home/ProjectsSection.tsx`
- `src/components/layout/ComingSoon.tsx` (comment only)
- `README.md`, `docs/IMAGE_CREDITS.md`, the three tracking docs

## Verification performed (Phase 4)

| Check | Result |
|---|---|
| `tsc` / `eslint` / `next build` | Pass. The Projects page (he/en) and all 24 detail pages are prerendered |
| HTTP statuses (production server) | `/` 307. `/he`, `/en`, `/he/projects`, `/en/projects`, `/he/projects?type=store` and all **24** detail pages (12 projects × 2 languages) return 200. `/he/projects/nope`, `/en/projects/harbor-cafe-x`, `/he/projects/harbor-cafe/extra`, `/fr` and `/he/nothing` return 404. `/he/projects/` returns 308 (trailing slash) |
| Phase 4 browser checks (headless Chrome, DevTools protocol script) | **61/61 pass**. See the coverage list below. |
| Empty state (temporary build with no project in "custom"; data restored and rebuilt afterwards, file verified identical) | **11/11 pass**: no cards, message, "0 projects", "Show all" button + contact link, Show all restores 12 and moves focus to "All", no overflow (HE 1440, EN 390), no JS errors |
| Phase 3 homepage regression (carousel now uses the shared card) | **57/57 pass** |
| Screenshots reviewed | Projects page HE desktop, HE mobile, EN filtered; detail HE desktop (full page), HE mobile (full page), EN desktop; empty state HE |
| Browser console | No JS errors |

The Phase 4 browser checks cover:
- **Projects page**: one h1, title, no longer noindex, header "Projects" marked current, 12 complete cards, filter group and options.
- **Filter**: count in a polite live region; each of the 4 filters shows the 3 matching projects with a pressed button and the URL updated; "All" restores; keyboard Enter activates an option and the focus ring is visible; deep link `?type=` works; an unknown value falls back to All; the filter is kept after visiting a project and going back.
- **Detail pages**: h1, title and description; back link; main visual loaded eagerly; all sections in order; only h1/h2 headings; goals and tags; facts; gallery images with alt text; CTA links (WhatsApp names the project, opens in a new tab and is labelled); details panel beside the story in RTL and LTR; language switcher keeps the project; optional sections are left out where a project has no data (2 projects).
- **English**: Projects page and detail page, back arrow direction in LTR and RTL.
- **Homepage**: carousel cards link to the real detail pages.
- **Layouts**: tablet grid and gallery in 2 columns; no overflow on tablet or mobile; mobile single column; filter options wrap and are ≥44px; details panel stacks on mobile; CTA buttons fill the card.
- **Accessibility settings**: every option at maximum, no overflow at 390px and 1440px.
- No JS errors.

Issues found and fixed during Phase 4:
1. The build failed because `next.config.ts` loads `projects.ts`, and the config loader cannot resolve runtime `@/` imports. The card helper moved to `ProjectCard.tsx`, and `projects.ts` is back to type-only imports (D-35).
2. The detail page's Forest Green CTA section merged visually with the Forest Green footer. It is now a rounded Forest Green card on ivory.
3. Test-script issues, not product bugs: the Enter key event lacked its `text` value, and the mobile CTA width check used a fixed 300px instead of the card's inner width.

Not verified:
- Real mobile devices, Safari/iOS and Firefox, and screen readers.
- A real WhatsApp chat (placeholder number).
- The dev server (the production server was used).

## In progress

- None.

## Pending

- User approval of Phase 4.
- Phases 5–8. Phase 7 includes the Accessibility Statement (D-31). All work follows the lean-architecture rule (D-32).

## Blockers

None for Phase 5. For later phases:
- Phase 6 delivery needs a Resend account and API key, a sending domain or address, and the recipient email.
- Before launch, the real business details are needed: phone, WhatsApp, email, address, domain, logo.
- The real projects and images must replace the demo content.

## Known issues / notes

1. **Contact form delivery is not connected yet (Phase 6).** Every valid homepage form submission shows the failure message. This is intentional: success is never shown without delivery.
2. **All 12 projects and all 22 images are temporary demo content.** The projects are fictional. They must be replaced or removed before publication.
3. The Packages, Contact, Terms and Privacy pages are still temporary placeholders (Phases 5–7). The detail page's "Let's talk" button and the empty state's contact link go to the placeholder Contact page until Phase 6.
4. The filter selection is applied just after the page loads. Opening a `?type=` link briefly shows all projects first, because the server always renders the full list (D-34).
5. The language switcher keeps the path and `#anchor` but not `?type=`, so switching language on a filtered Projects page shows All.
6. The header "Projects" link is marked as the current page on project detail pages too. That is intended: it is the section the visitor is in.
7. On 404 pages the browser also requests `/favicon.ico` (404). This is harmless; a `.ico` can be added with the final logo.
8. On mobile, the floating WhatsApp and accessibility buttons can overlap the edges of the content while scrolling. They stay small and in the corners.
9. There is no "next/previous project" navigation. The spec doesn't require it, so it wasn't added.

## Exact next recommended action

The user reviews Phase 4:
- Run `npm run dev` and open `/he/projects` and `/en/projects`.
- Try each filter, a `?type=store` link, and opening a project and coming back.
- Open a few detail pages: `harbor-cafe` has every section; `north-roastery` and `clear-advisory` have some left out.
- Then approve.

Then **Phase 5 — Packages and pricing**: the Packages page with package data in `src/content/` (all demo/placeholder, marked temporary), package cards, the WhatsApp `package` template, and a contact CTA. Follow D-32.
