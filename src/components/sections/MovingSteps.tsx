import { Rich } from "@/components/ui/Rich";

/** Three numbered steps on one line, joined like a route. */
export function MovingSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-4 md:block">
          {i < steps.length - 1 ? (
            <span aria-hidden="true" className="absolute start-14 end-0 top-6 hidden border-t-[3px] border-dashed border-ink/25 md:block" />
          ) : null}
          <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-ink font-display text-2xl font-bold text-paper tabular-nums">
            {i + 1}
          </span>
          <div className="md:mt-4">
            <h3 className="text-xl leading-snug font-bold">{s.title}</h3>
            <p className="mt-1 text-ink-soft">
              <Rich text={s.text} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
