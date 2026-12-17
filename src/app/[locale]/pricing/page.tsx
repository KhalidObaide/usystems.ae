import type { Metadata } from "next";
import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { CompareTable } from "@/components/sections/CompareTable";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd, softwareLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/sections/Faq";
import { OfferStrip } from "@/components/sections/OfferStrip";
import { RateCard, type RateTier } from "@/components/sections/RateCard";
import { container, Section, SectionHeading } from "@/components/ui/Section";
import { StartFreeLink } from "@/components/ui/StartFreeLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { fill, getContent } from "@/lib/content";
import { aed, num } from "@/lib/format";
import { getPricingFaq } from "@/lib/pricingFaq";
import { pageMeta } from "@/lib/seo";
import { getTier } from "@/lib/tiers";
import { contentVars } from "@/lib/vars";

export async function generateMetadata({ params }: PageProps<"/[locale]/pricing">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = await getContent(locale, "pricing");
  const vars = contentVars(locale);
  return pageMeta(locale, "/pricing", { title: fill(c.meta.title, vars), description: fill(c.meta.description, vars) });
}

export default async function PricingPage({ params }: PageProps<"/[locale]/pricing">) {
  const locale = (await params).locale as Locale;
  const [c, faq, t] = await Promise.all([getContent(locale, "pricing"), getPricingFaq(locale), getTranslations()]);
  const vars = contentVars(locale);
  const months = site.offer.freeMonths;

  const tiers: RateTier[] = site.tiers.map((tier) => {
    const base = tier.includesTier ? getTier(tier.includesTier) : null;
    const items = [
      ...tier.addsModules.map((m) => t(`modules.${m}.name`)),
      ...tier.addsExtras.map((e) => t(`pricing.extras.${e}`)),
    ];
    const limits =
      tier.users === null
        ? [t("pricing.customLimits")]
        : [
            t("pricing.users", { count: tier.users }),
            t("pricing.warehouses", { count: tier.warehouses ?? 0 }),
            t("pricing.vans", { count: tier.vans ?? 0 }),
          ];
    return {
      id: tier.id,
      name: t(`pricing.tiers.${tier.id}`),
      price: tier.priceAed !== null ? aed(tier.priceAed) : null,
      priceNote: tier.priceAed !== null ? t("pricing.perMonth") : t("pricing.contactUs"),
      invoices:
        tier.invoicesPerMonth !== null
          ? t("pricing.invoicesUpTo", { count: num(tier.invoicesPerMonth) })
          : t("pricing.invoicesAbove", { count: num(tier.invoicesAbove ?? 0) }),
      limits,
      includesHeading: base ? t("pricing.everythingIn", { tier: t(`pricing.tiers.${base.id}`) }) : t("pricing.includes"),
      items,
      popular: Boolean(tier.mostPopular),
      popularLabel: t("pricing.mostPopular"),
      action:
        tier.priceAed !== null ? (
          <StartFreeLink className="w-full" position={`pricing-${tier.id}`}>
            {t("pricing.startFree", { months })}
          </StartFreeLink>
        ) : (
          <div className="space-y-2 text-center">
            <WhatsAppButton className="w-full" message={fill(c.enterpriseWhatsapp, vars)} position="pricing-enterprise">
              {t("pricing.talkToUs")}
            </WhatsAppButton>
            <Link href="/contact" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
              {c.enterpriseForm}
            </Link>
          </div>
        ),
    };
  });

  const ranges = site.tiers.map((tier, i) => ({
    label:
      tier.invoicesPerMonth !== null
        ? fill(c.helper.upTo, { count: num(tier.invoicesPerMonth) })
        : fill(c.helper.more, { count: num(tier.invoicesAbove ?? 0) }),
    tier: i,
  }));
  const popular = Math.max(0, site.tiers.findIndex((x) => x.mostPopular));

  return (
    <>
      <JsonLd data={softwareLd(locale, fill(c.meta.description, vars))} />
      <section aria-labelledby="pricing-title" className="ledger-paper border-b border-rule">
        <div className={`${container} pt-8 pb-10 md:pt-14`}>
          <h1
            id="pricing-title"
            className="headline max-w-4xl"
          >
            {fill(c.headline, vars)}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-ink-soft sm:text-xl">{c.subline}</p>
          <OfferStrip className="mt-6 max-w-4xl" />
        </div>
      </section>

      <Section labelledBy="plans-title" className="!pt-10">
        <h2 id="plans-title" className="sr-only">
          {c.subline}
        </h2>
        <RateCard
          tiers={tiers}
          question={c.helper.question}
          ranges={ranges}
          matchLabel={c.helper.match}
          initial={popular}
        />
        <div className="mt-6 grid gap-2 text-ink-soft md:grid-cols-2 md:gap-8">
          <p>{fill(c.notes.vans, vars)}</p>
          <p>{c.notes.overLimit}</p>
        </div>
        <p className="mt-2 text-sm text-ink-muted">{t("pricing.exVat", { vat: site.offer.vatRatePercent })}</p>
      </Section>

      <Section tone="card" labelledBy="includes-title">
        <SectionHeading id="includes-title" title={c.includes.title} />
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.includes.items.map((item) => (
            <li key={item} className="flex gap-2 border-t border-rule-strong pt-3 text-lg font-medium">
              <Check className="mt-1 size-5 shrink-0 text-ok" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="compare-title">
        <SectionHeading id="compare-title" title={c.compare.title} />
        <CompareTable caption={c.compare.title} hint={c.compare.hint} />
      </Section>

      <Section tone="deep" labelledBy="faq-title">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <SectionHeading id="faq-title" title={c.faq.title} />
          <Faq items={faq} />
        </div>
      </Section>

      <CtaBand whatsappMessage={c.whatsapp} />
    </>
  );
}
