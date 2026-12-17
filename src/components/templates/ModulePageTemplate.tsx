import { getTranslations } from "next-intl/server";
import type { ModuleDef } from "@/config/modules";
import { site, type ModuleSlug } from "@/config/site";
import { MockFigure } from "@/components/mockups/frames";
import { moduleVisuals } from "@/components/mockups/ModuleVisual";
import { TrackOnMount } from "@/components/analytics/Analytics";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/sections/Faq";
import { ButtonLink } from "@/components/ui/Button";
import { ModuleIcon } from "@/components/ui/ModuleIcon";
import { plain, Rich } from "@/components/ui/Rich";
import { container, Section, SectionHeading } from "@/components/ui/Section";
import { StartFreeLink } from "@/components/ui/StartFreeLink";
import { StepIcon } from "@/components/ui/StepIcon";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import { dirOf, type Locale } from "@/i18n/routing";
import type { ModuleContent } from "@/content/en/modules/types";
import { fill, getContent } from "@/lib/content";
import { siteUrl } from "@/lib/seo";
import { contentVars } from "@/lib/vars";

/*
 * The module page: one template for every module, so visitors learn the
 * layout once. Order: headline, the problem today, how it works, what you
 * see, works together with, questions, call to action, previous/next.
 * A second vertical (e.g. /contracting) reuses it with its own modules.
 */
