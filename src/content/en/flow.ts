import type { ModuleSlug } from "@/config/site";

/** The eight steps of a distributor's business, in order. Each links to its module page. */
const flow = {
  reviewed: true,
  steps: [
    { name: "Import", text: "The container arrives. Freight, duty and clearing are added to each carton's cost.", module: "imports-landed-cost" as ModuleSlug },
    { name: "Warehouse", text: "Goods are received with batch and expiry. The oldest batch is sold first.", module: "stock-batch-expiry" as ModuleSlug },
    { name: "Order", text: "A customer orders by phone or LPO. Their own price list is used.", module: "sales-tax-invoices" as ModuleSlug },
    { name: "Van delivery", text: "The van is loaded. The salesman delivers and invoices on his phone.", module: "van-sales" as ModuleSlug },
    { name: "Tax invoice", text: "Each tax invoice goes to the Accredited Service Provider as an e-invoice.", module: "e-invoicing" as ModuleSlug },
    { name: "Collection", text: "Cash and cheques are recorded. Cheques due this week are on one calendar.", module: "credit-cheques" as ModuleSlug },
    { name: "Accounts and VAT", text: "Everything posts to the accounts. The VAT return is ready box by box.", module: "accounts-vat" as ModuleSlug },
    { name: "Salaries", text: "Payroll runs with overtime and advances. The WPS file is ready for your bank.", module: "payroll-staff" as ModuleSlug },
  ],
  open: "See how it works",
};

export default flow;
export type FlowContent = typeof flow;
