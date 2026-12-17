import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { num } from "@/lib/format";

/*
 * Open Graph image for any page: /api/og?l=en&t=Page%20title
 * A paper delivery note with the page title, the offer and the brand.
 */

const fontDir = join(process.cwd(), "src/assets/og");
const fonts = Promise.all([
  readFile(join(fontDir, "archivo-condensed-800.ttf")),
  readFile(join(fontDir, "plex-sans-500.ttf")),
  // The image renderer cannot read Noto Sans Arabic's shaping tables;
  // IBM Plex Sans Arabic joins letters correctly and looks close to it.
  readFile(join(fontDir, "plex-sans-arabic-700.ttf")),
  readFile(join(fontDir, "plex-sans-arabic-500.ttf")),
]);

// The image renderer cannot order mixed Arabic/Latin text on one line, so the
// offer is split into pieces (each one direction only) laid out in reading order.
const price = `AED ${num(site.offer.fromPriceAed)}`;
const months = String(site.offer.freeMonths);
const offer = {
  en: ["Free setup", "·", `${months} months free`, "·", `From ${price}/month`],
  // One Arabic word per piece: the renderer also swaps words inside a piece.
  ar: ["إعداد", "مجاني", "·", months, "أشهر", "مجاناً", "·", "من", price, "شهرياً"],
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get("l") === "ar" ? "ar" : "en";
  const title = (searchParams.get("t") ?? site.brandName).slice(0, 140);
  const rtl = locale === "ar";
  const [archivo, plex, arabicBold, arabic] = await fonts;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f2e9",
          backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent 47px, #c6d4e4 47px, #c6d4e4 48px)",
          padding: "64px 72px",
          color: "#16202c",
          direction: rtl ? "rtl" : "ltr",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline", fontFamily: "Archivo", fontSize: 56 }}>
            {site.brandName}
            <div style={{ width: 18, height: 18, background: "#c2410c", marginLeft: 6 }} />
          </div>
          <div style={{ display: "flex", width: 120, height: 14, background: "#c49a5c" }} />
        </div>
        {/* Arabic titles are laid out word by word (see the note on `offer`). */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            flexDirection: rtl ? "row-reverse" : "row",
            columnGap: rtl ? 18 : 0,
            fontFamily: rtl ? "Plex Arabic Bold" : "Archivo",
            fontSize: title.length > 70 ? 60 : 76,
            lineHeight: rtl ? 1.35 : 1.04,
            maxWidth: 1056,
          }}
        >
          {rtl ? title.split(/\s+/).map((word, i) => <div key={i}>{word}</div>) : title}
        </div>
        <div
          style={{
            display: "flex",
            borderTop: "4px solid #16202c",
            paddingTop: 22,
            fontFamily: rtl ? "Plex Arabic" : "IBM Plex Sans",
            fontSize: 30,
            justifyContent: rtl ? "flex-end" : "flex-start",
          }}
        >
          <div style={{ display: "flex", flexDirection: rtl ? "row-reverse" : "row", gap: 10 }}>
            {offer[locale].map((piece, i) => (
              <div key={i} style={{ display: "flex" }}>
                {piece}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Archivo", data: archivo, weight: 800, style: "normal" },
        { name: "IBM Plex Sans", data: plex, weight: 500, style: "normal" },
        { name: "Plex Arabic Bold", data: arabicBold, weight: 700, style: "normal" },
        { name: "Plex Arabic", data: arabic, weight: 500, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable" },
    },
  );
}
