import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { publicPaths } from "@/lib/routes";
import { siteUrl } from "@/lib/seo";

/** Every page in every language, with its language alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: string, path: string) => `${siteUrl}/${locale}${path === "/" ? "" : path}`;
  return publicPaths.flatMap((path) =>
    locales.map((locale) => ({
      url: url(locale, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path === "/pricing" || path === "/e-invoicing" ? 0.9 : 0.7,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, url(l, path)])),
          "x-default": url("en", path),
        },
      },
    })),
  );
}
