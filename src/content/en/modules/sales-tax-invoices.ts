import type { ModuleContent } from "./types";

const salesTaxInvoices: ModuleContent = {
  reviewed: true,
  meta: {
    title: "Tax invoice software in Arabic and English for UAE distributors",
    description:
      "Customer price lists, orders and LPOs, delivery notes and bilingual tax invoices with your TRN. Send by WhatsApp or email. Returns become credit notes.",
  },
  whatsapp: "Hello, I want to make tax invoices in Arabic and English. Please tell me about sales and tax invoices.",
  headline: "From order to tax invoice in one minute, in Arabic and English.",
  subline: "Sales takes the customer's order and makes the [[deliveryNote]] and [[taxInvoice]] with the right prices.",
  labels: { problem: "The problem today", how: "How it works", questions: "Questions about sales and tax invoices" },
  problems: [
    "Invoices are typed by hand.",
    "The wrong price goes to the wrong customer.",
    "Returns never become credit notes.",
  ],
  steps: [
    { icon: "Tags", title: "Each customer, their own prices", text: "Every customer has their own price list, by carton or by piece." },
    { icon: "ShoppingCart", title: "Take the order", text: "Enter the order, or the customer's [[lpo]]." },
    {
      icon: "FileText",
      title: "Delivery note and tax invoice",
      text: "The system makes the delivery note and the tax invoice, with your [[trn]] and the customer's.",
    },
    { icon: "Send", title: "Send or print", text: "Send the invoice by WhatsApp or email, or print it." },
    { icon: "Undo2", title: "Returns become credit notes", text: "A return becomes a tax credit note, linked to the original invoice." },
  ],
  whatYouSee: {
    title: "What you see",
    intro: "Who is buying what, and who has not paid yet.",
    items: ["Sales by customer, item, salesman and area", "Unpaid invoices", "Daily sales summary"],
  },
  worksWith: {
    title: "Works together with",
    items: [
      { module: "stock-batch-expiry", text: "Each order takes stock from the batch that expires first." },
      { module: "van-sales", text: "Orders for the route go on the van, with each customer's prices." },
    ],
  },
  faq: [
    { q: "Can each customer have their own prices?", a: "Yes. Each customer has their own price list, by carton or by piece." },
    { q: "How does the customer get the invoice?", a: "By WhatsApp or email, or on paper. The tax invoice is in Arabic and English." },
    { q: "What happens to goods the customer returns?", a: "The return becomes a tax credit note, linked to the original invoice." },
  ],
};

export default salesTaxInvoices;
