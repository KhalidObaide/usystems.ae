/**
 * All business facts for usystems.ae live in this file and nowhere else.
 * Change a price, date, phone number or language here and every page in
 * every language updates. Do not hard-code these values in components
 * or translation files.
 */

export type LocaleCode = "en" | "ar";

/** Languages our support team actually staffs. Never add one that is not staffed. */
export type SupportLanguage = "en" | "ar" | "ur" | "ps" | "hi" | "ml" | "bn" | "fa";

export type TierId = "distributor" | "wholesale" | "enterprise";

export type ModuleSlug =
  | "imports-landed-cost"
  | "stock-batch-expiry"
  | "sales-tax-invoices"
  | "van-sales"
  | "credit-cheques"
  | "accounts-vat"
  | "e-invoicing"
  | "payroll-staff";

export interface Tier {
  id: TierId;
  /** Monthly price in AED excluding VAT. `null` means "Contact us". */
  priceAed: number | null;
  /** Max tax invoices per month. `null` means no upper limit (custom). */
  invoicesPerMonth: number | null;
  /** For Enterprise: the lower bound shown as "Above X". */
  invoicesAbove?: number;
  /** `null` means custom. */
  users: number | null;
  warehouses: number | null;
  vans: number | null;
  /** The tier whose modules this tier includes, plus its own additions. */
  includesTier: TierId | null;
  /** Module slugs added at this tier (on top of `includesTier`). */
  addsModules: ModuleSlug[];
  /** Extra items added at this tier, keyed for translation. */
  addsExtras: Array<"multiCompany" | "prioritySupport" | "marginByBrand" | "customWorkflows" | "integrations">;
  mostPopular?: boolean;
}

/**
 * The plans, cheapest first. The last plan has no price: visitors contact us.
 * The "from AED …" price in the offer is the cheapest priced plan.
 */
const tiers: Tier[] = [
  {
    id: "distributor",
    priceAed: 549,
    invoicesPerMonth: 1500,
    users: 12,
    warehouses: 3,
    vans: 5,
    includesTier: null,
    addsModules: [
      "imports-landed-cost",
      "stock-batch-expiry",
      "sales-tax-invoices",
      "van-sales",
      "e-invoicing",
      "credit-cheques",
      "accounts-vat",
      "payroll-staff",
    ],
    addsExtras: ["marginByBrand"],
    mostPopular: true,
  },
  {
    id: "wholesale",
    priceAed: 990,
    invoicesPerMonth: 4000,
    users: 25,
    warehouses: 6,
    vans: 12,
    includesTier: "distributor",
    addsModules: [],
    addsExtras: ["multiCompany", "prioritySupport"],
  },
  {
    id: "enterprise",
    priceAed: null,
    invoicesPerMonth: null,
    invoicesAbove: 4000,
    users: null,
    warehouses: null,
    vans: null,
    includesTier: "wholesale",
    addsModules: [],
    addsExtras: ["customWorkflows", "integrations"],
  },
];

const fromPriceAed = Math.min(...tiers.flatMap((t) => (t.priceAed === null ? [] : [t.priceAed])));

export const site = {
  /** Placeholder until the owner confirms the product name and logo. */
  brandName: "usystems",
  domain: "https://usystems.ae",

  contact: {
    phoneDisplay: "+971 58 278 3369",
    phoneTel: "+971582783369",
    whatsappNumber: "971582783369",
    whatsappUrl: "https://wa.me/971582783369",
    email: "contact@usystems.ae",
    /** Address lines; kept in English Latin text because that is how it is registered. */
    addressLines: ["Dubai AI Campus, Innovation One", "DIFC Innovation Hub", "Dubai, United Arab Emirates"],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Innovation+One+DIFC+Innovation+Hub+Dubai",
  },

  /** Hidden in the footer until the owner provides it. Never invent one. */
  tradeLicenceNumber: null as string | null,

  /** Staffed support languages, in display order. */
  supportLanguages: ["en", "ar", "ur", "ps", "hi"] as SupportLanguage[],
  supportHours: "24/7" as const,

  offer: {
    freeSetup: true,
    freeMonths: 3,
    cardNeeded: false,
    /** Cheapest priced plan, worked out from `tiers` below. */
    fromPriceAed,
    dataMigrationIncluded: true,
    vatRatePercent: 5,
    /** Price of one extra van a month, on any plan. */
    extraVanAed: 100,
    /** Migration typically takes this many working days. */
    migrationDays: { min: 5, max: 10 },
    /** We promise to call back within this many working hours after a form. */
    callbackHours: 1,
  },

  tiers,

  /** Answer to "Are e-invoicing provider fees included?" — keyed per locale in content; this flag selects the default wording. */
  providerFeesIncluded: false,

  eInvoicing: {
    /** ISO dates (Asia/Dubai). */
    appointProviderBy: "2027-03-31",
    issueFrom: "2027-07-01",
    revenueThresholdAed: 50_000_000,
    fines: {
      notImplementedAed: 5000,
      perFurtherMonthAed: 5000,
      maxIn12MonthsAed: 50_000,
      perInvoiceAed: 100,
      perInvoiceMonthlyCapAed: 5000,
    },
    /**
     * ISO date when a person last checked these facts against the official
     * sources. `null` until the owner confirms them; pages then say "not yet checked".
     */
    lastChecked: null as string | null,
    sources: {
      mof: "https://mof.gov.ae/einvoicing/",
      fta: "https://tax.gov.ae/en/",
    },
  },

  /**
   * The launch video under the home hero, per language. `null` hides the
   * section for that language (the video's on-screen text is English, so the
   * Arabic page waits for an Arabic cut). Give a changed file a new name:
   * files in /public/video are cached for a year.
   */
  media: {
    demoVideo: {
      en: { src: "/video/usystems-launch-en-v1.mp4", poster: "/video/usystems-launch-en-v1-poster.webp", seconds: 25 },
      ar: null,
    } as Record<LocaleCode, { src: string; poster: string; seconds: number } | null>,
  },

  /** E-invoicing partner names; empty until confirmed. Never show a logo. */
  eInvoicingPartners: [] as string[],
} as const;

export type Site = typeof site;

/** "Tax invoices a month" choices in the trial form and the readiness check. */
export const invoiceRanges = ["upTo100", "upTo500", "upTo1500", "more"] as const;
export type InvoiceRange = (typeof invoiceRanges)[number];

export const emirates = [
  "dubai",
  "sharjah",
  "ajman",
  "abuDhabi",
  "rasAlKhaimah",
  "ummAlQuwain",
  "fujairah",
] as const;
