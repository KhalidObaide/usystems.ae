# usystems.ae Website — Software Requirements Specification (for Claude Code)

Dec 6, 2026 · @Khalid Obaide

## 1. Purpose, audience and goals

Build a multi-page marketing website on usystems.ae that makes a UAE foodstuff or FMCG distributor understand, in their own trade words, what the system does and start a free trial or a WhatsApp chat. This document is the full specification; build exactly what it says and ask before inventing facts.

**The product:** a cloud business system (ERP) configured for importers and wholesale distributors. It covers imports, stock with batch and expiry, sales and tax invoices, van sales, customer credit and cheques, accounts and VAT, e-invoicing, and payroll.

**The visitor**

- Owner, partner or chief accountant of a trading company in Dubai, Sharjah or Ajman.
- 10–80 staff, own warehouse, delivery vans, sells on credit to groceries, restaurants and mini-markets.
- Uses Tally, Excel or basic accounting software today. Not technical. Reads on a phone, often arriving from a WhatsApp link or a QR code on a printed card.
- First language is often Hindi, Urdu, Malayalam or Arabic; business English is functional.
- Worried about three things: the UAE e-invoicing deadline, stock expiring unsold, and money stuck with customers and salesmen.

**Site goals, in priority order**

1. Start a free trial (form submitted).
2. Start a WhatsApp conversation.
3. Complete the e-invoicing readiness check and leave contact details.
4. Book a demo.

**Success test:** a distributor who has never heard of us can say after two minutes what the system does, what it costs, and how to start, without meeting a word they do not use at work.

**Out of scope:** the product application itself, customer login, online payment, a blog engine with a CMS (static articles only), and the future contracting (fit-out) vertical. Structure the code so a second vertical can be added later as `/contracting` without rework.

## 2. Fixed business facts

Every fact below lives in one typed file, `src/config/site.ts`, and nowhere else, so the owner can change a price or a date in one place. Do not hard-code any of these in components or translations.

**The offer (show on every page)**

- Free setup, no initial cost.
- Free for the first 3 months. No card needed to start.
- From AED 89 per month after the trial.
- We move your data from Tally or Excel for you.
- Support 24 hours, 7 days, by WhatsApp, phone and email.

**Pricing tiers**

Tiers grow by tax invoices issued per month. A distributor knows this number, and it is the number the e-invoicing rules are about. Prices are per month, in AED, excluding 5% VAT.

| Tier | Price / month | Tax invoices / month | Users | Warehouses | Vans | Modules |
| --- | --- | --- | --- | --- | --- | --- |
| Starter | AED 89 | Up to 100 | 2 | 1 | 0 | Sales and tax invoices, stock with batch and expiry, customers and cheques, accounts and VAT, e-invoicing |
| Trader | AED 249 | Up to 500 | 5 | 1 | 2 | Starter plus van sales and landed cost |
| Distributor (mark "Most popular") | AED 549 | Up to 1,500 | 12 | 3 | 5 | Trader plus payroll with WPS file and margin by brand |
| Wholesale | AED 990 | Up to 4,000 | 25 | 6 | 12 | Everything, plus multi-company and priority support line |
| Enterprise | Contact us | Above 4,000 | Custom | Custom | Custom | Everything, plus custom workflows and integrations |

Rules for all tiers: free setup, 3 months free, data migration included, 24/7 support, cancel any time, data export on exit. Extra van AED 100 per month (Trader and above). If a customer passes their invoice limit, we call them before changing the tier; never an automatic charge.

**Contact details**

| Item | Value |
| --- | --- |
| Phone | +971 58 278 3369 (`tel:+971582783369`) |
| WhatsApp | Same number (`https://wa.me/971582783369`) |
| Email | contact@usystems.ae |
| Address | Dubai AI Campus, Innovation One, DIFC Innovation Hub, Dubai, United Arab Emirates |
| Domain | https://usystems.ae |

**Support languages:** English, Arabic, Urdu, Pashto, Hindi. Stored as a list in config. Add Malayalam, Bengali or Farsi only if the owner confirms an agent is available; never list a language that is not staffed.

**E-invoicing dates and fines (config, with a "last checked" date shown on the page)**

- Businesses with revenue under AED 50 million: appoint an Accredited Service Provider by 31 March 2027; issue e-invoices from 1 July 2027.
- Fine for not implementing or not appointing a provider: AED 5,000, plus AED 5,000 for each further month, up to AED 50,000 in 12 months. AED 100 per invoice not sent through the system, up to AED 5,000 a month.
- Link each figure to the Ministry of Finance or Federal Tax Authority page. Add a line: "General information, not tax advice."

**To confirm with the owner before launch (use the placeholder until then)**

