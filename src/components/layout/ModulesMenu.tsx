"use client";

import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { useDisclosure } from "@/lib/useDisclosure";

export type MenuModule = {
  slug: string;
  name: string;
  short: string;
  icon: ReactNode;
  soon?: string;
};

type Props = {
  label: string;
  menuLabel: string;
  wholeFlowLabel: string;
  modules: MenuModule[];
};

export function ModulesMenu({ label, menuLabel, wholeFlowLabel, modules }: Props) {
  const { open, toggle, close, ref } = useDisclosure<HTMLDivElement>();

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="modules-menu"
        className="flex min-h-11 items-center gap-1 rounded-md px-3 text-[0.95rem] font-medium text-ink hover:bg-paper-deep"
      >
        {label}
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open ? (
        <div
          id="modules-menu"
          className="absolute start-0 top-full z-50 mt-2 w-[min(40rem,calc(100vw-2rem))] rounded-lg border border-rule-strong bg-card p-3 shadow-[0_10px_0_-4px_var(--rule)]"
        >
          <p className="px-3 pt-1 pb-2 text-sm font-semibold text-ink-muted">{menuLabel}</p>
          <ol className="grid gap-1 sm:grid-cols-2">
            {modules.map((m, i) => (
              <li key={m.slug}>
                <Link
                  href={`/features/${m.slug}`}
                  onClick={close}
                  className="group flex gap-3 rounded-md p-3 hover:bg-paper"
                >
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-md border border-rule bg-paper text-ink group-hover:border-ink">
                    {m.icon}
                    <span className="tabular-nums absolute -end-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-ink text-[0.65rem] text-paper">
                      {i + 1}
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink">
                      {m.name}
                      {m.soon ? (
                        <span className="ms-2 rounded-sm bg-warn-soft px-1.5 py-0.5 text-xs font-medium text-warn">{m.soon}</span>
                      ) : null}
                    </span>
                    <span className="block text-sm text-ink-muted">{m.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <Link
            href="/features"
            onClick={close}
            className="mt-2 flex min-h-11 items-center justify-center rounded-md border-t border-dashed border-rule-strong pt-2 text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            {wholeFlowLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
