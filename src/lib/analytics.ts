/*
 * Google Analytics 4 through one thin wrapper. Nothing is sent, and the GA
 * script is not even loaded, until the visitor accepts analytics cookies.
 * Events never carry personal data: only page, position, module or result.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
const KEY = "analytics-consent";

export type Consent = "granted" | "denied" | null;

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: "granted" | "denied") {
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  if (value === "granted") loadGa();
  window.dispatchEvent(new Event("site:consent"));
}

let loaded = false;

/** Inject gtag.js once. Events queued in dataLayer before it loads are kept. */
export function loadGa() {
  if (loaded || !GA_ID || typeof window === "undefined") return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { anonymize_ip: true, send_page_view: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

/** Send one event, only after consent. */
export function track(name: string, params: Record<string, string | number> = {}) {
  if (!GA_ID || getConsent() !== "granted") return;
  loadGa();
  window.gtag?.("event", name, { page: window.location.pathname, ...params });
}
