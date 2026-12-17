import "server-only";
import { site } from "@/config/site";
import type { FormKind } from "./schema";

export type Lead = {
  kind: FormKind;
  fields: Record<string, string>;
  page: string;
  locale: string;
  campaign: Record<string, string>;
  receivedAt: string;
};

const labels: Record<string, string> = {
  name: "Name",
  company: "Company",
  mobile: "Mobile",
  email: "Email",
  emirate: "Emirate",
  invoices: "Tax invoices a month",
  system: "Current system",
  language: "Preferred language",
  day: "Preferred day",
  time: "Preferred time",
  mode: "In person or online",
  contact: "Mobile or email",
  message: "Message",
  answers: "Readiness answers",
};

const titles: Record<FormKind, string> = {
  trial: "Free trial request",
  demo: "Demo booking",
  contact: "Contact message",
  readiness: "E-invoicing readiness checklist request",
};

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** The email the owner receives: every field, the page, language and campaign tags. */
export function formatLead(lead: Lead) {
  const rows: [string, string][] = [
    ...Object.entries(lead.fields)
      .filter(([k, v]) => k !== "consent" && v)
      .map(([k, v]) => [labels[k] ?? k, v] as [string, string]),
    ["Page", lead.page],
    ["Site language", lead.locale],
    ...Object.entries(lead.campaign).map(([k, v]) => [k, v] as [string, string]),
    ["Received", lead.receivedAt],
  ];
  const who = lead.fields.company || lead.fields.name;
  const subject = `${titles[lead.kind]}: ${who}`;
  const text = `${titles[lead.kind]}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n`;
  const html = `<h2 style="font-family:sans-serif">${escapeHtml(titles[lead.kind])}</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><th style="text-align:left;padding:6px 12px;border-bottom:1px solid #ddd;vertical-align:top">${escapeHtml(k)}</th><td style="padding:6px 12px;border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>`;
  return { subject, text, html };
}

async function retry<T>(fn: () => Promise<T>, tries = 3): Promise<T> {
  let last: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      return await fn();
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
  throw last;
}

async function sendEmail(lead: Lead): Promise<"resend" | "smtp" | "none"> {
  const to = process.env.LEAD_TO_EMAIL || site.contact.email;
  const from = process.env.LEAD_FROM_EMAIL || `${site.brandName} website <leads@usystems.ae>`;
  const { subject, text, html } = formatLead(lead);
  const replyTo = lead.fields.email || undefined;

  if (process.env.RESEND_API_KEY) {
    await retry(async () => {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject, text, html, reply_to: replyTo }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    });
    return "resend";
  }
  if (process.env.SMTP_HOST) {
    const nodemailer = await import("nodemailer");
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
    await retry(() => transport.sendMail({ from, to, subject, text, html, replyTo }));
    return "smtp";
  }
  return "none";
}

async function postWebhook(body: unknown) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return;
  await retry(async () => {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) throw new Error(`Webhook ${res.status}`);
  });
}

/**
 * Deliver a lead: email to the owner, then the same data as JSON to the
 * webhook. A lead is never lost: if email fails it is logged on the server
 * and the webhook gets an alert. The visitor always sees success.
 */
export async function sendLead(lead: Lead): Promise<void> {
  let emailError: unknown = null;
  let via: string = "none";
  try {
    via = await sendEmail(lead);
  } catch (e) {
    emailError = e;
  }

  if (via === "none" || emailError) {
    // Server log is the last copy of the lead.
    console.error("[lead] email not sent; lead kept here:", JSON.stringify({ lead, error: String(emailError ?? "no email provider set") }));
  }

  try {
    await postWebhook({ type: "lead", ...lead, emailDelivered: !emailError && via !== "none" });
    if (emailError) await postWebhook({ type: "alert", message: "Lead email failed", error: String(emailError), lead });
  } catch (e) {
    console.error("[lead] webhook failed:", String(e), JSON.stringify(lead));
  }
}
