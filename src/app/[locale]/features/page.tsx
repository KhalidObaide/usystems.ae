import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { modules } from "@/config/modules";
import { CtaBand } from "@/components/sections/CtaBand";
import { FlowDiagram } from "@/components/sections/FlowDiagram";
import { ModuleIcon } from "@/components/ui/ModuleIcon";
import { Rich } from "@/components/ui/Rich";
import { container, Section, SectionHeading } from "@/components/ui/Section";
import { StepIcon } from "@/components/ui/StepIcon";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { fill, getContent, getModuleContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { contentVars } from "@/lib/vars";

export async function generateMetadata({ params }: PageProps<"/[locale]/features">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = await getContent(locale, "features");
  return pageMeta(locale, "/features", { title: c.meta.title, description: c.meta.description });
}

export default async function FeaturesPage({ params }: PageProps<"/[locale]/features">) {
  const locale = (await params).locale as Locale;
  const [c, flow, t] = await Promise.all([getContent(locale, "features"), getContent(locale, "flow"), getTranslations()]);
  const vars = contentVars(locale);
  const pages = await Promise.all(modules.map((m) => getModuleContent(locale, m.slug)));

  const flowSteps = flow.steps.map((s) => {
    const def = modules.find((m) => m.slug === s.module)!;
    return { name: s.name, text: s.text, href: `/features/${s.module}`, icon: <ModuleIcon name={def.icon} className="size-6" /> };
  });

  return (
    <>
      <section aria-labelledby="features-title" className="ledger-paper border-b border-rule">
        <div className={`${container} pt-8 pb-12 md:pt-14`}>
          <h1 id="features-title" className="headline max-w-4xl">
            {c.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft sm:text-xl">{c.intro}</p>
        </div>
      </section>

      <Section labelledBy="flow-title">
        <SectionHeading id="flow-title" title={c.flowTitle} />
        <FlowDiagram steps={flowSteps} openLabel={flow.open} size="large" />
      </Section>

      <Section tone="card" labelledBy="modules-title">
        <SectionHeading id="modules-title" title={c.modulesTitle} />
        <ol className="space-y-0 border-t-2 border-ink">
          {modules.map((m, i) => {
            const page = pages[i];
            if (!page) return null;
            return (
              <li key={m.slug} className="grid gap-6 border-b border-rule-strong py-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
                <div>
                  <p className="flex items-center gap-2 font-semibold text-ink-muted">
                    <span className="grid size-10 place-items-center rounded-md bg-paper-deep text-ink">
                      <ModuleIcon name={m.icon} className="size-5" />
                    </span>
                    {m.order}. {t(`modules.${m.slug}.name`)}
                  </p>
                  <h2 className="mt-3 text-[1.6rem] font-bold sm:text-[2rem]">{page.headline}</h2>
                  <Link
                    href={`/features/${m.slug}`}
                    className="mt-4 inline-flex min-h-11 items-center font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink"
                  >
                    {c.link}
                  </Link>
                </div>
                <div>
                  <p className="mb-3 font-semibold text-ink-muted">{c.stepsLabel}</p>
                  <ol className="space-y-4">
                    {page.steps.slice(0, 3).map((s, si) => (
                      <li key={s.title} className="flex gap-4">
                        <span className="relative grid size-11 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-card">
                          <StepIcon name={s.icon} className="size-5" />
                          <span className="absolute -end-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-accent text-[0.65rem] font-bold text-accent-ink tabular-nums">
                            {si + 1}
                          </span>
                        </span>
                        <span>
                          <span className="block font-bold">{s.title}</span>
                          <span className="text-ink-soft">
                            <Rich text={fill(s.text, vars)} />
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <CtaBand whatsappMessage={c.whatsapp} />
    </>
  );
}
