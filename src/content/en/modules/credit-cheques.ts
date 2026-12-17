import type { ModuleContent } from "./types";

const creditCheques: ModuleContent = {
  reviewed: true,
  meta: {
    title: "PDC cheque and customer credit software for UAE distributors",
    description:
      "Credit limits and credit days per customer, a calendar of post-dated cheques, bounced cheques back on the balance, and statements by WhatsApp.",
  },
  whatsapp: "Hello, I want to control customer credit and PDC cheques. Please tell me more.",
  headline: "Know who owes you, how much, and which cheque is due this week.",
  subline: "Customers, credit and cheques keeps each customer's [[creditLimit]], balance and [[pdc|PDCs]] in one place.",
  labels: { problem: "The problem today", how: "How it works", questions: "Questions about credit and cheques" },
  problems: [
    "Customers go over their limit and still receive goods.",
    "Post-dated cheques are tracked in a notebook.",
    "A bounced cheque is forgotten.",
  ],
  steps: [
    { icon: "Scale", title: "Set limits", text: "Give each customer a [[creditLimit]] and [[creditDays]]." },
    { icon: "ShieldAlert", title: "Orders over the limit stop", text: "An order over the limit waits until a manager approves it." },
    {
      icon: "CalendarClock",
      title: "Every cheque on a calendar",
      text: "Record each cheque you receive with its date. The calendar shows what to deposit each day.",
    },
    {
      icon: "CircleX",
      title: "Cleared or bounced",
      text: "Mark a cheque cleared or bounced. A bounced cheque puts the amount back on the customer's balance.",
    },
    { icon: "Send", title: "Statements in two taps", text: "Send a [[soa]] by WhatsApp in two taps." },
  ],
  whatYouSee: {
    title: "What you see",
    intro: "Money owed to you, by customer and by age.",
    items: ["[[outstanding|Outstanding]] by customer with [[ageing]] (30, 60, 90 days)", "Cheques due this week", "Cash expected this month"],
  },
  worksWith: {
    title: "Works together with",
    items: [
      { module: "e-invoicing", text: "Every accepted tax invoice lands on the customer's balance." },
      { module: "accounts-vat", text: "Payments and cheques post to the accounts as they clear." },
    ],
  },
  faq: [
    { q: "What happens when a customer goes over the limit?", a: "The order stops until a manager approves it." },
    { q: "What happens when a cheque bounces?", a: "Mark it bounced. The amount goes back on the customer's balance." },
    { q: "How do I send a customer their statement?", a: "From the customer's page, by WhatsApp, in two taps." },
  ],
};

export default creditCheques;
