"use client";

import { Globe } from "lucide-react";
import { Link, useLocale, usePathname } from "@/i18n/navigation";
import { localeNames, locales, type Locale } from "@/i18n/routing";

type Props = {
  label: string;
  /** "toggle" = one link to the other language (header); "list" = both languages side by side (drawer). */
  variant?: "toggle" | "list";
};

/** Keeps the visitor on the same page; the locale cookie remembers the choice. */
export function LanguageSwitcher({ label, variant = "toggle" }: Props) {
  const current = useLocale() as Locale;
  const pathname = usePathname();

  if (variant === "toggle") {
    const other = locales.find((l) => l !== current) ?? current;
    return (
      <Link
        href={pathname}
        locale={other}
        // No prefetch: the other language's page would bring its fonts along.
        prefetch={false}
        lang={other}
        hrefLang={other}
        aria-label={`${label}: ${localeNames[other]}`}
        data-track="language_switch"
        data-position={other}
        className="flex min-h-11 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-ink hover:bg-paper-deep"
      >
        <Globe className="size-4.5" aria-hidden="true" />
        {localeNames[other]}
      </Link>
    );
  }

  return (
    <nav aria-label={label}>
      <ul className="grid grid-cols-2 gap-2">
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={pathname}
              locale={l}
              prefetch={false}
              lang={l}
              hrefLang={l}
              aria-current={l === current ? "true" : undefined}
              data-track="language_switch"
              data-position={l}
              className={`flex min-h-12 items-center justify-center rounded-md border-2 px-3 text-base font-medium ${
                l === current ? "border-ink bg-ink text-paper" : "border-rule bg-card text-ink hover:border-ink"
              }`}
            >
              {localeNames[l]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
