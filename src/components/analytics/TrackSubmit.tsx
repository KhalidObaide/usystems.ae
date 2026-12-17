"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** On a thank-you page: send `<form>_form_submit` once, only right after a real submission. */
export function TrackSubmit({ kind }: { kind: string }) {
  useEffect(() => {
    try {
      if (sessionStorage.getItem("lead-submitted") !== kind) return;
      sessionStorage.removeItem("lead-submitted");
    } catch {
      return;
    }
    track(`${kind}_form_submit`);
  }, [kind]);
  return null;
}