| Item | Placeholder behaviour |
| --- | --- |
| Product or brand name and logo | Use "usystems" as a text wordmark |
| Trade licence number | Hide the field in the footer until provided; never invent one |
| Trial start: link to the app sign-up, or lead form only | Lead form only; `APP_SIGNUP_URL` env var switches the button to a link |
| E-invoicing provider partner name(s) | Say "connects to a UAE Accredited Service Provider"; show no partner logo |
| Real product screenshots and a 90-second demo video | Build illustrative interface mock-ups in code, captioned "Illustration"; video slot hidden until a URL is set |
| Customer names, logos, testimonials, numbers | None. Do not create any. Sections for them stay hidden until real content exists |
| Final tier prices and limits | Use the table above |

## 3. Tech stack and project structure

A statically generated Next.js site with typed content files and no CMS. Use the latest stable release of each tool and check its current documentation before configuring it; do not rely on remembered APIs.

| Area | Requirement |
| --- | --- |
| Framework | Next.js, App Router, TypeScript in strict mode, React Server Components by default |
| Styling | Tailwind CSS with design tokens as CSS variables; use logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start`, `end`) everywhere so RTL needs no overrides |
| Languages | `next-intl` (or the current standard equivalent) with locale-prefixed routes |
| Content | Typed TypeScript or JSON files per locale under `src/content/`; legal pages and articles in MDX |
| Forms | Server Actions with `zod` validation on client and server |
| Email | Resend (or SMTP) through one `sendLead()` function; provider chosen by env var |
| Spam protection | Cloudflare Turnstile plus a honeypot field and a per-IP rate limit |
| Analytics | Google Analytics 4 through a thin `track()` wrapper, loaded only after consent |
| Icons and motion | One icon set (Lucide or similar); CSS transitions first, a small motion library only where needed; respect `prefers-reduced-motion` |
| Images | `next/image`, AVIF/WebP, explicit sizes; mock-ups built as HTML/CSS components, not bitmaps |
| Testing | Playwright smoke tests per locale; `axe` accessibility checks; Lighthouse CI |
| Hosting | Vercel or any Node host; all secrets in env vars; `.env.example` committed |

**Folder structure**

```
src/
  app/[locale]/            routes (see section 5)
  app/api/                 lead webhook, health check
  components/ui/           buttons, inputs, cards
  components/sections/     hero, offer bar, module grid, pricing table, FAQ, CTA band
  components/mockups/      coded interface illustrations (dashboard, invoice, van app)
  config/site.ts           all business facts (section 2)
  config/modules.ts        the eight modules: slug, icon, order
  content/{en,ar,ur,hi}/   all copy, one file per page
  lib/                     i18n, seo, analytics, lead sending
  messages/                shared UI strings per locale
