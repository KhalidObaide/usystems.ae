import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { modules } from "@/config/modules";
import { site } from "@/config/site";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd, softwareLd } from "@/components/seo/JsonLd";
import { EInvoicingNotice } from "@/components/sections/EInvoicingNotice";
import { Faq } from "@/components/sections/Faq";
import { FlowDiagram } from "@/components/sections/FlowDiagram";
import { HeroDesk } from "@/components/sections/HeroDesk";
import { ModuleIndex } from "@/components/sections/ModuleIndex";
import { MovingSteps } from "@/components/sections/MovingSteps";
import { OfferStrip } from "@/components/sections/OfferStrip";
import { PricingPreview } from "@/components/sections/PricingPreview";
import { ProblemSlips } from "@/components/sections/ProblemSlips";
import { SupportBlock } from "@/components/sections/SupportBlock";
import { VideoPlayer } from "@/components/sections/VideoPlayer";
import { ModuleIcon } from "@/components/ui/ModuleIcon";
import { container, Section, SectionHeading } from "@/components/ui/Section";
import { StartFreeLink } from "@/components/ui/StartFreeLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import { dirOf, type Locale } from "@/i18n/routing";
import { fill, getContent } from "@/lib/content";
import { getPricingFaq } from "@/lib/pricingFaq";
import { pageMeta } from "@/lib/seo";
import { contentVars } from "@/lib/vars";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = await getContent(locale, "home");
  return pageMeta(locale, "/", {
    title: c.meta.title,
    description: fill(c.meta.description, contentVars(locale)),
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const [c, flow, mock, faq, t] = await Promise.all([
    getContent(locale, "home"),
    getContent(locale, "flow"),
    getContent(locale, "mockups"),
    getPricingFaq(locale),
    getTranslations(),
  ]);
  const vars = contentVars(locale);
  const months = site.offer.freeMonths;
  const video = site.media.demoVideo[locale];

  const flowSteps = flow.steps.map((s) => {
    const def = modules.find((m) => m.slug === s.module)!;
    return { name: s.name, text: s.text, href: `/features/${s.module}`, icon: <ModuleIcon name={def.icon} className="size-6" /> };
  });
  const faqItems = c.faq.ids.map((id) => faq.find((f) => f.id === id)!).filter(Boolean);

  return (
    <>
      <JsonLd data={softwareLd(locale, fill(c.meta.description, vars))} />
      {/* 2. Hero */}
      <section aria-labelledby="hero-title" className="ledger-paper overflow-hidden border-b border-rule">
        <div className={`${container} grid gap-10 pt-8 pb-12 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-6 lg:pb-16`}>
          <div>
            <h1
              id="hero-title"
              className="headline-lg"
            >
              {c.hero.headline}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-ink-soft sm:text-xl">{fill(c.hero.subline, vars)}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <StartFreeLink size="lg" position="hero">
                {t("cta.start", { months })}
              </StartFreeLink>
              <WhatsAppButton size="lg" message={c.whatsapp} position="hero">
                {t("cta.whatsapp")}
              </WhatsAppButton>
            </div>
            {/* 3. Offer strip */}
            <OfferStrip wide={false} className="mt-7 max-w-xl" />
          </div>
          <HeroDesk data={mock} caption={t("common.illustration")} label={fill(c.hero.visualLabel, vars)} dir={dirOf(locale)} />
        </div>
      </section>

      {/* The launch video: what it fixes, right under the hero (per language, from config). */}
      {video ? (
        <Section labelledBy="video-title" className="!pt-10 md:!pt-14">
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-12">
            <div>
              <h2 id="video-title" className="text-[1.9rem] font-bold sm:text-[2.4rem]">
                {fill(c.video.title, { seconds: video.seconds })}
              </h2>
              <p className="mt-3 text-lg text-ink-soft">{c.video.intro}</p>
            </div>
            <figure>
              <VideoPlayer src={video.src} poster={video.poster} playLabel={c.video.play} title={fill(c.video.title, { seconds: video.seconds })} />
              <figcaption className="mt-3 text-sm text-ink-muted">{c.video.caption}</figcaption>
            </figure>
          </div>
        </Section>
      ) : null}

      {/* 4. Sound familiar? */}
      <Section tone="deep" labelledBy="problems-title">
        <SectionHeading id="problems-title" title={c.problems.title} />
        <ProblemSlips items={c.problems.items} fixLabel={c.problems.fixLabel} />
      </Section>

      {/* 5. How your business runs */}
      <Section labelledBy="flow-title">
        <SectionHeading id="flow-title" title={c.flow.title} intro={c.flow.intro} />
        <FlowDiagram steps={flowSteps} openLabel={flow.open} />
      </Section>

      {/* 6. Module grid */}
      <Section tone="card" labelledBy="modules-title">
        <SectionHeading id="modules-title" title={c.modules.title} intro={c.modules.intro} />
        <ModuleIndex />
      </Section>

      {/* 7. E-invoicing */}
      <Section tone="deep" labelledBy="einvoicing-title">
        <EInvoicingNotice copy={c.eInvoicing} />
      </Section>

      {/* 8. Moving is easy */}
      <Section labelledBy="moving-title">
        <SectionHeading id="moving-title" title={c.moving.title} intro={c.moving.intro} />
        <MovingSteps steps={c.moving.steps.map((s) => ({ title: s.title, text: fill(s.text, vars) }))} />
        <Link
          href="/switch"
          className="mt-8 inline-flex min-h-11 items-center font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink"
        >
          {c.moving.link}
        </Link>
      </Section>

      {/* 9. Pricing preview */}
      <Section tone="card" labelledBy="pricing-title">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionHeading id="pricing-title" title={c.pricing.title} intro={fill(c.pricing.intro, vars)} className="lg:mb-0" />
          <PricingPreview seeAll={c.pricing.seeAll} />
        </div>
      </Section>

      {/* 10. Support */}
      <Section labelledBy="support-title">
        <SupportBlock copy={c.support} whatsappMessage={c.whatsapp} />
      </Section>

      {/* 11. Questions */}
      <Section tone="deep" labelledBy="faq-title">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <SectionHeading id="faq-title" title={c.faq.title} className="mb-4" />
            <Link href="/pricing" className="font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink">
              {c.faq.more}
            </Link>
          </div>
          <Faq items={faqItems} />
        </div>
      </Section>

      {/* 12. Closing call to action */}
      <CtaBand whatsappMessage={c.whatsapp} />
    </>
  );
}
