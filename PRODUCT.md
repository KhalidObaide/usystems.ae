# Product

## In one sentence

**usystems** is one business system for UAE foodstuff and FMCG distributors: it runs a trading company's stock, delivery vans, customer cheques, VAT and e-invoicing in one place, in Arabic and English.

## Register

brand

## What the product is

A cloud business system (what software people call an ERP) built specifically for **importers and wholesale distributors in the UAE**. It replaces Tally, Excel sheets and paper notebooks with one system that follows the real flow of a trading company:

1. **Import:** the container arrives; freight, customs duty and clearing are added to each carton's cost.
2. **Warehouse:** goods are received with batch number and expiry date; the oldest batch is sold first.
3. **Order:** a customer orders by phone or purchase order (LPO); their own price list is used.
4. **Van delivery:** the van is loaded; the salesman delivers and invoices on his phone, even with no internet.
5. **Tax invoice:** each tax invoice goes to an Accredited Service Provider as a UAE e-invoice.
6. **Collection:** cash and cheques are recorded; every post-dated cheque (PDC) due this week is on one calendar.
7. **Accounts and VAT:** everything posts to the accounts; the VAT return is ready box by box.
8. **Salaries:** payroll runs with overtime and advances; the WPS salary file is ready for the bank.

The website (this repository, usystems.ae) is the marketing site for that system. It is not the application itself.

## Who it is for

- **The buyer:** the owner, partner or chief accountant of a trading company in Dubai, Sharjah or Ajman. 10–80 staff, an own warehouse, delivery vans, selling on credit to groceries, supermarkets, restaurants and mini-markets.
- **Today they use** Tally, Excel or basic accounting software. Not technical. Reads on a phone, often arriving from a WhatsApp link or a QR code on a printed card.
- **Their first language** is often Arabic, Urdu, Hindi or Malayalam; business English is functional. Keep every line short and in trade words.
- **What keeps them up at night:**
  - "Stock expired in the warehouse and nobody told me."
  - "My salesman's cash never matches the van."
  - "I don't know which cheques are due this week."
  - "My accountant says e-invoicing is coming and we are not ready."

## Why now: UAE e-invoicing

From **1 July 2027**, UAE businesses with yearly revenue under AED 50 million must send tax invoices as e-invoices through an **Accredited Service Provider**, and must appoint that provider by **31 March 2027**. A PDF or paper invoice is no longer enough. Fines start at AED 5,000 and can reach AED 50,000 in 12 months, plus AED 100 per invoice not sent the new way. usystems makes tax invoices as usual and sends each one through a provider automatically; the team does nothing extra.

(General information, not tax advice. The dates and fines come from the Ministry of Finance e-invoicing portal and are kept in `src/config/site.ts`.)

## The offer

- **Free setup**, and we move your data from Tally or Excel for you.
- **Free for 3 months.** No card needed to start.
- **Then from AED 549 a month.**
- **Support 24 hours, 7 days**, by WhatsApp, phone and email, in English, Arabic, Urdu, Pashto and Hindi.
- Cancel any time; take all your data with you. Prices exclude 5% VAT.

| Plan | Price a month | Tax invoices a month | Users / warehouses / vans |
| --- | --- | --- | --- |
| Distributor (most popular) | AED 549 | Up to 1,500 | 12 / 3 / 5, all eight modules plus margin by brand |
| Wholesale | AED 990 | Up to 4,000 | 25 / 6 / 12, plus multiple companies and a priority support line |
| Enterprise | Contact us | More than 4,000 | Custom; custom workflows and integrations |

## What sets it apart

- **Made for one trade, in its own words.** Batch and expiry, van settlement, post-dated cheques, landed cost, WPS: the things a distributor deals with every day, not generic "workflow" software.
- **Arabic and English everywhere:** bilingual tax invoices, and the whole system works right-to-left.
- **The van in the evening:** one screen shows what stock, cash and cheques each salesman must hand back, and any difference ("Short: 1 carton chicken, AED 450 cash").
- **Ready for e-invoicing** without changing how the team works.
- **Priced by invoices, not by seats:** the plan follows the number of tax invoices a month, the number e-invoicing is about.

## The most impressive moments to show

These screens exist as coded illustrations in the site (`src/components/mockups/`), with English and Arabic versions. They use **invented companies and large figures on purpose**, so a viewer sees the system running a big business:

