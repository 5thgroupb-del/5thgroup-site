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
| Homepage text (hero, process, about, contact); the Contact page reuses the contact text | `src/content/home.ts` |
| Service categories (cards, footer, project types) | `src/content/services.ts` |
| Projects (**demo data — replace before publishing**): add/edit/remove a project; detail sections appear only for filled-in fields | `src/content/projects.ts` (`projects`) |
| Projects page and project detail labels | `projectsContent` in `src/content/projects.ts` |
| Project images and gallery images | `src/config/images.ts` + `docs/IMAGE_CREDITS.md` |
| Packages and prices (**demo data — replace before publishing**): add/edit/remove a package, change prices, included features and add-ons | `src/content/packages.ts` (`packages`, `currency`) |
| Packages page labels and the temporary-prices notice | `packagesContent` in `src/content/packages.ts` |
| Contact form labels and messages | `contactForm` in `src/i18n/dictionaries/he.ts`, `en.ts` |
| Contact form rules (required fields, phone/email format, length limits, reasons) — used by the form and the server | `src/lib/contact.ts` |
| Contact form email (recipient, sender, wording) | environment variables (below) + `src/app/api/contact/route.ts` |
| Accessibility panel behaviour / styles | `src/lib/accessibility.ts`, `src/styles/accessibility.css` |
| Colors, typography, spacing, motion | `src/styles/tokens.css` |
| Global base styles & utilities | `src/styles/globals.css` |

SEO configuration is added in a later phase and will be listed here.

The contact form sends to `/api/contact`, which is added in Phase 6. Until then every submission shows the failure message. The form never shows success without a confirmed delivery.

## Project structure

```
src/
  app/[locale]/        routes (/he, /en) — root layout lives here
  app/api/contact/     POST /api/contact — sends form submissions by email (Resend)
  components/
    brand/             Logo
    contact/           ContactSection + ContactForm (shared by the homepage and the Contact page)
    floating/          WhatsApp button, accessibility panel
    home/              homepage sections (Hero, Process, Projects carousel, Services, About)
    projects/          ProjectCard (shared by the carousel and the Projects page), ProjectFilter
    layout/            Header, Footer, LanguageSwitcher, Container, Section, SectionHeading
    motion/            Reveal (scroll reveal)
    ui/                Button, Card, IconBadge, SiteImage
  config/              site, business, brand, images, navigation, whatsapp
  content/             page content data (home, services, projects, packages)
  i18n/                locale config, server helper, dictionaries
  lib/                 accessibility settings logic, contact form rules
  styles/              tokens.css, globals.css
docs/project-tracking/ PROJECT_STATUS, PROJECT_DECISIONS, CHATGPT_HANDOFF
```

## Contact form delivery (Resend)

The form posts to `/api/contact`, which sends a plain-text email through the
[Resend](https://resend.com) API. **The visitor sees "sent" only when Resend has
accepted the email.** Until it is configured, every submission shows the failure
message (with the visitor's input kept) and the server logs `[contact] NOT SENT`.

To enable delivery:

1. Create a Resend account and an API key (https://resend.com/api-keys).
2. Verify the sending domain in Resend (https://resend.com/domains): add the DNS
   records Resend shows at your domain provider.
3. Set three environment variables: locally in `.env.local` (copy `.env.example`),
   and on Vercel under Project → Settings → Environment Variables:
   - `RESEND_API_KEY`: the API key (`re_…`)
   - `CONTACT_TO_EMAIL`: the inbox that receives enquiries
   - `CONTACT_FROM_EMAIL`: a sender on the verified domain, e.g. `5THGROUP <website@your-domain>`
4. Restart the dev server or redeploy, then send a test enquiry from `/he/contact`.

For a first test before the domain is verified, `CONTACT_FROM_EMAIL=onboarding@resend.dev`
works, but Resend then delivers only to the email address of your own Resend account.
The variables are read on the server only; never prefix them with `NEXT_PUBLIC_`.

Spam prevention: a hidden honeypot field (filled-in submissions are rejected),
server-side validation with length limits, and plain-text email only.

## Deployment

Planned host: Vercel. Not deployed yet.
