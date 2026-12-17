import { Banknote, CalendarCheck, Headset, Wrench } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { aed } from "@/lib/format";

/**
 * The four parts of the offer, from config. Shown on every page:
 * in the hero on Home and Pricing, and inside the closing call-to-action band.
 */
export async function OfferStrip({
  tone = "light",
  wide = true,
  className = "",
}: {
  tone?: "light" | "dark";
  /** `false` keeps two columns on every screen (for narrow hero columns). */
  wide?: boolean;
  className?: string;
}) {
  const t = await getTranslations("offer");
  const items = [
    { icon: Wrench, text: t("freeSetup") },
    { icon: CalendarCheck, text: t("freeMonths", { months: site.offer.freeMonths }) },
    { icon: Banknote, text: t("fromPrice", { price: aed(site.offer.fromPriceAed) }) },
    { icon: Headset, text: t("support") },
  ];
  const dark = tone === "dark";
  return (
    <ul
      aria-label={t("label")}
      className={`grid grid-cols-2 border-y ${wide ? "lg:grid-cols-4" : ""} ${dark ? "border-paper/20" : "border-ink/80"} ${className}`}
    >
      {items.map(({ icon: Icon, text }, i) => (
        <li
          key={i}
          className={`flex items-center gap-2.5 py-3 pe-2 text-[0.95rem] leading-snug font-semibold ${
            i % 2 === 1 ? `border-s ps-3 ${dark ? "border-paper/20" : "border-ink/25"}` : ""
          } ${i > 1 ? `border-t ${wide ? "lg:border-t-0" : ""} ${dark ? "border-paper/20" : "border-ink/25"}` : ""} ${
            i === 2 && wide ? `lg:border-s lg:ps-3 ${dark ? "lg:border-paper/20" : "lg:border-ink/25"}` : ""
          }`}
        >
          <Icon className={`size-5 shrink-0 ${dark ? "text-kraft" : "text-kraft-deep"}`} strokeWidth={2} aria-hidden="true" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
