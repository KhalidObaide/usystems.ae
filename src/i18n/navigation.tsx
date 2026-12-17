"use client";

import NextLink from "next/link";
import { usePathname as useNextPathname } from "next/navigation";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { routing, type Locale } from "./routing";

/*
 * Locale-aware links for the browser, without next-intl's client runtime
 * (its message formatter would add ~18 KB of JavaScript to every page).
 * next-intl still handles routing (src/proxy.ts) and translations on the server.
 */

const LocaleContext = createContext<Locale>(routing.defaultLocale);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** "/pricing" → "/ar/pricing"; external, tel:, mailto: and #links are left alone. */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith("/")) return href;
  return `/${locale}${href === "/" ? "" : href}`;
}

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href" | "locale"> & {
  href: string;
  /** Link to the same path in another language. */
  locale?: Locale;
};

export function Link({ href, locale, ...rest }: LinkProps) {
  const current = useLocale();
  return <NextLink href={localizeHref(href, locale ?? current)} {...rest} />;
}

/** The current path without its locale prefix: "/ar/pricing" → "/pricing". */
export function usePathname(): string {
  const path = useNextPathname() ?? "/";
  const stripped = path.replace(new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`), "");
  return stripped || "/";
}