export async function ModulePageTemplate({
  locale,
  def,
  content: c,
  basePath,
  findModule,
  neighbours,
}: {
  locale: Locale;
  def: ModuleDef;
  content: ModuleContent;
  /** URL prefix of this vertical's module pages, e.g. "/features". */
  basePath: string;
  findModule: (slug: string) => ModuleDef | undefined;
  neighbours: (slug: ModuleSlug) => { prev?: ModuleDef; next?: ModuleDef };
}) {
  const [t, tg, mock] = await Promise.all([getTranslations(), getTranslations("glossary"), getContent(locale, "mockups")]);
  const vars = contentVars(locale);
  const slug = def.slug as ModuleSlug;
  const { prev, next } = neighbours(slug);
  const visuals = moduleVisuals(slug, mock);
  const name = t(`modules.${slug}.name`);
  const months = site.offer.freeMonths;
  const term = (k: string) => tg(`${k}.term`);
  const faq = c.faq.map((f) => ({ q: fill(f.q, vars), a: fill(f.a, vars) }));

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("nav.home"), item: `${siteUrl}/${locale}` },
      { "@type": "ListItem", position: 2, name: t("nav.howItWorks"), item: `${siteUrl}/${locale}${basePath}` },
      { "@type": "ListItem", position: 3, name, item: `${siteUrl}/${locale}${basePath}/${slug}` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumb} />
      <TrackOnMount name="module_view" params={{ module: slug }} />

      {/* 1. Headline */}
      <section aria-labelledby="module-title" className="ledger-paper overflow-hidden border-b border-rule">
        <div className={`${container} grid gap-10 pt-6 pb-12 md:pt-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-16`}>
          <div>
            <nav aria-label={t("nav.breadcrumb")} className="mb-6 text-sm text-ink-muted">
              <ol className="flex flex-wrap items-center gap-x-2">
                <li>
                  <Link href={basePath} className="underline underline-offset-4 hover:text-ink">
                    {t("nav.howItWorks")}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="inline-flex items-center gap-1.5 font-semibold text-ink">
                  <ModuleIcon name={def.icon} className="size-4" />
                  {def.order}. {name}
                </li>
              </ol>
            </nav>
            <h1
              id="module-title"
              className="headline max-w-4xl"
            >
              {c.headline}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-ink-soft sm:text-xl">
              <Rich text={c.subline} />
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {c.heroAction ? (
                <ButtonLink href={c.heroAction.href} size="lg">
                  {c.heroAction.label}
                </ButtonLink>
              ) : (
                <StartFreeLink size="lg" position={`module-${slug}`}>
                  {t("cta.start", { months })}
                </StartFreeLink>
              )}
              <WhatsAppButton size="lg" message={c.whatsapp} position={`module-${slug}`}>
                {t("cta.whatsapp")}
              </WhatsAppButton>
            </div>
          </div>
          {visuals.hero ? (
            <MockFigure caption={t("common.illustration")} label={plain(c.subline, term)} className={slug === "van-sales" ? "mx-auto lg:me-36" : "mx-auto w-full"} dir={dirOf(locale)}>
              {visuals.hero}
            </MockFigure>
          ) : null}
        </div>
      </section>

      {/* 2. The problem today */}
      <Section tone="deep" labelledBy="problem-title">
        <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 id="problem-title" className="text-[1.9rem] font-bold sm:text-[2.4rem]">
            {c.labels.problem}
          </h2>
          <ul className="border-t-2 border-ink">
            {c.problems.map((p) => (
              <li key={p} className="border-b border-rule-strong py-4 text-xl leading-snug font-semibold">
                <Rich text={fill(p, vars)} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3. How it works */}
      <Section labelledBy="how-title">
        <SectionHeading id="how-title" title={c.labels.how} />
        <ol className="relative max-w-3xl">
          <span aria-hidden="true" className="absolute start-[1.625rem] top-6 bottom-6 border-s-[3px] border-dashed border-ink/25" />
          {c.steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 pb-8 last:pb-0">
              <span className="relative grid size-[3.25rem] shrink-0 place-items-center rounded-full border-[3px] border-ink bg-card text-ink">
                <StepIcon name={s.icon} />
                <span className="absolute -end-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-accent text-xs font-bold text-accent-ink tabular-nums">
                  {i + 1}
                </span>
              </span>
              <div className="pt-2">
                <h3 className="text-xl leading-snug font-bold">{s.title}</h3>
                <p className="mt-1 text-lg text-ink-soft">
                  <Rich text={fill(s.text, vars)} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4. What you see */}
      <Section tone="card" labelledBy="see-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:items-center lg:gap-14">
          <div>
            <SectionHeading id="see-title" title={c.whatYouSee.title} intro={c.whatYouSee.intro} className="mb-6" />
            <ul className="border-t-2 border-ink">
              {c.whatYouSee.items.map((item) => (
                <li key={item} className="border-b border-rule-strong py-3 text-lg font-semibold">
                  <Rich text={item} />
                </li>
              ))}
            </ul>
          </div>
          {visuals.screens ? (
            <MockFigure caption={t("common.illustration")} label={c.whatYouSee.items.map((i) => plain(i, term)).join(", ")} dir={dirOf(locale)}>
              {visuals.screens}
            </MockFigure>
          ) : null}
        </div>
      </Section>

      {/* 5. Works together with */}
      <Section labelledBy="together-title">
        <SectionHeading id="together-title" title={c.worksWith.title} />
        <ul className="grid gap-4 md:grid-cols-2">
          {c.worksWith.items.map(({ module, text }) => ({ m: findModule(module)!, text })).map(({ m, text }) => (
            <li key={m.slug}>
              <Link href={`${basePath}/${m.slug}`} className="group flex h-full gap-4 border-2 border-ink bg-card p-5 hover:bg-paper-deep">
                <span className="grid size-12 shrink-0 place-items-center rounded-md bg-paper-deep group-hover:bg-card">
                  <ModuleIcon name={m.icon} className="size-6" />
                </span>
                <span>
                  <span className="block text-lg font-bold underline decoration-accent decoration-2 underline-offset-4">
                    {m.order}. {t(`modules.${m.slug}.name`)}
                  </span>
                  <span className="mt-1 block text-ink-soft">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 6. Questions */}
      <Section tone="deep" labelledBy="faq-title">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <SectionHeading id="faq-title" title={c.labels.questions} />
          <Faq items={faq} plainItems={faq.map((f) => ({ q: plain(f.q, term), a: plain(f.a, term) }))} />
        </div>
      </Section>

      {/* 7. Call to action, then previous and next module */}
      <CtaBand whatsappMessage={c.whatsapp} />
      <nav aria-label={t("nav.howItWorks")} className="border-b border-rule bg-paper">
        <div className={`${container} grid grid-cols-2 gap-4 py-6`}>
          {prev ? (
            <Link href={`${basePath}/${prev.slug}`} className="group min-h-11">
              <span className="block text-sm text-ink-muted">{t("common.previousModule")}</span>
              <span className="font-semibold underline-offset-4 group-hover:underline">
                {prev.order}. {t(`modules.${prev.slug}.name`)}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`${basePath}/${next.slug}`} className="group col-start-2 min-h-11 text-end">
              <span className="block text-sm text-ink-muted">{t("common.nextModule")}</span>
              <span className="font-semibold underline-offset-4 group-hover:underline">
                {next.order}. {t(`modules.${next.slug}.name`)}
              </span>
            </Link>
          ) : null}
        </div>
      </nav>
    </>
  );
}
