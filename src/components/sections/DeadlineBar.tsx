"use client";

import { X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { daysUntil } from "@/lib/format";
import { plural } from "@/lib/plural";

const STORAGE_KEY = "deadline-bar-dismissed";

type Phase = "appoint" | "starts" | "hidden";

function phaseAt(now: Date): Phase {
  if (daysUntil(site.eInvoicing.appointProviderBy, now) > 0) return "appoint";
  if (daysUntil(site.eInvoicing.issueFrom, now) > 0) return "starts";
  return "hidden";
}

const subscribeNothing = () => () => {};

/** The visitor's clock, read once in the browser; `null` while prerendering. */
let clientNow: Date | null = null;
const getClientNow = () => (clientNow ??= new Date());

function readDismissed(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Counts up to `target` once, unless the visitor prefers reduced motion. */
function useCountUp(target: number) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now();
    const from = Math.max(0, target - 40);
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 700);
      setValue(Math.round(from + (target - from) * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}

/**
 * Site-wide, dismissible e-invoicing deadline bar. Before the appoint date it
 * counts down to it; between the two dates it announces the start date;
 * after the start date it disappears. Dates come from config.
 */
type Copy = {
  /** Message for each phase with the date already filled in. */
  appoint: string;
  starts: string;
  /** ICU plural message, e.g. "{count, plural, one {# day left} other {# days left}}". */
  daysLeft: string;
  check: string;
  dismiss: string;
};

export function DeadlineBar({ copy, locale }: { copy: Copy; locale: string }) {
  const now = useSyncExternalStore(subscribeNothing, getClientNow, () => null);
  const storedDismissal = useSyncExternalStore(subscribeNothing, readDismissed, () => null);
  const [closedNow, setClosedNow] = useState(false);

  // Server render uses the build time; the browser corrects it on load.
  const phase = phaseAt(now ?? new Date());
  const date = phase === "appoint" ? site.eInvoicing.appointProviderBy : site.eInvoicing.issueFrom;
  const days = Math.max(0, daysUntil(date, now ?? new Date()));
  const shown = useCountUp(days);

  if (phase === "hidden" || closedNow || storedDismissal === phase) return null;

  const dismiss = () => {
    setClosedNow(true);
    try {
      localStorage.setItem(STORAGE_KEY, phase);
    } catch {}
  };

  return (
    <div data-deadline-bar className="bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 sm:px-6">
        <p className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-snug">
          <span>{copy[phase]}</span>
          <span className="rounded-sm bg-kraft px-1.5 py-0.5 text-xs font-semibold whitespace-nowrap text-ink tabular-nums">
            {plural(copy.daysLeft, now ? shown : days, locale)}
          </span>
          <Link
            href="/e-invoicing/readiness-check"
            className="inline-flex min-h-8 items-center gap-1 font-semibold whitespace-nowrap text-paper underline decoration-kraft decoration-2 underline-offset-4 hover:decoration-paper"
          >
            {copy.check}
          </Link>
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label={copy.dismiss}
          className="grid size-11 shrink-0 place-items-center rounded-md text-paper/80 hover:bg-white/10 hover:text-paper"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/** Inline script: hide the bar before first paint if it was dismissed in this phase. */
export const deadlineBarScript = `try{var d=localStorage.getItem("${STORAGE_KEY}");if(d){var n=Date.now(),a=Date.parse("${site.eInvoicing.appointProviderBy}T00:00:00+04:00"),p=n<a?"appoint":"starts";if(d===p)document.documentElement.setAttribute("data-deadline-dismissed","")}}catch(e){}`;
