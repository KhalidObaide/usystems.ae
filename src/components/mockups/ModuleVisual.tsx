import type { ModuleSlug } from "@/config/site";
import type { MockupContent } from "@/content/en/mockups";
import { ChequeCalendarMock } from "./ChequeCalendarMock";
import { EInvoiceStatusMock } from "./EInvoiceStatusMock";
import { ExpiryListMock } from "./ExpiryListMock";
import { LandedCostMock } from "./LandedCostMock";
import { PayslipMock } from "./PayslipMock";
import { ReportMock } from "./ReportMock";
import { TaxInvoiceMock } from "./TaxInvoiceMock";
import { VanAppMock } from "./VanAppMock";
import { VanSettlementMock } from "./VanSettlementMock";
import { VatReturnMock } from "./VatReturnMock";

/** On phones, wide screens are drawn a little smaller so they fit without sideways scrolling. */
function Fit({ children }: { children: React.ReactNode }) {
  return <div className="max-sm:[zoom:0.8]">{children}</div>;
}

/** The hero illustration and the "What you see" illustration for each module. */
export function moduleVisuals(slug: ModuleSlug, data: MockupContent) {
  const v = pick(slug, data);
  return { hero: <Fit>{v.hero}</Fit>, screens: <Fit>{v.screens}</Fit> };
}

function pick(slug: ModuleSlug, data: MockupContent) {
  const r = data.reports;
  switch (slug) {
    case "imports-landed-cost":
      return { hero: <LandedCostMock data={data} />, screens: <ReportMock data={r.shipments} /> };
    case "stock-batch-expiry":
      return { hero: <ExpiryListMock data={data} />, screens: <ReportMock data={r.stock} /> };
    case "sales-tax-invoices":
      return { hero: <TaxInvoiceMock data={data} />, screens: <ReportMock data={r.sales} /> };
    case "van-sales":
      return { hero: <VanAppMock data={data} />, screens: <VanSettlementMock data={data} /> };
    case "e-invoicing":
      return { hero: <EInvoiceStatusMock data={data} />, screens: <ReportMock data={r.rejected} /> };
    case "credit-cheques":
      return { hero: <ChequeCalendarMock data={data} />, screens: <ReportMock data={r.ageing} /> };
    case "accounts-vat":
      return { hero: <VatReturnMock data={data} />, screens: <ReportMock data={r.profit} /> };
    case "payroll-staff":
      return { hero: <PayslipMock data={data} />, screens: <ReportMock data={r.documents} /> };
  }
}
