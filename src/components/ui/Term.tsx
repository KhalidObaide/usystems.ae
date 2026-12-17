"use client";

import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * A trade word with its plain meaning. Shows on hover or keyboard focus,
 * and toggles on tap for phones.
 */
export function Term({ children, definition }: { children: ReactNode; definition: string }) {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const id = useId();
  const tip = useRef<HTMLSpanElement>(null);

  // Keep the bubble inside the screen on narrow phones.
  useLayoutEffect(() => {
    if (!open || !tip.current) return;
    const r = tip.current.getBoundingClientRect();
    const pad = 12;
    if (r.right > window.innerWidth - pad) setShift(window.innerWidth - pad - r.right);
    else if (r.left < pad) setShift(pad - r.left);
  }, [open]);

  return (
    <span className="group/term relative inline">
      <button
        type="button"
        aria-describedby={id}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onBlur={() => {
          setOpen(false);
          setShift(0);
        }}
        className="cursor-help rounded-sm text-inherit underline decoration-kraft decoration-dotted decoration-2 underline-offset-4 hover:decoration-ink"
      >
        {children}
      </button>
      <span
        ref={tip}
        id={id}
        role="tooltip"
        style={{ translate: `${shift}px 0` }}
        className={`pointer-events-none absolute start-0 top-full z-30 mt-2 w-max max-w-[min(18rem,80vw)] rounded-md bg-ink px-3 py-2 text-start text-sm leading-snug font-normal text-paper shadow-lg ${
          open ? "block" : "hidden group-hover/term:block"
        }`}
      >
        {definition}
      </span>
    </span>
  );
}
