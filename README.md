# usystems.ae website

Two-language (English and Arabic) marketing site for UAE foodstuff and FMCG distributors.
The specification is in [`SRS.md`](./SRS.md). What must be set or confirmed before going live is in [`LAUNCH_CHECKLIST.md`](./LAUNCH_CHECKLIST.md).

Stack: Next.js 16 (App Router, every page statically generated), Tailwind CSS 4, next-intl 4 (routing and server translations), TypeScript strict, zod/mini for form rules, MDX for legal pages.

## Setup

```bash
npm install
cp .env.example .env.local     # everything is optional in development
npm run dev                    # http://localhost:3000 → redirects to /en or /ar by browser language
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Lists unreviewed translation files, then builds every page statically |
| `npm start` | Serves the production build |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm run test:e2e` | Playwright on phone and desktop: every page in both languages, accessibility (axe), forms, redirects. Run `npm run build` first. |
| `npm run check:translations` | Lists translation files still marked `reviewed: false` |
| `NEXT_PUBLIC_SITE_URL=http://localhost:3300 npm run build && npx @lhci/cli autorun` | Lighthouse CI on Home, Pricing and Van sales in both languages (config in `lighthouserc.json`). The local URL keeps canonical links on the tested host, so the SEO check is fair. |

## Environment variables

