import type { ModuleSlug } from "@/config/site";

/*
 * Home page copy. `{name}` placeholders are filled from config (src/lib/vars.ts).
 * `[[key]]` or `[[key|label]]` marks a glossary term (src/messages → glossary).
 */
const home = {
  reviewed: true,
  meta: {
    title: "Business system for UAE foodstuff and FMCG distributors",
    description:
      "Stock with batch and expiry, van sales, PDC cheques, VAT and e-invoicing in one system. Free setup, {months} months free, then from {price} a month.",
  },
  whatsapp: "Hello, I run a trading company and I want to know more about the system.",
  hero: {
    headline: "One system for your trading business: stock, vans, cheques, VAT and e-invoicing.",
    subline: "Built for UAE foodstuff and FMCG distributors. Free setup. Free for {months} months. Then from {price} a month.",
    visualLabel:
      "A bilingual tax invoice for basmati rice, sunflower oil and frozen chicken, under a phone showing today's sales, cash with salesmen, cheques due and stock about to expire.",
  },
  video: {
    title: "What it fixes, in {seconds} seconds",
    intro: "From the van that comes back short to the e-invoicing deadline. Turn the sound on.",
    play: "Play the video",
    caption: "Product screens in the video are illustrations with invented companies and figures.",
  },
  problems: {
    title: "Sound familiar?",
    fixLabel: "How the system fixes this",
    items: [
      { quote: "Stock expired in the warehouse and nobody told me.", module: "stock-batch-expiry" as ModuleSlug },
      { quote: "My salesman's cash never matches the van.", module: "van-sales" as ModuleSlug },
      { quote: "I don't know which cheques are due this week.", module: "credit-cheques" as ModuleSlug },
      { quote: "My accountant says e-invoicing is coming and we are not ready.", module: "e-invoicing" as ModuleSlug },
    ],
  },
  flow: {
    title: "How your business runs in the system",
    intro: "Eight steps, from the container to the salaries. Tap a step to see what happens there.",
  },
  modules: {
    title: "What the system does",
    intro: "Eight parts that work as one. Each one has a page that shows how it works, step by step.",
  },
  eInvoicing: {
    title: "UAE e-invoicing is coming. Here is what it means for you.",
    facts: [
      { label: "Who", text: "UAE businesses with yearly revenue under {threshold}." },
      {
        label: "By when",
        text: "Appoint an [[asp]] by {appointBy}. Send e-invoices from {issueFrom}.",
      },
      {
        label: "The fine",
        text: "{fineFirst} if you are not ready, then {fineMonthly} each month, up to {fineMax}. Plus {finePerInvoice} for each invoice not sent the new way.",
      },
    ],
    cta: "Check if you are ready in 2 minutes",
    guide: "Read the plain-words guide",
    disclaimer: "General information, not tax advice.",
    sources: "Source: Ministry of Finance e-invoicing portal.",
    lastChecked: "Last checked {date}.",
    notChecked: "Dates and fines are being checked against the official source.",
    calendarCaption: "Last day to appoint your provider",
  },
  moving: {
    title: "Moving is easy",
    intro: "You do not need to stop work or retype anything.",
    steps: [
      { title: "Send us your Tally or Excel data", text: "Items, customers, suppliers, opening balances and cheques in hand." },
      { title: "We set everything up for you, free", text: "Usually in {migrationMin} to {migrationMax} working days." },
      { title: "Your team starts working, we stay on WhatsApp", text: "We train your staff and answer questions any time." },
    ],
    link: "What we move and how long it takes",
  },
  pricing: {
    title: "What it costs",
    intro: "Pick the plan by how many tax invoices you issue each month. All plans start with {months} months free.",
    seeAll: "See full pricing",
  },
  support: {
    title: "Real people, 24 hours, 7 days",
    body: "Call, send a WhatsApp or write an email. A person answers, in your language.",
    languagesLabel: "We answer in",
    call: "Call us",
    whatsapp: "WhatsApp us",
    email: "Email us",
  },
  faq: {
    title: "Questions",
    /** Ids of questions from the pricing FAQ to show here. */
    ids: ["afterTrial", "setupFree", "whatCounts", "overLimit", "vat", "contract"],
    more: "More questions about pricing",
  },
};

export default home;
export type HomeContent = typeof home;
