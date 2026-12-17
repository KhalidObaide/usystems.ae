import type { Metadata } from "next";
import { modules } from "@/config/modules";
import { CtaBand } from "@/components/sections/CtaBand";
import { FlowDiagram } from "@/components/sections/FlowDiagram";
import { PageHero } from "@/components/sections/PageHero";
import { ModuleIcon } from "@/components/ui/ModuleIcon";
import { Section, SectionHeading } from "@/components/ui/Section";
import type { Locale } from "@/i18n/routing";
import { getContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/who-its-for">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = (await getContent(locale, "infoPages")).whoItsFor;
  return pageMeta(locale, "/who-its-for", { title: c.meta.title, description: c.meta.description });
}

export default async function WhoItsForPage({ params }: PageProps<"/[locale]/who-its-for">) {
  const locale = (await params).locale as Locale;
  const [all, flow] = await Promise.all([getContent(locale, "infoPages"), getContent(locale, "flow")]);
  const c = all.whoItsFor;
  const steps = flow.steps.map((s) => {
    const def = modules.find((m) => m.slug === s.module)!;
    return { name: s.name, text: s.text, href: `/features/${s.module}`, icon: <ModuleIcon name={def.icon} className="size-6" /> };
  });
  return (
    <>
      <PageHero id="who-title" headline={c.headline} intro={c.intro} />
      <Section labelledBy="day-title">
        <SectionHeading id="day-title" title={c.main.title} intro={c.main.text} />
        <FlowDiagram steps={steps} openLabel={flow.open} />
      </Section>
      <Section tone="card" labelledBy="others-title">
        <SectionHeading id="others-title" title={c.others.title} />
        <ul className="grid gap-5 md:grid-cols-2">
          {c.others.items.map((o) => (
            <li key={o.title} className="border-2 border-ink bg-paper p-6">
              <h3 className="text-2xl font-bold">{o.title}</h3>
              <p className="mt-3 text-lg text-ink-soft">{o.same}</p>
              <p className="mt-3 border-t border-dashed border-rule-strong pt-3 text-lg font-semibold">{o.specific}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="deep" labelledBy="notfor-title">
        <div className="max-w-2xl">
          <h2 id="notfor-title" className="text-[1.6rem] font-bold sm:text-[2rem]">
            {c.notFor.title}
          </h2>
          <p className="mt-3 text-xl">{c.notFor.text}</p>
        </div>
      </Section>
      <CtaBand whatsappMessage={c.whatsapp} />
    </>
  );
}
