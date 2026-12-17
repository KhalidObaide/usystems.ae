"use client";

import { useSyncExternalStore } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappHref } from "@/lib/whatsapp";

const noop = () => () => {};
let cached: string | null | undefined;
function readWho(): string | null {
  if (cached !== undefined) return cached;
  try {
    cached = sessionStorage.getItem("lead-who");
  } catch {
    cached = null;
  }
  return cached;
}

/** WhatsApp button whose message carries the visitor's name and company from the form just sent. */
export function ThankYouWhatsApp({
  label,
  withCompany,
  withName,
  anonymous,
}: {
  label: string;
  withCompany: string;
  withName: string;
  anonymous: string;
}) {
  const raw = useSyncExternalStore(noop, readWho, () => null);
  let message = anonymous;
  try {
    const who = raw ? (JSON.parse(raw) as { name?: string; company?: string }) : {};
    if (who.name && who.company) message = withCompany.replace("{name}", who.name).replace("{company}", who.company);
    else if (who.name) message = withName.replace("{name}", who.name);
  } catch {}
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener"
      data-track="whatsapp_click"
      data-position="thank-you"
      className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-whatsapp px-6 text-lg font-semibold text-whatsapp-ink shadow-[0_2px_0_0_#159447] hover:bg-whatsapp-hover"
    >
      <WhatsAppIcon className="size-5" />
      {label}
    </a>
  );
}
