import type { Metadata } from "next";
import { site } from "@/config/site";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { DaysUntil } from "@/components/ui/DaysUntil";
import { Rich } from "@/components/ui/Rich";
import { container } from "@/components/ui/Section";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { fill, getContent } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { contentVars } from "@/lib/vars";

export async function generateMetadata({ params }: PageProps<"/[locale]/e-invoicing">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const c = await getContent(locale, "eInvoicingGuide");
  const vars = contentVars(locale);
  return pageMeta(locale, "/e-invoicing", { title: c.meta.title, description: fill(c.meta.description, vars) });
}

export default async function EInvoicingGuidePage({ params }: PageProps<"/[locale]/e-invoicing">) {
  const locale = (await params).locale as Locale;
  const c = await getContent(locale, "eInvoicingGuide");
  const vars = contentVars(locale);
  const f = (s: string) => fill(s, vars);
  const e = site.eInvoicing;
  const s = c.sections;
  const toc = [
    ["what", s.what.title],
    ["who", s.who.title],
    ["dates", s.dates.title],
    ["asp", s.asp.title],
    ["fines", s.fines.title],
    ["daily", s.daily.title],
    ["steps", s.steps.title],
    ["ours", s.ours.title],
  ] as const;
  const h2 = "scroll-mt-24 text-[1.6rem] font-bold sm:text-[2rem]";
  const para = "mt-3 max-w-2xl text-lg text-ink-soft";

  return (
    <>
      <section aria-labelledby="guide-title" className="ledger-paper border-b border-rule">
        <div className={`${container} pt-8 pb-12 md:pt-14`}>
          <h1 id="guide-title" className="headline max-w-4xl">
            {c.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft sm:text-xl">{c.intro}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <ButtonLink href="/e-invoicing/readiness-check" size="lg">
              {c.check.cta}
            </ButtonLink>
            <p className="text-sm text-ink-muted">{c.disclaimer}</p>
          </div>
        </div>
      </section>

      <div className={`${container} grid gap-10 py-12 md:py-16 lg:grid-cols-[15rem_1fr] lg:gap-16`}>
        <nav aria-labelledby="toc-title" className="lg:sticky lg:top-24 lg:self-start">
          <p id="toc-title" className="mb-2 font-semibold text-ink-muted">
            {c.toc}
          </p>
          <ol className="border-s-2 border-rule-strong">
            {toc.map(([id, title], i) => (
              <li key={id}>
                <a href={`#${id}`} className="flex min-h-10 items-center gap-2 ps-3 text-ink-soft hover:text-ink hover:underline">
                  <span className="text-sm text-ink-muted tabular-nums">{i + 1}</span>
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="space-y-14">
          <section id="what" aria-labelledby="what-h" className="scroll-mt-24">
            <h2 id="what-h" className={h2}>
              {s.what.title}
            </h2>
            {s.what.body.map((p) => (
              <p key={p} className={para}>
                <Rich text={f(p)} />
              </p>
            ))}
          </section>

          <section id="who" aria-labelledby="who-h" className="scroll-mt-24">
            <h2 id="who-h" className={h2}>
              {s.who.title}
            </h2>
            {s.who.body.map((p) => (
              <p key={p} className={para}>
                {f(p)}
              </p>
            ))}
          </section>

          <section id="dates" aria-labelledby="dates-h" className="scroll-mt-24">
            <h2 id="dates-h" className={h2}>
              {s.dates.title}
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { ...s.dates.appoint, iso: e.appointProviderBy },
                { ...s.dates.issue, iso: e.issueFrom },
              ].map((d, i) => (
                <li key={d.iso} className="flex gap-4 border-2 border-ink bg-card p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent font-bold text-accent-ink tabular-nums">{i + 1}</span>
                  <span>
                    <span className="block text-2xl font-bold">{formatDate(d.iso, locale)}</span>
                    <span className="mt-1 block text-lg">{d.label}</span>
                    <span className="mt-1 block text-sm text-ink-muted">
                      <DaysUntil iso={d.iso} template={s.dates.daysLeft} />
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section id="asp" aria-labelledby="asp-h" className="scroll-mt-24">
            <h2 id="asp-h" className={h2}>
              {s.asp.title}
            </h2>
            {s.asp.body.map((p) => (
              <p key={p} className={para}>
                <Rich text={f(p)} />
              </p>
            ))}
          </section>

          <section id="fines" aria-labelledby="fines-h" className="scroll-mt-24">
            <h2 id="fines-h" className={h2}>
              {s.fines.title}
            </h2>
            <ul className="mt-5 max-w-2xl border-t-2 border-ink">
              {s.fines.items.map((p) => (
                <li key={p} className="border-b border-rule-strong py-4 text-lg font-semibold">
                  {f(p)}
                </li>
              ))}
            </ul>
          </section>

          <section id="daily" aria-labelledby="daily-h" className="scroll-mt-24">
            <h2 id="daily-h" className={h2}>
              {s.daily.title}
            </h2>
            {s.daily.body.map((p) => (
              <p key={p} className={para}>
                {f(p)}
              </p>
            ))}
          </section>

          <section id="steps" aria-labelledby="steps-h" className="scroll-mt-24">
            <h2 id="steps-h" className={h2}>
              {s.steps.title}
            </h2>
            <ol className="mt-6 max-w-2xl space-y-5">
              {s.steps.items.map((st, i) => (
                <li key={st.title} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-bold text-paper tabular-nums">{i + 1}</span>
                  <span>
                    <span className="block text-lg font-bold">{f(st.title)}</span>
                    <span className="text-ink-soft">
                      <Rich text={f(st.text)} />
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section id="ours" aria-labelledby="ours-h" className="scroll-mt-24">
            <h2 id="ours-h" className={h2}>
              {s.ours.title}
            </h2>
            <p className={para}>{s.ours.body}</p>
            <Link
              href="/features/e-invoicing"
              className="mt-4 inline-flex min-h-11 items-center font-semibold underline decoration-accent decoration-2 underline-offset-4"
            >
              {s.ours.link}
            </Link>
          </section>

          <section aria-labelledby="check-h" className="border-2 border-ink bg-paper-deep p-6 sm:p-8">
            <h2 id="check-h" className="text-[1.6rem] font-bold sm:text-[2rem]">
              {c.check.title}
            </h2>
            <p className="mt-2 text-lg text-ink-soft">{c.check.text}</p>
            <ButtonLink href="/e-invoicing/readiness-check" size="lg" className="mt-5">
              {c.check.cta}
            </ButtonLink>
          </section>

          <p className="text-sm text-ink-muted">
            {c.disclaimer}{" "}
            <a href={e.sources.mof} target="_blank" rel="noopener" className="underline underline-offset-2">
              {c.sourceLabel}
            </a>
            {", "}
            <a href={e.sources.fta} target="_blank" rel="noopener" className="underline underline-offset-2">
              {c.ftaLabel}
            </a>
            {". "}
            {e.lastChecked ? fill(c.lastChecked, { date: formatDate(e.lastChecked, locale) }) : c.notChecked}
          </p>
        </article>
      </div>

      <CtaBand whatsappMessage={c.whatsapp} />
    </>
  );
}
