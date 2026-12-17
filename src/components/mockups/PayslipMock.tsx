import { Landmark } from "lucide-react";
import type { MockupContent } from "@/content/en/mockups";
import { money } from "@/lib/format";

/** A printed payslip, with the van shortage deducted. */
export function PayslipMock({ data, className = "" }: { data: MockupContent; className?: string }) {
  const p = data.payslip;
  const earned = p.earnings.reduce((s, [, v]) => s + v, 0);
  const deducted = p.deductions.reduce((s, [, v]) => s + v, 0);
  const row = ([label, v]: [string, number], minus = false) => (
    <p key={label} className="flex justify-between border-b border-dashed border-[#d8ceb9] py-1">
      <span>{label}</span>
      <span className="tabular-nums">{minus ? `-${money(v)}` : money(v)}</span>
    </p>
  );
  return (
    <div
      className={`w-[20rem] bg-[#fffdf8] px-5 pt-5 pb-5 text-[0.62rem] text-[#16202c] shadow-[0_1px_0_#d8ceb9,0_20px_40px_-20px_rgb(22_32_44/0.45)] ${className}`}
    >
      <div className="flex items-start justify-between border-b-2 border-[#16202c] pb-2">
        <div>
          <p className="text-[0.7rem] font-bold">{data.seller.name}</p>
          <p className="text-[#5d6675]">{p.id}</p>
        </div>
        <div className="text-end">
          <p className="text-[0.9rem] leading-none font-extrabold">{p.title}</p>
          <p className="text-[#5d6675]">{p.month}</p>
        </div>
      </div>
      <p className="mt-2 text-[0.75rem] font-semibold">{p.employee}</p>
      <p className="text-[#5d6675]">{p.role}</p>
      <p className="mt-3 mb-0.5 font-semibold">{p.earningsTitle}</p>
      {p.earnings.map((e) => row(e))}
      <p className="mt-3 mb-0.5 font-semibold">{p.deductionsTitle}</p>
      {p.deductions.map((d) => row(d, true))}
      <p className="mt-3 flex justify-between border-t-2 border-[#16202c] pt-1.5 text-[0.8rem] font-bold">
        <span>{p.net}</span>
        <bdi dir="ltr" className="tabular-nums">
          AED {money(earned - deducted)}
        </bdi>
      </p>
      <div className="mt-3 flex items-center justify-between text-[0.56rem] text-[#5d6675]">
        <span className="inline-flex items-center gap-1 rounded bg-[#dcfce7] px-1.5 py-0.5 font-semibold text-[#166534]">
          <Landmark className="size-3" strokeWidth={2.5} />
          {p.wps}
        </span>
        <span>{p.leave}</span>
      </div>
    </div>
  );
}
