# 5THGROUP — ChatGPT Handoff

_Last updated: 2026-12-02 · Current state: Phase 3 complete, awaiting user approval before Phase 4_

## 1. Project overview

5THGROUP is a **one-person** business offering website development and digital solutions (landing pages, business sites, online stores, CMS/CRM, databases, booking, hosting, custom integrations) for small and medium businesses. Positioning: **"Creative Technology"**. The deliverable is a premium, bilingual (Hebrew RTL default + English LTR), responsive marketing website, built in phases 0–8 with user approval between each phase.

## 2. Key requirements and constraints

- Pages: Home, Projects (filter + dynamic detail pages), Packages, Contact, Terms, Privacy, and an Accessibility Statement (Phase 7, approved D-31: footer link; based only on implemented features; no WCAG/conformance/testing claims unless independently verified). "About" is a homepage section only.
- Homepage order: Hero → Process → Projects carousel (10 random, drag/scroll, no autoplay) → Services (4 cards) → About → Contact → Footer.
- Design: "Natural Premium / Modern Editorial". Palette: Ivory #F5F2EA, Sand #EAE5D9, Forest #244735, Sage #82977D, Olive #B2AD79, Charcoal #242722, Warm Gray #77786F (large/decorative only), **#64655D for small secondary text (approved D-1)**, Stone #D8D4C9, White. Fonts: Heebo (HE), DM Sans (EN).
- Contact form (Phase 6): Resend via a server route. **Never show success unless delivery actually succeeded.**
- **Excluded**: any analytics or tracking, DB/CMS/auth, fabricated business facts, testimonials, clients, numbers, or domain.
- Demo content is marked temporary; real details are placeholders in `src/config/business.ts`.
- Minimal, purposeful testing. Local git only — **no push without explicit user approval**.

## 3. What is implemented (verified)

**Phase 1 (approved)**: Next.js 16.5 App Router (Cache Components + Partial Prefetching) + TypeScript + CSS Modules; design tokens (`src/styles/tokens.css`), global styles; Heebo/DM Sans via `next/font`; components Container, Section, SectionHeading, Button, Card, IconBadge, SiteImage (with missing-image fallback), Reveal, Logo (placeholder wordmark); config for site, business, brand, images.

**Phase 2 (approved)**:
- Typed dictionaries `src/i18n/dictionaries/{he,en}.ts` (en must match the he shape).
- Routes: `/he`, `/en` + `/projects`, `/packages`, `/contact`, `/terms`, `/privacy` (**temporary placeholders**, `ComingSoon` component). Paths live in `src/config/navigation.ts`.
- Layout `src/app/[locale]/layout.tsx`: skip link, Header, `<main id="main">`, Footer, floating WhatsApp, accessibility panel, pre-paint script.
- Header: sticky floating bar, transparent → solid on scroll (no size change), active underline, hamburger below 1200px (focus trap, Escape, scroll lock), CTA → Contact.
- Language switcher: same path in the other language, keeps `#anchor`, `NEXT_LOCALE` cookie; `/` redirects to the remembered language (default `/he`).
- Footer: 4 columns, Forest Green, placeholder contact details, legal links, cached copyright year.
- WhatsApp: `src/config/whatsapp.ts` (`whatsappUrl(locale, key, vars)`; templates `general`, `package` with `{package}`, `contact`).
- Accessibility panel: text size 87.5–137.5%, high contrast, highlight links, readable font, stop animations, reset; localStorage + `data-a11y-*` on `<html>`; CSS in `src/styles/accessibility.css`.
- 404: localized `app/[locale]/not-found.tsx` + `[...rest]` catch-all; non-locale URLs rewritten to the Hebrew 404 (status 404).

**Phase 3 (awaiting approval)**: real homepage at `src/app/[locale]/page.tsx`, sections in `src/components/home/`:
- Hero: photo with an ivory wash, spec copy, CTAs to Contact and Projects, 4 feature cards (1 & 3 white, 2 & 4 forest); the photo is mirrored in English.
- Process: horizontal timeline ≥1200px, vertical below.
- Projects carousel: 10 random projects per session via sessionStorage; native scroll-snap, mouse drag, prev/next buttons; no autoplay.
- Services: 4 equal cards, white/sand, each with what/purpose/benefit.
- About: image + text, honest one-person framing.
- Contact: details and Call/WhatsApp buttons from `business.ts`, plus the **shared form** `src/components/contact/ContactForm.tsx`.
- Content lives in `src/content/home.ts`, `services.ts` (extended) and `projects.ts` (**12 fictional demo projects**). The 14 temporary Unsplash images are registered in `src/config/images.ts` and `docs/IMAGE_CREDITS.md`.
- The form POSTs to `/api/contact` and shows success **only** on a 2xx response with `{ ok: true }`. The route does not exist until Phase 6, so a valid submission currently shows the failure message.
- Temporary placeholder pages exist at `/[locale]/projects/[slug]`. Unknown slugs return a real 404 via a `next.config.ts` rewrite generated from the project list (D-29).

## 4. Not implemented

- Projects page with filter + real detail template (4), Packages (5), Contact page and `/api/contact` delivery via Resend (6), SEO files, legal pages and the Accessibility Statement (7), final QA (8). Not deployed.