```

**Skills for Claude Code**

- Use the `frontend-design` skill before writing any UI, and again when designing the mock-up components. Follow section 10 as the brief.
- If a browser-testing or Playwright skill is installed, use it to screenshot every page in all four languages at 375px and 1280px and fix what looks wrong.
- No other skill is required. Do not add a CMS, database or authentication.

## 4. Languages and direction

The site ships in four languages with full parity: every page, form, error message and meta tag exists in all four.

| Language | Code | Direction | Script and font | Notes |
| --- | --- | --- | --- | --- |
| English | `en` | LTR | Latin; display and text faces chosen with the frontend-design skill | Default locale |
| Arabic | `ar` | RTL | Arabic; IBM Plex Sans Arabic or Noto Sans Arabic | Modern Standard Arabic, Gulf business vocabulary |
| Urdu | `ur` | RTL | Nastaliq; Noto Nastaliq Urdu | Line height about 2.0; test that headings are not clipped |
| Hindi | `hi` | LTR | Devanagari; Noto Sans Devanagari | Everyday business Hindi, not formal literary Hindi |

**Routing**

- Every URL is prefixed: `/en/...`, `/ar/...`, `/ur/...`, `/hi/...`. `/` redirects by `Accept-Language`, falling back to `/en`.
- The language switcher is in the header on every page, shows each language in its own script (English, العربية, اردو, हिन्दी), keeps the visitor on the same page, and remembers the choice in a cookie.
- Set `lang` and `dir` on `<html>` per locale. Emit `hreflang` links for all four plus `x-default`.

**RTL rules**

- Layout mirrors fully: navigation order, grids, steppers, arrows and chevrons, progress bars, table column order.
- Do not mirror: logos, phone numbers, prices, the WhatsApp icon, product mock-ups showing an English interface, media play buttons.
- Wrap phone numbers, email, AED amounts and Latin terms in a `dir="ltr"` span inside RTL text so they do not reorder.
- Product mock-ups have an Arabic RTL variant, used on `ar` and `ur` pages, to prove the product itself works right-to-left.

**Numbers, money and dates**

- Western digits (0–9) in all languages. Prices as `AED 89`. Dates as `31 March 2027` using each locale's month names.

**Translation rules**

- Write English first, then translate meaning, not words. Keep sentences short.
- Keep these trade terms in Latin letters in every language, because that is how traders write them: VAT, TRN, PDC, LPO, WPS, FTA, AED. On first use per page add the local-language explanation in brackets.
- Use the word the trade uses, even if it is a loanword (for example "invoice", "stock", "van sales" are commonly used as-is in Hindi and Urdu speech).
- Mark every non-English file with a `reviewed: false` flag. A native speaker must review Arabic, Urdu and Hindi before launch; the build prints a warning listing unreviewed files.

## 5. Site map

Twenty-one page templates, each under the locale prefix. Every page ends with the same call-to-action band: "Start 3 months free" and "Chat on WhatsApp".

| Route | Page | Purpose | Main action |
| --- | --- | --- | --- |
| `/` | Home | Say who it is for, what it does, the offer | Start free trial |
| `/features` | How it works | One screen showing the whole business flow and all eight modules | Open a module |
| `/features/imports-landed-cost` | Imports and landed cost | Module page | Start free trial |
| `/features/stock-batch-expiry` | Stock, batch and expiry | Module page | Start free trial |
| `/features/sales-tax-invoices` | Sales and tax invoices | Module page | Start free trial |
| `/features/van-sales` | Van sales | Module page | Start free trial |
| `/features/credit-cheques` | Customers, credit and cheques | Module page | Start free trial |
| `/features/accounts-vat` | Accounts and VAT | Module page | Start free trial |
| `/features/e-invoicing` | E-invoicing | Module page | Take readiness check |
| `/features/payroll-staff` | Payroll and staff | Module page | Start free trial |
| `/e-invoicing` | UAE e-invoicing guide | Explain the rule, dates and fines in plain words | Take readiness check |
| `/e-invoicing/readiness-check` | Readiness check | Six-question tool with a result | Leave details / WhatsApp |
| `/pricing` | Pricing | Tiers, what is included, questions | Start free trial |
| `/who-its-for` | Who it's for | Foodstuff and FMCG first; building materials and auto parts as short blocks | Start free trial |
| `/switch` | Moving from Tally or Excel | What we move, how long, what you do | Book migration call |
| `/support` | Support | 24/7, languages, channels, response promise | WhatsApp |
| `/about` | About | Who we are, address, why we built this | Contact |
| `/contact` | Contact | Phone, WhatsApp, email, address, map link, form | Send message |
| `/start` | Start free trial | The trial form | Submit |
| `/demo` | Book a demo | The demo form | Submit |
| `/legal/privacy`, `/legal/terms` | Legal | Privacy policy, website terms | None |

Also required: a `not-found` page per locale with links to Home, Pricing and WhatsApp; `/thank-you` variants after each form; `sitemap.xml`; `robots.txt`.

**Header:** logo, How it works (menu listing the eight modules), E-invoicing, Pricing, Support, language switcher, "Start free" button. On mobile, a drawer menu plus a fixed bottom bar with "WhatsApp" and "Start free".

**Footer:** module links, company links, phone, WhatsApp, email, full address, support languages, legal links, licence number field (hidden until set).

## 6. Home page and shared components

The home page answers four questions in order: is this for me, what does it do, what does it cost, how do I start. Copy below is the English source; translate it under the rules in section 4.

| # | Section | Content |
| --- | --- | --- |
| 1 | Deadline bar (site-wide, dismissible) | "UAE e-invoicing: appoint your provider by 31 March 2027." plus a days-left counter and a link to the readiness check. After 31 March 2027 switch to "E-invoicing starts 1 July 2027". After 1 July 2027 hide. Dates from config. |
| 2 | Hero | Headline: "One system for your trading business: stock, vans, cheques, VAT and e-invoicing." Sub-line: "Built for UAE foodstuff and FMCG distributors. Free setup. Free for 3 months. Then from AED 89 a month." Buttons: "Start 3 months free", "Chat on WhatsApp". Visual: coded mock-up of the owner dashboard on a phone, with a tax invoice behind it. |
| 3 | Offer strip | Four items with icons: Free setup. 3 months free. From AED 89/month. 24/7 support in your language. |
| 4 | "Sound familiar?" | Four problem cards in the owner's voice: "Stock expired in the warehouse and nobody told me." "My salesman's cash never matches the van." "I don't know which cheques are due this week." "My accountant says e-invoicing is coming and we are not ready." Each links to the module that fixes it. |
| 5 | How your business runs in the system | A horizontal flow, tappable, eight steps: Import > Warehouse > Order > Van delivery > Tax invoice > Collection > Accounts and VAT > Salaries. Each step shows one sentence and links to its module page. On mobile it becomes a vertical timeline. |
| 6 | Module grid | Eight cards: icon, name, one-line benefit, "See how it works". |
| 7 | E-invoicing block | Three facts (who, by when, the fine), then "Check if you are ready in 2 minutes". |
| 8 | Moving is easy | Three steps: "Send us your Tally or Excel data", "We set everything up for you, free", "Your team starts working, we stay on WhatsApp". |
| 9 | Pricing preview | The five tiers in compact form with "See full pricing". |
| 10 | Support | "Real people, 24 hours, 7 days" with the language list from config and the three channels. |
| 11 | Questions | Six questions from the pricing FAQ. |
| 12 | Final call-to-action band | "Start today. Pay nothing for 3 months." Two buttons. |

**Shared components (build once, use everywhere)**

- `OfferStrip`, `DeadlineBar`, `CtaBand`, `ModuleCard`, `FlowDiagram`, `PricingTable`, `Faq` (accordion with FAQ structured data), `LeadForm`, `WhatsAppButton`, `LanguageSwitcher`, `ContactBlock`.
- `WhatsAppButton` opens `https://wa.me/971582783369?text=` with a pre-filled message in the page's language that names the page, for example "Hello, I am interested in van sales for my company."
- Mock-up components: `DashboardMock`, `TaxInvoiceMock` (bilingual Arabic/English invoice), `VanAppMock`, `ChequeCalendarMock`, `ExpiryListMock`, `LandedCostMock`, `EInvoiceStatusMock`, `PayslipMock`. Use realistic Dubai foodstuff data (basmati rice 20kg, sunflower oil 5L, frozen chicken 10x1kg; invented company and customer names). Caption each "Illustration".

