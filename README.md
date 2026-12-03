# 5THGROUP — Website

Bilingual (Hebrew RTL / English LTR) business website for 5THGROUP.
Next.js 16 (App Router, Cache Components) · TypeScript · CSS Modules.

> Development is in progress and proceeds in approved phases.
> Current status: see [`docs/project-tracking/PROJECT_STATUS.md`](docs/project-tracking/PROJECT_STATUS.md).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000  →  redirects to /he
npm run build      # production build
npm run lint
```

Requires Node.js 20.9+ (developed on Node 26).

## Where to edit things

| What | File |
|---|---|
| Business details (phone, WhatsApp, email, address, socials) — **placeholders** | `src/config/business.ts` |
| Logo | `src/config/brand.ts` (+ file in `public/brand/`) |
| Images (paths, alt text, credits) | `src/config/images.ts` · credits in `docs/IMAGE_CREDITS.md` |
| Production domain | env `NEXT_PUBLIC_SITE_URL` (see `.env.example`) |
| Languages / text direction | `src/i18n/config.ts` |
| Interface text (Hebrew / English) | `src/i18n/dictionaries/he.ts`, `en.ts` |
| Navigation links and page paths | `src/config/navigation.ts` |
| WhatsApp message templates (number is in business.ts) | `src/config/whatsapp.ts` |
| Homepage text (hero, process, about, contact) | `src/content/home.ts` |
| Service categories (cards, footer, project types) | `src/content/services.ts` |
| Projects (**demo data — replace before publishing**): add/edit/remove a project; detail sections appear only for filled-in fields | `src/content/projects.ts` (`projects`) |
| Projects page and project detail labels | `projectsContent` in `src/content/projects.ts` |
| Project images and gallery images | `src/config/images.ts` + `docs/IMAGE_CREDITS.md` |
| Packages and prices (**demo data — replace before publishing**): add/edit/remove a package, change prices, included features and add-ons | `src/content/packages.ts` (`packages`, `currency`) |
| Packages page labels and the temporary-prices notice | `packagesContent` in `src/content/packages.ts` |
| Contact form labels and messages | `contactForm` in `src/i18n/dictionaries/he.ts`, `en.ts` |
| Accessibility panel behaviour / styles | `src/lib/accessibility.ts`, `src/styles/accessibility.css` |
| Colors, typography, spacing, motion | `src/styles/tokens.css` |
| Global base styles & utilities | `src/styles/globals.css` |

SEO configuration is added in a later phase and will be listed here.

The contact form sends to `/api/contact`, which is added in Phase 6. Until then every submission shows the failure message. The form never shows success without a confirmed delivery.

## Project structure

```
src/
  app/[locale]/        routes (/he, /en) — root layout lives here
  components/
    brand/             Logo
    contact/           ContactForm (shared by the homepage and, from Phase 6, the Contact page)
    floating/          WhatsApp button, accessibility panel
    home/              homepage sections (Hero, Process, Projects carousel, Services, About, Contact)
    projects/          ProjectCard (shared by the carousel and the Projects page), ProjectFilter
    layout/            Header, Footer, LanguageSwitcher, Container, Section, SectionHeading
    motion/            Reveal (scroll reveal)
    ui/                Button, Card, IconBadge, SiteImage
  config/              site, business, brand, images, navigation, whatsapp
  content/             page content data (home, services, projects, packages)
  i18n/                locale config, server helper, dictionaries
  lib/                 accessibility settings logic
  styles/              tokens.css, globals.css
docs/project-tracking/ PROJECT_STATUS, PROJECT_DECISIONS, CHATGPT_HANDOFF
```

## Deployment

Planned host: Vercel. Not deployed yet.
