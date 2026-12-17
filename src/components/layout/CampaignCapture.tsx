"use client";

import { useEffect } from "react";

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "ref"] as const;

/**
 * Keeps utm_* and ref from the landing URL for the browser session, so every
 * lead carries them (printed cards link to e.g. /ar?ref=card-qusais).
 */
export function CampaignCapture() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const found: Record<string, string> = {};
      for (const k of KEYS) {
        const v = params.get(k);
        if (v) found[k] = v.slice(0, 120);
      }
      if (Object.keys(found).length) {
        const kept = JSON.parse(sessionStorage.getItem("campaign") ?? "{}") as Record<string, string>;
        sessionStorage.setItem("campaign", JSON.stringify({ ...kept, ...found }));
      }
    } catch {}
  }, []);
  return null;
}
