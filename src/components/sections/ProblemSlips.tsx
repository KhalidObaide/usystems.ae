import { getTranslations } from "next-intl/server";
import type { ModuleSlug } from "@/config/site";
import { Link } from "@/i18n/navigation";

/**
 * Problems in the owner's own words, set as torn slips from a notepad.
 * Each slip links to the module that fixes it.
 */
export async function ProblemSlips({ items, fixLabel }: { items: { quote: string; module: ModuleSlug }[]; fixLabel: string }) {
  const t = await getTranslations("modules");
  const tilt = ["lg:-rotate-[0.8deg]", "lg:rotate-[0.6deg]", "lg:-rotate-[0.4deg]", "lg:rotate-[0.9deg]"];
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {items.map((p, i) => (
        <li key={p.module} className={`${tilt[i % tilt.length]}`}>
          <Link
            href={`/features/${p.module}`}
            className="group relative flex h-full flex-col bg-card px-5 pt-7 pb-5 shadow-[0_1px_0_var(--rule-strong),0_10px_20px_-16px_rgb(22_32_44/0.5)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-2 [background:radial-gradient(circle_at_5px_0,var(--paper)_3.5px,transparent_4px)_0_0/10px_8px_repeat-x]" />
            <blockquote className="flex-1 text-xl leading-snug font-semibold text-ink">
              <span aria-hidden="true" className="me-0.5 text-kraft-deep">“</span>
              {p.quote}
              <span aria-hidden="true" className="ms-0.5 text-kraft-deep">”</span>
            </blockquote>
            <span className="mt-5 border-t border-dashed border-rule-strong pt-3 text-sm">
              <span className="block text-ink-muted">{fixLabel}</span>
              <span className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 group-hover:decoration-ink">
                {t(`${p.module}.name`)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
