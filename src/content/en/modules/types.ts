import type { ModuleIconName } from "@/config/modules";
import type { ModuleSlug } from "@/config/site";

/** One module page. Every module uses the same template, in this order. */
export type ModuleContent = {
  reviewed: boolean;
  meta: { title: string; description: string };
  whatsapp: string;
  headline: string;
  subline: string;
  /** Replaces "Start free" as the main hero button (e-invoicing → readiness check). */
  heroAction?: { label: string; href: string };
  problems: string[];
  steps: { title: string; text: string; icon: ModuleIconName | StepIconName }[];
  whatYouSee: { title: string; intro: string; items: string[] };
  /** The modules this one hands work to or receives it from, in flow order. */
  worksWith: { title: string; items: { module: ModuleSlug; text: string }[] };
  faq: { q: string; a: string }[];
  /** Section titles for this page. */
  labels: { problem: string; how: string; questions: string };
};

/** Extra icons used in "How it works" steps. */
export const stepIconNames = [
  "PackageOpen",
  "Route",
  "Printer",
  "Banknote",
  "ClipboardCheck",
  "FileText",
  "Coins",
  "Scale",
  "Warehouse",
  "Bell",
  "Ban",
  "ArrowLeftRight",
  "ShoppingCart",
  "Send",
  "Undo2",
  "Landmark",
  "CircleCheck",
  "CircleX",
  "Download",
  "IdCard",
  "ChartPie",
  "Inbox",
  "ShieldAlert",
  "Smartphone",
  "BookOpenCheck",
  "Tags",
] as const;
export type StepIconName = (typeof stepIconNames)[number];
