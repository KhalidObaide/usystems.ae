import { Ban, TimerReset } from "lucide-react";
import type { MockupContent } from "@/content/en/mockups";
import { num } from "@/lib/format";
import { Phone, StatusBar } from "./frames";

/** Phone list of batches about to expire, most urgent first, with their value. */
export function ExpiryListMock({ data, className = "" }: { data: MockupContent; className?: string }) {
  const e = data.expiry;
  const tone = (d: number) => (d <= 30 ? "bg-[#fee2e2] text-[#b91c1c]" : d <= 60 ? "bg-[#fef3c7] text-[#9a5b00]" : "bg-[#e0e9f5] text-[#1e3a8a]");
  return (
    <Phone className={`w-[16.5rem] ${className}`}>
      <div className="bg-[#16202c] pb-3 text-white">
        <StatusBar dark time="07:30" />
        <div className="px-4 pt-1">
          <p className="flex items-center gap-1.5 text-[0.95rem] font-semibold">
            <TimerReset className="size-4" strokeWidth={2} />
            {e.title}
          </p>
          <p className="mt-1 text-[1.25rem] font-semibold tabular-nums">
            <bdi dir="ltr">AED {num(e.atRiskValue)}</bdi>
          </p>
          <p className="text-[0.58rem] text-white/60">{e.atRisk}</p>
        </div>
      </div>
      <div className="flex gap-1 bg-white px-3 py-2">
        {e.tabs.map((t, i) => (
          <span key={t} className={`flex-1 rounded-full py-1 text-center text-[0.55rem] font-semibold ${i === 2 ? "bg-[#16202c] text-white" : "bg-[#eef1f4]"}`}>
            {t}
          </span>
        ))}
      </div>
      <ul className="space-y-1.5 px-3 pt-1 pb-2">
        {e.rows.map((r) => (
          <li key={r.batch} className="rounded-lg bg-white p-2 shadow-[0_1px_0_#e3e7ec]">
            <div className="flex items-start justify-between gap-2">
              <span className="min-w-0">
                <span className="block truncate text-[0.63rem] font-semibold">{r.item}</span>
                <span className="block text-[0.52rem] text-[#5d6675]">
                  {r.batch}, {r.place}, {r.qty}
                </span>
              </span>
              <span className={`shrink-0 rounded-full px-1.5 py-px text-[0.52rem] font-semibold ${tone(r.days)}`}>
                {r.days} {e.daysLeft}
              </span>
            </div>
            <p className="mt-0.5 text-[0.6rem] font-semibold tabular-nums">
              <bdi dir="ltr">AED {num(r.value)}</bdi>
            </p>
          </li>
        ))}
      </ul>
      <p className="flex items-center justify-center gap-1 border-t border-[#e3e7ec] bg-white px-3 pt-2 pb-4 text-[0.55rem] font-semibold text-[#b91c1c]">
        <Ban className="size-3" strokeWidth={2.5} />
        {e.blocked}
      </p>
    </Phone>
  );
}
