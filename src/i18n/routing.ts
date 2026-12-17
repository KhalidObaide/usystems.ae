import { defineRouting } from "next-intl/routing";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const rtlLocales: readonly Locale[] = ["ar"];
export const isRtl = (locale: Locale) => rtlLocales.includes(locale);
export const dirOf = (locale: Locale): "rtl" | "ltr" => (isRtl(locale) ? "rtl" : "ltr");

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: {
    name: "NEXT_LOCALE",
    // Remember the visitor's choice for a year.
    maxAge: 60 * 60 * 24 * 365,
  },
});

/** Each language written in its own script, for the language switcher. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
};