## 5. Architecture and dependencies

- Dependencies: `next` 16.5, `react` 19.3, `lucide-react` 1.86. Dev: `typescript`, `eslint`, `eslint-config-next`.
- `src/app/[locale]/` routes · `src/components/{brand,layout,floating,motion,ui}` · `src/config/` (site, business, brand, images, navigation, whatsapp) · `src/content/` (services) · `src/i18n/` (config, server, dictionaries) · `src/lib/accessibility.ts` · `src/styles/`.
- **Rules for new code**: every page/layout gets the locale via `getLocale()` (`src/i18n/server.ts`); pages must not render `<main>`; use `useId` for form field ids (Next keeps hidden routes in the DOM with Activity); avoid raw `new Date()`/`Math.random()` during server prerender (use `"use cache"` or client-only code); with Cache Components a `notFound()` after awaiting dynamic params streams a 200, so return real 404s by checking before render (rewrite, D-29); `<Image>` uses `preload`, not the deprecated `priority`; the global `ul[role="list"]` reset sets `padding: 0`, so list padding in modules needs higher specificity.

## 6. Key decisions

See PROJECT_DECISIONS.md. Most relevant: T1–T12 (stack), D-1 (text shade, approved), D-10–D-20 (Phase 2 infrastructure), D-21–D-30 (Phase 3: images, hero, process, carousel randomness, demo projects, services, about, contact-form success rule, project 404s, `preload`), D-31 (Accessibility Statement in Phase 7).

## 7. Verification actually performed

- Phase 1: build/lint/tsc, routes, screenshots (approved; not repeated).
- Phase 2: tsc, eslint, `next build` pass; HTTP status matrix correct (200 / 307 / 404); **35/35** headless-Chrome interactive checks pass (header scroll, RTL order, skip link, language switch with path and anchor, cookie, accessibility panel incl. persistence and reset, mobile menu focus trap/Escape/scroll lock/navigation, a11y panel on mobile, 404s, footer columns, no overflow on mobile/tablet); screenshots reviewed; no JS console errors.
- Phase 3:
  - tsc, eslint and `next build` pass; the HTTP status matrix is correct, including real 404s for unknown project slugs.
  - **57/57** headless-Chrome checks pass: section order; hero; process layouts; carousel randomness per session, buttons, drag, links and RTL/LTR direction; services grid and shades; about; contact links; form validation, focus, loading, **failure-not-success without the endpoint**, values kept, honeypot, reset; no overflow at 390/820px; no JS errors.
  - All accessibility options were tested at maximum on the homepage, with no overflow.
  - Screenshots were reviewed for desktop HE/EN, tablet and mobile.
- Not verified: real devices, Safari/Firefox, screen readers, real WhatsApp/phone, email delivery, dev server.

## 8. Known issues / open questions

- The contact form shows the failure state for every valid submission until Phase 6 adds `/api/contact` (intended; never a false success).
- All 12 projects (fictional) and 14 images are temporary demo content.
- Projects/Packages/Contact/Terms/Privacy and project detail pages are still placeholders.
- `/favicon.ico` 404 on 404 pages (harmless).

## 9. Remaining tasks

Phases 4–8 (see PROJECT_STATUS.md).

## 10. Exact next step

After user approval: **Phase 4 — Projects and dynamic project pages**.
- Build `/[locale]/projects` with a category filter (the 4 service ids) and an empty state.
- Replace the placeholder `/[locale]/projects/[slug]/page.tsx` with the reusable detail template. Every detail field is optional: industry, hero visual, description, challenge, goals, solution, gallery, technologies, contact CTA.
- Extend `src/content/projects.ts` with those fields for the 12 demo projects. Add gallery images to `src/config/images.ts` and `docs/IMAGE_CREDITS.md` if used.
- Keep the slug-404 rewrite in `next.config.ts`.

## 11. Ready-to-copy prompt for a new ChatGPT conversation

```
I'm building the 5THGROUP business website: Next.js 16.5 App Router (Cache Components enabled) + TypeScript + CSS Modules, bilingual Hebrew RTL (default, /he) and English LTR (/en). Work proceeds in approved phases (0–8); I approve each phase before the next. Hosting: Vercel. Email: Resend (Phase 6). Local git only — no pushing without my approval.

Below are the three tracking documents (PROJECT_STATUS.md, PROJECT_DECISIONS.md, CHATGPT_HANDOFF.md). They are the source of truth for what is implemented, decided and next.

Rules: follow approved decisions and never silently change them; don't invent business facts (use the placeholders in src/config/business.ts); no analytics of any kind; minimal dependencies; minimal, purposeful testing; the contact form must never show success unless delivery succeeded; accessibility settings change nothing until the visitor activates them; documentation must reflect actual, verified state. Every page/layout gets the locale via getLocale() from src/i18n/server.ts; pages don't render <main> (the layout does); interface strings go in src/i18n/dictionaries (he.ts defines the shape, en.ts must match).

Current state: Phases 0–2 approved; Phase 3 (homepage: hero, process, projects carousel, services, about, contact section with shared form UI) complete, awaiting approval. Next: Phase 4 — projects page and project detail pages.

[paste the three documents here]
```
