import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { FormBlock } from "@/components/forms/FormBlock";
import { FormPage } from "@/components/forms/FormPage";
import type { Locale } from "@/i18n/routing";
import { fill, getContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { contentVars } from "@/lib/vars";

export async function generateMetadata({ params }: PageProps<"/[locale]/start">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "leadPages")).start;
  const vars = contentVars(locale);
  return pageMeta(locale, "/start", { title: fill(c.meta.title, vars), description: fill(c.meta.description, vars) });
}

export default async function StartPage({ params }: PageProps<"/[locale]/start">) {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "leadPages")).start;
  const t = await getTranslations("forms");
  const vars = contentVars(locale);
  return (
    <FormPage id="start-title" headline={fill(c.headline, vars)} intro={c.intro} reassure={c.reassure.map((r) => fill(r, vars))}>
      <FormBlock kind="trial" submitLabel={t("submit.trial", { months: site.offer.freeMonths })} whatsappMessage={c.whatsapp} />
    </FormPage>
  );
}
