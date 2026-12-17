import type { ModuleContent } from "./types";

const eInvoicing: ModuleContent = {
  reviewed: true,
  meta: {
    title: "E-invoicing software for UAE businesses",
    description:
      "Make tax invoices as usual. The system sends each one to a UAE Accredited Service Provider in the required format and shows you its status.",
  },
  whatsapp: "Hello, I need to get ready for UAE e-invoicing. Please tell me how your system handles it.",
  headline: "Ready for UAE e-invoicing. Nothing extra for your team to do.",
  subline: "[[eInvoicing|E-invoicing]] sends each tax invoice through an [[asp]] in the format the rules ask for.",
  heroAction: { label: "Check if you are ready", href: "/e-invoicing/readiness-check" },
  labels: { problem: "The problem today", how: "How it works", questions: "Questions about e-invoicing" },
  problems: [
    "From {issueFrom}, a PDF or paper invoice is not enough.",
    "Invoices must go through an Accredited Service Provider in a fixed digital format.",
    "Your current software may not be able to do this.",
  ],
  steps: [
    { icon: "FileText", title: "Make the invoice as usual", text: "Your team creates the tax invoice the same way as today." },
    { icon: "Send", title: "It goes to the provider", text: "The system sends it to the Accredited Service Provider in the required format." },
    {
      icon: "Landmark",
      title: "The provider delivers and reports",
      text: "The provider delivers it to your customer's provider and reports it to the tax authority.",
    },
    { icon: "CircleCheck", title: "You see each status", text: "Each invoice shows sent, accepted, or rejected with the reason." },
    { icon: "Inbox", title: "Supplier invoices arrive by themselves", text: "E-invoices from your suppliers arrive in your purchases automatically." },
  ],
  whatYouSee: {
    title: "What you see",
    intro: "Every invoice's journey, in one list.",
    items: ["E-invoice status screen", "Rejected invoices to fix", "Monthly count against your plan"],
  },
  worksWith: {
    title: "Works together with",
    items: [
      { module: "sales-tax-invoices", text: "Every tax invoice and credit note from sales goes through e-invoicing." },
      { module: "van-sales", text: "Invoices printed in the van follow the same path once the phone is online." },
    ],
  },
  faq: [
    {
      q: "Is your company an Accredited Service Provider?",
      a: "No. The system connects to a UAE Accredited Service Provider, which carries your invoices.",
    },
    { q: "Does my team need to do anything different?", a: "No. They make tax invoices as usual. The system does the sending." },
    { q: "What happens if an invoice is rejected?", a: "You see the reason on the status screen, fix the invoice and send it again." },
  ],
};

export default eInvoicing;
