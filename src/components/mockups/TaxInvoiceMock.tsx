import type { MockupContent } from "@/content/en/mockups";
import { money } from "@/lib/format";

/** An English label with its Arabic twin, as on a bilingual form. */
function Bi({ en, ar, className = "" }: { en: string; ar: string; className?: string }) {
  return (
    <span className={`flex items-baseline justify-between gap-2 rtl:flex-row-reverse ${className}`}>
      <span>{en}</span>
      <span dir="rtl" lang="ar" className="font-ar">
        {ar}
      </span>
    </span>
  );
}

const ARABIC = /[\u0600-\u06FF]/;

/** The second-language line under a name; Arabic text gets the Arabic face. */
function Alt({ text, className = "" }: { text: string; className?: string }) {
  const ar = ARABIC.test(text);
  return (
    <p dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "en"} className={`text-start ${ar ? "font-ar" : ""} ${className}`}>
      {text}
    </p>
  );
}

/** A bilingual (English/Arabic) UAE tax invoice, as printed for the customer. */
export function TaxInvoiceMock({ data, className = "", stamp = true }: { data: MockupContent; className?: string; stamp?: boolean }) {
  const inv = data.invoice;
  const subtotal = inv.lines.reduce((s, l) => s + l.qty * l.price, 0);
  const vat = Math.round(subtotal * 5) / 100;
  const total = subtotal + vat;

  return (
    <div
      className={`relative w-[22rem] bg-[#fffdf8] px-5 pt-5 pb-24 text-[#16202c] shadow-[0_1px_0_#d8ceb9,0_20px_40px_-20px_rgb(22_32_44/0.45)] ${className}`}
      style={{ backgroundImage: "linear-gradient(to bottom, transparent 0 calc(100% - 3px), #c6d4e4 calc(100% - 3px))" }}
    >
      <div className="flex items-start justify-between gap-3 border-b-2 border-[#16202c] pb-3">
        <div className="min-w-0">
          <p className="text-[0.72rem] leading-tight font-bold">{data.seller.name}</p>
          <Alt text={data.seller.nameAlt} className="text-[0.66rem] leading-tight font-semibold" />
          <p className="mt-1 text-[0.55rem] text-[#5d6675]">{data.seller.address}</p>
          <p className="text-[0.55rem] text-[#5d6675]">
            {inv.trn.en} {data.seller.trn}
          </p>
        </div>
        <div className="shrink-0 text-end">
          <p className="text-[0.95rem] leading-none font-extrabold tracking-tight">
            {inv.titleEn}
          </p>
          <p dir="rtl" lang="ar" className="text-[0.8rem] font-bold font-ar">
            {inv.titleAr}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-1 py-2.5 text-[0.56rem]">
        <div className="space-y-0.5">
          <Bi en={inv.billTo.en} ar={inv.billTo.ar} className="text-[#5d6675]" />
          <p className="text-[0.66rem] font-semibold">{inv.customer.name}</p>
          <Alt text={inv.customer.nameAlt} />
          <p className="text-[#5d6675]">{inv.customer.area}</p>
          <p className="text-[#5d6675]">
            {inv.trn.en} {inv.customer.trn}
          </p>
        </div>
        <div className="space-y-1">
          {[inv.number, inv.date, inv.lpo].map((f) => (
            <div key={f.en}>
              <Bi en={f.en} ar={f.ar} className="text-[#5d6675]" />
              <p className="text-end font-semibold tabular-nums">{f.value}</p>
            </div>
          ))}
        </div>
      </div>

      <table className="w-full border-collapse text-[0.58rem]">
        <thead>
          <tr className="border-y border-[#16202c] text-[#5d6675]">
            <th className="py-1 text-start font-medium">
              {inv.cols.item.en} <span className="font-ar">/ {inv.cols.item.ar}</span>
            </th>
            <th className="py-1 text-end font-medium">{inv.cols.qty.en}</th>
            <th className="py-1 text-end font-medium">{inv.cols.price.en}</th>
            <th className="py-1 text-end font-medium">{inv.cols.amount.en}</th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {inv.lines.map((l) => (
            <tr key={l.en} className="border-b border-dashed border-[#d8ceb9]">
              <td className="py-1 pe-2">
                <span className="flex flex-col rtl:flex-col-reverse">
                  <span className="font-medium rtl:font-normal rtl:text-[#5d6675]">{l.en}</span>
                  <span dir="rtl" lang="ar" className="text-start text-[#5d6675] font-ar rtl:font-medium rtl:text-[#16202c]">
                    {l.ar}
                  </span>
                </span>
              </td>
              <td className="py-1 text-end">
                {l.qty} <span className="text-[#5d6675]">{l.unit}</span>
              </td>
              <td className="py-1 text-end">{money(l.price)}</td>
              <td className="py-1 text-end font-medium">{money(l.qty * l.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="ms-auto mt-2 w-[62%] space-y-0.5 text-[0.6rem] tabular-nums">
        <div className="flex justify-between">
          <Bi en={inv.subtotal.en} ar={inv.subtotal.ar} className="w-full text-[#5d6675]" />
          <span className="ms-3 shrink-0">{money(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#5d6675]">{inv.vat.en}</span>
          <span>{money(vat)}</span>
        </div>
        <div className="flex justify-between border-t-2 border-[#16202c] pt-1 text-[0.72rem] font-bold">
          <span>{inv.total.en}</span>
          <span>{money(total)}</span>
        </div>
      </div>

      {stamp ? (
        <div className="absolute end-8 bottom-3 grid size-[5.2rem] -rotate-[14deg] place-items-center rounded-full border-[3px] border-[#1e3a8a]/70 text-center text-[#1e3a8a]/75 mix-blend-multiply">
          <div className="absolute inset-[5px] rounded-full border border-[#1e3a8a]/60" />
          <div className="leading-none">
            <p className="text-[0.7rem] font-extrabold tracking-[0.12em] uppercase">{inv.stamp.top}</p>
            <p className="mt-1 text-[0.45rem] font-semibold">{inv.stamp.bottom}</p>
            <p className="mt-1 text-[0.5rem] font-semibold">{inv.stamp.date}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
