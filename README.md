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
| Colors, typography, spacing, motion | `src/styles/tokens.css` |
| Global base styles & utilities | `src/styles/globals.css` |

More configuration files (translations, services, projects, packages, WhatsApp messages, SEO) are added in later phases and will be listed here.

## Project structure

```
src/
  app/[locale]/        routes (/he, /en) — root layout lives here
  components/
    brand/             Logo
    layout/            Container, Section, SectionHeading
    motion/            Reveal (scroll reveal)
    ui/                Button, Card, IconBadge, SiteImage
  config/              site, business, brand, images
  i18n/                locale config + server helper
  styles/              tokens.css, globals.css
docs/project-tracking/ PROJECT_STATUS, PROJECT_DECISIONS, CHATGPT_HANDOFF
```

## Deployment

Planned host: Vercel. Not deployed yet.
