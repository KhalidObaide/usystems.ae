import type { Metadata } from "next";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "infoPages")).about;
  return pageMeta(locale, "/about", { title: c.meta.title, description: c.meta.description });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = (await params).locale as Locale;
  const [all, leads] = await Promise.all([getContent(locale, "infoPages"), getContent(locale, "leadPages")]);
  const c = all.about;
  return (
    <>
      <PageHero id="about-title" headline={c.headline} />
      <Section labelledBy="about-title">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="space-y-5">
            {c.paragraphs.map((p) => (
              <p key={p} className="max-w-2xl text-xl leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div>
            <SectionHeading title={c.contactTitle} className="mb-6" />
            <ContactBlock copy={leads.contactBlock} whatsappMessage={c.whatsapp} mapLink={leads.contact.mapLink} />
          </div>
        </div>
      </Section>
      <CtaBand whatsappMessage={c.whatsapp} />
    </>
  );
}
