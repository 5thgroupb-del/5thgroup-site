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
| Service categories | `src/content/services.ts` |
| Accessibility panel behaviour / styles | `src/lib/accessibility.ts`, `src/styles/accessibility.css` |
| Colors, typography, spacing, motion | `src/styles/tokens.css` |
| Global base styles & utilities | `src/styles/globals.css` |

Projects, packages and SEO configuration are added in later phases and will be listed here.

## Project structure

```
src/
  app/[locale]/        routes (/he, /en) — root layout lives here
  components/
    brand/             Logo
    floating/          WhatsApp button, accessibility panel
    layout/            Header, Footer, LanguageSwitcher, Container, Section, SectionHeading
    motion/            Reveal (scroll reveal)
    ui/                Button, Card, IconBadge, SiteImage
  config/              site, business, brand, images, navigation, whatsapp
  content/             page content data (services; more in later phases)
  i18n/                locale config, server helper, dictionaries
  lib/                 accessibility settings logic
  styles/              tokens.css, globals.css
docs/project-tracking/ PROJECT_STATUS, PROJECT_DECISIONS, CHATGPT_HANDOFF
```

## Deployment

Planned host: Vercel. Not deployed yet.
