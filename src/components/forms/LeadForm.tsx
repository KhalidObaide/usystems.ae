"use client";

import { useTranslations } from "next-intl";
import Script from "next/script";
import { useActionState, useRef, useState, type FormEvent } from "react";
import { submitLead, type LeadState } from "@/app/actions/lead";
import { emirates, invoiceRanges, site } from "@/config/site";
import { Link, useLocale, usePathname } from "@/i18n/navigation";
import { validate, type FieldErrors, type FormKind } from "@/lib/leads/schema";

type Field =
  | { name: string; type: "text" | "tel" | "email" | "date"; required?: boolean; autoComplete?: string; hint?: boolean }
  | { name: string; type: "textarea"; required?: boolean }
  | { name: string; type: "select" | "radio"; required?: boolean; options: readonly string[]; optionsKey: string };

const languageOptions = site.supportLanguages;

const fields: Record<FormKind, Field[]> = {
  trial: [
    { name: "name", type: "text", required: true, autoComplete: "name" },
    { name: "company", type: "text", required: true, autoComplete: "organization" },
    { name: "mobile", type: "tel", required: true, autoComplete: "tel", hint: true },
    { name: "email", type: "email", autoComplete: "email" },
    { name: "emirate", type: "select", options: emirates, optionsKey: "options.emirate" },
    { name: "invoices", type: "select", options: invoiceRanges, optionsKey: "options.invoices" },
    { name: "system", type: "select", options: ["tally", "excel", "other", "none"], optionsKey: "options.system" },
    { name: "language", type: "select", required: true, options: languageOptions, optionsKey: "language" },
  ],
  demo: [
    { name: "name", type: "text", required: true, autoComplete: "name" },
    { name: "company", type: "text", required: true, autoComplete: "organization" },
    { name: "mobile", type: "tel", required: true, autoComplete: "tel", hint: true },
    { name: "day", type: "date" },
    { name: "time", type: "select", options: ["morning", "afternoon", "evening"], optionsKey: "options.time" },
    { name: "language", type: "select", required: true, options: languageOptions, optionsKey: "language" },
    { name: "mode", type: "radio", required: true, options: ["inPerson", "online"], optionsKey: "options.mode" },
  ],
  contact: [
    { name: "name", type: "text", required: true, autoComplete: "name" },
    { name: "contact", type: "text", required: true, autoComplete: "tel" },
    { name: "message", type: "textarea", required: true },
  ],
  readiness: [
    { name: "name", type: "text", required: true, autoComplete: "name" },
    { name: "company", type: "text", autoComplete: "organization" },
    { name: "mobile", type: "tel", required: true, autoComplete: "tel", hint: true },
  ],
};

const inputClass =
  "block min-h-12 w-full rounded-md border-2 border-ink/25 bg-card px-3.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none aria-[invalid=true]:border-bad";

const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "ref"] as const;

type Props = {
  kind: FormKind;
  /** Extra data sent with the form (the readiness answers). */
  extra?: Record<string, string>;
  turnstileSiteKey?: string;
  /** Translated names of the support languages, keyed by code. */
  languageNames: Record<string, string>;
  submitLabel: string;
};

