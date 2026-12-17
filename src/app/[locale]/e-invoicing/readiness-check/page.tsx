import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { FormBlock } from "@/components/forms/FormBlock";
import { ReadinessCheck, type ReadinessCopy } from "@/components/forms/ReadinessCheck";
import { container } from "@/components/ui/Section";
import type { Locale } from "@/i18n/routing";
import { fill, getContent } from "@/lib/content";
import { aed, num } from "@/lib/format";
import { contentVars } from "@/lib/vars";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/e-invoicing/readiness-check">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = await getContent(locale, "readiness");
  return pageMeta(locale, "/e-invoicing/readiness-check", { title: c.meta.title, description: c.meta.description });
}

export default async function ReadinessPage({ params }: PageProps<"/[locale]/e-invoicing/readiness-check">) {
  const locale = (await params).locale as Locale;
  const [c, t] = await Promise.all([getContent(locale, "readiness"), getTranslations()]);
  const vars = contentVars(locale);
  const f = (s: string) => fill(s, vars);
  const mapValues = <T extends Record<string, string>>(o: T) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(v)])) as T;

  const plans = Object.fromEntries(
    site.tiers.map((tier) => [
      tier.id,
      tier.priceAed !== null
        ? fill(c.result.plan, {
            ...vars,
            tier: t(`pricing.tiers.${tier.id}`),
            limit: t("pricing.invoicesUpTo", { count: num(tier.invoicesPerMonth ?? 0) }),
            price: aed(tier.priceAed),
          })
        : fill(c.result.planContact, { ...vars, tier: t(`pricing.tiers.${tier.id}`), limit: num(tier.invoicesAbove ?? 0) }),
    ]),
  );

  const copy: ReadinessCopy = {
    progress: c.progress,
    back: c.back,
    restart: c.restart,
    questions: Object.fromEntries(Object.entries(c.questions).map(([k, v]) => [k, { q: f(v.q), options: v.options }])) as unknown as ReadinessCopy["questions"],
    result: {
      ...c.result,
      deadline: f(c.result.deadline),
      earlier: f(c.result.earlier),
      checklist: mapValues(c.result.checklist),
      plans,
    },
    disclaimer: c.disclaimer,
  };

  return (
    <section aria-labelledby="readiness-title" className="ledger-paper min-h-[70vh] border-b border-rule">
      <div className={`${container} py-10 md:py-14`}>
        <h1 id="readiness-title" className="headline max-w-4xl">
          {c.headline}
        </h1>
        <p className="mt-4 mb-10 max-w-2xl text-lg text-ink-soft">{c.intro}</p>
        <ReadinessCheck
          copy={copy}
          form={<FormBlock kind="readiness" submitLabel={t("forms.submit.readiness")} whatsappMessage={c.whatsapp} />}
        />
      </div>
    </section>
  );
}
