import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getModule, neighbours } from "@/config/modules";
import { routing, type Locale } from "@/i18n/routing";
import { fill, getModuleContent, writtenModules } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { contentVars } from "@/lib/vars";
import { ModulePageTemplate } from "@/components/templates/ModulePageTemplate";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => writtenModules.map((slug) => ({ locale, slug })));
}

async function load(params: Promise<{ locale: string; slug: string }>) {
  const { locale, slug } = await params;
  const def = getModule(slug);
  const content = def ? await getModuleContent(locale as Locale, def.slug) : null;
  if (!def || !content) notFound();
  return { locale: locale as Locale, def, content };
}

export async function generateMetadata({ params }: PageProps<"/[locale]/features/[slug]">): Promise<Metadata> {
  const { locale, def, content } = await load(params);
  const vars = contentVars(locale);
  return pageMeta(locale, `/features/${def.slug}`, { title: fill(content.meta.title, vars), description: fill(content.meta.description, vars) });
}

export default async function ModulePage({ params }: PageProps<"/[locale]/features/[slug]">) {
  const { locale, def, content } = await load(params);
  return <ModulePageTemplate locale={locale} def={def} content={content} basePath="/features" findModule={getModule} neighbours={neighbours} />;
}
