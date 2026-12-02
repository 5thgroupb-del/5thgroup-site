# 5THGROUP — Project Status

_Last updated: 2026-12-02_

## Current phase

**Phase 1 — Foundation and Global Design System: COMPLETE. Waiting for user approval before Phase 2.**

## Overall completion

| Phase | Name | Status |
|---|---|---|
| 0 | Project audit and development plan | Completed · approved |
| 1 | Foundation and global design system | Completed · awaiting approval |
| 2 | Global components and multilingual infrastructure | Not started |
| 3 | Homepage | Not started |
| 4 | Projects and dynamic project pages | Not started |
| 5 | Packages and pricing | Not started |
| 6 | Contact and form integration | Not started |
| 7 | SEO, legal pages, final content | Not started |
| 8 | Final polish and critical QA | Not started |

## Completed in Phase 1

- Scaffolded Next.js 16.5.0 (App Router, Turbopack, Cache Components + Partial Prefetching) with TypeScript, ESLint and the `src/` directory. No Tailwind.
- Initialized a local git repository (`main`). Nothing has been pushed.
- Removed the scaffold boilerplate (default page, styles, SVGs, favicon).
- **Route skeleton**: `src/app/[locale]/layout.tsx` is the root layout. `generateStaticParams` covers `he` and `en`. `/` → `/he` uses a 307 redirect in `next.config.ts`. `<html lang dir>` is set per locale. Unknown locales render not-found via `getLocale()` in `src/i18n/server.ts`.
- **Design tokens** (`src/styles/tokens.css`): approved palette, semantic colors, fluid type scale, per-language font weights and tracking, layout widths, responsive gutters (20/32/64), grid gap, section spacing, radii, a single subtle float shadow, motion durations and easing, z-index.
- **Global styles** (`src/styles/globals.css`): reset, base typography, visible focus ring (light and dark surfaces), typography utilities (`t-display`, `t-h2`, `t-h3`, `t-h4`, `t-lead`, `t-caption`, `t-eyebrow`), 12-column grid utility, `sr-only`, RTL arrow flip, scroll-reveal styles, global `prefers-reduced-motion` handling.
- **Fonts**: Heebo (Hebrew + Latin) and DM Sans as self-hosted variable fonts via `next/font`, `display: swap`, preloaded. The active family switches by `lang`.
- **Shared components**: `Container`, `Section` (tones: ivory/sand/white/forest), `SectionHeading`, `Button` (primary/secondary, onDark, arrow, loading, disabled, full-width on mobile; renders Link, `<a>`, or `<button>`), `Card` (tones white/ivory/sand/sage/forest, bordered, interactive), `IconBadge`, `SiteImage` (next/image, fixed ratio, lazy by default, neutral placeholder when the image is missing), `Reveal` (IntersectionObserver, CSS-driven), `Logo` (placeholder wordmark, swaps to an image when configured).
- **Configuration**: `src/config/site.ts` (domain from env), `src/config/business.ts` (all placeholders), `src/config/brand.ts` (logo), `src/config/images.ts` (image registry with credit/demo fields), `src/i18n/config.ts` (locales, direction, `Localized<T>` type).
- Placeholder favicon `src/app/icon.svg`, `.env.example`, `docs/IMAGE_CREDITS.md` (stub), and a project README.
- **Temporary preview page** at `/he` and `/en` showing tokens and components (noindex). It is replaced by the real homepage in Phase 3.

## Verification performed (Phase 1)

| Check | Result |
|---|---|
| `npm install` (scaffold + lucide-react) | OK, 0 vulnerabilities |
| `tsc --noEmit` | Pass |
| `npm run lint` | Pass (one real lint error in `Reveal` found and fixed) |
| `npm run build` | Pass. `/he` and `/en` prerendered as static |
| `next start`: `/` | 307 → `/he` |
| `/he`, `/en` | 200; `<html lang="he" dir="rtl">` / `<html lang="en" dir="ltr">` |
| `/fr`, `/he/nothing` | 404 with `noindex` (`/fr` returned 500 before the `getLocale()` fix) |
| Font preload | 3 woff2 preload headers present |
| Visual check (headless Chrome screenshots) | Desktop 1440 HE + EN, tablet 820 EN, mobile 390 HE + EN: correct RTL/LTR mirroring, arrows flip in RTL, cards 4 → 2×2 → 1 column, full-width mobile CTAs, no horizontal overflow observed |

Not verified: `npm run dev` was not run separately (the production server was used instead). Real-device testing, keyboard walkthrough (no interactive navigation exists yet), and the scroll-reveal animation itself (screenshots were taken with reduced motion forced).

## In progress

- None.

## Pending

- User approval of Phase 1, including decision D-1 (accessible text shade, see PROJECT_DECISIONS.md).
- Phases 2–8.

## Known issues / notes

1. **Stock images not yet selected.** The registry and fallback are in place; images will be sourced per section in Phases 3–4 (decision D-3).
2. **Not-found page is the Next.js default** (unstyled, English only). A branded bilingual 404 is planned for Phase 2.
3. **The preview page is temporary** and contains inline demo text. It is deleted in Phase 3.
4. Warm Gray `#77786F` fails WCAG AA for small text. The derived `#64655D` is used for small secondary text (decision D-1, awaiting approval).

## Exact next recommended action

The user reviews Phase 1 (run `npm run dev`, open `/he` and `/en`) and approves it, including D-1. Then **Phase 2**: translation dictionaries, Header (desktop and mobile), Footer, language switcher (keeps the current page), branded 404, floating WhatsApp button, and floating accessibility panel.
