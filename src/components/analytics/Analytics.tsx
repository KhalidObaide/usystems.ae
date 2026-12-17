"use client";

import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { GA_ID, getConsent, loadGa, setConsent, track } from "@/lib/analytics";

type Props = { text: string; accept: string; reject: string; privacy: string };

/**
 * Cookie consent banner and the analytics wiring: page views, clicks on any
 * element with data-track, and the first touch on the trial form.
 * Renders nothing when no GA ID is configured (then no analytics cookies exist).
 */
export function Analytics(props: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Show the banner until the visitor chooses; load GA if they already accepted.
  useEffect(() => {
    if (!GA_ID) return;
    const c = getConsent();
    if (c === "granted") loadGa();
    // Reading browser storage after mount; the banner must not render on the server.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(c === null);
    const reopen = () => setOpen(true);
    window.addEventListener("site:consent-open", reopen);
    return () => window.removeEventListener("site:consent-open", reopen);
  }, []);

  // One page view per route.
  useEffect(() => {
    track("page_view", { page_location: window.location.href, page_title: document.title });
  }, [pathname]);

  // Clicks on anything marked data-track (WhatsApp, phone, email, language, pricing…).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]");
      if (!el) return;
      const name = el.dataset.track!;
      if (name === "trial_cta") return;
      const params: Record<string, string> = { position: el.dataset.position ?? "" };
      if (name === "language_switch") params.language = el.dataset.position ?? "";
      if (name === "pricing_tier_select") params.tier = el.dataset.position ?? "";
      track(name, params);
    };
    let trialStarted = false;
    const onFocus = (e: FocusEvent) => {
      const form = (e.target as HTMLElement).closest<HTMLFormElement>("form[data-form]");
      if (form?.dataset.form === "trial" && !trialStarted) {
        trialStarted = true;
        track("trial_form_start");
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  if (!open) return null;
  const choose = (v: "granted" | "denied") => {
    setConsent(v);
    setOpen(false);
    if (v === "granted") track("page_view", { page_location: window.location.href, page_title: document.title });
  };
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={props.privacy}
      className="fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-xl rounded-lg border-2 border-ink bg-card p-4 shadow-xl md:bottom-6"
    >
      <p className="text-ink-soft">
        {props.text}{" "}
        <Link href="/legal/privacy" className="font-semibold text-ink underline underline-offset-2">
          {props.privacy}
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => choose("granted")} className="min-h-11 flex-1 rounded-md bg-ink px-4 font-semibold text-paper">
          {props.accept}
        </button>
        <button type="button" onClick={() => choose("denied")} className="min-h-11 flex-1 rounded-md border-2 border-ink px-4 font-semibold">
          {props.reject}
        </button>
      </div>
    </div>
  );
}

/** Footer button that reopens the consent banner. */
export function CookieSettingsButton({ label }: { label: string }) {
  if (!GA_ID) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("site:consent-open"))}
      className="inline-flex min-h-10 items-center text-paper/85 underline-offset-4 hover:text-paper hover:underline"
    >
      {label}
    </button>
  );
}

/** Sends one event when a page mounts (module_view, form submits on thank-you pages). */
export function TrackOnMount({ name, params }: { name: string; params?: Record<string, string> }) {
  useEffect(() => {
    track(name, params);
    // Once per page view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
