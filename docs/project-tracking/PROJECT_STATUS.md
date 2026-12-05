# 5THGROUP — Project Status

_Last updated: 2026-12-05 (production SEO, Formspree)_

## Current state

- **Phases 0–8 are implemented.** Phase 8 was never formally approved: the user moved straight on to change requests, which are listed below.
- **Current work:** the "Organic Premium" redesign of the hero and header background (D-58) is implemented and verified. It is waiting for the user's visual review and a decision on how visible it should be (see the known limitation below).
- **Publishing:** the site is not deployed. Production domain `https://5thgroup.co.il` is configured and the site is indexable (D-59).
- **Contact form:** delivery moved from Resend to Formspree (D-60). Real delivery is waiting for `FORMSPREE_ENDPOINT`.

## Git

| | |
|---|---|
| Remote | `origin` = `https://github.com/5thgroupb-del/5thgroup-site.git` (branch `main`) |
| Last commit | `8ee5cb6`, pushed (the push was user-approved); local `main` = `origin/main` |
| Commits after Phase 7 | Phase 8 commit (see `git log`) · `fd56aee` soft card shadow, images, icons · `bbdb835` responsive images (D-54) · `8ee5cb6` projects, carousel, packages and branding (D-52, D-53) |

**Uncommitted changes. Do not commit or push without explicit approval.**

| Files | Owner | What |
|---|---|---|
| `src/styles/tokens.css` | Claude | `--frame-inset` (D-55) and the "Hero & header Organic Premium" tuning block (D-58) |
| `src/components/home/Hero.module.css` | Claude | `--frame-inset` padding (D-55) and the section-background colour layers and motion (D-58) |
| `src/components/layout/Header.module.css` | Claude | Width matching the hero frame (D-55) and ivory/sage colours (D-58) |
| `src/config/business.ts`, `src/config/images.ts`, `src/content/projects.ts` | User | Real contact email, real projects (La Patsiar, Carmel Vet Care, AM Air Conditioning, Arzem Wood), new image keys |
| `public/images/projects/carmelvet.webp`, `download.webp` | User | Images replaced with smaller files |

Also uncommitted: D-59 (`src/config/site.ts`, `src/app/robots.ts`, `src/app/[locale]/layout.tsx`, comments in `sitemap.ts`, `seo.ts`, `src/lib/seo.ts`), D-60 (`src/app/api/contact/route.ts`, `ContactForm.tsx`), `README.md`, `.env.example`, and other post-handoff design work.

Untracked and ignored: `.env.local` (still holds the obsolete Resend variables; the user replaces them with `FORMSPREE_ENDPOINT`).

## Completed since Phase 8

Committed and pushed:
- **D-52 Projects:**
  - Project detail pages removed; each card opens the project's own `websiteUrl` in a new tab ("כניסה לאתר" / "Visit Website").
  - A main category (drives the filter, which shows only categories that have projects, plus "All") and a separate status label ("אתר באוויר" / "אתר קונספטואלי").
- **D-53 Homepage carousel:**
  - The same 3:2 cards as the Projects page.
  - Autoplay every 4 s: pauses on hover, keyboard focus or a hidden tab, and is off with reduced motion; resumes 4 s after an interaction.
  - A pause/play button.
  - Fixed: the screen-reader "new tab" note no longer widens the page.
- **D-54 Responsive images:** replacing an image = changing its path in `src/config/images.ts`.
  - Every image uses quality 90.
  - `fit` option (`cover` / `contain`).
  - Each frame's `sizes` matches its real width.
  - The hero is preloaded with `fetchPriority="high"`.
- **Packages:** yearly price fields (`yprice`, `ypreviousPrice`) and a "Popular" label.
- **Branding:** the official logo in the header (`public/brand/`) and softer card shadows.

Done, not committed:
- **D-55 Header width = hero frame width.** Verified: 16/16 checks at 2560 → 320px, in HE and EN, before and after scrolling.
- **`.env.local`** created in the root with `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`, each with a comment. _Obsolete since D-60: replace them with `FORMSPREE_ENDPOINT`._
  - Ignored by Git through `.env*` (`!.env.example` keeps the example tracked); confirmed with `git check-ignore`.
  - The user has started filling it in. Values are never recorded in the docs.
- **D-56** project card `contain` was tried and reverted; `ProjectCard.tsx` equals the committed version. The user now prepares project images at 3:2.
- **D-57** hero glow + grain background was tried and fully removed.

## In progress

