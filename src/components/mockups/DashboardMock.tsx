import { Banknote, CalendarClock, Home, Package, ReceiptText, TimerReset } from "lucide-react";
import type { MockupContent } from "@/content/en/mockups";
import { num } from "@/lib/format";
import { Phone, StatusBar } from "./frames";

/** The owner's phone at the end of the day: sales, cash on vans, cheques, expiry. */
export function DashboardMock({ data, className = "" }: { data: MockupContent; className?: string }) {
  const d = data.dashboard;
  const max = Math.max(...d.week);
  const tiles = [
    { ...d.salesToday, icon: ReceiptText, tone: "text-[#16202c]" },
    { ...d.cashWithSalesmen, icon: Banknote, tone: "text-[#16202c]" },
    { ...d.chequesDue, icon: CalendarClock, tone: "text-[#1e3a8a]" },
    { ...d.expiring, icon: TimerReset, tone: "text-[#b45309]" },
  ];
  const tabIcons = [Home, ReceiptText, Package, CalendarClock];

  return (
    <Phone className={`w-[16.5rem] ${className}`}>
      <div className="bg-[#16202c] pb-4 text-white">
        <StatusBar dark />
        <div className="px-4 pt-2">
          <p className="text-[0.62rem] text-white/60">{data.seller.name}</p>
          <p className="text-[0.95rem] font-semibold">{d.greeting}</p>
          <p className="text-[0.62rem] text-white/60">{d.date}</p>
        </div>
      </div>
      <div className="-mt-2 space-y-2 rounded-t-2xl bg-[#f4f6f8] px-3 pt-3 pb-2">
        <div className="grid grid-cols-2 gap-2">
          {tiles.map((t) => (
            <div key={t.label} className="rounded-lg bg-white p-2.5 shadow-[0_1px_0_#e3e7ec]">
              <div className="flex items-center gap-1 text-[0.58rem] text-[#5d6675]">
                <t.icon className="size-3" strokeWidth={2} />
                {t.label}
              </div>
              <p className={`mt-1 text-start text-[0.86rem] font-semibold tabular-nums ${t.tone}`}>
                <bdi dir="ltr">
                  <span className="text-[0.55rem] font-medium text-[#5d6675]">AED </span>
                  {num(t.value)}
                </bdi>
              </p>
              <p className="text-[0.55rem] text-[#5d6675]">{t.note}</p>
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-white p-2.5 shadow-[0_1px_0_#e3e7ec]">
          <p className="text-[0.58rem] text-[#5d6675]">{d.weekLabel}</p>
          <div className="mt-1.5 flex h-12 items-end gap-1.5">
            {d.week.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-0.5">
                <div
                  className={`w-full rounded-t-[3px] ${i === d.week.length - 1 ? "bg-[#c2410c]" : "bg-[#c6d4e4]"}`}
                  style={{ height: `${(v / max) * 2.4}rem` }}
                />
                <span className="text-[0.5rem] text-[#5d6675]">{d.weekDays[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-white p-2.5 shadow-[0_1px_0_#e3e7ec]">
          <p className="mb-1 text-[0.58rem] text-[#5d6675]">{d.vansTitle}</p>
          {d.vans.map((v) => (
            <div key={v.name} className="flex items-center justify-between border-t border-[#eef1f4] py-1 text-[0.62rem] first-of-type:border-0">
              <span>
                <span className="font-semibold">{v.name}</span> <span className="text-[#5d6675]">{v.area}</span>
              </span>
              <span
                className={`rounded-full px-1.5 py-px text-[0.52rem] font-semibold ${
                  v.tone === "ok" ? "bg-[#dcfce7] text-[#166534]" : "bg-[#e0e9f5] text-[#1e3a8a]"
                }`}
              >
                {v.status}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-around border-t border-[#e3e7ec] bg-white px-2 pt-1.5 pb-3">
        {d.tabs.map((tab, i) => {
          const Icon = tabIcons[i];
          return (
            <span key={tab} className={`flex flex-col items-center gap-0.5 text-[0.5rem] ${i === 0 ? "text-[#c2410c]" : "text-[#5d6675]"}`}>
              <Icon className="size-3.5" strokeWidth={2} />
              {tab}
            </span>
          );
        })}
      </div>
    </Phone>
  );
}
