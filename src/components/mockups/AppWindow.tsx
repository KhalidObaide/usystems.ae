import type { ReactNode } from "react";

/** A desktop app window: title bar dots, then the screen. */
export function AppWindow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-[#cdd5de] bg-[#f4f6f8] text-[#16202c] shadow-[0_20px_40px_-24px_rgb(22_32_44/0.45)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-[#e3e7ec] bg-white px-3 py-2">
        {["#f87171", "#fbbf24", "#34d399"].map((c) => (
          <span key={c} className="size-2 rounded-full" style={{ background: c }} />
        ))}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

/** Screen heading inside an app window. */
export function ScreenTitle({ title, subtitle, aside }: { title: string; subtitle?: string; aside?: ReactNode }) {
  return (
    <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
      <div>
        <p className="text-[0.95rem] font-semibold">{title}</p>
        {subtitle ? <p className="text-[0.62rem] text-[#5d6675]">{subtitle}</p> : null}
      </div>
      {aside}
    </div>
  );
}
