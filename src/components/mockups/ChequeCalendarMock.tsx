import type { MockupContent } from "@/content/en/mockups";
import { money, num } from "@/lib/format";
import { AppWindow, ScreenTitle } from "./AppWindow";

const statusTone = {
  cleared: "bg-[#dcfce7] text-[#166534]",
  due: "bg-[#e0e9f5] text-[#1e3a8a]",
  bounced: "bg-[#fee2e2] text-[#b91c1c]",
} as const;

/** The week's post-dated cheques, day by day, with what to deposit. */
export function ChequeCalendarMock({ data, className = "" }: { data: MockupContent; className?: string }) {
  const c = data.chequeWeek;
  return (
    <AppWindow className={`w-full max-w-[36rem] ${className}`}>
      <ScreenTitle
        title={c.title}
        subtitle={c.range}
        aside={
          <span className="text-end">
            <span className="block text-[0.58rem] text-[#5d6675]">
              {c.totalLabel}, {c.count}
            </span>
            <bdi dir="ltr" className="text-[1rem] font-semibold tabular-nums">
              AED {num(c.total)}
            </bdi>
          </span>
        }
      />
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 max-sm:[&>*:nth-child(n+4)]:hidden">
        {c.days.map((d, i) => (
          <div
            key={d.day}
            className={`flex min-w-0 flex-col rounded-md border bg-white p-1.5 ${i === c.today ? "border-[#c2410c] shadow-[0_0_0_1px_#c2410c]" : "border-[#e3e7ec]"}`}
          >
            <p className={`text-[0.58rem] font-semibold ${i === c.today ? "text-[#c2410c]" : ""}`}>{d.day}</p>
            <p className="text-[0.52rem] text-[#5d6675]">{d.count}</p>
            <p className="mb-1 text-[0.6rem] font-semibold tabular-nums">{num(d.total)}</p>
            <div className="space-y-1">
              {d.top.map(([who, amount, status]) => (
                <div key={who + amount} className="rounded bg-[#f4f6f8] p-1">
                  <p className="truncate text-[0.5rem] font-medium">{who}</p>
                  <p className="text-[0.52rem] tabular-nums">{money(amount)}</p>
                  <span className={`mt-0.5 inline-block rounded px-1 text-[0.45rem] font-semibold ${statusTone[status]}`}>
                    {c.status[status]}
                  </span>
                </div>
              ))}
              <p className="text-center text-[0.48rem] text-[#5d6675]">
                +{d.count - d.top.length} {c.more}
              </p>
            </div>
          </div>
        ))}
      </div>
    </AppWindow>
  );
}
