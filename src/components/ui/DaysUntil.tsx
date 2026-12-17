"use client";

import { useSyncExternalStore } from "react";
import { daysUntil } from "@/lib/format";

const noop = () => () => {};

/** "{days} days from today", counted in the visitor's browser so a static page never goes stale. */
export function DaysUntil({ iso, template }: { iso: string; template: string }) {
  const days = useSyncExternalStore(noop, () => daysUntil(iso), () => null);
  if (days === null || days <= 0) return null;
  return <>{template.replace("{days}", String(days))}</>;
}
