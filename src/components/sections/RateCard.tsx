"use client";

import { Check } from "lucide-react";
import { useState, type ReactNode } from "react";

export type RateTier = {
  id: string;
  name: string;
  price: string | null;
  priceNote: string;
  invoices: string;
  limits: string[];
  includesHeading: string;
  items: string[];
  popular: boolean;
  popularLabel: string;
  action: ReactNode;
};

type Props = {
  tiers: RateTier[];
  question: string;
  ranges: { label: string; tier: number }[];
  matchLabel: string;
  /** Tier highlighted before the visitor picks a range. */
  initial: number;
};

/**
 * The plans as one printed rate card. A row of buttons above it asks how
 * many tax invoices the visitor issues and highlights the matching plan.
 * On phones the highlighted plan moves to the top.
 */
export function RateCard({ tiers, question, ranges, matchLabel, initial }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const highlight = picked ?? initial;

  return (
    <div>
      <fieldset className="mb-6">
        <legend className="mb-3 text-lg font-semibold">{question}</legend>
        <div className="flex flex-wrap gap-2">
          {ranges.map((r, i) => {
            const on = picked === i;
            return (
              <button
                key={r.label}
                type="button"
                aria-pressed={on}
                data-track="pricing_tier_select"
                data-position={tiers[r.tier].id}
                onClick={() => setPicked(i)}
                className={`min-h-12 rounded-md border-2 px-4 font-semibold tabular-nums transition-colors ${
                  on ? "border-ink bg-ink text-paper" : "border-ink/30 bg-card text-ink hover:border-ink"
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <ol className="flex flex-col gap-4 lg:grid lg:grid-cols-3 lg:gap-0 lg:border-2 lg:border-ink lg:bg-card">
        {tiers.map((tier, i) => {
          const on = i === highlight;
          const fits = picked !== null && on;
          return (
            <li
              key={tier.id}
              aria-current={fits ? "true" : undefined}
              className={`relative flex flex-col border-2 bg-card p-5 lg:border-0 lg:p-4 xl:p-5 ${on ? "order-first lg:order-none" : ""} ${
                on ? "border-accent lg:z-10 lg:shadow-[inset_0_0_0_3px_var(--accent)]" : "border-ink/80"
              } ${i > 0 ? "lg:border-s lg:border-s-rule-strong" : ""}`}
            >
              {tier.popular ? (
                <span
                  className="absolute end-3 top-3 z-20 rotate-[-6deg] rounded-sm border-[2.5px] border-accent bg-card px-1.5 py-0.5 text-xs font-extrabold tracking-wide text-accent lg:-top-3.5 lg:end-3"
                >
                  {tier.popularLabel}
                </span>
              ) : null}
              <h3 className="text-2xl font-bold">{tier.name}</h3>
              {fits ? <p className="mt-1 text-sm font-semibold text-accent">{matchLabel}</p> : null}
              <p className="mt-3">
                {tier.price ? (
                  <>
                    <span className="block text-[2rem] leading-none font-extrabold tabular-nums">{tier.price}</span>
                    <span className="text-sm text-ink-muted">{tier.priceNote}</span>
                  </>
                ) : (
                  <span className="block text-[1.6rem] leading-tight font-extrabold">{tier.priceNote}</span>
                )}
              </p>
              <p className="mt-3 border-y border-dashed border-rule-strong py-2 font-semibold">{tier.invoices}</p>
              <ul className="mt-2 text-sm text-ink-soft">
                {tier.limits.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-semibold">{tier.includesHeading}</p>
              <ul className="mt-1.5 flex-1 space-y-1.5 text-sm">
                {tier.items.map((item) => (
                  <li key={item} className="flex gap-1.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5">{tier.action}</div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