## 7. Module pages

All eight module pages use one template, so a visitor learns the layout once. The copy below is the source content for each; expand each bullet to one or two short sentences, no more.

**Template (in this order)**

1. Headline: the result, in the owner's words. Sub-line: what the module is, in one sentence.
2. "The problem today": three short lines the visitor recognises.
3. "How it works": numbered steps, each with a small mock-up or icon. This is the core of the page.
4. "What you see": the reports and screens, shown as a mock-up.
5. "Works together with": links to the two neighbouring modules in the business flow.
6. Three questions and answers specific to the module.
7. Call-to-action band. Previous and next module links.

### 7.1 Imports and landed cost

- **Headline:** "Know the real cost of every carton before you set the price."
- **Problem:** Freight, duty and clearing charges sit in a separate file. Margins are guessed. A container that looked profitable was not.
- **How it works:** (1) Create a shipment from the supplier's invoice. (2) Add every cost: freight, customs duty, clearing agent, municipality fees, transport, demurrage. (3) The system spreads the costs over the items by value, weight or quantity. (4) Stock enters the warehouse at its true cost per carton and per piece.
- **What you see:** landed-cost sheet per shipment; cost per item before and after charges; margin per item at your selling price.
- **Mock-up:** `LandedCostMock`.

### 7.2 Stock, batch and expiry

- **Headline:** "Sell the oldest stock first. Stop throwing money away."
- **Problem:** Expired goods found during stock count. Nobody knows which batch went to which customer. Stock in the system does not match the shelf.
- **How it works:** (1) Receive goods with batch number and expiry date. (2) When you sell, the system picks the batch that expires first. (3) You get alerts 90, 60 and 30 days before expiry, with the value in AED. (4) Expired batches cannot be sold. (5) Move stock between warehouses and vans and count stock from a phone.
- **What you see:** expiry calendar; stock by warehouse and van; slow-moving items; batch recall list showing every customer who received a batch.
- **Mock-up:** `ExpiryListMock`.

### 7.3 Sales and tax invoices

