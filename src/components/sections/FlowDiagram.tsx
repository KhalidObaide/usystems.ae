"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export type FlowStep = {
  name: string;
  text: string;
  href: string;
  icon: ReactNode;
};

type Props = {
  steps: FlowStep[];
  openLabel: string;
  /** "large" for the /features page. */
  size?: "default" | "large";
};

/**
 * The eight-step business flow drawn as a delivery route. On wide screens the
 * stops sit on one line and a tap opens a stop; when the route first scrolls
 * into view it steps through every stop once. On phones it is a vertical
 * timeline with every step's sentence visible.
 */
export function FlowDiagram({ steps, openLabel, size = "default" }: Props) {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Step through the route once, the first time it is seen.
  useEffect(() => {
    const el = root.current;
    if (!el || touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        let i = 0;
        setActive(0);
        timer = setInterval(() => {
          i += 1;
          if (i >= steps.length) {
            clearInterval(timer);
            setActive(0);
            return;
          }
          setActive(i);
        }, 900);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [steps.length, touched]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  const big = size === "large";
  const current = steps[active];

  return (
    <div ref={root}>
      {/* Wide screens: the route. */}
      <div className="hidden lg:block">
        <ol className="relative grid grid-cols-8">
          <span
            aria-hidden="true"
            className="absolute inset-x-[6.25%] top-7 border-t-[3px] border-dashed border-ink/30"
          />
          <span
            aria-hidden="true"
            className="absolute start-[6.25%] top-7 border-t-[3px] border-accent transition-[width] duration-700 ease-out"
            style={{ width: `${(active / (steps.length - 1)) * 87.5}%` }}
          />
          {steps.map((s, i) => {
            const on = i === active;
            const passed = i <= active;
            return (
              <li key={s.href} className="relative flex justify-center">
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={on}
                  aria-controls="flow-panel"
                  className="group flex w-full flex-col items-center gap-2 rounded-md px-1 pb-1 text-center"
                >
                  <span
                    className={`relative grid size-14 place-items-center rounded-full border-[3px] transition-colors duration-300 ${
                      on
                        ? "border-accent bg-accent text-accent-ink"
                        : passed
                          ? "border-accent bg-card text-ink"
                          : "border-ink/30 bg-card text-ink group-hover:border-ink"
                    }`}
                  >
                    {s.icon}
                    <span className="absolute -end-1 -top-1 grid size-5 place-items-center rounded-full bg-ink text-[0.65rem] font-semibold text-paper tabular-nums">
                      {i + 1}
                    </span>
                  </span>
                  <span className={`text-sm leading-tight font-semibold ${on ? "text-ink" : "text-ink-soft"}`}>{s.name}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <div
          id="flow-panel"
          aria-live="polite"
          className="mt-6 flex items-center justify-between gap-6 rounded-lg border-2 border-ink bg-card px-6 py-5"
        >
          <p className={big ? "text-xl" : "text-lg"}>
            <span className="me-2 font-bold">
              {active + 1}. {current.name}.
            </span>
            {current.text}
          </p>
          <Link
            href={current.href}
            className="shrink-0 font-semibold whitespace-nowrap text-ink underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink"
          >
            {openLabel}
          </Link>
        </div>
      </div>

      {/* Phones and tablets: a vertical timeline. */}
      <ol className="relative space-y-1 lg:hidden">
        <span aria-hidden="true" className="absolute start-[1.375rem] top-4 bottom-4 border-s-[3px] border-dashed border-ink/25" />
        {steps.map((s, i) => (
          <li key={s.href} className="relative">
            <Link href={s.href} className="flex gap-4 rounded-md py-3 pe-2 hover:bg-card">
              <span className="relative grid size-11 shrink-0 place-items-center rounded-full border-[3px] border-ink/80 bg-card text-ink">
                {s.icon}
              </span>
              <span className="pt-1">
                <span className="block text-lg leading-snug font-semibold">
                  <span className="text-ink-muted tabular-nums">{i + 1}.</span> {s.name}
                </span>
                <span className="mt-0.5 block text-ink-soft">{s.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
