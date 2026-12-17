import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FormBlock } from "@/components/forms/FormBlock";
import { FormPage } from "@/components/forms/FormPage";
import type { Locale } from "@/i18n/routing";
import { fill, getContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { contentVars } from "@/lib/vars";

export async function generateMetadata({ params }: PageProps<"/[locale]/demo">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "leadPages")).demo;
  return pageMeta(locale, "/demo", { title: c.meta.title, description: c.meta.description });
}

export default async function DemoPage({ params }: PageProps<"/[locale]/demo">) {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "leadPages")).demo;
  const t = await getTranslations("forms");
  const vars = contentVars(locale);
  return (
    <FormPage id="demo-title" headline={c.headline} intro={c.intro} reassure={c.reassure.map((r) => fill(r, vars))}>
      <FormBlock kind="demo" submitLabel={t("submit.demo")} whatsappMessage={c.whatsapp} />
    </FormPage>
  );
}
