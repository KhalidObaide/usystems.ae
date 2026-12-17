import { ShieldCheck } from "lucide-react";
import type { MockupContent } from "@/content/en/mockups";
import { money, num } from "@/lib/format";
import { AppWindow, ScreenTitle } from "./AppWindow";

const tones = {
  ok: "bg-[#dcfce7] text-[#166534]",
  info: "bg-[#e0e9f5] text-[#1e3a8a]",
  bad: "bg-[#fee2e2] text-[#b91c1c]",
} as const;

/** E-invoice status screen: monthly count against the plan, and each invoice's status. */
export function EInvoiceStatusMock({ data, className = "" }: { data: MockupContent; className?: string }) {
  const e = data.einvoice;
  return (
    <AppWindow className={`w-full max-w-[34rem] ${className}`}>
      <ScreenTitle title={e.title} />
      <div className="rounded-md border border-[#e3e7ec] bg-white p-2.5">
        <div className="flex items-baseline justify-between text-[0.6rem]">
          <span className="text-[#5d6675]">{e.planLabel}</span>
          <span className="font-semibold tabular-nums">
            <bdi dir="ltr">
              {num(e.used)} / {num(e.limit)}
            </bdi>
          </span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#eef1f4]">
          <div className="h-full rounded-full bg-[#16202c]" style={{ width: `${(e.used / e.limit) * 100}%` }} />
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {e.stats.map(([label, n, tone]) => (
            <div key={label} className={`rounded px-2 py-1 ${tones[tone]}`}>
              <p className="text-[0.52rem] font-semibold">{label}</p>
              <p className="text-[0.85rem] font-semibold tabular-nums">{num(n)}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 overflow-hidden rounded-md border border-[#e3e7ec] bg-white">
        <table className="w-full text-[0.6rem]">
          <thead className="bg-[#eef1f4] text-[#5d6675]">
            <tr>
              {e.cols.map((c, i) => (
                <th key={c} className={`px-2 py-1.5 font-medium ${i === 2 ? "text-end" : "text-start"}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {e.rows.map(([no, who, amount, tone, status, reason]) => (
              <tr key={no} className={`border-t border-[#eef1f4] ${tone === "bad" ? "bg-[#fff7f7]" : ""}`}>
                <td className="px-2 py-1.5 font-medium tabular-nums">{no}</td>
                <td className="px-2 py-1.5">
                  {who}
                  {reason ? <span className="block text-[0.52rem] font-semibold text-[#b91c1c]">{reason}</span> : null}
                </td>
                <td className="px-2 py-1.5 text-end tabular-nums">{money(amount)}</td>
                <td className="px-2 py-1.5">
                  <span className={`rounded-full px-1.5 py-px text-[0.52rem] font-semibold ${tones[tone]}`}>{status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 flex items-center gap-1 text-[0.58rem] text-[#5d6675]">
        <ShieldCheck className="size-3" strokeWidth={2.5} />
        {e.provider}
      </p>
    </AppWindow>
  );
}
