import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { aed, num } from "@/lib/format";

/** The five plans as one compact price list. */
export async function PricingPreview({ seeAll }: { seeAll: string }) {
  const t = await getTranslations("pricing");
  return (
    <div>
      <table className="w-full border-t-2 border-ink text-start">
        <caption className="sr-only">{seeAll}</caption>
        <tbody>
          {site.tiers.map((tier) => (
            <tr key={tier.id} className={`border-b border-rule-strong ${tier.mostPopular ? "bg-card" : ""}`}>
              <th scope="row" className="py-4 ps-2 text-start align-top">
                <span className="block text-lg font-bold">{t(`tiers.${tier.id}`)}</span>
                {tier.mostPopular ? (
                  <span className="mt-1 inline-block -rotate-2 rounded-sm border-2 border-accent px-1.5 text-xs font-bold text-accent">
                    {t("mostPopular")}
                  </span>
                ) : null}
              </th>
              <td className="py-4 align-top text-ink-soft">
                {tier.invoicesPerMonth !== null
                  ? t("invoicesUpTo", { count: num(tier.invoicesPerMonth) })
                  : t("invoicesAbove", { count: num(tier.invoicesAbove ?? 0) })}
              </td>
              <td className="py-4 pe-2 text-end align-top whitespace-nowrap">
                {tier.priceAed !== null ? (
                  <>
                    <span className="block text-xl font-bold tabular-nums">{aed(tier.priceAed)}</span>
                    <span className="text-sm text-ink-muted">{t("perMonth")}</span>
                  </>
                ) : (
                  <span className="text-lg font-bold">{t("contactUs")}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-sm text-ink-muted">{t("exVat", { vat: site.offer.vatRatePercent })}</p>
      <Link
        href="/pricing"
        className="mt-5 inline-flex min-h-11 items-center font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink"
      >
        {seeAll}
      </Link>
    </div>
  );
}
