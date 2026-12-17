"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";

type Props = {
  openLabel: string;
  closeLabel: string;
  title: ReactNode;
  /** Server-rendered drawer content. */
  children: ReactNode;
};

/** Drawer that slides in from the end side (right in LTR, left in RTL). */
export function MobileMenu({ openLabel, closeLabel, title, children }: Props) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const closeOnLink = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-drawer"
        aria-label={openLabel}
        className="grid size-11 place-items-center rounded-md text-ink hover:bg-paper-deep"
      >
        <Menu className="size-6" aria-hidden="true" />
      </button>
      <div
        className={`fixed inset-0 z-[60] bg-ink/50 transition-opacity duration-200 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={openLabel}
        inert={!open}
        onClick={closeOnLink}
        className={`fixed inset-y-0 end-0 z-[70] flex w-[min(22rem,88vw)] flex-col bg-paper shadow-2xl transition-[transform,opacity,visibility] duration-200 ease-out ${
          // Closed: faded and nudged down, never moved past the screen edge (no sideways scroll).
          open ? "visible translate-x-0 opacity-100" : "invisible translate-y-2 opacity-0"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-rule px-4">
          {title}
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={closeLabel}
            className="grid size-11 place-items-center rounded-md text-ink hover:bg-paper-deep"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">{children}</div>
      </div>
    </>
  );
}