- **D-58 "Organic Premium" hero and header** (uncommitted, awaiting the user's visual review):
  - **Hero:** three colour focuses on the section background, behind the photo frame. The photo is never tinted. Soft top and bottom fade, slow `transform`-only motion. All tuning lives in `tokens.css`.
  - **Header:** ivory/sage tint and a sage border. Width and height unchanged.

## Verification of the recent work (production build, headless Chrome)

| Check | Result |
|---|---|
| `tsc --noEmit` / `eslint .` / `next build` | Pass (after every change, including the last) |
| D-55 header = hero frame width (HE/EN, 2560 · 1920 · 1440 · 1200 · 1024 · 820 · 390 · 320, before and after scroll) | 16/16; height unchanged; no overflow |
| D-58 photo untouched (HE/EN · 2560 · 1440 · 1024 · 390) | Photo frame pixels: 0% change between effect on and off, at three points of the motion cycle. With the effect layers removed, the frame is identical (0%) to a reference taken before any effect existed. |
| D-58 colour visible | Section background outside the frame changes by 12–22 on average (scale 0–255) |
| D-58 no hard edge at the section's top/bottom | Max jump ≤ 1 at ≤ 1440px; 7 at 2560 (the natural slope, no visible line) |
| D-58 motion | 2 animations (38 s / 53 s); 0 with OS reduced motion and with the accessibility menu's "stop animations"; `--hero-motion: paused` pauses them |
| D-58 header | Width = hero frame at every tested width, top and after scroll; height 64px (72px at ≥ 1200px), unchanged |
| General | CTA clickable, no horizontal overflow, no console errors |
| D-56 revert | Cards `cover` in a 3:2 frame (380×253 carousel, 384×256 grid); hover zoom restored |
| D-53 / D-54 | Verified before the commits (timing, pause/play, reduced motion; image sizes and quality) |

Phase 8 verification (unchanged; see CHATGPT_HANDOFF.md §7): full-site crawl 271/271 and regression suites for Phases 3–7. They were **not re-run** after D-52–D-58. The detail-page checks in the old Phase 4 suite no longer apply (D-52).

Not verified: real devices, Safari and Firefox, screen readers, a real email send, a Vercel deployment, social and search validators.

## Pending

1. **User decision on D-58:**
   - accept, tune (all values are in `tokens.css`), or revert;
   - and choose how visible the colour should be at ≤ 1440px: today it shows only in the 12px margin. Options:
     - a wider margin around the frame;
     - extending the colour behind the header area;
     - repositioning the focuses for the side areas on wide screens.
2. **Approval to commit (and separately to push)** D-55 + D-58, and the user's own edits (the user chooses which).
3. **Fix the AM Air Conditioning `websiteUrl`** (see Known issues).
4. **Launch prerequisites** (external input; never invent):
   1. ~~Production domain~~: done (D-59). Connect the domain in Vercel.
   2. Business details in `src/config/business.ts`, then `isPlaceholder: false`. The email is now real; phone, WhatsApp, address and socials are still to check.
   3. Favicon: `src/app/icon.svg` and `src/app/favicon.ico` are still placeholders. The header logo is real.
   4. Formspree: `FORMSPREE_ENDPOINT` locally (`.env.local`) and on Vercel, then one real test submission checked in the Formspree dashboard. Update the Privacy Policy text (it still names Resend).
   5. Real content: remaining demo projects (10 of 13 `demo: true`; 12 of 13 `status: "conceptual"`), packages and prices (`demo: true`), and the stock images.
   6. Legal review of Terms, Privacy and the Accessibility Statement, then `legalContent.draft: false`.
   7. Approval to deploy (README → "Deployment").

## Known issues / limitations

1. **Broken project link:** `src/content/projects.ts` (AM Air Conditioning) has `websiteUrl: "am-hvac.vercel.app"` with no `https://`, so the browser treats it as a relative path. This is the user's uncommitted edit and was left untouched.
2. **Several current project images are not 3:2** (some are portrait), so they are centre-cropped until they are replaced (D-56).
3. **D-58 visibility:** at ≤ 1464px the colour shows only in the 12px margin around the hero frame.
4. **D-58 rendering side effect:** with the animated layers present, Chrome anti-aliases the hero text edges slightly differently (5–10% of text-edge pixels). There is no visible difference in screenshots.
5. **Contrast:** the hero eyebrow ("Creative Technology") measures about 3.9–4.0, below 4.5 for small text. This predates D-58 (the effect slightly improves it).
6. Legal pages are drafts; the Privacy Policy still names Resend.
7. Real delivery works only once `FORMSPREE_ENDPOINT` is set; until then the form honestly shows the failure state (503 `not_configured`). No CAPTCHA and no own rate limiting; Formspree limits each form to 20 submissions per minute and filters spam (D-60).
8. The demo content and the share image are placeholders.
9. A `?type=` link briefly shows all projects before the filter applies (D-34). Switching language resets the filter.
10. On mobile, the floating WhatsApp and accessibility buttons can cover content edges.
11. The detail-only project fields (description, challenge and so on) are kept in the data but not shown (D-52).

## Exact next recommended action

**The user reviews D-58 in the browser.**
1. Run `npm run dev` (port 3000) and open `/he` and `/en` at desktop and mobile widths.
2. Then either tune the values in `src/styles/tokens.css` ("Hero & header Organic Premium"), choose one of the visibility options, or ask for a revert.

No commit or push without explicit approval.
