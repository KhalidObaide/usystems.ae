import { AlertTriangle } from "lucide-react";
import type { MockupContent } from "@/content/en/mockups";
import { money, num } from "@/lib/format";
import { AppWindow, ScreenTitle } from "./AppWindow";

/** A shipment's landed-cost sheet: charges, how they are spread, cost and margin per item. */
export function LandedCostMock({ data, className = "" }: { data: MockupContent; className?: string }) {
  const l = data.landed;
  const charges = l.charges.reduce((s, [, v]) => s + v, 0);
  return (
    <AppWindow className={`w-full max-w-[34rem] ${className}`}>
      <ScreenTitle
        title={l.title}
        subtitle={l.subtitle}
        aside={
          <span className="inline-flex items-center gap-1 rounded-full bg-[#fee2e2] px-2 py-0.5 text-[0.58rem] font-semibold text-[#b91c1c]">
            <AlertTriangle className="size-3" strokeWidth={2.5} />
            {l.warning}
          </span>
        }
      />
      <div className="grid gap-2 sm:grid-cols-[1fr_1.1fr]">
        <div className="rounded-md border border-[#e3e7ec] bg-white p-2.5 text-[0.6rem]">
          <p className="flex justify-between border-b border-[#eef1f4] pb-1.5 font-semibold">
            <span>{l.supplierLabel}</span>
            <span className="tabular-nums">{money(l.supplierValue)}</span>
          </p>
          <p className="mt-1.5 mb-1 text-[#5d6675]">{l.chargesTitle}</p>
          {l.charges.map(([name, v]) => (
            <p key={name} className="flex justify-between py-0.5">
              <span>{name}</span>
              <span className="tabular-nums">{money(v)}</span>
            </p>
          ))}
          <p className="mt-1 flex justify-between border-t border-[#16202c] pt-1 font-semibold">
            <span>{l.chargesTotal}</span>
            <span className="tabular-nums">{money(charges)}</span>
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <div className="rounded-md border border-[#e3e7ec] bg-white p-2.5 text-[0.6rem]">
            <p className="mb-1.5 text-[#5d6675]">{l.spreadLabel}</p>
            <div className="grid grid-cols-3 gap-1">
              {l.spreadOptions.map((o, i) => (
                <span
                  key={o}
                  className={`rounded px-1.5 py-1 text-center font-semibold ${i === 0 ? "bg-[#16202c] text-white" : "bg-[#eef1f4]"}`}
                >
                  {o}
                </span>
              ))}
            </div>
          </div>
          <div className="flex-1 rounded-md bg-[#16202c] p-2.5 text-white">
            <p className="text-[0.6rem] text-white/70">{l.landedTotal}</p>
            <p className="text-[1.15rem] font-semibold tabular-nums">
              <bdi dir="ltr">AED {num(l.supplierValue + charges)}</bdi>
            </p>
          </div>
        </div>
      </div>
      <div className="mt-2 overflow-hidden rounded-md border border-[#e3e7ec] bg-white">
        <table className="w-full text-[0.6rem] tabular-nums">
          <thead className="bg-[#eef1f4] text-[#5d6675]">
            <tr>
              {l.cols.map((c, i) => (
                <th key={c} className={`px-2 py-1.5 font-medium ${i === 0 ? "text-start" : "text-end"}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {l.rows.map(([item, qty, cost, landed, price, margin]) => (
              <tr key={item} className="border-t border-[#eef1f4]">
                <td className="px-2 py-1.5 font-medium">{item}</td>
                <td className="px-2 py-1.5 text-end">{num(qty)}</td>
                <td className="px-2 py-1.5 text-end text-[#5d6675]">{money(cost)}</td>
                <td className="px-2 py-1.5 text-end font-semibold">{money(landed)}</td>
                <td className="px-2 py-1.5 text-end">{money(price)}</td>
                <td className="px-2 py-1.5 text-end">
                  <span className={`rounded px-1.5 font-semibold ${margin < 5 ? "bg-[#fee2e2] text-[#b91c1c]" : "bg-[#dcfce7] text-[#166534]"}`}>
                    {margin.toFixed(1)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppWindow>
  );
}
