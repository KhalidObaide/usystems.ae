import type { ModuleContent } from "./types";

const stockBatchExpiry: ModuleContent = {
  reviewed: true,
  meta: {
    title: "Batch and expiry stock software for UAE distributors",
    description:
      "Receive goods with batch and expiry, sell the oldest batch first, get alerts 90, 60 and 30 days before expiry, and recall a batch in one click.",
  },
  whatsapp: "Hello, I want to stop stock expiring in my warehouse. Please tell me about batch and expiry.",
  headline: "Sell the oldest stock first. Stop throwing money away.",
  subline: "Stock with [[batchExpiry]] follows every lot from the day it arrives to the customer who bought it.",
  labels: { problem: "The problem today", how: "How it works", questions: "Questions about stock, batch and expiry" },
  problems: [
    "Expired goods are found during the stock count.",
    "Nobody knows which batch went to which customer.",
    "Stock in the system does not match the shelf.",
  ],
  steps: [
    { icon: "PackageOpen", title: "Receive with batch and expiry", text: "Each delivery is received with its batch number and expiry date." },
    { icon: "ShoppingCart", title: "The oldest batch goes first", text: "When you sell, the system picks the batch that expires first." },
    { icon: "Bell", title: "Alerts before it is too late", text: "You get alerts 90, 60 and 30 days before expiry, with the value in AED." },
    { icon: "Ban", title: "Expired stock cannot be sold", text: "The system stops the sale if the batch is expired." },
    {
      icon: "ArrowLeftRight",
      title: "Move and count from a phone",
      text: "Move stock between warehouses and vans, and count stock from a phone.",
    },
  ],
  whatYouSee: {
    title: "What you see",
    intro: "Where every carton is, and how long it has left.",
    items: ["Expiry calendar", "Stock by warehouse and van", "Slow-moving items", "Batch recall list: every customer who received a batch"],
  },
  worksWith: {
    title: "Works together with",
    items: [
      { module: "imports-landed-cost", text: "Goods arrive from the shipment at their true cost per carton." },
      { module: "van-sales", text: "Vans are loaded with the oldest batch first, and their stock is counted every evening." },
    ],
  },
  faq: [
    { q: "Can someone sell an expired batch by mistake?", a: "No. The system stops the sale when a batch is expired." },
    { q: "When do I hear about stock that is about to expire?", a: "90, 60 and 30 days before the expiry date, with the stock value in AED." },
    { q: "Can we count stock from a phone?", a: "Yes. Count from a phone, and move stock between warehouses and vans the same way." },
  ],
};

export default stockBatchExpiry;
