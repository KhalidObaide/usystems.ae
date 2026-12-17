import { modules } from "@/config/modules";

/** Every public page path (without the locale prefix), for the sitemap. */
export const publicPaths: string[] = [
  "/",
  "/features",
  ...modules.map((m) => `/features/${m.slug}`),
  "/e-invoicing",
  "/e-invoicing/readiness-check",
  "/pricing",
  "/who-its-for",
  "/switch",
  "/support",
  "/about",
  "/contact",
  "/start",
  "/demo",
  "/legal/privacy",
  "/legal/terms",
];
