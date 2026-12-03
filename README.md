# 5THGROUP — Website

Bilingual (Hebrew RTL / English LTR) business website for 5THGROUP.
Next.js 16 (App Router, Cache Components) · TypeScript · CSS Modules.

> All development phases (0–8) are implemented. The site still runs on placeholder
> business details and demo content; see "Before publication" below.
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
| Images (paths, alt text, credits). Any size or orientation: each component crops to its own frame and serves resized copies | `src/config/images.ts` · credits in `docs/IMAGE_CREDITS.md` |
| Production domain (canonical, hreflang, sitemap, Open Graph). **Until it is set, every page is `noindex` and robots.txt blocks crawling** | env `NEXT_PUBLIC_SITE_URL` (see `.env.example`) |
| Languages / text direction | `src/i18n/config.ts` |
| Interface text (Hebrew / English) | `src/i18n/dictionaries/he.ts`, `en.ts` |
| Navigation links and page paths | `src/config/navigation.ts` |
| WhatsApp message templates (number is in business.ts) | `src/config/whatsapp.ts` |
| Homepage text (hero, process, about, contact); the Contact page reuses the contact text | `src/content/home.ts` |
| Service categories (cards, footer, project types) | `src/content/services.ts` |
| Projects (**demo data — replace before publishing**): add/edit/remove a project; `websiteUrl` = the site the card's "Visit Website" link opens; `category` = the service type (filter); `status` = `"live"` / `"conceptual"` (card label only) | `src/content/projects.ts` (`projects`) |
| Projects page labels and project categories (`projectCategories`) | `projectsContent` in `src/content/projects.ts` |
| Project images and gallery images | `src/config/images.ts` + `docs/IMAGE_CREDITS.md` |
| Packages and prices (**demo data — replace before publishing**): add/edit/remove a package, change prices, included features and add-ons | `src/content/packages.ts` (`packages`, `currency`) |
| Packages page labels and the temporary-prices notice | `packagesContent` in `src/content/packages.ts` |
| Contact form labels and messages | `contactForm` in `src/i18n/dictionaries/he.ts`, `en.ts` |
| Contact form rules (required fields, phone/email format, length limits, reasons) — used by the form and the server | `src/lib/contact.ts` |
| Contact form email (recipient, sender, wording) | environment variables (below) + `src/app/api/contact/route.ts` |
| Accessibility panel behaviour / styles | `src/lib/accessibility.ts`, `src/styles/accessibility.css` |
| Colors, typography, spacing, motion | `src/styles/tokens.css` |
| Global base styles & utilities | `src/styles/globals.css` |
| Page titles and meta descriptions (every page, both languages) | `src/content/seo.ts` |
| Canonical / hreflang / Open Graph builder, homepage Schema.org data | `src/lib/seo.ts` |
| Sitemap and robots rules | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Default social-sharing image (1200×630) | `public/images/og/default.jpg`, registered as `ogDefault` in `src/config/images.ts` |
| Terms of Use, Privacy Policy, Accessibility Statement (**drafts — legal review required**; missing facts marked "[To be completed: …]") | `src/content/legal.ts` (`legalContent.draft`, `terms`, `privacy`, `accessibility`) |

## Before publication — replace or confirm

Everything below is a placeholder or demo content and is marked as such in code:

- `src/config/business.ts`: phone, WhatsApp number, email, address, social links; then set `isPlaceholder: false` (this also enables contact details in the Schema.org data).
- `src/config/brand.ts` + `src/app/icon.svg` + `src/app/favicon.ico`: final logo and favicon (both icon files are a placeholder "5" mark).
- `public/images/og/default.jpg`: social-sharing image (currently a crop of the temporary hero photo).
- `NEXT_PUBLIC_SITE_URL`: the confirmed production domain (enables indexing).
- Resend variables: see "Contact form delivery" below.
- `src/content/projects.ts`: 12 fictional demo projects (`demo: true`).
- `src/content/packages.ts`: 4 illustrative packages and prices (`demo: true`; the page shows a "temporary examples" notice until all are `false`).
- `src/config/images.ts`: all 23 images are temporary stock photos (`demo: true`; credits in `docs/IMAGE_CREDITS.md`).
- `src/content/legal.ts`: complete every "[להשלמה: …]" / "[To be completed: …]", have the three documents reviewed, then set `legalContent.draft: false`.

Until the Resend variables are set, every valid contact-form submission shows the failure message. The form never shows success without a confirmed delivery.

## Project structure

```
src/
  app/[locale]/        routes (/he, /en) — root layout lives here
  app/api/contact/     POST /api/contact — sends form submissions by email (Resend)
  app/sitemap.ts, robots.ts
  components/
    brand/             Logo
    contact/           ContactSection + ContactForm (shared by the homepage and the Contact page)
    legal/             LegalDocument (Terms, Privacy, Accessibility Statement)
    floating/          WhatsApp button, accessibility panel
    home/              homepage sections (Hero, Process, Projects carousel, Services, About)
    projects/          ProjectCard (shared by the carousel and the Projects page), ProjectFilter
    layout/            Header, Footer, LanguageSwitcher, Container, Section, SectionHeading
    motion/            Reveal (scroll reveal)
    ui/                Button, Card, IconBadge, SiteImage
  config/              site, business, brand, images, navigation, whatsapp
  content/             page content data (home, services, projects, packages, seo, legal)
  i18n/                locale config, server helper, dictionaries
  lib/                 accessibility settings logic, contact form rules, SEO metadata builder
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

Planned host: Vercel. Not deployed yet, and the repository has no remote.

To publish:

1. Complete the "Before publication" list above. At minimum the site needs the
   real business details; without them it shows placeholder phone and email.
2. Push the repository to a Git host (GitHub) and import it in Vercel
   (framework preset: Next.js; build command `npm run build`; no other settings needed).
3. In Vercel → Project → Settings → Environment Variables, set:
   - `NEXT_PUBLIC_SITE_URL` = the production domain, e.g. `https://www.your-domain.example`. **Until this is set, every page is `noindex` and robots.txt
     blocks all crawling.** It is read at build time, so redeploy after changing it.
   - `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (see "Contact form delivery").
4. Connect the domain in Vercel → Project → Settings → Domains, then redeploy.
5. After deployment, check: `/robots.txt` allows crawling and lists the sitemap;
   `/sitemap.xml` uses the real domain; send one test enquiry from `/he/contact` and
   confirm it arrives; open a page in a social-preview debugger.