- **Headline:** "From order to tax invoice in one minute, in Arabic and English."
- **Problem:** Invoices typed by hand. Wrong prices for the wrong customer. Returns never become credit notes.
- **How it works:** (1) Each customer has their own price list, in carton or piece. (2) Take an order or LPO (the customer's purchase order). (3) Create the delivery note and the tax invoice with your TRN (tax registration number) and the customer's. (4) Send it by WhatsApp or email, or print it. (5) Returns become tax credit notes linked to the original invoice.
- **What you see:** sales by customer, item, salesman and area; unpaid invoices; daily sales summary.
- **Mock-up:** `TaxInvoiceMock`.

### 7.4 Van sales

- **Headline:** "Every van's stock and cash, settled every evening."
- **Problem:** Cash shortages discovered weeks later. Hand-written invoices re-typed in the office. No idea what is on the van right now.
- **How it works:** (1) Load the van from the warehouse; the salesman confirms the load on his phone. (2) He follows the day's route and sees each shop's balance. (3) He issues a tax invoice on the phone and prints it on a small Bluetooth printer, even with no internet. (4) He collects cash or a cheque and records returns. (5) In the evening one screen shows what stock, cash and cheques he must hand over, and any difference.
- **What you see:** sales per van today; cash with each salesman; shortage report; shops not visited.
- **Mock-up:** `VanAppMock`.

### 7.5 Customers, credit and cheques

- **Headline:** "Know who owes you, how much, and which cheque is due this week."
- **Problem:** Customers go over their limit and still receive goods. PDCs (post-dated cheques) are tracked in a notebook. A bounced cheque is forgotten.
- **How it works:** (1) Set a credit limit and credit days for each customer. (2) Orders over the limit are stopped until a manager approves. (3) Record every cheque received with its date; the calendar shows what to deposit each day. (4) Mark a cheque cleared or bounced; a bounced cheque puts the amount back on the customer's balance. (5) Send a statement of account by WhatsApp in two taps.
- **What you see:** outstanding by customer with ageing (30, 60, 90 days); cheques due this week; cash expected this month.
- **Mock-up:** `ChequeCalendarMock`.

### 7.6 Accounts and VAT

- **Headline:** "Your books are done while you work. VAT return ready when you need it."
- **Problem:** Accounts are months behind. VAT return takes days. The owner cannot see profit until the auditor comes.
- **How it works:** (1) Every sale, purchase, payment and cheque posts to the accounts automatically. (2) Match bank statements. (3) The VAT return report is laid out box by box as the FTA (Federal Tax Authority) form asks, with sales split by emirate. (4) See profit and loss, balance sheet and cash position any day.
- **What you see:** VAT return report; profit by month; supplier payables; expenses by type.

### 7.7 E-invoicing

- **Headline:** "Ready for UAE e-invoicing. Nothing extra for your team to do."
- **Problem:** From 1 July 2027 a PDF or paper invoice is not enough. Invoices must go through an Accredited Service Provider in a fixed digital format. Most accounting software cannot do this yet.
- **How it works:** (1) You create the tax invoice as usual. (2) The system sends it to the Accredited Service Provider in the required format. (3) The provider delivers it to your customer's provider and reports it to the tax authority. (4) You see the status of each invoice: sent, accepted, or rejected with the reason. (5) Supplier e-invoices arrive in your purchases automatically.
- **What you see:** e-invoice status screen; rejected invoices to fix; monthly count against your plan.
- **Mock-up:** `EInvoiceStatusMock`. Link prominently to the readiness check.

### 7.8 Payroll and staff

- **Headline:** "Salaries, WPS file and visa dates without the spreadsheet."
- **Problem:** Salary sheet rebuilt every month. WPS (Wage Protection System) bank file made by hand. A visa or licence expires unnoticed.
- **How it works:** (1) Keep each employee's salary, allowances, leave and documents. (2) Run the month's payroll with overtime, deductions and advances. (3) Download the WPS salary file for your bank. (4) The system calculates end-of-service gratuity and leave balance. (5) Get reminders before visas, Emirates IDs, the trade licence and vehicle registrations expire.
- **What you see:** payslips; salary cost by month; documents expiring in 60 days; gratuity owed.
- **Mock-up:** `PayslipMock`.

**`/features` overview page:** the full eight-step business flow from the home page at large size, then the eight modules in flow order, each with its headline, three "how it works" steps and a link.

## 8. Pricing, e-invoicing hub and other pages

### 8.1 Pricing (`/pricing`)

1. Headline: "Free setup. Free for 3 months. Then from AED 89 a month." Sub-line: "Pick the plan by how many tax invoices you issue each month."
2. A helper above the table: "How many tax invoices do you issue in a month?" with a slider or four buttons (up to 100, 500, 1,500, 4,000, more). The matching tier is highlighted.
3. The five tier cards from section 2, rendered from config. On mobile, cards stack with the highlighted tier first. Enterprise shows "Contact us" and opens WhatsApp or the contact form.
4. "Every plan includes": free setup, data migration, 24/7 support, Arabic and English invoices, UAE VAT, e-invoicing connection, daily backups, data export.
5. A full comparison table of modules and limits per tier.
6. Questions:
   - What happens after 3 months? You choose a plan or stop. We do not charge automatically.
   - Is setup really free? Yes, including moving your data.
   - What counts as a tax invoice? Each tax invoice or tax credit note you issue to a customer.
   - What if I issue more invoices than my plan? We contact you first. Nothing is blocked.
   - Are prices with VAT? Prices exclude 5% VAT.
   - Can I add vans or users? Yes, see add-ons.
   - Do I need a contract? Monthly. Cancel any time and export your data.
   - Are e-invoicing provider fees included? Answer from a config string; default: "The connection is included. Ask us about provider network fees for your volume."

### 8.2 E-invoicing guide (`/e-invoicing`)

A plain-language explainer that also ranks in search. Sections: what e-invoicing is (and that a PDF is not an e-invoice); who must do it; the two dates as a simple timeline; what an Accredited Service Provider is; the fines; what changes in your daily work (almost nothing if your system is connected); five steps to get ready; how our system handles it; link to the readiness check. All dates and amounts from config, each with a source link and the "last checked" date.

### 8.3 Readiness check (`/e-invoicing/readiness-check`)

A six-question tool, one question per screen, large tap targets, no sign-up needed to see the result.

| # | Question | Answers |
| --- | --- | --- |
| 1 | Is your company registered for VAT (do you have a TRN)? | Yes / No / Not sure |
| 2 | Is your yearly revenue above AED 50 million? | Yes / No / Not sure |
| 3 | How do you make invoices today? | By hand or Word/Excel / Tally or similar on a computer / Online software |
| 4 | About how many tax invoices do you issue each month? | Up to 100 / 100–500 / 500–1,500 / More |
| 5 | Have you appointed an Accredited Service Provider? | Yes / No / What is that? |
| 6 | Do your customer records include each customer's TRN? | All / Some / No |

Result screen: a status (Ready / Some work to do / Start now), the visitor's deadline, a short personal checklist built from the answers, and the suggested pricing tier from question 4. Then an optional form: "Send me this checklist on WhatsApp" (name, company, mobile). Add "General information, not tax advice."

### 8.4 Other pages

- **Who it's for:** foodstuff and FMCG distributors as the main block, with the eight-step flow in their terms. Two shorter blocks: building-materials traders and auto-parts traders, each stating what is the same and one thing specific to them. A "Not for you if" line: fewer than 20 invoices a month or no stock.
- **Moving from Tally or Excel:** what we move (items, customers, suppliers, opening balances, unpaid invoices, cheques in hand), a three-step timeline (you send, we set up, you check and start), how long (typically 5–10 working days), what your accountant keeps doing. Mention other products by name only as the place data comes from; no comparisons or claims about them.
- **Support:** 24/7 promise, language list from config, channels with tap-to-call, tap-to-WhatsApp and email, what help includes (setup, training your staff, questions any time), on-site visit in Dubai, Sharjah and Ajman on request.
- **About:** two short paragraphs on who we are and why we built this for distributors, the address, and the contact block. No invented history, team size, customer count or awards.
- **Contact:** contact block, "Open in Google Maps" link for the address, and the message form.
- **Start / Demo:** forms from section 9, each with three reassurance lines beside the form (free setup, no card, we call you within one working hour).
- **Legal:** privacy policy and website terms as MDX drafts marked "Draft, pending legal review", covering UAE data protection law basics, cookies and contact for data requests.

## 9. Lead capture

A lead must reach the owner's inbox within a minute and must never be lost, because every lead is a possible first customer.

**Forms**

| Form | Fields (required marked \*) |
| --- | --- |
| Start free trial | Name\*, company name\*, mobile with country code\* (default +971), email, emirate (select), tax invoices per month (select from the four ranges), current system (Tally / Excel / other / none), preferred language\*, consent tick\* |
| Book a demo | Name\*, company\*, mobile\*, preferred day and time, preferred language\*, in person or online, consent tick\* |
| Contact | Name\*, mobile or email\*, message\*, consent tick\* |
| Readiness result | Name\*, company, mobile\*, consent tick\*; answers attached automatically |

**Behaviour**

- Validate on client and server. Error messages translated, shown next to the field.
- Mobile field accepts UAE formats (050..., +97150..., 0097150...) and normalises to +971.
- On submit: send an email to contact@usystems.ae with all fields, page, language and campaign tags; send the same data as JSON to `LEAD_WEBHOOK_URL` if set (for a CRM or Google Sheet later); then show the thank-you page.
- Thank-you page: confirms what happens next ("We will call or WhatsApp you within one working hour") and offers a WhatsApp button with a pre-filled message carrying the visitor's name and company.
- If email sending fails, log the lead server-side, still show success, and alert through the webhook. Retry three times.
- Spam: Turnstile, honeypot, rate limit of 5 submissions per IP per hour.
- Capture `utm_source`, `utm_medium`, `utm_campaign` and a `ref` value from the URL, keep them for the session and attach them to every lead. Printed cards will use links like `/ur?ref=card-qusais`.

**WhatsApp and phone**

- Floating WhatsApp button on every page (bottom corner on desktop, in the bottom bar on mobile), placed on the end side so it follows RTL.
- All phone numbers are `tel:` links. All WhatsApp links carry a translated pre-filled message.

**Analytics events** (through `track()`, only after consent): `trial_form_start`, `trial_form_submit`, `demo_form_submit`, `contact_form_submit`, `whatsapp_click` (with page and position), `phone_click`, `email_click`, `readiness_start`, `readiness_complete` (with result), `pricing_tier_select`, `language_switch`, `module_view`. Mark the four form submits and `whatsapp_click` as conversions.

**Environment variables:** `RESEND_API_KEY` (or SMTP set), `LEAD_TO_EMAIL`, `LEAD_WEBHOOK_URL`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`, `NEXT_PUBLIC_GA_ID`, `APP_SIGNUP_URL`, `NEXT_PUBLIC_SITE_URL`.

## 10. Design direction, content rules and glossary

The site should feel like a tool made by people who know a Dubai trading office: warehouse, vans, cheque books, an accountant with a calculator. It must not look like a generic technology start-up page.

**Design brief for the frontend-design skill**

- Choose one clear visual direction and commit to it. Take cues from the trade: shipping cartons, delivery notes, rubber stamps, cheque leaves, ledger rules, van liveries. Avoid purple gradients, floating glass cards, abstract 3D shapes and stock photos of people in suits.
- The pictures are documents and screens the visitor recognises: a bilingual tax invoice, a cheque calendar, a van settlement sheet, a phone showing today's sales. Build them in code so they are sharp, translatable and mirrored for RTL.
- Phone first. Design at 375px, then scale up. Body text at least 16px (18px for Urdu). Tap targets at least 44px. Primary action reachable by thumb.
- High contrast, plenty of space, one strong accent colour used only for actions. The WhatsApp button uses WhatsApp green and its standard icon.
- Typography must look deliberate in all four scripts. Test every heading in Arabic, Urdu and Hindi; never let a Latin display font fall back silently.
- Motion is light: reveal on scroll, the flow diagram stepping through, numbers counting on the deadline bar. Nothing that delays reading.
- Provide light theme only for launch.

**Copy rules**

- Write to the owner as "you". Sentences under 18 words. One idea per sentence.
- Use the words in the glossary below. Do not use: ERP (except once on the About page, explained), solution, platform, seamless, leverage, streamline, digital transformation, ecosystem, robust, cutting-edge, AI-powered, synergy, workflow automation, omnichannel.
- Say what happens, not what it is. "The system stops the sale if the batch is expired", not "intelligent expiry management".
- Use real examples with numbers: cartons, AED amounts, days.
- Every claim must be true today. If a feature is not live, the owner marks it in `config/modules.ts` with `status: "soon"` and the page shows a small "Coming soon" tag.

**Honesty rules (hard requirements)**

- No invented testimonials, customer names, logos, review scores, customer counts, awards, partner badges or licence numbers. Leave the section out.
- Do not state or imply the company itself is an Accredited Service Provider or is endorsed by the Federal Tax Authority or Ministry of Finance. The correct statement is that the system connects to an Accredited Service Provider.
- No official logos of government bodies. No logos of other software companies.
- Mock-ups are captioned "Illustration" and use invented company names that do not match real UAE companies.
- "24/7 support" and the language list appear only as set in config.

**Glossary: the visitor's words (use these, and explain on first use)**

| Term | Plain meaning to show |
| --- | --- |
| Tax invoice | The VAT invoice you give a customer |
| TRN | Tax Registration Number |
| VAT return | The VAT report you file with the FTA |
| FTA | Federal Tax Authority |
| E-invoicing | Invoices sent digitally through an approved provider, not PDF or paper |
| Accredited Service Provider | The approved company that carries your e-invoices to your customer and the tax authority |
| LPO | Local Purchase Order, the customer's order to you |
| Delivery note (DO) | The paper signed when goods are delivered |
| Landed cost | Purchase price plus freight, duty, clearing and other charges |
| Batch and expiry | The lot number and the date the goods expire |
| Van sales | Selling and invoicing from the delivery van |
| Load sheet / settlement | What went on the van in the morning; what came back in the evening |
| Credit limit / credit days | The most a customer may owe; how long they have to pay |
| Outstanding / ageing | Money customers owe you; how old each amount is |
| PDC | Post-dated cheque |
| Statement of account | The list of a customer's invoices and payments |
| WPS | Wage Protection System, the salary file your bank needs |
| Gratuity | End-of-service payment to an employee |

Build a small `Term` component that shows the plain meaning on tap or hover, in the page language.

## 11. Non-functional requirements

| Area | Requirement |
| --- | --- |
| Performance | Lighthouse mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100 on Home, Pricing and one module page in every language. Largest Contentful Paint under 2.5s on a mid-range phone on 4G. Under 150KB of JavaScript on first load. Fonts subset per script, `font-display: swap`, load only the scripts the page language needs. |
| SEO | Unique translated title and description per page per language. `hreflang` for all four and `x-default`. Canonical URLs. `sitemap.xml` with alternates. Structured data: Organization and LocalBusiness (address, phone), SoftwareApplication with the price range, FAQPage on pages with questions, BreadcrumbList on module pages. Open Graph image generated per page and language. |
| Target searches | English and Arabic pages should naturally include: van sales software UAE, foodstuff trading software Dubai, distribution software UAE, e-invoicing software UAE, PDC management software, batch expiry stock software, Tally alternative UAE. No keyword stuffing. |
| Accessibility | WCAG 2.2 AA. Full keyboard use, visible focus, labelled inputs, correct heading order, alt text in the page language, contrast 4.5:1, no information by colour alone, reduced-motion support. |
| Browsers and devices | Last two versions of Chrome, Safari, Edge, Firefox and Samsung Internet. Verified at 360, 375, 414, 768, 1280 and 1440px. Correct inside the WhatsApp in-app browser on Android and iOS. |
| Security | HTTPS only, HSTS, Content Security Policy, no secrets in the client, server-side validation, rate limiting, dependencies audited, no personal data in analytics or URLs. |
| Privacy | Cookie consent banner in four languages; analytics only after consent; privacy policy linked from every form; leads stored only in email and the webhook target. |
| Reliability | Static generation for all pages; forms degrade to a WhatsApp link if JavaScript fails; a `/api/health` endpoint. |
| Maintainability | All copy in content files, all facts in config, no text in components. ESLint, Prettier, strict TypeScript, a README covering setup, env vars, how to change a price, add a language, add a module and add a vertical. |

## 12. Build phases, acceptance and the opening prompt

Build in five phases and stop for review after each, so design and wording are approved in English before they are multiplied by four languages.

| Phase | Deliver | Review point |
| --- | --- | --- |
| 1. Foundation | Project setup, config files, four locales wired with direction and fonts, header, footer, language switcher, design tokens | Switching language keeps the page and flips direction correctly |
| 2. Design in English | Home, one module page (Van sales) and Pricing, complete, with mock-ups, using the frontend-design skill | Owner approves the look and the tone |
| 3. All pages in English | Remaining module pages, features overview, e-invoicing guide, readiness check, other pages, forms working end to end | A test lead arrives by email with all fields |
| 4. Translation | Arabic, Urdu and Hindi for every page, form, error and meta tag; RTL mock-up variants | Screenshots of every page in every language at 375px and 1280px |
| 5. Hardening | SEO, structured data, analytics and consent, performance, accessibility, tests, README | Checklist below passes |

**Acceptance checklist**

- [ ] Every route in section 5 exists in `en`, `ar`, `ur` and `hi` with no untranslated string and no mixed-direction layout bug.
- [ ] The offer (free setup, 3 months free, from AED 89 a month, 24/7 support) is visible without scrolling on Home and Pricing on a 375px screen.
- [ ] Changing a price, date, phone number or support language in `config/site.ts` updates every page and language.
- [ ] Each of the eight module pages follows the template and explains how the module works in numbered steps.
- [ ] Pricing shows five tiers by tax invoices per month; the last tier is "Contact us".
- [ ] Phone, WhatsApp, email and address match section 2 exactly on every page.
- [ ] All four forms validate, send the email, call the webhook, and show the translated thank-you page.
- [ ] The readiness check returns a result without requiring contact details.
- [ ] No invented testimonial, logo, number, licence or partner appears anywhere.
- [ ] Lighthouse and accessibility targets in section 11 are met; Playwright smoke tests pass for all locales.
- [ ] The build warns about translation files still marked `reviewed: false`.

**Opening prompt to paste into Claude Code**

```
Read SRS.md in this folder fully before doing anything. It is the specification
for a four-language Next.js marketing site for usystems.ae.

Rules:
1. Use the frontend-design skill before writing any UI.
2. Check the current docs for Next.js, Tailwind and next-intl before configuring them.
3. Work in the five phases in section 12. Stop after each phase, show me
   screenshots (mobile and desktop), and wait for my approval.
4. All business facts come from src/config/site.ts. All copy lives in
   src/content. No text inside components.
5. Follow the honesty rules in section 10 exactly. If a fact is missing,
   use the placeholder behaviour in section 2 and list it for me. Never invent it.
6. Start now with Phase 1 and tell me your plan first.
```

Save this document as `SRS.md` in the project folder (export as Markdown from the document menu) before running the prompt.
