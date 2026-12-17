import { invoiceRanges, site } from "@/config/site";
import { tierForInvoices } from "./tiers";

/* Readiness check logic, kept apart from the screens so it is easy to read and test. */

export const questions = [
  { id: "vat", options: ["yes", "no", "notSure"] },
  { id: "revenue", options: ["yes", "no", "notSure"] },
  { id: "how", options: ["hand", "desktop", "online"] },
  { id: "volume", options: invoiceRanges },
  { id: "asp", options: ["yes", "no", "whatIsThat"] },
  { id: "trn", options: ["all", "some", "none"] },
] as const;

export type QuestionId = (typeof questions)[number]["id"];
export type Answers = Partial<Record<QuestionId, string>>;
export type Status = "ready" | "someWork" | "startNow";

/** Checklist item keys, in the order they should be done. */
export type ChecklistKey =
  | "vatNo"
  | "vatNotSure"
  | "revenueYes"
  | "revenueNotSure"
  | "howHand"
  | "howDesktop"
  | "howOnline"
  | "aspNo"
  | "aspWhat"
  | "trnSome"
  | "trnNone"
  | "test";

const volumeCount: Record<string, number> = { upTo100: 100, upTo500: 500, upTo1500: 1500, more: 1501 };

/** Answers that need work, in the order the checklist shows them, with how much each weighs. */
const rules: { when: (a: Answers) => boolean; item: ChecklistKey; weight: number }[] = [
  { when: (a) => a.vat === "no", item: "vatNo", weight: 1 },
  { when: (a) => a.vat === "notSure", item: "vatNotSure", weight: 1 },
  { when: (a) => a.revenue === "yes", item: "revenueYes", weight: 1 },
  { when: (a) => a.revenue === "notSure", item: "revenueNotSure", weight: 1 },
  { when: (a) => a.how === "hand", item: "howHand", weight: 2 },
  { when: (a) => a.how === "desktop", item: "howDesktop", weight: 1 },
  // Online software is fine, but its connection to a provider still needs checking.
  { when: (a) => a.how === "online" && a.asp !== "yes", item: "howOnline", weight: 0 },
  { when: (a) => a.asp === "no", item: "aspNo", weight: 1 },
  { when: (a) => a.asp === "whatIsThat", item: "aspWhat", weight: 1 },
  { when: (a) => a.trn === "some", item: "trnSome", weight: 1 },
  { when: (a) => a.trn === "none", item: "trnNone", weight: 2 },
];

export function assess(a: Answers) {
  const hits = rules.filter((r) => r.when(a));
  const items: ChecklistKey[] = [...hits.map((r) => r.item), "test"];
  const gaps = hits.reduce((s, r) => s + r.weight, 0);

  const status: Status = gaps === 0 ? "ready" : gaps <= 2 ? "someWork" : "startNow";
  const tier = site.tiers[tierForInvoices(volumeCount[a.volume ?? "upTo100"] ?? 100)];
  return { status, items, tierId: tier.id, earlierDates: a.revenue === "yes" };
}

/** A plain English summary of the answers for the lead email (the owner reads English). */
export function summary(a: Answers, status: Status): string {
  return [...questions.map((q) => `${q.id}: ${a[q.id] ?? "-"}`), `result: ${status}`].join("; ");
}
