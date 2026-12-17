import type { ReactNode } from "react";

/**
 * Wraps a coded interface illustration. Always captioned "Illustration".
 * English mock-ups are never mirrored, so they are fixed to LTR.
 */
export function MockFigure({
  caption,
  label,
  children,
  className = "",
  dir = "ltr",
}: {
  caption: string;
  /** What the picture shows, for screen readers, in the page language. */
  label: string;
  children: ReactNode;
  className?: string;
  dir?: "ltr" | "rtl";
}) {
  return (
    <figure className={`relative ${className}`}>
      <span className="sr-only">{label}</span>
      <div dir={dir} lang={dir === "ltr" ? "en" : "ar"} aria-hidden="true" className="select-none">
        {children}
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-muted">{caption}</figcaption>
    </figure>
  );
}

/** A plain phone outline: dark bezel, rounded screen, speaker notch. */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative rounded-[2.4rem] bg-[#1c2531] p-[0.55rem] shadow-[0_24px_40px_-18px_rgb(22_32_44/0.55),inset_0_0_0_1.5px_#3a4554] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[1.9rem] bg-[#f4f6f8]">
        <div className="absolute inset-x-0 top-2 z-10 mx-auto h-[1.15rem] w-[34%] rounded-full bg-[#1c2531]" />
        {children}
      </div>
    </div>
  );
}

/** Phone status bar with time, signal and battery. */
export function StatusBar({ time = "18:42", dark = false, offline = false }: { time?: string; dark?: boolean; offline?: boolean }) {
  const c = dark ? "text-white" : "text-[#16202c]";
  return (
    <div className={`flex h-9 items-end justify-between px-6 pb-1 text-[0.62rem] font-semibold ${c}`}>
      <span>{time}</span>
      <span className="flex items-center gap-1">
        <span className="flex items-end gap-[1.5px]">
          {[3, 5, 7, 9].map((h, i) => (
            <span key={h} className={`w-[2.5px] rounded-[1px] ${offline && i > 0 ? "opacity-30" : ""} ${dark ? "bg-white" : "bg-[#16202c]"}`} style={{ height: h }} />
          ))}
        </span>
        <span className={`ms-1 h-[9px] w-[18px] rounded-[2.5px] border ${dark ? "border-white/80" : "border-[#16202c]/80"} p-[1px]`}>
          <span className={`block h-full w-[70%] rounded-[1px] ${dark ? "bg-white" : "bg-[#16202c]"}`} />
        </span>
      </span>
    </div>
  );
}
