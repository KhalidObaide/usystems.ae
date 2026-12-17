import type { ModuleSlug } from "@/config/site";
import type { EInvoicingGuideContent } from "@/content/en/eInvoicingGuide";
import type { FeaturesContent } from "@/content/en/features";
import type { FlowContent } from "@/content/en/flow";
import type { HomeContent } from "@/content/en/home";
import type { InfoPagesContent } from "@/content/en/infoPages";
import type { LeadPagesContent } from "@/content/en/leadPages";
import type { MockupContent } from "@/content/en/mockups";
import type { ModuleContent } from "@/content/en/modules/types";
import type { PricingContent } from "@/content/en/pricing";
import type { ReadinessContent } from "@/content/en/readiness";
import type { Locale } from "@/i18n/routing";

/** Page name → content shape. English is the source; other locales match its type. */
export type PageContent = {
  home: HomeContent;
  pricing: PricingContent;
  flow: FlowContent;
  mockups: MockupContent;
  features: FeaturesContent;
  leadPages: LeadPagesContent;
  eInvoicingGuide: EInvoicingGuideContent;
  readiness: ReadinessContent;
  infoPages: InfoPagesContent;
};

type Loader<T> = () => Promise<{ default: T }>;

/**
 * Content files per page and locale. A locale missing here falls back to
 * English; every page should have both (see the build check in scripts/).
 */
const pages: { [P in keyof PageContent]: Partial<Record<Locale, Loader<PageContent[P]>>> & { en: Loader<PageContent[P]> } } = {
  home: { en: () => import("@/content/en/home"), ar: () => import("@/content/ar/home") },
  pricing: { en: () => import("@/content/en/pricing"), ar: () => import("@/content/ar/pricing") },
  flow: { en: () => import("@/content/en/flow"), ar: () => import("@/content/ar/flow") },
  mockups: { en: () => import("@/content/en/mockups"), ar: () => import("@/content/ar/mockups") },
  features: { en: () => import("@/content/en/features"), ar: () => import("@/content/ar/features") },
  leadPages: { en: () => import("@/content/en/leadPages"), ar: () => import("@/content/ar/leadPages") },
  eInvoicingGuide: { en: () => import("@/content/en/eInvoicingGuide"), ar: () => import("@/content/ar/eInvoicingGuide") },
  readiness: { en: () => import("@/content/en/readiness"), ar: () => import("@/content/ar/readiness") },
  infoPages: { en: () => import("@/content/en/infoPages"), ar: () => import("@/content/ar/infoPages") },
};

const modulePages: Partial<Record<ModuleSlug, Partial<Record<Locale, Loader<ModuleContent>>> & { en: Loader<ModuleContent> }>> = {
  "imports-landed-cost": { en: () => import("@/content/en/modules/imports-landed-cost"), ar: () => import("@/content/ar/modules/imports-landed-cost") },
  "stock-batch-expiry": { en: () => import("@/content/en/modules/stock-batch-expiry"), ar: () => import("@/content/ar/modules/stock-batch-expiry") },
  "sales-tax-invoices": { en: () => import("@/content/en/modules/sales-tax-invoices"), ar: () => import("@/content/ar/modules/sales-tax-invoices") },
  "van-sales": { en: () => import("@/content/en/modules/van-sales"), ar: () => import("@/content/ar/modules/van-sales") },
  "e-invoicing": { en: () => import("@/content/en/modules/e-invoicing"), ar: () => import("@/content/ar/modules/e-invoicing") },
  "credit-cheques": { en: () => import("@/content/en/modules/credit-cheques"), ar: () => import("@/content/ar/modules/credit-cheques") },
  "accounts-vat": { en: () => import("@/content/en/modules/accounts-vat"), ar: () => import("@/content/ar/modules/accounts-vat") },
  "payroll-staff": { en: () => import("@/content/en/modules/payroll-staff"), ar: () => import("@/content/ar/modules/payroll-staff") },
};

/** Load a page's copy for a locale from `src/content/{locale}/{page}.ts`. */
export async function getContent<P extends keyof PageContent>(locale: Locale, page: P): Promise<PageContent[P]> {
  const entry = pages[page];
  const load = entry[locale] ?? entry.en;
  return (await load()).default;
}

/** Module slugs that have a written page. */
export const writtenModules = Object.keys(modulePages) as ModuleSlug[];

export async function getModuleContent(locale: Locale, slug: ModuleSlug): Promise<ModuleContent | null> {
  const entry = modulePages[slug];
  if (!entry) return null;
  const load = entry[locale] ?? entry.en;
  return (await load()).default;
}

/** Replace `{name}` placeholders in content strings with config values. */
export function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? String(vars[key]) : m));
}
