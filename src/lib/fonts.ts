import type { Locale } from "@/i18n/routing";

/*
 * Fonts are self-hosted from /public/fonts and declared in globals.css.
 * Each language preloads only the faces its first screen needs, so Arabic
 * pages do not wait for Latin display fonts and English pages never download
 * the Arabic font. If a font file changes, give it a new file name (the
 * files are cached for a year).
 */
export const fontPreloads: Record<Locale, string[]> = {
  en: ["/fonts/archivo-72-800-latin.woff2", "/fonts/plex-sans-latin.woff2"],
  ar: ["/fonts/noto-arabic-400-core-v1.woff2", "/fonts/noto-arabic-700-core-v1.woff2"],
};
