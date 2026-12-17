/**
 * Normalise a mobile number. UAE numbers typed as 050…, 50…, 97150…,
 * 0097150… or +97150… all become +97150…; other countries must start
 * with + or 00 and their country code. Returns null if it is not a number.
 */
export function normaliseMobile(input: string): string | null {
  let n = input.replace(/[\s\-().]/g, "");
  if (n.startsWith("00")) n = `+${n.slice(2)}`;
  if (/^05\d{8}$/.test(n)) n = `+971${n.slice(1)}`;
  else if (/^5\d{8}$/.test(n)) n = `+971${n}`;
  else if (/^9715\d{8}$/.test(n)) n = `+${n}`;
  if (!/^\+[1-9]\d{7,14}$/.test(n)) return null;
  // A UAE number must be a mobile: +971 5x xxx xxxx.
  if (n.startsWith("+971") && !/^\+9715\d{8}$/.test(n)) return null;
  return n;
}
