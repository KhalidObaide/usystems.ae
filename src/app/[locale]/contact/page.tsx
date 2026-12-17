import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FormBlock } from "@/components/forms/FormBlock";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { container } from "@/components/ui/Section";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "leadPages")).contact;
  return pageMeta(locale, "/contact", { title: c.meta.title, description: c.meta.description });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = (await params).locale as Locale;
  const all = await getContent(locale, "leadPages");
  const c = all.contact;
  const t = await getTranslations("forms");
  return (
    <section aria-labelledby="contact-title" className="ledger-paper border-b border-rule">
      <div className={`${container} grid gap-10 py-10 md:py-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
        <div>
          <h1 id="contact-title" className="headline">
            {c.headline}
          </h1>
          <p className="mt-4 mb-8 max-w-xl text-lg text-ink-soft">{c.intro}</p>
          <ContactBlock copy={all.contactBlock} whatsappMessage={c.whatsapp} mapLink={c.mapLink} />
        </div>
        <div className="bg-card p-5 shadow-[0_1px_0_var(--rule-strong),0_18px_36px_-24px_rgb(22_32_44/0.5)] sm:p-8">
          <h2 className="mb-6 text-2xl font-bold">{c.formTitle}</h2>
          <FormBlock kind="contact" submitLabel={t("submit.contact")} whatsappMessage={c.whatsapp} />
        </div>
      </div>
    </section>
  );
}
