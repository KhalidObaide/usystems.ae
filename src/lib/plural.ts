/**
 * Pick the right plural form from a simple ICU message such as
 * "{count, plural, one {# day left} other {# days left}}". Used in the browser
 * where loading a full message formatter would cost too much JavaScript.
 */
export function plural(message: string, count: number, locale: string): string {
  const forms: Record<string, string> = {};
  for (const m of message.matchAll(/(=\d+|zero|one|two|few|many|other)\s*\{([^{}]*)\}/g)) forms[m[1]] = m[2];
  const form = forms[`=${count}`] ?? forms[new Intl.PluralRules(locale).select(count)] ?? forms.other ?? "";
  return form.replace(/#/g, String(count));
}
