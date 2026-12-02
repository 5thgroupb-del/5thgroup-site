# 5THGROUP — ChatGPT Handoff

_Last updated: 2026-12-02 · Current state: Phase 2 complete, awaiting user approval before Phase 3_

## 1. Project overview

5THGROUP is a **one-person** business offering website development and digital solutions (landing pages, business sites, online stores, CMS/CRM, databases, booking, hosting, custom integrations) for small and medium businesses. Positioning: **"Creative Technology"**. The deliverable is a premium, bilingual (Hebrew RTL default + English LTR), responsive marketing website, built in phases 0–8 with user approval between each phase.

## 2. Key requirements and constraints

- Pages: Home, Projects (filter + dynamic detail pages), Packages, Contact, Terms, Privacy. "About" is a homepage section only.
- Homepage order: Hero → Process → Projects carousel (10 random, drag/scroll, no autoplay) → Services (4 cards) → About → Contact → Footer.
- Design: "Natural Premium / Modern Editorial". Palette: Ivory #F5F2EA, Sand #EAE5D9, Forest #244735, Sage #82977D, Olive #B2AD79, Charcoal #242722, Warm Gray #77786F (large/decorative only), **#64655D for small secondary text (approved D-1)**, Stone #D8D4C9, White. Fonts: Heebo (HE), DM Sans (EN).
- Contact form (Phase 6): Resend via a server route. **Never show success unless delivery actually succeeded.**
- **Excluded**: any analytics or tracking, DB/CMS/auth, fabricated business facts, testimonials, clients, numbers, or domain.
- Demo content is marked temporary; real details are placeholders in `src/config/business.ts`.
- Minimal, purposeful testing. Local git only — **no push without explicit user approval**.

## 3. What is implemented (verified)

**Phase 1 (approved)**: Next.js 16.5 App Router (Cache Components + Partial Prefetching) + TypeScript + CSS Modules; design tokens (`src/styles/tokens.css`), global styles; Heebo/DM Sans via `next/font`; components Container, Section, SectionHeading, Button, Card, IconBadge, SiteImage (with missing-image fallback), Reveal, Logo (placeholder wordmark); config for site, business, brand, images.

**Phase 2 (awaiting approval)**:
- Typed dictionaries `src/i18n/dictionaries/{he,en}.ts` (en must match the he shape).
- Routes: `/he`, `/en` + `/projects`, `/packages`, `/contact`, `/terms`, `/privacy` (**temporary placeholders**, `ComingSoon` component). Paths live in `src/config/navigation.ts`.
- Layout `src/app/[locale]/layout.tsx`: skip link, Header, `<main id="main">`, Footer, floating WhatsApp, accessibility panel, pre-paint script.
- Header: sticky floating bar, transparent → solid on scroll (no size change), active underline, hamburger below 1200px (focus trap, Escape, scroll lock), CTA → Contact.
- Language switcher: same path in the other language, keeps `#anchor`, `NEXT_LOCALE` cookie; `/` redirects to the remembered language (default `/he`).
- Footer: 4 columns, Forest Green, placeholder contact details, legal links, cached copyright year.
- WhatsApp: `src/config/whatsapp.ts` (`whatsappUrl(locale, key, vars)`; templates `general`, `package` with `{package}`, `contact`).
- Accessibility panel: text size 87.5–137.5%, high contrast, highlight links, readable font, stop animations, reset; localStorage + `data-a11y-*` on `<html>`; CSS in `src/styles/accessibility.css`.
- 404: localized `app/[locale]/not-found.tsx` + `[...rest]` catch-all; non-locale URLs rewritten to the Hebrew 404 (status 404).

## 4. Not implemented

- Homepage sections (Phase 3), Projects + detail pages (4), Packages (5), Contact page and form delivery (6), SEO files and legal content (7), final QA (8). No stock images yet. Not deployed.

## 5. Architecture and dependencies

