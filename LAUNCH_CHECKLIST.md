# Launch checklist

Everything that must be set or confirmed before usystems.ae goes live. Work through it at the end, just before deploying. Tick each box when done.

## 1. Secrets and settings (environment variables)

Set these on the host (for example Vercel → Project → Settings → Environment Variables). Never commit them. The full list with comments is in `.env.example`.

| Variable | What it is | Where to get it |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://usystems.ae` | Already known |
| `RESEND_API_KEY` | Sends lead emails | resend.com → API Keys |
| `LEAD_FROM_EMAIL` | Sender, e.g. `usystems website <leads@usystems.ae>` | The domain must be verified in Resend (DNS records) |
| `LEAD_TO_EMAIL` | Inbox that receives leads | Default `contact@usystems.ae` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Only if you use SMTP instead of Resend | Your email provider |
| `LEAD_WEBHOOK_URL` | Optional: every lead as JSON to a CRM or Google Sheet | Zapier, Make, Apps Script, CRM |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET` | Spam protection on forms | Cloudflare dashboard → Turnstile → add site `usystems.ae` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-…`) | analytics.google.com → Admin → Data streams |
| `APP_SIGNUP_URL` | Optional: send "Start free" straight to the app sign-up instead of the form | Your app |

- [ ] All variables above set on the host
- [ ] Domain verified in Resend (SPF/DKIM records added)

## 2. Tests to run on the live site

- [ ] Send a test lead from `/en/start` and `/ar/start` → email arrives at `LEAD_TO_EMAIL` within a minute, with every field, page, language and campaign tags
- [ ] Send a test from `/en/contact`, `/en/demo` and the readiness checklist
- [ ] Webhook (if set) receives the same lead as JSON
- [ ] Turnstile widget appears on forms and a submission passes
- [ ] Open `/ar?ref=card-test`, send a form → the email shows `ref: card-test`
- [ ] GA4 Realtime shows page views **only after** accepting cookies
- [ ] In GA4 Admin → Events, mark these as key events (conversions): `trial_form_submit`, `demo_form_submit`, `contact_form_submit`, `readiness_form_submit` and `whatsapp_click`
- [ ] WhatsApp, phone and email links work on an Android and an iPhone, including inside the WhatsApp in-app browser
- [ ] `https://usystems.ae/` redirects to `/en` or `/ar` by browser language

## 3. Facts the owner must confirm (placeholders on the site now)

- [ ] E-invoicing dates and fines checked against the Ministry of Finance portal → set `eInvoicing.lastChecked` in `src/config/site.ts` (pages say "being checked" until then)
- [ ] Product/brand name and logo (now the text wordmark "usystems")
- [ ] Trade licence number → `tradeLicenceNumber` in `src/config/site.ts` (hidden until set)
- [ ] E-invoicing provider partner name(s), if any → `eInvoicingPartners` (no logos)
- [ ] Support languages are really staffed: English, Arabic, Urdu, Pashto, Hindi → `supportLanguages`
- [ ] Provider network fees included or not → `providerFeesIncluded`
- [ ] Price for extra users (the site says "Ask us about extra users")
- [ ] Van sales: invoices upload when back online; each salesman needs a phone and a Bluetooth printer
- [ ] Who it's for: building-materials line (price list per contractor) and auto-parts line (where each part is); "not for you if fewer than 20 invoices a month"
- [ ] Support page wording: "a person answers, any hour of the day" (no response time is promised)
- [ ] About page: replace the two placeholder paragraphs with the real story
- [ ] Real product screenshots and a 90-second demo video (set `media.demoVideoUrl`); illustrations stay until then
- [ ] Customer names, logos or testimonials: none are shown until real ones exist

## 4. Reviews

- [ ] Native Arabic speaker reviews every Arabic file, then sets `reviewed: true` (the build lists the files still unreviewed)
- [ ] Lawyer reviews the privacy policy and website terms (`src/content/{en,ar}/legal/*.mdx`): retention period (24 months) and reply time (30 days) are placeholders; then remove the "Draft" label
