import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { fill, getContent } from "./content";
import { contentVars } from "./vars";

/** Pricing questions with config values filled in, keyed by id. */
export async function getPricingFaq(locale: Locale) {
  const c = await getContent(locale, "pricing");
  const vars = contentVars(locale);
  return c.faq.items.map((item) => ({
    id: item.id,
    q: fill(item.q, vars),
    a:
      item.id === "providerFees"
        ? site.providerFeesIncluded
          ? c.faq.providerFees.included
          : c.faq.providerFees.notIncluded
        : fill(item.a, vars),
  }));
}
