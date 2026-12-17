import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { siteUrl } from "@/lib/seo";

/** Renders one JSON-LD block. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const address = {
  "@type": "PostalAddress",
  streetAddress: "Dubai AI Campus, Innovation One, DIFC Innovation Hub",
  addressLocality: "Dubai",
  addressCountry: "AE",
};

/** The company, as an Organization and a LocalBusiness with address and phone. On every page. */
export function organizationLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: site.brandName,
        url: siteUrl,
        email: site.contact.email,
        telephone: site.contact.phoneTel,
        address,
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#business`,
        name: site.brandName,
        url: `${siteUrl}/${locale}`,
        email: site.contact.email,
        telephone: site.contact.phoneTel,
        address,
        openingHours: "Mo-Su 00:00-23:59",
        parentOrganization: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };
}

/** The product with its price range, from config. On Home and Pricing. */
export function softwareLd(locale: Locale, description: string) {
  const prices = site.tiers.flatMap((t) => (t.priceAed === null ? [] : [t.priceAed]));
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.brandName,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${siteUrl}/${locale}`,
    description,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "AED",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: prices.length,
    },
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}
