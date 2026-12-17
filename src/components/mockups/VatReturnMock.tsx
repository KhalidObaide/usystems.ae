import type { MockupContent } from "@/content/en/mockups";
import { money } from "@/lib/format";
import { AppWindow, ScreenTitle } from "./AppWindow";

/** The VAT return report laid out box by box, with sales split by emirate. */
export function VatReturnMock({ data, className = "" }: { data: MockupContent; className?: string }) {
  const v = data.vatReturn;
  return (
    <AppWindow className={`w-full max-w-[34rem] ${className}`}>
      <ScreenTitle title={v.title} subtitle={v.period} />
      <div className="overflow-hidden rounded-md border border-[#e3e7ec] bg-white">
        <table className="w-full text-[0.58rem] tabular-nums">
          <thead className="bg-[#eef1f4] text-[#5d6675]">
            <tr>
              {v.cols.map((c, i) => (
                <th key={c} className={`px-2 py-1.5 font-medium ${i >= 2 ? "text-end" : "text-start"}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {v.sales.map(([box, desc, amount, vat]) => {
              const total = box === "8" || box === "9";
              return (
                <tr key={box} className={`border-t ${total ? "border-[#16202c] font-semibold" : "border-[#eef1f4]"}`}>
                  <td className="px-2 py-1">
                    <span className="rounded bg-[#eef1f4] px-1 font-semibold">{box}</span>
                  </td>
                  <td className="px-2 py-1">{desc}</td>
                  <td className="px-2 py-1 text-end">{money(amount)}</td>
                  <td className="px-2 py-1 text-end">{money(vat)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {v.due.map(([box, label, amount], i) => (
          <div key={box} className={`rounded-md p-2 ${i === 2 ? "bg-[#16202c] text-white" : "border border-[#e3e7ec] bg-white"}`}>
            <p className={`text-[0.52rem] ${i === 2 ? "text-white/70" : "text-[#5d6675]"}`}>
              {box}. {label}
            </p>
            <p className="text-[0.78rem] font-semibold tabular-nums">{money(amount)}</p>
          </div>
        ))}
      </div>
    </AppWindow>
  );
}
