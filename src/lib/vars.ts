import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { aed, compactNumber, formatDate, ltr, num } from "./format";

function callbackTime(h: number, locale: Locale): string {
  if (locale === "ar") return h === 1 ? "ساعة عمل واحدة" : h === 2 ? "ساعتي عمل" : h <= 10 ? `${h} ساعات عمل` : `${h} ساعة عمل`;
  return h === 1 ? "1 working hour" : `${h} working hours`;
}

/**
 * Values from config that content strings may use as `{name}` placeholders.
 * Content never hard-codes a price, date or number from site.ts.
 */
export function contentVars(locale: Locale): Record<string, string | number> {
  const e = site.eInvoicing;
  return {
    months: site.offer.freeMonths,
    price: aed(site.offer.fromPriceAed),
    vat: site.offer.vatRatePercent,
    extraVan: aed(site.offer.extraVanAed),
    migrationMin: site.offer.migrationDays.min,
    migrationMax: site.offer.migrationDays.max,
    callbackHours: site.offer.callbackHours,
    /** "1 working hour" / "ساعة عمل واحدة", grammatical in each language. */
    callbackTime: callbackTime(site.offer.callbackHours, locale),
    appointBy: formatDate(e.appointProviderBy, locale),
    issueFrom: formatDate(e.issueFrom, locale),
    threshold: ltr(`AED ${compactNumber(e.revenueThresholdAed, locale)}`),
    fineFirst: aed(e.fines.notImplementedAed),
    fineMonthly: aed(e.fines.perFurtherMonthAed),
    fineMax: aed(e.fines.maxIn12MonthsAed),
    finePerInvoice: aed(e.fines.perInvoiceAed),
    finePerInvoiceCap: aed(e.fines.perInvoiceMonthlyCapAed),
    distributorVans: site.tiers.find((t) => t.id === "distributor")?.vans ?? 0,
    wholesaleVans: site.tiers.find((t) => t.id === "wholesale")?.vans ?? 0,
    phone: site.contact.phoneDisplay,
    enterpriseFrom: num(site.tiers.find((t) => t.priceAed === null)?.invoicesAbove ?? 0),
  };
}