- Dependencies: `next` 16.5, `react` 19.3, `lucide-react` 1.86. Dev: `typescript`, `eslint`, `eslint-config-next`.
- `src/app/[locale]/` routes · `src/components/{brand,layout,floating,motion,ui}` · `src/config/` (site, business, brand, images, navigation, whatsapp) · `src/content/` (services) · `src/i18n/` (config, server, dictionaries) · `src/lib/accessibility.ts` · `src/styles/`.
- **Rules for new code**: every page/layout gets the locale via `getLocale()` (`src/i18n/server.ts`); pages must not render `<main>`; use `useId` for form field ids (Next keeps hidden routes in the DOM with Activity); avoid raw `new Date()`/`Math.random()` during server prerender (use `"use cache"` or client-only code).

## 6. Key decisions

See PROJECT_DECISIONS.md. Most relevant: T1–T12 (stack), D-1 (text shade, approved), D-10–D-20 (Phase 2: dictionaries, nav composition, 1200px hamburger breakpoint, language cookie, menu behaviour, 404 approach, FAB placement and colors, accessibility options, placeholder routes).

## 7. Verification actually performed

- Phase 1: build/lint/tsc, routes, screenshots (approved; not repeated).
- Phase 2: tsc, eslint, `next build` pass; HTTP status matrix correct (200 / 307 / 404); **35/35** headless-Chrome interactive checks pass (header scroll, RTL order, skip link, language switch with path and anchor, cookie, accessibility panel incl. persistence and reset, mobile menu focus trap/Escape/scroll lock/navigation, a11y panel on mobile, 404s, footer columns, no overflow on mobile/tablet); screenshots reviewed; no JS console errors.
- Not verified: real devices, screen readers, real WhatsApp chat (placeholder number), dev server.

## 8. Known issues / open questions

- Placeholder pages and the Phase 1 preview page are temporary.
- Homepage anchors have no targets until Phase 3.
- `/favicon.ico` 404 on 404 pages (harmless).
- Open question for the user: add an Israeli accessibility statement page (הצהרת נגישות) in Phase 7?

## 9. Remaining tasks

Phases 3–8 (see PROJECT_STATUS.md).

## 10. Exact next step

After user approval: **Phase 3 — Homepage**. Replace the preview at `src/app/[locale]/page.tsx` (and delete `foundation.module.css`) with Hero, Process, Projects carousel, Services, About, Contact (UI only) in that order, using `src/content/` data files and the shared components. Select stock images (Unsplash/Pexels), save them locally under `public/images/`, and record them in `src/config/images.ts` and `docs/IMAGE_CREDITS.md`.

## 11. Ready-to-copy prompt for a new ChatGPT conversation

```
I'm building the 5THGROUP business website: Next.js 16.5 App Router (Cache Components enabled) + TypeScript + CSS Modules, bilingual Hebrew RTL (default, /he) and English LTR (/en). Work proceeds in approved phases (0–8); I approve each phase before the next. Hosting: Vercel. Email: Resend (Phase 6). Local git only — no pushing without my approval.

Below are the three tracking documents (PROJECT_STATUS.md, PROJECT_DECISIONS.md, CHATGPT_HANDOFF.md). They are the source of truth for what is implemented, decided and next.

Rules: follow approved decisions and never silently change them; don't invent business facts (use the placeholders in src/config/business.ts); no analytics of any kind; minimal dependencies; minimal, purposeful testing; the contact form must never show success unless delivery succeeded; accessibility settings change nothing until the visitor activates them; documentation must reflect actual, verified state. Every page/layout gets the locale via getLocale() from src/i18n/server.ts; pages don't render <main> (the layout does); interface strings go in src/i18n/dictionaries (he.ts defines the shape, en.ts must match).

Current state: Phases 0–1 approved; Phase 2 (header, footer, i18n, language switcher, WhatsApp button, accessibility panel, 404) complete, awaiting approval. Next: Phase 3 — homepage.

[paste the three documents here]
```
