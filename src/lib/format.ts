import type { Locale } from "@/i18n/routing";

/** Unicode isolates: keep Latin runs (AED 89, +971…, emails) from reordering in RTL text. */
const LRI = "⁦";
const PDI = "⁩";

/** Wrap a Latin run so it keeps its own direction inside any sentence. */
export function ltr(text: string): string {
  return `${LRI}${text}${PDI}`;
}

/** Western digits with thousands separators, in every language. */
export function num(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

/** "AED 89", isolated for RTL text. */
export function aed(amount: number): string {
  return ltr(`AED ${num(amount)}`);
}

/** "31 March 2027" with the locale's month names and Western digits. */
export function formatDate(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  // en-GB gives "31 March 2027" (day first), as UAE businesses write it.
  const tag = locale === "en" ? "en-GB" : locale;
  return new Intl.DateTimeFormat(`${tag}-u-nu-latn`, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** Whole days from now (Dubai time) until the start of an ISO date. */
export function daysUntil(iso: string, now: Date = new Date()): number {
  // Dubai is UTC+4 with no daylight saving.
  const target = Date.parse(`${iso}T00:00:00+04:00`);
  return Math.ceil((target - now.getTime()) / 86_400_000);
}

/** Money with two decimals, as on an invoice: 2,196.60 */
export function money(n: number): string {
  return new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
}

/** Large round numbers in words: 50,000,000 → "50 million" (in the page language). */
export function compactNumber(n: number, locale: Locale): string {
  return new Intl.NumberFormat(`${locale}-u-nu-latn`, { notation: "compact", compactDisplay: "long" }).format(n);
}