export function LeadForm({ kind, extra, turnstileSiteKey, languageNames, submitLabel }: Props) {
  const t = useTranslations("forms");
  const locale = useLocale();
  const pathname = usePathname();
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLead, {});
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const errors = { ...state.errors, ...clientErrors };

  // Check in the browser first, with the same rules the server uses.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const result = validate(kind, data);
    if (!result.ok) {
      e.preventDefault();
      setClientErrors(result.errors);
      const first = Object.keys(result.errors)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setClientErrors({});
    try {
      sessionStorage.setItem("lead-submitted", kind);
    } catch {}
    // Keep name and company for the thank-you page's WhatsApp message (never in the URL).
    try {
      sessionStorage.setItem("lead-who", JSON.stringify({ name: data.name ?? "", company: data.company ?? "" }));
    } catch {}
    // The readiness check keeps its answers in the session; send them with the form.
    if (kind === "readiness") {
      try {
        const input = e.currentTarget.querySelector<HTMLInputElement>('input[name="answers"]');
        if (input) input.value = sessionStorage.getItem("readiness-answers") ?? "";
      } catch {}
    }
    // Attach the campaign tags kept from the landing URL.
    try {
      const campaign = JSON.parse(sessionStorage.getItem("campaign") ?? "{}") as Record<string, string>;
      for (const k of CAMPAIGN_KEYS) {
        const input = e.currentTarget.querySelector<HTMLInputElement>(`input[name="_${k}"]`);
        if (input && campaign[k]) input.value = campaign[k];
      }
    } catch {}
  };

  const label = (f: Field) => t(`labels.${f.name === "contact" ? "contact" : f.name}`);
  const describe = (name: string, hint?: boolean) =>
    [errors[name] ? `${kind}-${name}-error` : null, hint ? `${kind}-${name}-hint` : null].filter(Boolean).join(" ") || undefined;
  const optionLabel = (f: Extract<Field, { options: readonly string[] }>, o: string) =>
    f.optionsKey === "language" ? languageNames[o] ?? o : t(`${f.optionsKey}.${o}`);

  return (
    <form ref={formRef} action={action} onSubmit={onSubmit} noValidate data-form={kind} className="space-y-5">
      <input type="hidden" name="_kind" value={kind} />
      <input type="hidden" name="_locale" value={locale} />
      <input type="hidden" name="_page" value={pathname} />
      {CAMPAIGN_KEYS.map((k) => (
        <input key={k} type="hidden" name={`_${k}`} defaultValue="" />
      ))}
      {extra ? Object.entries(extra).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />) : null}
      {kind === "readiness" ? <input type="hidden" name="answers" defaultValue="" /> : null}
      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden="true" className="absolute -start-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      {fields[kind].map((f) => {
        const id = `${kind}-${f.name}`;
        const err = errors[f.name];
        const head = (
          <span className="mb-1.5 flex items-baseline justify-between gap-3 font-semibold">
            <span>{label(f)}</span>
            <span className="text-sm font-normal text-ink-muted">{f.required ? t("required") : t("optional")}</span>
          </span>
        );
        const error = err ? (
          <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-bad">
            {t(`errors.${err}`)}
          </p>
        ) : null;

        if (f.type === "radio") {
          return (
            <fieldset key={f.name} aria-describedby={describe(f.name)}>
              <legend className="w-full">{head}</legend>
              <div role="radiogroup" aria-invalid={Boolean(err)} className="grid gap-2 sm:grid-cols-2">
                {f.options.map((o) => (
                  <label
                    key={o}
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border-2 border-ink/25 bg-card px-3.5 has-[:checked]:border-ink has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-focus"
                  >
                    <input type="radio" name={f.name} value={o} className="size-5 accent-[var(--ink)]" />
                    {optionLabel(f, o)}
                  </label>
                ))}
              </div>
              {error}
            </fieldset>
          );
        }

        return (
          <div key={f.name}>
            <label htmlFor={id} className="block">
              {head}
            </label>
            {f.type === "select" ? (
              <select id={id} name={f.name} defaultValue="" aria-invalid={Boolean(err)} aria-describedby={describe(f.name)} className={`${inputClass} pe-8`}>
                <option value="">{t("placeholders.choose")}</option>
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {optionLabel(f, o)}
                  </option>
                ))}
              </select>
            ) : f.type === "textarea" ? (
              <textarea id={id} name={f.name} rows={5} aria-invalid={Boolean(err)} aria-describedby={describe(f.name)} className={`${inputClass} py-3`} />
            ) : (
              <input
                id={id}
                name={f.name}
                type={f.type}
                inputMode={f.type === "tel" ? "tel" : undefined}
                dir={f.type === "tel" || f.type === "email" ? "ltr" : undefined}
                autoComplete={"autoComplete" in f ? f.autoComplete : undefined}
                placeholder={f.type === "tel" ? t("placeholders.mobile") : undefined}
                aria-invalid={Boolean(err)}
                aria-describedby={describe(f.name, "hint" in f && f.hint)}
                className={`${inputClass} ${f.type === "tel" || f.type === "email" ? "text-start rtl:text-end" : ""}`}
              />
            )}
            {"hint" in f && f.hint ? (
              <p id={`${id}-hint`} className="mt-1.5 text-sm text-ink-muted">
                {t("labels.mobileHint")}
              </p>
            ) : null}
            {error}
          </div>
        );
      })}

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 size-5 shrink-0 accent-[var(--ink)]"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${kind}-consent-error` : undefined}
          />
          <span className="text-ink-soft">
            {t.rich("labels.consent", {
              link: (chunks) => (
                <Link href="/legal/privacy" className="font-semibold text-ink underline underline-offset-2">
                  {chunks}
                </Link>
              ),
            })}
          </span>
        </label>
        {errors.consent ? (
          <p id={`${kind}-consent-error`} className="mt-1.5 text-sm font-semibold text-bad">
            {t("errors.consent")}
          </p>
        ) : null}
      </div>

      {turnstileSiteKey ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-language={locale} />
        </>
      ) : null}

      {state.formError ? (
        <p role="alert" className="rounded-md bg-bad-soft px-4 py-3 font-semibold text-bad">
          {t(`errors.${state.formError}`)}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-14 w-full items-center justify-center rounded-md bg-accent px-6 text-lg font-semibold text-accent-ink shadow-[0_2px_0_0_var(--accent-hover)] hover:bg-accent-hover disabled:opacity-70 sm:w-auto"
      >
        {pending ? t("sending") : submitLabel}
      </button>
    </form>
  );
}
