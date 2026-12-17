import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { container } from "@/components/ui/Section";
import { routing, type Locale } from "@/i18n/routing";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

/** When the legal texts were last changed. Update with every edit. */
const LAST_UPDATED = "2026-12-06";

type Doc = { default: ComponentType; meta: { title: string; description: string; reviewed: boolean } };

// MDX modules also export `meta`; the generic *.mdx type does not know that.
const mdx = (load: () => Promise<unknown>) => load as () => Promise<Doc>;

const docs: Record<string, Record<Locale, () => Promise<Doc>>> = {
  privacy: { en: mdx(() => import("@/content/en/legal/privacy.mdx")), ar: mdx(() => import("@/content/ar/legal/privacy.mdx")) },
  terms: { en: mdx(() => import("@/content/en/legal/terms.mdx")), ar: mdx(() => import("@/content/ar/legal/terms.mdx")) },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => Object.keys(docs).map((doc) => ({ locale, doc })));
}

async function load(params: Promise<{ locale: string; doc: string }>) {
  const { locale, doc } = await params;
  const loader = docs[doc]?.[locale as Locale];
  if (!loader) notFound();
  return { locale: locale as Locale, doc, mod: await loader() };
}

export async function generateMetadata({ params }: PageProps<"/[locale]/legal/[doc]">): Promise<Metadata> {
  const { locale, doc, mod } = await load(params);
  return pageMeta(locale, `/legal/${doc}`, { title: mod.meta.title, description: mod.meta.description });
}

export default async function LegalPage({ params }: PageProps<"/[locale]/legal/[doc]">) {
  const { locale, mod } = await load(params);
  const t = await getTranslations("legal");
  const Body = mod.default;
  return (
    <article className={`${container} py-12 md:py-16`}>
      <p className="mb-4 inline-block -rotate-1 rounded-sm border-2 border-warn px-2 py-0.5 font-semibold text-warn">{t("draft")}</p>
      <h1 className="headline">{mod.meta.title}</h1>
      <p className="mt-3 text-ink-muted">{t("updated", { date: formatDate(LAST_UPDATED, locale) })}</p>
      <div className="mt-6">
        <Body />
      </div>
    </article>
  );
}
