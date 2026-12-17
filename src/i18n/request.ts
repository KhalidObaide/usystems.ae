import * as rootParams from "next/root-params";
import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const paramValue = await rootParams.locale();
    if (hasLocale(routing.locales, paramValue)) {
      locale = paramValue;
    } else {
      notFound();
    }
  }
  // `$meta` (review status) is for the build check, not for rendering.
  const messages = { ...(await import(`../messages/${locale}.json`)).default };
  delete messages.$meta;
  return { locale, messages, timeZone: "Asia/Dubai" };
});
