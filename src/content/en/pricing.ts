/*
 * Pricing page copy. Prices, limits and tiers come from src/config/site.ts;
 * this file holds only the words around them.
 */
const pricing = {
  reviewed: true,
  meta: {
    title: "Pricing: free setup, {months} months free, then from {price} a month",
    description:
      "Plans for UAE distributors, chosen by how many tax invoices you issue a month. Free setup and data migration. Cancel any time.",
  },
  whatsapp: "Hello, I want help choosing a plan for my company.",
  enterpriseForm: "Or send us a message",
  enterpriseWhatsapp: "Hello, we issue more than {enterpriseFrom} tax invoices a month. Please tell me about the Enterprise plan.",
  headline: "Free setup. Free for {months} months. Then from {price} a month.",
  subline: "Pick the plan by how many tax invoices you issue each month.",
  helper: {
    question: "How many tax invoices do you issue in a month?",
    upTo: "Up to {count}",
    more: "More than {count}",
    match: "This plan fits you",
  },
  notes: {
    vans: "Need more vans? Add one for {extraVan} a month on any plan.",
    overLimit: "If you pass your invoice limit, we call you before changing your plan. We never charge you automatically.",
  },
  includes: {
    title: "Every plan includes",
    items: [
      "Free setup",
      "We move your data from Tally or Excel",
      "Support 24 hours, 7 days",
      "Tax invoices in Arabic and English",
      "UAE VAT",
      "Connection to an Accredited Service Provider for e-invoicing",
      "Daily backups",
      "Export all your data any time",
    ],
  },
  compare: {
    title: "Compare the plans",
    hint: "Swipe the table sideways to see every plan.",
  },
  faq: {
    title: "Questions about pricing",
    items: [
      { id: "afterTrial", q: "What happens after {months} months?", a: "You choose a plan or stop. We do not charge you automatically." },
      { id: "setupFree", q: "Is setup really free?", a: "Yes. That includes moving your data from Tally or Excel." },
      { id: "whatCounts", q: "What counts as a tax invoice?", a: "Each tax invoice or tax credit note you issue to a customer." },
      { id: "overLimit", q: "What if I issue more invoices than my plan allows?", a: "We contact you first. Nothing is blocked." },
      { id: "vat", q: "Do prices include VAT?", a: "No. Prices exclude {vat}% VAT." },
      { id: "addVans", q: "Can I add vans or users?", a: "Yes. An extra van is {extraVan} a month on any plan. Ask us about extra users." },
      { id: "contract", q: "Do I need a contract?", a: "No. You pay monthly. Cancel any time and take all your data with you." },
      { id: "providerFees", q: "Are e-invoicing provider fees included?", a: "" },
    ],
    /** Answer for "providerFees", chosen by `site.providerFeesIncluded`. */
    providerFees: {
      included: "Yes. The connection and the provider's fees are included in your plan.",
      notIncluded: "The connection is included. Ask us about provider network fees for your volume.",
    },
  },
};

export default pricing;
export type PricingContent = typeof pricing;
