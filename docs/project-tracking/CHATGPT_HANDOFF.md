# 5THGROUP — ChatGPT Handoff

_Last updated: 2026-12-02 · Current state: Phase 1 complete, awaiting user approval before Phase 2_

## 1. Project overview

5THGROUP is a **one-person** business offering website development and digital solutions (landing pages, business sites, online stores, CMS/CRM, databases, booking, hosting, custom integrations) for small and medium businesses. Positioning: **"Creative Technology"**. The deliverable is a premium, bilingual (Hebrew RTL default + English LTR), responsive marketing website, built in phases 0–8 with user approval between each phase.

## 2. Key requirements and constraints

- Pages: Home, Projects (filter + dynamic detail pages), Packages, Contact, Terms, Privacy. "About" is a homepage section only.
- Homepage order: Hero → Process → Projects carousel (10 random, drag/scroll, no autoplay) → Services (4 cards) → About → Contact → Footer.
- Design: "Natural Premium / Modern Editorial". Palette: Ivory #F5F2EA, Sand #EAE5D9, Forest #244735, Sage #82977D, Olive #B2AD79, Charcoal #242722, Warm Gray #77786F, Stone #D8D4C9, White. Fonts: Heebo (HE), DM Sans (EN).
- Global: sticky header (no height change on scroll), footer, floating WhatsApp, floating accessibility panel (working controls; the default design is unchanged until the visitor activates them).
- Contact form: validation, genuine states, honeypot, Resend via a server route. **Never show success unless delivery actually succeeded.**
- SEO for both languages.
- **Excluded**: any analytics or tracking, DB/CMS/auth, fabricated business facts, testimonials, clients, numbers, or domain.
- Demo content is marked temporary. Real details are placeholders.
- Minimal, purposeful testing.
- Git: local only. **No push to GitHub without explicit user approval.**

## 3. What is implemented (Phase 1, verified)

- Next.js **16.5.0** App Router + TypeScript + CSS Modules. `cacheComponents` and `partialPrefetching` are enabled (scaffold defaults).
- Root layout `src/app/[locale]/layout.tsx`: static params `he`/`en`, `<html lang dir>`, Heebo + DM Sans via `next/font` (swap, preload), and an inline script that adds the `js` class.
- `/` → `/he` (307) in `next.config.ts`. AVIF/WebP image formats configured.
- `getLocale()` in `src/i18n/server.ts` reads `next/root-params` and calls `notFound()` for unknown locales. **Every page/layout must use it** (layouts and pages render in parallel, and `dynamicParams` is unavailable with Cache Components).
- Design tokens in `src/styles/tokens.css`, global styles and utilities in `src/styles/globals.css`.
- Components: `layout/Container`, `layout/Section`, `layout/SectionHeading`, `ui/Button`, `ui/Card`, `ui/IconBadge`, `ui/SiteImage`, `motion/Reveal`, `brand/Logo`.
- Config: `src/config/site.ts`, `business.ts` (placeholders), `brand.ts` (logo), `images.ts` (empty registry), `src/i18n/config.ts`.
- **Temporary** preview page at `/[locale]` (`page.tsx` + `foundation.module.css`), to be replaced in Phase 3.
- Local git repo on branch `main`.

## 4. Not implemented

- Translation dictionaries, Header, Footer, language switcher, WhatsApp button, accessibility panel, branded 404 (Phase 2).
- All real pages and content (Phases 3–7). Stock images. SEO files. Contact form. Deployment.

## 5. Architecture and dependencies

- Dependencies: `next`, `react`, `react-dom`, `lucide-react` (v1.86). Dev: `typescript`, `eslint`, `eslint-config-next`, `@types/*`.
- Structure: `src/app/[locale]/` (routes), `src/components/{brand,layout,motion,ui}`, `src/config/`, `src/i18n/`, `src/styles/`. Planned additions: `src/content/` (projects, packages, services, legal, SEO), `src/i18n/{he,en}.ts` dictionaries.
- Content pattern: bilingual values typed as `Localized<T> = Record<"he"|"en", T>`.
- Styling: CSS logical properties for RTL/LTR; `.flip-rtl` for directional icons; `data-surface="dark"` for dark-section focus rings.

## 6. Key decisions (details in PROJECT_DECISIONS.md)

- T1–T12 approved (Next.js, CSS Modules, in-house i18n, `/he` + `/en`, TS content files, Resend, minimal deps, native carousel, CSS animations, localStorage accessibility settings, centralized placeholders, Vercel).
- **D-1 (awaiting approval)**: Warm Gray #77786F fails AA for small text (3.99:1 Ivory / 3.55:1 Sand). The derived darker shade #64655D is used for small secondary text; the original is kept for large text and decoration.
- D-3: stock images are sourced in Phases 3–4, with credits recorded in `docs/IMAGE_CREDITS.md`.

## 7. Verification actually performed

- `npm install` OK. `tsc` pass. `eslint` pass. `next build` pass (`/he`, `/en` static).
- Production server: `/` 307 → `/he`; `/he` and `/en` 200 with the correct lang/dir; `/fr` and `/he/nothing` 404 + noindex; fonts preloaded.
- Headless Chrome screenshots: desktop HE/EN, tablet EN, mobile HE/EN. Layout, RTL mirroring and responsive grids are correct, with no horizontal overflow.
- Not verified: the dev server separately, real devices, the reveal animation (screenshots used reduced motion).

## 8. Known issues / limitations

- Default (unstyled, English) Next.js 404 page. A branded one comes in Phase 2.
- No stock images yet; `SiteImage` shows a neutral placeholder.
- All business details, the logo, and the domain are placeholders.

## 9. Remaining tasks

Phases 2–8 (see PROJECT_STATUS.md).

## 10. Exact next step

After user approval: **Phase 2**. Add typed `he`/`en` dictionaries, Header (sticky, desktop and mobile hamburger, active-page underline, CTA, language switcher that keeps the current path), Footer (4 columns, forest background), branded bilingual 404, floating WhatsApp button (centralized number and messages), and floating accessibility panel (text size ±, contrast, link underline, readable font, reduce motion, reset; saved in localStorage; applied only when activated). Then verify navigation and language switching and update the docs.

## 11. Ready-to-copy prompt for a new ChatGPT conversation

```
I'm building the 5THGROUP business website: Next.js 16.5 App Router (Cache Components enabled) + TypeScript + CSS Modules, bilingual Hebrew RTL (default, /he) and English LTR (/en). Work proceeds in approved phases (0–8); I approve each phase before the next. Hosting: Vercel. Email: Resend (Phase 6). Local git only — no pushing without my approval.

Below are the three tracking documents (PROJECT_STATUS.md, PROJECT_DECISIONS.md, CHATGPT_HANDOFF.md). They are the source of truth for what is implemented, decided and next.

Rules: follow approved decisions and never silently change them; don't invent business facts (use the placeholders in src/config/business.ts); no analytics of any kind; minimal dependencies; minimal, purposeful testing; the contact form must never show success unless delivery succeeded; accessibility settings change nothing until the visitor activates them; documentation must reflect actual, verified state. Every page/layout must get the locale via getLocale() from src/i18n/server.ts.

Current state: Phase 1 (foundation & design system) complete, awaiting approval (including decision D-1). Next: Phase 2 — global components and multilingual infrastructure.

[paste the three documents here]
```
