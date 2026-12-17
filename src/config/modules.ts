import type { ModuleSlug } from "./site";

/** Lucide icon names used for each module. Rendered by `ModuleIcon`. */
export type ModuleIconName =
  | "Ship"
  | "PackageCheck"
  | "ReceiptText"
  | "Truck"
  | "CalendarClock"
  | "Calculator"
  | "FileCheck2"
  | "Users";

export interface ModuleDef {
  slug: ModuleSlug;
  icon: ModuleIconName;
  /** Position in the business flow (1 = first). */
  order: number;
  /** "live" = available today; "soon" shows a "Coming soon" tag. */
  status: "live" | "soon";
}

/** The eight modules, in business-flow order (import → … → salaries). */
export const modules: ModuleDef[] = [
  { slug: "imports-landed-cost", icon: "Ship", order: 1, status: "live" },
  { slug: "stock-batch-expiry", icon: "PackageCheck", order: 2, status: "live" },
  { slug: "sales-tax-invoices", icon: "ReceiptText", order: 3, status: "live" },
  { slug: "van-sales", icon: "Truck", order: 4, status: "live" },
  { slug: "e-invoicing", icon: "FileCheck2", order: 5, status: "live" },
  { slug: "credit-cheques", icon: "CalendarClock", order: 6, status: "live" },
  { slug: "accounts-vat", icon: "Calculator", order: 7, status: "live" },
  { slug: "payroll-staff", icon: "Users", order: 8, status: "live" },
].sort((a, b) => a.order - b.order) as ModuleDef[];

export function getModule(slug: string): ModuleDef | undefined {
  return modules.find((m) => m.slug === slug);
}

/** Previous and next module in the business flow (none before the first or after the last). */
export function neighbours(slug: ModuleSlug): { prev?: ModuleDef; next?: ModuleDef } {
  const i = modules.findIndex((m) => m.slug === slug);
  return { prev: modules[i - 1], next: modules[i + 1] };
}
