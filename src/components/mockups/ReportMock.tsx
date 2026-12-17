import type { ReportData } from "@/content/en/mockups";
import { money, num } from "@/lib/format";
import { AppWindow, ScreenTitle } from "./AppWindow";

function cell(v: string | number, format: string) {
  if (typeof v === "string") return v;
  if (format === "pct") return `${v.toFixed(1)}%`;
  if (format === "money") return v === 0 ? "–" : money(v);
  return v === 0 ? "–" : num(v);
}

/** A report screen: title, a table, and one total at the bottom. */
export function ReportMock({ data, className = "" }: { data: ReportData; className?: string }) {
  const [footLabel, footValue] = data.footer;
  return (
    <AppWindow className={className}>
      <ScreenTitle title={data.title} subtitle={data.subtitle} />
      <div className="overflow-hidden rounded-md border border-[#e3e7ec] bg-white">
        <table className="w-full text-[0.6rem]">
          <thead className="bg-[#eef1f4] text-[#5d6675]">
            <tr>
              {data.cols.map((c, i) => (
                <th key={c} className={`px-2 py-1.5 font-medium ${data.formats[i] === "text" ? "text-start" : "text-end"}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {data.rows.map((r, ri) => (
              <tr key={ri} className="border-t border-[#eef1f4]">
                {r.map((v, i) => (
                  <td
                    key={i}
                    className={`px-2 py-1.5 ${data.formats[i] === "text" ? "text-start" : "text-end"} ${i === 0 ? "font-medium" : ""}`}
                  >
                    {cell(v, data.formats[i])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex items-center justify-between rounded-md bg-[#16202c] px-3 py-2 text-[0.66rem] text-white">
        <span>{footLabel}</span>
        <bdi dir="ltr" className="font-semibold tabular-nums">
          AED {typeof footValue === "number" ? money(footValue) : footValue}
        </bdi>
      </div>
    </AppWindow>
  );
}
