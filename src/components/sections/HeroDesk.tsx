import type { MockupContent } from "@/content/en/mockups";
import { DashboardMock } from "@/components/mockups/DashboardMock";
import { MockFigure } from "@/components/mockups/frames";
import { TaxInvoiceMock } from "@/components/mockups/TaxInvoiceMock";

/** The owner's desk: today's tax invoice with the phone dashboard on top. */
export function HeroDesk({ data, caption, label, dir }: { data: MockupContent; caption: string; label: string; dir: "ltr" | "rtl" }) {
  return (
    <MockFigure caption={caption} label={label} dir={dir}>
      <div className="relative mx-auto h-[31rem] w-full max-w-[21rem] sm:h-[38rem] sm:max-w-[34rem]">
        <div className="absolute end-0 top-0 origin-top-right scale-[0.78] rtl:origin-top-left rotate-[3deg] sm:scale-100">
          <TaxInvoiceMock data={data} />
        </div>
        {/* The phone sits over the lower half of the invoice, leaving its header readable. */}
        <div className="absolute start-0 top-[7.5rem] origin-top-left scale-[0.74] rtl:origin-top-right -rotate-[2deg] sm:top-[10rem] sm:scale-[0.86]">
          <DashboardMock data={data} />
        </div>
      </div>
    </MockFigure>
  );
}
