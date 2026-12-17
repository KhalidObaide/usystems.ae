import type { Metadata, Viewport } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import { site } from "@/config/site";
import { Analytics } from "@/components/analytics/Analytics";
import { CampaignCapture } from "@/components/layout/CampaignCapture";
import { ContactRail } from "@/components/layout/ContactRail";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DeadlineBar, deadlineBarScript } from "@/components/sections/DeadlineBar";
import { JsonLd, organizationLd } from "@/components/seo/JsonLd";
import { LocaleProvider } from "@/i18n/navigation";
import { dirOf, routing, type Locale } from "@/i18n/routing";
import { fontPreloads } from "@/lib/fonts";
import { formatDate } from "@/lib/format";
import { siteUrl } from "@/lib/seo";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#f6f2e9",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  for (const href of fontPreloads[locale as Locale]) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return {
    metadataBase: new URL(siteUrl),
    title: { default: site.brandName, template: `%s · ${site.brandName}` },
    description: t("meta.siteDescription", { months: site.offer.freeMonths }),
    applicationName: site.brandName,
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale });
  for (const href of fontPreloads[locale as Locale]) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    <html lang={locale} dir={dirOf(locale as Locale)}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: deadlineBarScript }} />
        <JsonLd data={organizationLd(locale as Locale)} />
      </head>
      <body className="flex min-h-dvh flex-col pb-bottom-bar md:pb-0">
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:start-3 focus:top-3"
        >
          {t("common.skipToContent")}
        </a>
        {/* Client parts get finished text as props; only the locale is shared. */}
        <LocaleProvider locale={locale as Locale}>
          <CampaignCapture />
          <DeadlineBar
            locale={locale}
            copy={{
              appoint: t("deadline.appoint", { date: formatDate(site.eInvoicing.appointProviderBy, locale as Locale) }),
              starts: t("deadline.starts", { date: formatDate(site.eInvoicing.issueFrom, locale as Locale) }),
              daysLeft: t.raw("deadline.daysLeft") as string,
              check: t("deadline.check"),
              dismiss: t("deadline.dismiss"),
            }}
          />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <ContactRail />
          <Analytics text={t("consent.text")} accept={t("consent.accept")} reject={t("consent.reject")} privacy={t("consent.privacy")} />
        </LocaleProvider>
      </body>
    </html>
  );
}
