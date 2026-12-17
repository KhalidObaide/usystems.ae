/** /e-invoicing: the plain-words guide. Dates and amounts are placeholders filled from config. */
const guide = {
  reviewed: true,
  meta: {
    title: "UAE e-invoicing in plain words: dates, fines and how to get ready",
    description:
      "What e-invoicing is, who must do it, the dates for businesses under {threshold} revenue, the fines, and five steps to get ready. General information, not tax advice.",
  },
  whatsapp: "Hello, I read your e-invoicing guide and I want help getting ready.",
  headline: "UAE e-invoicing in plain words",
  intro: "What it is, the dates, the fines and what to do now. Written for traders, not tax experts.",
  toc: "On this page",
  sections: {
    what: {
      title: "What e-invoicing is",
      body: [
        "An e-invoice is a tax invoice sent as structured data, through an approved provider, straight into your customer's system.",
        "A PDF sent by email is not an e-invoice. Neither is a printed invoice or a scan.",
      ],
    },
    who: {
      title: "Who must do it",
      body: [
        "These dates are for UAE businesses with yearly revenue under {threshold}.",
        "Larger businesses have earlier dates. If your revenue is above {threshold}, check the Ministry of Finance timeline today.",
      ],
    },
    dates: {
      title: "The two dates",
      appoint: { label: "Appoint your Accredited Service Provider", date: "{appointBy}" },
      issue: { label: "Send every tax invoice as an e-invoice", date: "{issueFrom}" },
      daysLeft: "{days} days from today",
    },
    asp: {
      title: "What an Accredited Service Provider is",
      body: [
        "An [[asp]] is an approved company that carries your e-invoices.",
        "It checks each invoice, delivers it to your customer's provider and reports it to the tax authority.",
        "You appoint one provider. Your system connects to it.",
      ],
    },
    fines: {
      title: "The fines",
      items: [
        "{fineFirst} for not implementing e-invoicing or not appointing a provider.",
        "Then {fineMonthly} for each further month, up to {fineMax} in 12 months.",
        "{finePerInvoice} for each invoice not sent through the system, up to {finePerInvoiceCap} a month.",
      ],
    },
    daily: {
      title: "What changes in your daily work",
      body: [
        "Almost nothing, if your system is connected. Your team makes tax invoices the same way as today.",
        "The system sends each one and shows you if it was accepted. You fix the few that are rejected.",
      ],
    },
    steps: {
      title: "Five steps to get ready",
      items: [
        { title: "Check your VAT registration", text: "Make sure you know your [[trn]] and that your company details are up to date." },
        { title: "Add your customers' TRNs", text: "Every VAT-registered customer needs their TRN in your records." },
        { title: "Choose a system that can connect", text: "Your invoicing must run in software that connects to a provider." },
        { title: "Appoint your provider by {appointBy}", text: "Sign with one Accredited Service Provider." },
        { title: "Test before {issueFrom}", text: "Send a few real invoices and fix anything that is rejected." },
      ],
    },
    ours: {
      title: "How our system handles it",
      body: "You make tax invoices as usual. The system sends each one to a UAE Accredited Service Provider and shows you sent, accepted or rejected. We are not a provider ourselves; the system connects to one.",
      link: "See how e-invoicing works in the system",
    },
  },
  check: {
    title: "Are you ready? Find out in 2 minutes.",
    text: "Six quick questions. You get your deadline and a short checklist. No sign-up needed.",
    cta: "Take the readiness check",
  },
  disclaimer: "General information, not tax advice.",
  sourceLabel: "Source: Ministry of Finance e-invoicing portal",
  ftaLabel: "Federal Tax Authority",
  lastChecked: "Last checked {date}.",
  notChecked: "Dates and fines are being checked against the official source.",
};

export default guide;
export type EInvoicingGuideContent = typeof guide;
