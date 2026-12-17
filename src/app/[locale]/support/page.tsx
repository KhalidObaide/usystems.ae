import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/support">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "infoPages")).support;
  return pageMeta(locale, "/support", { title: c.meta.title, description: c.meta.description });
}

export default async function SupportPage({ params }: PageProps<"/[locale]/support">) {
  const locale = (await params).locale as Locale;
  const [all, leads, t] = await Promise.all([getContent(locale, "infoPages"), getContent(locale, "leadPages"), getTranslations()]);
  const c = all.support;
  return (
    <>
      <PageHero id="support-title" headline={c.headline} intro={c.intro}>
        <p className="mt-6 font-semibold">{t("footer.supportLanguages")}</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {site.supportLanguages.map((l) => (
            <li key={l} className="rounded-md border-2 border-ink bg-card px-3 py-1 font-semibold">
              {t(`supportLanguage.${l}`)}
            </li>
          ))}
        </ul>
      </PageHero>
      <Section labelledBy="channels-title">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="channels-title" title={c.channelsTitle} className="mb-6" />
            <ContactBlock copy={leads.contactBlock} whatsappMessage={c.whatsapp} />
          </div>
          <div>
            <SectionHeading title={c.helpTitle} className="mb-6" />
            <ul className="border-t-2 border-ink">
              {c.help.map((h) => (
                <li key={h.title} className="border-b border-rule-strong py-4">
                  <h3 className="text-xl font-bold">{h.title}</h3>
                  <p className="mt-1 text-lg text-ink-soft">{h.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-2 border-ink bg-card p-5">
              <h3 className="text-xl font-bold">{c.visitTitle}</h3>
              <p className="mt-1 text-lg text-ink-soft">{c.visit}</p>
            </div>
          </div>
        </div>
      </Section>
      <CtaBand whatsappMessage={c.whatsapp} />
    </>
  );
}
