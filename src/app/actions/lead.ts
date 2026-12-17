"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";
import { rateLimited, turnstileOk } from "@/lib/leads/guard";
import { formKinds, validate, type FieldErrors, type FormKind } from "@/lib/leads/schema";
import { sendLead } from "@/lib/leads/send";

export type LeadState = { errors?: FieldErrors; formError?: "spam" | "rateLimit" | "server" };

const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "ref"] as const;

/** Server Action behind every form. Validates again on the server, then delivers the lead. */
export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const kind = String(formData.get("_kind")) as FormKind;
  const locale = String(formData.get("_locale"));
  if (!formKinds.includes(kind) || !(routing.locales as readonly string[]).includes(locale)) return { formError: "server" };

  // Honeypot: people never see this field, bots fill it in. Pretend success.
  if (String(formData.get("website") ?? "") !== "") redirect(`/${locale}/thank-you/${kind}`);

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return { formError: "rateLimit" };
  if (!(await turnstileOk(String(formData.get("cf-turnstile-response") ?? "") || undefined, ip))) return { formError: "spam" };

  const input: Record<string, unknown> = {};
  for (const [k, v] of formData.entries()) if (!k.startsWith("_") && !k.startsWith("$") && typeof v === "string") input[k] = v;
  const result = validate(kind, input);
  if (!result.ok) return { errors: result.errors };

  const campaign: Record<string, string> = {};
  for (const k of CAMPAIGN_KEYS) {
    const v = String(formData.get(`_${k}`) ?? "").slice(0, 120);
    if (v) campaign[k] = v;
  }

  try {
    await sendLead({
      kind,
      fields: result.data,
      page: String(formData.get("_page") ?? "").slice(0, 200),
      locale,
      campaign,
      receivedAt: new Date().toISOString(),
    });
  } catch (e) {
    console.error("[lead] unexpected failure", e);
  }
  redirect(`/${locale}/thank-you/${kind}`);
}