All secrets live in environment variables; see `.env.example` for the full list and `LAUNCH_CHECKLIST.md` for where to get each one.

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical links, sitemap, share images |
| `RESEND_API_KEY` + `LEAD_FROM_EMAIL`, or `SMTP_*` | Lead emails |
| `LEAD_TO_EMAIL` | Inbox for leads (default `contact@usystems.ae`) |
| `LEAD_WEBHOOK_URL` | Optional copy of every lead as JSON |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET` | Spam check on forms (off when unset) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4; the cookie banner appears only when this is set |
| `APP_SIGNUP_URL` | Optional: "Start free" links straight to the app sign-up |

## Where things live

| Path | Contents |
| --- | --- |
| `src/config/site.ts` | **Every business fact**: tiers and prices, offer, phone, email, address, support languages, e-invoicing dates and fines |
| `src/config/modules.ts` | The eight modules: slug, icon, order in the business flow, `status: "live" \| "soon"` |
| `src/content/{en,ar}/*.ts` | Page copy, one file per page. Arabic files are typed as the English ones, so a missing key fails the build. |
| `src/content/{en,ar}/mockups.ts` | Data inside the coded illustrations (invented companies, large-scale figures) |
| `src/content/{en,ar}/legal/*.mdx` | Privacy policy and website terms |
| `src/messages/{en,ar}.json` | Shared UI strings (header, footer, forms, glossary, pricing labels) |
| `src/components/mockups/` | Coded interface illustrations; each has English and Arabic (right-to-left) data |
| `src/components/templates/` | The module page template |
| `src/i18n/` | Locales, next-intl routing, and a light locale-aware `Link` for the browser |
| `src/lib/leads/` | Form rules, phone normalising, spam guards, `sendLead()` |
| `src/lib/analytics.ts` | `track()` wrapper; nothing loads before cookie consent |
| `src/lib/seo.ts` | `pageMeta()`: title, description, canonical, hreflang and share image for a page |
| `src/app/api/og/` | Share (Open Graph) images, drawn per page and language |
| `src/app/globals.css` | Design tokens, self-hosted fonts, per-language type settings |
| `public/fonts/` | Font files, cached for a year; give a file a new name if you change it |

## Common changes

- **Change a price, tier, date, phone number or support language:** edit `src/config/site.ts`. Every page in both languages updates, including the "from AED …" price, the comparison table, structured data and share images.
- **Change wording:** edit the page's file in `src/content/en/` and the same file in `src/content/ar/`. Glossary terms are written `[[trn]]` (or `[[trn|custom words]]`) and show their plain meaning on tap.
- **Mark a feature as not live yet:** set `status: "soon"` for the module in `src/config/modules.ts`; it shows a "Coming soon" tag everywhere.
- **Add a page:** write `src/content/en/<page>.ts` and `src/content/ar/<page>.ts`, register both in `src/lib/content.ts`, add `src/app/[locale]/<page>/page.tsx` using `pageMeta()`, and add the path to `src/lib/routes.ts` (sitemap and tests).
- **Edit the legal texts:** `src/content/{en,ar}/legal/*.mdx`, then update `LAST_UPDATED` in `src/app/[locale]/legal/[doc]/page.tsx`. Remove the "Draft" label after legal review.
- **New Arabic characters** (for example Persian letters) need the Arabic font rebuilt: `scripts/subset-arabic.sh`.

### Add a language

1. Add the code to `locales` (and `rtlLocales` if right-to-left) and its name to `localeNames` in `src/i18n/routing.ts`.
2. Copy `src/messages/en.json` and every `src/content/en/**` file to the new code and translate; TypeScript lists anything missing.
3. Register the new files in `src/lib/content.ts` and in the legal MDX map in `src/app/[locale]/legal/[doc]/page.tsx`.
4. Add the script's font: `@font-face` rules and `html[lang="…"]` type settings in `globals.css`, and its preload files in `src/lib/fonts.ts`.
5. Add the locale to `ogLocale` in `src/lib/seo.ts` (and a font in `src/app/api/og/route.tsx` if it is a new script), and to the list in `tests/e2e/pages.spec.ts`.

### Add a module

1. Add the slug to `ModuleSlug` in `src/config/site.ts` and an entry in `src/config/modules.ts` (icon, order).
2. Add its name and one-line benefit to `modules` in both message files.
3. Write `src/content/{en,ar}/modules/<slug>.ts` (type `ModuleContent`) and register it in `modulePages` in `src/lib/content.ts`.
4. Add its illustrations in `src/components/mockups/ModuleVisual.tsx` (and data in both `mockups.ts` files), a step in both `flow.ts` files, and which tiers include it in `site.ts`.

### Add a vertical (for example `/contracting`)

The distributor site is one vertical. A second one reuses everything shared (config, layout, forms, leads, analytics, illustration frames) and adds its own:

1. `src/config/contracting/modules.ts`: its modules, in the same `ModuleDef` shape, with `getModule` and `neighbours` helpers.
2. `src/content/{en,ar}/contracting/…`: its home, flow and module copy.
3. Routes under `src/app/[locale]/contracting/`: a home page built from the same sections, and `features/[slug]/page.tsx` rendering `ModulePageTemplate` with `basePath="/contracting/features"` and the vertical's `findModule` and `neighbours`.
4. Its paths in `src/lib/routes.ts`, and links from the header and footer.

## Leads (forms)

Every form (Start, Demo, Contact, readiness checklist) goes through one Server Action, `src/app/actions/lead.ts`:

1. Spam checks: hidden honeypot field, Cloudflare Turnstile (when its keys are set), 5 submissions per IP per hour.
2. Validation with the same rules the browser uses (`src/lib/leads/schema.ts`). UAE mobiles become `+9715…`.
3. `sendLead()` (`src/lib/leads/send.ts`): email to `LEAD_TO_EMAIL` through Resend or SMTP, and the same data as JSON to `LEAD_WEBHOOK_URL`. Each is retried three times. If email fails, the lead is written to the server log and the webhook gets an alert; the visitor still sees the thank-you page.
4. `utm_source`, `utm_medium`, `utm_campaign` and `ref` from the landing link are kept for the session and sent with every lead.

The rate limit is in memory per server instance. On a host with many instances, back it with a shared store.

## Analytics and privacy

`track()` in `src/lib/analytics.ts` sends GA4 events only after the visitor accepts the cookie banner; before that the GA script is not even requested. Events: `page_view`, `trial_form_start`, `trial_form_submit`, `demo_form_submit`, `contact_form_submit`, `readiness_form_submit`, `whatsapp_click` (with position), `phone_click`, `email_click`, `readiness_start`, `readiness_complete` (with result), `pricing_tier_select`, `language_switch`, `module_view`. No names, numbers or emails are ever sent. Mark the four form submits and `whatsapp_click` as key events in GA4.

## Security

Headers are set in `next.config.ts`: Content Security Policy (this site, Google Analytics after consent, Cloudflare Turnstile), HSTS, `X-Frame-Options: DENY`, `nosniff`, a strict referrer policy and a locked-down permissions policy. Pages are statically generated, so the CSP allows Next.js's inline scripts (`'unsafe-inline'`) instead of per-request nonces. Form input is validated again on the server, and no personal data goes into URLs or analytics.

## Performance notes

- Fonts are self-hosted and preloaded per language: English pages load a 14 KB Archivo headline instance and IBM Plex Sans; Arabic pages load two 12 KB subset Noto Sans Arabic files. The wordmark is an SVG, so it needs no font.
- CSS is inlined (`experimental.inlineCss`): most visitors arrive once, from a WhatsApp link or a printed card.
- next-intl's client runtime is only loaded on pages with a form; everywhere else, client components receive finished text and use the light `Link` in `src/i18n/navigation.tsx`.
- Share images use IBM Plex Sans Arabic: the image renderer cannot shape Noto Sans Arabic, and mixed Arabic/Latin lines are laid out word by word.

## Translations

Arabic files carry `reviewed: false` until a native speaker checks them; `npm run build` prints the list.
