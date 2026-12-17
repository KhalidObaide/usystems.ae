import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { container } from "@/components/ui/Section";

/** Layout for the trial and demo pages: promise on one side, the form on a paper sheet. */
export function FormPage({ id, headline, intro, reassure, children }: { id: string; headline: string; intro: string; reassure: string[]; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="ledger-paper border-b border-rule">
      <div className={`${container} grid gap-10 py-10 md:py-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
        <div>
          <h1 id={id} className="headline">
            {headline}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-ink-soft">{intro}</p>
          <ul className="mt-8 space-y-3 border-t-2 border-ink pt-5">
            {reassure.map((r) => (
              <li key={r} className="flex items-start gap-3 text-lg font-semibold">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-ok text-white">
                  <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-card p-5 shadow-[0_1px_0_var(--rule-strong),0_18px_36px_-24px_rgb(22_32_44/0.5)] sm:p-8">{children}</div>
      </div>
    </section>
  );
}
