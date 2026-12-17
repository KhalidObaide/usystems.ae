import type { ModuleContent } from "./types";

const accountsVat: ModuleContent = {
  reviewed: true,
  meta: {
    title: "Accounting and VAT return software for UAE traders",
    description:
      "Sales, purchases, payments and cheques post to the accounts automatically. Bank matching, a box-by-box VAT return report, and profit any day.",
  },
  whatsapp: "Hello, our accounts are months behind. Please tell me about accounts and VAT.",
  headline: "Your books are done while you work. VAT return ready when you need it.",
  subline: "Accounts and VAT posts every sale, purchase and payment for you, and lays out the [[vatReturn]] as the [[fta]] asks.",
  labels: { problem: "The problem today", how: "How it works", questions: "Questions about accounts and VAT" },
  problems: [
    "The accounts are months behind.",
    "The VAT return takes days.",
    "You cannot see profit until the auditor comes.",
  ],
  steps: [
    {
      icon: "BookOpenCheck",
      title: "Everything posts by itself",
      text: "Every sale, purchase, payment and cheque posts to the accounts automatically.",
    },
    { icon: "Landmark", title: "Match the bank", text: "Match your bank statements against the payments in the system." },
    {
      icon: "FileText",
      title: "VAT return, box by box",
      text: "The VAT return report is laid out box by box as the FTA form asks, with sales split by emirate.",
    },
    { icon: "ChartPie", title: "See where you stand", text: "Profit and loss, balance sheet and cash position, any day you want." },
  ],
  whatYouSee: {
    title: "What you see",
    intro: "Your numbers, up to today, without waiting for month end.",
    items: ["VAT return report", "Profit by month", "Supplier payables", "Expenses by type"],
  },
  worksWith: {
    title: "Works together with",
    items: [
      { module: "credit-cheques", text: "Customer payments and cleared cheques post here as they happen." },
      { module: "payroll-staff", text: "Each month's salaries post to the accounts when payroll runs." },
    ],
  },
  faq: [
    { q: "Is the VAT return laid out like the FTA form?", a: "Yes. Box by box, with sales split by emirate." },
    { q: "Can I see profit before the year ends?", a: "Yes. Profit and loss, balance sheet and cash position, any day." },
    { q: "Do I still need my accountant?", a: "Yes. Your accountant reviews the numbers and files. The system does the posting." },
  ],
};

export default accountsVat;
