import type { ModuleContent } from "./types";

const importsLandedCost: ModuleContent = {
  reviewed: true,
  meta: {
    title: "Landed cost and import software for UAE traders",
    description:
      "Add freight, customs duty, clearing and every other charge to each shipment. See the true cost per carton and your margin before you set the price.",
  },
  whatsapp: "Hello, I import containers and I want to see how landed cost works.",
  headline: "Know the real cost of every carton before you set the price.",
  subline: "Imports and [[landedCost]] adds freight, duty and every other charge to the purchase price, carton by carton.",
  labels: { problem: "The problem today", how: "How it works", questions: "Questions about imports and landed cost" },
  problems: [
    "Freight, duty and clearing charges sit in a separate file.",
    "Margins are guessed when you set the selling price.",
    "A container that looked profitable was not.",
  ],
  steps: [
    { icon: "FileText", title: "Create the shipment", text: "Start from the supplier's invoice. Every item and quantity comes in with it." },
    {
      icon: "Coins",
      title: "Add every cost",
      text: "Freight, customs duty, clearing agent, municipality fees, transport and demurrage. Add them as the bills arrive.",
    },
    { icon: "Scale", title: "Spread the costs", text: "The system spreads the charges over the items by value, weight or quantity. You choose which." },
    { icon: "Warehouse", title: "Receive at true cost", text: "Stock enters the warehouse at its real cost per carton and per piece." },
  ],
  whatYouSee: {
    title: "What you see",
    intro: "Every shipment, from the supplier's invoice to the margin on each item.",
    items: ["Landed-cost sheet for each shipment", "Cost per item before and after charges", "Margin per item at your selling price"],
  },
  worksWith: {
    title: "Works together with",
    items: [
      { module: "stock-batch-expiry", text: "Goods from the shipment arrive in the warehouse with their batch, expiry and true cost." },
      { module: "accounts-vat", text: "Every charge on the shipment posts to the accounts, so the books match the shipment file." },
    ],
  },
  faq: [
    { q: "Which charges can I add?", a: "Freight, customs duty, clearing agent, municipality fees, transport, demurrage and any other charge on the shipment." },
    { q: "Can I spread costs by weight instead of value?", a: "Yes. For each shipment you choose value, weight or quantity." },
    { q: "Do I see the margin before I set the price?", a: "Yes. You see the cost per carton and per piece, and the margin at your selling price." },
  ],
};

export default importsLandedCost;
