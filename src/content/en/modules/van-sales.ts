import type { ModuleContent } from "./types";

const vanSales: ModuleContent = {
  reviewed: true,
  meta: {
    title: "Van sales software for UAE distributors",
    description:
      "Load the van, invoice on the phone, print on a Bluetooth printer even with no internet, and settle stock, cash and cheques every evening.",
  },
  whatsapp: "Hello, I am interested in van sales for my company.",
  headline: "Every van's stock and cash, settled every evening.",
  subline: "[[vanSales|Van sales]] lets your salesmen sell and invoice from the van, and shows you what each one must hand back.",
  labels: { problem: "The problem today", how: "How it works", questions: "Questions about van sales" },
  problems: [
    "Cash shortages are found weeks later, when nobody remembers what happened.",
    "Hand-written invoices from the van are typed again in the office.",
    "Nobody can tell you what is on the van right now.",
  ],
  steps: [
    {
      icon: "PackageOpen",
      title: "Load the van",
      text: "The storekeeper loads the van from the warehouse. The salesman checks the [[loadSheet]] and confirms it on his phone.",
    },
    {
      icon: "Route",
      title: "Follow the route",
      text: "He sees the day's shops in order, with each shop's balance before he walks in.",
    },
    {
      icon: "Printer",
      title: "Invoice in the shop",
      text: "He makes the [[taxInvoice]] on the phone and prints it on a small Bluetooth printer. It works with no internet.",
    },
    {
      icon: "Banknote",
      title: "Collect and take returns",
      text: "He records cash or a cheque, and any goods the shop gives back.",
    },
    {
      icon: "ClipboardCheck",
      title: "Settle in the evening",
      text: "One screen shows the stock, cash and cheques he must hand over, and any difference. This is the [[settlement]].",
    },
  ],
  whatYouSee: {
    title: "What you see",
    intro: "From the office or your phone, any time of day.",
    items: ["Sales per van today", "Cash with each salesman", "Shortage report", "Shops not visited"],
  },
  worksWith: {
    title: "Works together with",
    items: [
      { module: "sales-tax-invoices", text: "Orders and each customer's price list come from sales, so the van always charges the right price." },
      { module: "e-invoicing", text: "Each tax invoice from the van goes through e-invoicing like any other." },
    ],
  },
  faq: [
    {
      q: "Does it work where there is no signal?",
      a: "Yes. The salesman can make and print tax invoices with no internet. They upload when the phone is back online.",
    },
    {
      q: "What does each salesman need?",
      a: "A phone with the app and a small Bluetooth printer for the invoices.",
    },
    {
      q: "How many vans can I run?",
      a: "Distributor includes {distributorVans} vans and Wholesale {wholesaleVans}. Each extra van is {extraVan} a month. For a bigger fleet, talk to us.",
    },
  ],
};

export default vanSales;
