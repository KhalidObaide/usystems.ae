import { getLocale } from "next-intl/server";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Rich } from "@/components/ui/Rich";
import { fill } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { contentVars } from "@/lib/vars";

type Copy = {
  title: string;
  facts: { label: string; text: string }[];
  cta: string;
  guide: string;
  disclaimer: string;
  sources: string;
  lastChecked: string;
  notChecked: string;
  calendarCaption: string;
};

/**
 * E-invoicing in three facts, beside a tear-off calendar page showing the
 * deadline to appoint a provider. Dates and amounts come from config.
 */
export async function EInvoicingNotice({ copy }: { copy: Copy }) {
  const locale = (await getLocale()) as Locale;
  const vars = contentVars(locale);
  const e = site.eInvoicing;
  const deadline = new Date(`${e.appointProviderBy}T12:00:00Z`);
  const monthYear = new Intl.DateTimeFormat(`${locale === "en" ? "en-GB" : locale}-u-nu-latn`, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(deadline);
  const day = deadline.getUTCDate();

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_17rem] lg:gap-16">
      <div>
        <h2 id="einvoicing-title" className="max-w-2xl text-[1.9rem] font-bold sm:text-[2.4rem]">
          {copy.title}
        </h2>
        <dl className="mt-8 border-t-2 border-ink">
          {copy.facts.map((f) => (
            <div key={f.label} className="grid gap-1 border-b border-rule-strong py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="font-semibold text-ink-muted">{f.label}</dt>
              <dd className="text-lg">
                <Rich text={fill(f.text, vars)} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <ButtonLink href="/e-invoicing/readiness-check" size="lg">
            {copy.cta}
          </ButtonLink>
          <Link href="/e-invoicing" className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-accent">
            {copy.guide}
          </Link>
        </div>
        <p className="mt-6 text-sm text-ink-muted">
          {copy.disclaimer}{" "}
          <a href={e.sources.mof} target="_blank" rel="noopener" className="underline underline-offset-2">
            {copy.sources}
          </a>{" "}
          {e.lastChecked ? fill(copy.lastChecked, { date: formatDate(e.lastChecked, locale) }) : copy.notChecked}
        </p>
      </div>

      <figure className="mx-auto w-56 lg:mt-2 lg:w-full" aria-hidden="true">
        <div className="overflow-hidden rounded-md bg-card shadow-[0_2px_0_var(--rule-strong),0_18px_30px_-18px_rgb(22_32_44/0.55)]">
          <div className="flex justify-center gap-10 bg-accent pt-2 pb-1">
            {[0, 1].map((r) => (
              <span key={r} className="h-3 w-1.5 rounded-full bg-ink/70" />
            ))}
          </div>
          <p className="bg-accent pb-2 text-center text-lg font-semibold text-accent-ink">{monthYear}</p>
          <p className="py-2 text-center font-display text-[7rem] leading-none font-extrabold tracking-tight text-ink tabular-nums [font-stretch:75%]">
            {day}
          </p>
          <p className="border-t border-dashed border-rule-strong px-4 py-3 text-center text-sm font-semibold text-ink-soft">
            {copy.calendarCaption}
          </p>
        </div>
      </figure>
    </div>
  );
}
