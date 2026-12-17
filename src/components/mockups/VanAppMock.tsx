import { Bluetooth, Check, MapPin, WifiOff } from "lucide-react";
import type { MockupContent } from "@/content/en/mockups";
import { money } from "@/lib/format";
import { Phone, StatusBar } from "./frames";

/** Zig-zag tear along the bottom of the printed slip. */
const TORN_EDGE =
  "conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) bottom / 8px 7px repeat-x, linear-gradient(#000, #000) top / 100% calc(100% - 7px) no-repeat";

/** The salesman's phone on the route, with the slip from the Bluetooth printer. */
export function VanAppMock({ data, className = "", receipt = true }: { data: MockupContent; className?: string; receipt?: boolean }) {
  const v = data.van;
  return (
    <div className={`relative ${className}`}>
      <Phone className="w-[16.5rem]">
        <StatusBar offline time="11:05" />
        <div className="px-4 pb-2">
          <p className="text-[0.95rem] font-semibold text-[#16202c]">{v.title}</p>
          <p className="text-[0.6rem] text-[#5d6675]">{v.salesman}</p>
          <div className="mt-2 flex flex-wrap gap-1.5 text-[0.52rem] font-semibold">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#fef3c7] px-2 py-0.5 text-[#9a5b00]">
              <WifiOff className="size-2.5" strokeWidth={2.5} />
              {v.offline}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#e0e9f5] px-2 py-0.5 text-[#1e3a8a]">
              <Bluetooth className="size-2.5" strokeWidth={2.5} />
              {v.printer}
            </span>
          </div>
        </div>
        <ol className="space-y-1.5 px-3 pb-2">
          {v.shops.map((s, i) => (
            <li
              key={s.name}
              className={`flex items-center gap-2 rounded-lg p-2 ${
                s.state === "next" ? "bg-white shadow-[0_0_0_2px_#c2410c]" : "bg-white shadow-[0_1px_0_#e3e7ec]"
              } ${s.state === "visited" ? "bg-[#f4f6f8] shadow-none" : ""}`}
            >
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full text-[0.55rem] font-bold ${
                  s.state === "visited" ? "bg-[#dcfce7] text-[#166534]" : s.state === "next" ? "bg-[#c2410c] text-white" : "bg-[#eef1f4] text-[#5d6675]"
                }`}
              >
                {s.state === "visited" ? <Check className="size-3" strokeWidth={3} /> : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.65rem] font-semibold text-[#16202c]">{s.name}</span>
                <span className="text-[0.52rem] text-[#5d6675]">
                  {v.balance}{" "}
                  <bdi dir="ltr" className="tabular-nums">
                    AED {money(s.balance)}
                  </bdi>
                </span>
              </span>
              {s.state === "next" ? (
                <span className="inline-flex items-center gap-0.5 text-[0.52rem] font-semibold text-[#c2410c]">
                  <MapPin className="size-2.5" strokeWidth={2.5} />
                  {v.next}
                </span>
              ) : s.state === "visited" ? (
                <span className="text-[0.52rem] text-[#166534]">{v.visited}</span>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-3 gap-1.5 border-t border-[#e3e7ec] bg-white px-3 pt-2 pb-4">
          {v.actions.map((a, i) => (
            <span
              key={a}
              className={`rounded-md py-1.5 text-center text-[0.58rem] font-semibold ${i === 0 ? "bg-[#16202c] text-white" : "bg-[#eef1f4] text-[#16202c]"}`}
            >
              {a}
            </span>
          ))}
        </div>
      </Phone>

      {receipt ? (
        <div
          className="absolute -end-36 top-44 w-[9.5rem] rotate-[4deg] bg-white px-3 pt-3 pb-5 font-[family-name:var(--f-plex-mono),var(--f-noto-arabic)] text-[0.5rem] leading-[1.45] text-[#16202c] shadow-[0_14px_24px_-12px_rgb(22_32_44/0.5)] max-sm:hidden"
          style={{ maskImage: TORN_EDGE, WebkitMaskImage: TORN_EDGE }}
        >
          <p className="text-center font-semibold">{data.seller.name.replace(/ L\.L\.C\.| ش\.ذ\.م\.م/, "")}</p>
          <p className="text-center">TRN {data.seller.trn}</p>
          <p className="mt-1 text-center font-semibold">{v.receipt.title}</p>
          <p className="text-center">{v.receipt.no}</p>
          <p className="my-1 border-t border-dashed border-[#16202c]" />
          {v.receipt.lines.map(([item, qty, amt]) => (
            <p key={item} className="flex justify-between gap-1 whitespace-nowrap">
              <span className="truncate">
                {qty} {item}
              </span>
              <span>{amt}</span>
            </p>
          ))}
          <p className="my-1 border-t border-dashed border-[#16202c]" />
          <p className="flex justify-between">
            <span>{v.receipt.vat[0]}</span>
            <span>{v.receipt.vat[1]}</span>
          </p>
          <p className="flex justify-between font-semibold">
            <span>{v.receipt.total[0]}</span>
            <span>{v.receipt.total[1]}</span>
          </p>
        </div>
      ) : null}
    </div>
  );
}
