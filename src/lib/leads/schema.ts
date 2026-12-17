import * as z from "zod/mini";
import { emirates, invoiceRanges, site } from "@/config/site";
import { normaliseMobile } from "./phone";

/*
 * Form rules, shared by the browser and the server (zod/mini keeps the
 * browser bundle small). Error messages are keys under `forms.errors` in the
 * message files, translated on display.
 */

export const formKinds = ["trial", "demo", "contact", "readiness"] as const;
export type FormKind = (typeof formKinds)[number];

const text = (max: number, error: string) => z.string().check(z.trim(), z.minLength(1, error), z.maxLength(max, error));
const optionalText = (max: number) => z.optional(z.string().check(z.trim(), z.maxLength(max)));
const optionalOneOf = <T extends readonly [string, ...string[]]>(values: T) => z.optional(z.union([z.enum(values), z.literal("")]));
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/** A mobile number; UAE formats are normalised to +9715… */
const mobile = z.pipe(
  z.string().check(z.refine((v) => normaliseMobile(v) !== null, "mobile")),
  z.transform((v: string) => normaliseMobile(v) ?? v),
);
const consent = z.literal("on", "consent");
const supportLanguage = z.enum(site.supportLanguages as [string, ...string[]], "choose");

export const schemas = {
  trial: z.object({
    name: text(120, "name"),
    company: text(160, "company"),
    mobile,
    email: z.optional(z.string().check(z.trim(), z.refine((v) => v === "" || isEmail(v), "email"))),
    emirate: optionalOneOf(emirates),
    invoices: optionalOneOf(invoiceRanges),
    system: optionalOneOf(["tally", "excel", "other", "none"]),
    language: supportLanguage,
    consent,
  }),
  demo: z.object({
    name: text(120, "name"),
    company: text(160, "company"),
    mobile,
    day: optionalText(20),
    time: optionalOneOf(["morning", "afternoon", "evening"]),
    language: supportLanguage,
    mode: z.enum(["inPerson", "online"], "choose"),
    consent,
  }),
  contact: z.object({
    name: text(120, "name"),
    contact: z.string().check(z.trim(), z.refine((v) => isEmail(v) || normaliseMobile(v) !== null, "contact")),
    message: text(2000, "message"),
    consent,
  }),
  readiness: z.object({
    name: text(120, "name"),
    company: optionalText(160),
    mobile,
    consent,
    answers: z.optional(z.string().check(z.maxLength(2000))),
  }),
} satisfies Record<FormKind, z.ZodMiniType>;

export type FieldErrors = Partial<Record<string, string>>;

/** Error keys that have their own message; anything else shows "required". */
const errorKeys = new Set(["name", "company", "mobile", "email", "contact", "message", "consent", "choose"]);

/** Validate one form's fields; returns either clean data or error keys per field. */
export function validate(kind: FormKind, input: Record<string, unknown>) {
  const result = schemas[kind].safeParse(input);
  if (result.success) return { ok: true as const, data: result.data as Record<string, string> };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = String(issue.path[0] ?? "form");
    if (!errors[field]) errors[field] = errorKeys.has(issue.message) ? issue.message : "required";
  }
  return { ok: false as const, errors };
}