1. **The owner's phone at the end of the day** (`DashboardMock`): sales today **AED 583,400** (316 tax invoices), cash with salesmen AED 146,250 (21 vans out), cheques due this week **AED 1,284,900**, stock expiring in 30 days AED 96,300.
2. **A bilingual tax invoice** (`TaxInvoiceMock`): 600 bags of basmati rice, 1,200 tins of sunflower oil, 450 cartons of frozen chicken to a hypermarket. Total **AED 159,243.00**, with a blue "RECEIVED" rubber stamp.
3. **The van route on the salesman's phone** (`VanAppMock`): no signal, Bluetooth printer connected, the next shop highlighted, and a thermal receipt printing out.
4. **The evening settlement** (`VanSettlementMock`): loaded, sold, returned, counted; one carton short and AED 450 cash short, flagged in red.
5. **Landed cost** (`LandedCostMock`): a shipment that looked like 12.5% margin is really **3.4%** once freight, duty and clearing are added.
6. **The cheque calendar** (`ChequeCalendarMock`): 37 cheques this week, one bounced.
7. **E-invoice status** (`EInvoiceStatusMock`): 2,318 of 4,000 this month; accepted, sent, and one rejected with its reason ("Buyer TRN missing").
8. **The e-invoicing deadline** as a tear-off calendar page: **31** March 2027.

A strong 20-second arc: the pain in the owner's own words → the eight-step flow lighting up from container to salaries → the phone dashboard with AED 583,400 → the van settlement catching the AED 450 shortage → the e-invoicing deadline → the offer ("3 months free, then from AED 549") → "Chat on WhatsApp".

## Brand

- **Feel:** a Dubai trading office: paper delivery notes, ledger rules, kraft cartons, rubber stamps, cheque leaves. Practical, confident, specific. Never a generic tech-startup look.
- **Colours** (from `src/app/globals.css`):
  - paper `#f6f2e9`
  - deeper paper `#ece4d3`
  - ink `#16202c`
  - kraft `#c49a5c`
  - ledger blue `#c6d4e4`
  - stamp vermilion `#c2410c` (used only for actions)
  - WhatsApp green `#25d366`
- **Type:**
  - Archivo ExtraBold at 72% width for English headlines (like carton stencils)
  - IBM Plex Sans for text
  - Noto Sans Arabic for Arabic
  - IBM Plex Mono only on the van's printed receipt
- **Wordmark:** "usystems" in condensed ExtraBold with a small vermilion square after it (`src/components/ui/Wordmark.tsx`, `src/app/icon.svg`).
- **Voice:** talks to the owner as "you". Short sentences, one idea each, real numbers (cartons, AED, days). Uses trade words: tax invoice, TRN, LPO, PDC, VAT return, WPS, van sales, landed cost, batch and expiry.
- **Never say:** ERP (except once, explained), solution, platform, seamless, leverage, streamline, digital transformation, ecosystem, robust, cutting-edge, AI-powered, synergy.

## Languages

The site and the product work in **English and Arabic** (right-to-left). A video can be made in either; an Arabic version should use the Arabic illustration data (`src/content/ar/mockups.ts`) and keep VAT, TRN, AED and numbers in Latin letters and Western digits.

## Rules any video must follow

- **No invented customers.** No testimonials, customer names, logos, review scores, customer counts or awards. The companies in the illustrations (Marsa Twelve Foodstuff Trading, Seven Lanterns Hypermarket, …) are invented; label product screens as illustrations where they could be mistaken for a real customer.
- **usystems is not an Accredited Service Provider** and is not endorsed by the Federal Tax Authority or the Ministry of Finance. Say "connects to a UAE Accredited Service Provider". Use no government logos and no other software companies' logos.
- **Use the real offer only:** free setup, 3 months free, from AED 549 a month, support 24/7. Prices exclude VAT.
- **E-invoicing figures** are general information, not tax advice.

## Call to action and links

- Website: **https://usystems.ae** (`/en` and `/ar`)
- Main action: **Start 3 months free** (`/start`)
- WhatsApp: **+971 58 278 3369**, https://wa.me/971582783369
- Email: contact@usystems.ae
- E-invoicing readiness check (2 minutes, no sign-up): `/e-invoicing/readiness-check`

## Share copy ideas

- English: "Stock, vans, cheques, VAT and e-invoicing. One system for UAE distributors. Free setup, 3 months free. usystems.ae"
- English: "Your salesman is AED 450 short. You'll know tonight, not next month. usystems.ae"
- Arabic: "المخزون، السيارات، الشيكات، VAT والفوترة الإلكترونية. نظام واحد لموزعي الإمارات. إعداد مجاني و3 أشهر مجاناً. usystems.ae"
