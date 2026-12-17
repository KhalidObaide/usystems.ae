import type { ReactNode } from "react";
import { container } from "@/components/ui/Section";

/** The top of a plain content page: headline and one short paragraph on ledger paper. */
export function PageHero({ id, headline, intro, children }: { id: string; headline: string; intro?: string; children?: ReactNode }) {
  return (
    <section aria-labelledby={id} className="ledger-paper border-b border-rule">
      <div className={`${container} pt-8 pb-12 md:pt-14`}>
        <h1 id={id} className="headline max-w-4xl">
          {headline}
        </h1>
        {intro ? <p className="mt-4 max-w-2xl text-lg text-ink-soft sm:text-xl">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
