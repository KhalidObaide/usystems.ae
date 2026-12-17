import { getTranslations } from "next-intl/server";
import { modules } from "@/config/modules";
import { Link } from "@/i18n/navigation";
import { ModuleIcon } from "@/components/ui/ModuleIcon";

/**
 * The eight modules as the contents page of a ledger, numbered in
 * business-flow order. Each row is a `ModuleCard`.
 */
export async function ModuleIndex() {
  const t = await getTranslations();
  return (
    <ol className="grid border-t-2 border-ink md:grid-cols-2 md:gap-x-10">
      {modules.map((m, i) => (
        <li key={m.slug}>
          <ModuleCard
            number={i + 1}
            href={`/features/${m.slug}`}
            icon={<ModuleIcon name={m.icon} className="size-6" />}
            name={t(`modules.${m.slug}.name`)}
            benefit={t(`modules.${m.slug}.short`)}
            linkLabel={t("common.seeHowItWorks")}
            soon={m.status === "soon" ? t("common.comingSoon") : undefined}
          />
        </li>
      ))}
    </ol>
  );
}

export function ModuleCard({
  number,
  href,
  icon,
  name,
  benefit,
  linkLabel,
  soon,
}: {
  number: number;
  href: string;
  icon: React.ReactNode;
  name: string;
  benefit: string;
  linkLabel: string;
  soon?: string;
}) {
  return (
    <Link href={href} className="group flex items-start gap-4 border-b border-rule-strong py-5 hover:bg-card/60 md:px-2">
      <span className="w-7 shrink-0 pt-0.5 font-display text-2xl leading-none font-bold text-ink-muted tabular-nums [font-stretch:var(--display-stretch)]">
        {number}
      </span>
      <span className="grid size-11 shrink-0 place-items-center rounded-md bg-paper-deep text-ink group-hover:bg-kraft/40">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg leading-snug font-semibold text-ink">
          {name}
          {soon ? <span className="ms-2 rounded-sm bg-warn-soft px-1.5 py-0.5 align-middle text-xs font-medium text-warn">{soon}</span> : null}
        </span>
        <span className="block text-ink-soft">{benefit}</span>
        <span className="mt-1.5 inline-block text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 group-hover:decoration-ink">
          {linkLabel}
        </span>
      </span>
    </Link>
  );
}
