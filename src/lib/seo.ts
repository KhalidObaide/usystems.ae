import type { Metadata } from "next";
import { site } from "@/config/site";
import { locales, type Locale } from "@/i18n/routing";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://usystems.ae").replace(/\/$/, "");

/** Canonical URL and hreflang alternates (both locales plus x-default). */
export function alternates(locale: Locale, path: string): Metadata["alternates"] {
  const clean = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${siteUrl}/${l}${clean}`;
  languages["x-default"] = `${siteUrl}/en${clean}`;
  return { canonical: `${siteUrl}/${locale}${clean}`, languages };
}

const ogLocale: Record<Locale, string> = { en: "en_AE", ar: "ar_AE" };

/**
 * Metadata for a page: title, description, canonical and hreflang links,
 * and an Open Graph image with the page title in the page's language.
 */
export function pageMeta(
  locale: Locale,
  path: string,
  { title, description, absoluteTitle = false }: { title: string; description: string; absoluteTitle?: boolean },
): Metadata {
  const image = `${siteUrl}/api/og?l=${locale}&t=${encodeURIComponent(title)}`;
  const url = `${siteUrl}/${locale}${path === "/" ? "" : path}`;
  return {
    title: absoluteTitle ? { absolute: `${title} · ${site.brandName}` } : title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type: "website",
      siteName: site.brandName,
      url,
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
