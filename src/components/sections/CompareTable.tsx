import { Check, Minus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { num } from "@/lib/format";
import { allExtras, moduleOrder, tierExtras, tierModules } from "@/lib/tiers";

/** Modules, limits and extras for every plan. Scrolls sideways on phones. */
export async function CompareTable({ caption, hint }: { caption: string; hint: string }) {
  const t = await getTranslations();
  const tiers = site.tiers;
  const yes = (
    <>
      <Check className="mx-auto size-5 text-ok" aria-hidden="true" />
      <span className="sr-only">{t("pricing.table.included")}</span>
    </>
  );
  const no = (
    <>
      <Minus className="mx-auto size-5 text-ink/30" aria-hidden="true" />
      <span className="sr-only">{t("pricing.table.notIncluded")}</span>
    </>
  );
  const limit = (v: number | null) => (v === null ? t("pricing.custom") : num(v));

  const group = (title: string) => (
    <tr>
      <th colSpan={tiers.length + 1} scope="colgroup" className="bg-paper-deep px-3 py-2 text-start font-semibold">
        {title}
      </th>
    </tr>
  );
  const sticky = "sticky start-0 z-10 bg-card";

  return (
    <div>
      <p className="mb-2 text-sm text-ink-muted lg:hidden">{hint}</p>
      <div className="relative overflow-x-auto rounded-md border-2 border-ink bg-card" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full min-w-[34rem] border-collapse text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b-2 border-ink">
              <td className={`${sticky} w-[30%]`} />
              {tiers.map((tier) => (
                <th key={tier.id} scope="col" className={`px-3 py-3 text-center text-base font-bold ${tier.mostPopular ? "bg-accent/8" : ""}`}>
                  {t(`pricing.tiers.${tier.id}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {group(t("pricing.table.limits"))}
            {(
              [
                ["invoices", (x: (typeof tiers)[number]) => (x.invoicesPerMonth !== null ? t("pricing.table.upTo", { count: num(x.invoicesPerMonth) }) : t("pricing.table.above", { count: num(x.invoicesAbove ?? 0) }))],
                ["users", (x: (typeof tiers)[number]) => limit(x.users)],
                ["warehouses", (x: (typeof tiers)[number]) => limit(x.warehouses)],
                ["vans", (x: (typeof tiers)[number]) => limit(x.vans)],
              ] as const
            ).map(([key, cell]) => (
              <tr key={key} className="border-b border-rule">
                <th scope="row" className={`${sticky} px-3 py-2.5 text-start font-medium`}>
                  {t(`pricing.table.${key}`)}
                </th>
                {tiers.map((tier) => (
                  <td key={tier.id} className={`px-3 py-2.5 text-center tabular-nums ${tier.mostPopular ? "bg-accent/8" : ""}`}>
                    {cell(tier)}
                  </td>
                ))}
              </tr>
            ))}
            {group(t("pricing.table.modules"))}
            {moduleOrder.map((slug) => (
              <tr key={slug} className="border-b border-rule">
                <th scope="row" className={`${sticky} px-3 py-2.5 text-start font-medium`}>
                  {t(`modules.${slug}.name`)}
                </th>
                {tiers.map((tier) => (
                  <td key={tier.id} className={`px-3 py-2.5 text-center ${tier.mostPopular ? "bg-accent/8" : ""}`}>
                    {tierModules(tier).has(slug) ? yes : no}
                  </td>
                ))}
              </tr>
            ))}
            {group(t("pricing.table.extras"))}
            {allExtras.map((extra) => (
              <tr key={extra} className="border-b border-rule last:border-0">
                <th scope="row" className={`${sticky} px-3 py-2.5 text-start font-medium`}>
                  {t(`pricing.extras.${extra}`)}
                </th>
                {tiers.map((tier) => (
                  <td key={tier.id} className={`px-3 py-2.5 text-center ${tier.mostPopular ? "bg-accent/8" : ""}`}>
                    {tierExtras(tier).has(extra) ? yes : no}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
