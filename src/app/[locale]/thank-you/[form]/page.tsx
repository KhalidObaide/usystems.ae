import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { TrackSubmit } from "@/components/analytics/TrackSubmit";
import { ThankYouWhatsApp } from "@/components/forms/ThankYouWhatsApp";
import { container } from "@/components/ui/Section";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { fill, getContent } from "@/lib/content";
import { formKinds, type FormKind } from "@/lib/leads/schema";
import { contentVars } from "@/lib/vars";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => formKinds.map((form) => ({ locale, form })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/thank-you/[form]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "leadPages")).thankYou;
  return { title: c.meta.title, description: c.meta.description, robots: { index: false } };
}

export default async function ThankYouPage({ params }: PageProps<"/[locale]/thank-you/[form]">) {
  const { locale, form } = await params;
  if (!formKinds.includes(form as FormKind)) notFound();
  const c = (await getContent(locale as Locale, "leadPages")).thankYou;
  const t = await getTranslations("cta");
  const vars = contentVars(locale as Locale);
  return (
    <section aria-labelledby="thanks-title" className="ledger-paper border-b border-rule">
      <div className={`${container} max-w-3xl py-14 md:py-20`}>
        <TrackSubmit kind={form} />
        <CircleCheck className="size-14 text-ok" strokeWidth={1.75} aria-hidden="true" />
        <h1 id="thanks-title" className="headline mt-4">
          {c.headline[form as FormKind]}
        </h1>
        <p className="mt-5 text-xl font-semibold">{fill(c.next, vars)}</p>
        <p className="mt-8 mb-3 text-ink-soft">{c.whatsappIntro}</p>
        <ThankYouWhatsApp label={t("whatsapp")} withCompany={c.whatsappMessage} withName={c.whatsappMessageNoCompany} anonymous={c.whatsappMessageAnon} />
        <p className="mt-10">
          <Link href="/" className="font-semibold underline decoration-accent decoration-2 underline-offset-4">
            {c.home}
          </Link>
        </p>
      </div>
    </section>
  );
}
