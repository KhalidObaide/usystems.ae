import type { Metadata } from "next";
import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { CtaBand } from "@/components/sections/CtaBand";
import { MovingSteps } from "@/components/sections/MovingSteps";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import type { Locale } from "@/i18n/routing";
import { fill, getContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { contentVars } from "@/lib/vars";

export async function generateMetadata({ params }: PageProps<"/[locale]/switch">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "infoPages")).switch;
  return pageMeta(locale, "/switch", { title: c.meta.title, description: fill(c.meta.description, contentVars(locale)) });
}

export default async function SwitchPage({ params }: PageProps<"/[locale]/switch">) {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "infoPages")).switch;
  const t = await getTranslations();
  const vars = contentVars(locale);
  return (
    <>
      <PageHero id="switch-title" headline={c.headline} intro={c.intro}>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/demo" size="lg">
            {c.cta}
          </ButtonLink>
          <WhatsAppButton size="lg" message={c.whatsapp} position="switch-hero">
            {t("cta.whatsapp")}
          </WhatsAppButton>
        </div>
      </PageHero>
      <Section labelledBy="what-title">
        <SectionHeading id="what-title" title={c.whatTitle} />
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.what.map((w) => (
            <li key={w} className="flex gap-2 border-t border-rule-strong pt-3 text-lg font-medium">
              <Check className="mt-1 size-5 shrink-0 text-ok" aria-hidden="true" />
              {w}
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="card" labelledBy="steps-title">
        <SectionHeading id="steps-title" title={c.stepsTitle} />
        <MovingSteps steps={c.steps} />
      </Section>
      <Section labelledBy="time-title">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 id="time-title" className="text-[1.6rem] font-bold sm:text-[2rem]">
              {c.timeTitle}
            </h2>
            <p className="mt-3 text-xl">{fill(c.time, vars)}</p>
          </div>
          <div>
            <h2 className="text-[1.6rem] font-bold sm:text-[2rem]">{c.accountantTitle}</h2>
            <p className="mt-3 text-lg text-ink-soft">{c.accountant}</p>
          </div>
        </div>
      </Section>
      <CtaBand whatsappMessage={c.whatsapp} />
    </>
  );
}
