import { AlertTriangle } from "lucide-react";
import type { MockupContent } from "@/content/en/mockups";
import { money } from "@/lib/format";

/** The evening settlement screen: stock, cash and cheques per van, with differences. */
export function VanSettlementMock({ data, className = "" }: { data: MockupContent; className?: string }) {
  const s = data.settlement;
  const diff = (n: number) =>
    n === 0 ? (
      <span className="text-[#5d6675]">0</span>
    ) : (
      <span className="rounded bg-[#fee2e2] px-1.5 font-semibold text-[#b91c1c]">{n}</span>
    );
  const moneyRow = (r: { label: string; expected: number; handed: number; count?: string }) => {
    const d = r.handed - r.expected;
    return (
      <div className="rounded-md border border-[#e3e7ec] bg-white p-2.5">
        <p className="text-[0.62rem] font-semibold text-[#16202c]">
          {r.label} {r.count ? <span className="font-normal text-[#5d6675]">{r.count}</span> : null}
        </p>
        <dl className="mt-1 grid grid-cols-3 gap-1 text-[0.58rem]">
          <div>
            <dt className="text-[#5d6675]">{s.expectedLabel}</dt>
            <dd className="tabular-nums">{money(r.expected)}</dd>
          </div>
          <div>
            <dt className="text-[#5d6675]">{s.handedLabel}</dt>
            <dd className="tabular-nums">{money(r.handed)}</dd>
          </div>
          <div>
            <dt className="text-[#5d6675]">{s.differenceLabel}</dt>
            <dd className={`tabular-nums font-semibold ${d < 0 ? "text-[#b91c1c]" : "text-[#166534]"}`}>{d === 0 ? "0.00" : money(d)}</dd>
          </div>
        </dl>
      </div>
    );
  };

  return (
    <div className={`overflow-hidden rounded-xl border border-[#cdd5de] bg-[#f4f6f8] text-[#16202c] shadow-[0_20px_40px_-24px_rgb(22_32_44/0.45)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-[#e3e7ec] bg-white px-3 py-2">
        {["#f87171", "#fbbf24", "#34d399"].map((c) => (
          <span key={c} className="size-2 rounded-full" style={{ background: c }} />
        ))}
      </div>
      <div className="p-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[0.95rem] font-semibold">{s.title}</p>
            <p className="text-[0.62rem] text-[#5d6675]">
              {s.van}. {s.salesman}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#fee2e2] px-2 py-0.5 text-[0.58rem] font-semibold text-[#b91c1c]">
            <AlertTriangle className="size-3" strokeWidth={2.5} />
            {s.flag}
          </span>
        </div>
        <div className="mt-3 overflow-hidden rounded-md border border-[#e3e7ec] bg-white">
          <table className="w-full text-[0.6rem]">
            <thead className="bg-[#eef1f4] text-[#5d6675]">
              <tr>
                {s.cols.map((c, i) => (
                  <th key={c} className={`px-2 py-1.5 font-medium ${i === 0 ? "text-start" : "text-end"} ${i === 4 ? "max-sm:hidden" : ""}`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {s.rows.map((r) => (
                <tr key={r[0]} className={`border-t border-[#eef1f4] ${r[6] !== 0 ? "bg-[#fff7f7]" : ""}`}>
                  <td className="px-2 py-1.5 font-medium">{r[0]}</td>
                  {r.slice(1, 6).map((n, i) => (
                    <td key={i} className={`px-2 py-1.5 text-end ${i === 3 ? "max-sm:hidden" : ""}`}>
                      {n}
                    </td>
                  ))}
                  <td className="px-2 py-1.5 text-end">{diff(r[6])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {moneyRow(s.cash)}
          {moneyRow(s.cheques)}
        </div>
        <div className="mt-3 flex justify-end">
          <span className="rounded-md bg-[#16202c] px-3 py-1.5 text-[0.62rem] font-semibold text-white">{s.approve}</span>
        </div>
      </div>
    </div>
  );
}
