import { site, type Tier, type TierId } from "@/config/site";
import type { ModuleSlug } from "@/config/site";
import { modules } from "@/config/modules";

export function getTier(id: TierId): Tier {
  const t = site.tiers.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown tier ${id}`);
  return t;
}

/** Every module a tier includes, following its `includesTier` chain. */
export function tierModules(tier: Tier): Set<ModuleSlug> {
  const out = new Set<ModuleSlug>(tier.addsModules);
  if (tier.includesTier) for (const m of tierModules(getTier(tier.includesTier))) out.add(m);
  return out;
}

/** Every extra a tier includes, following its `includesTier` chain. */
export function tierExtras(tier: Tier): Set<Tier["addsExtras"][number]> {
  const out = new Set(tier.addsExtras);
  if (tier.includesTier) for (const e of tierExtras(getTier(tier.includesTier))) out.add(e);
  return out;
}

/** All extras across tiers, in tier order, for the comparison table. */
export const allExtras = [...new Set(site.tiers.flatMap((t) => t.addsExtras))];

/** Module slugs in flow order. */
export const moduleOrder = modules.map((m) => m.slug);

/** Index of the cheapest tier that covers a monthly invoice count. */
export function tierForInvoices(count: number): number {
  const i = site.tiers.findIndex((t) => t.invoicesPerMonth !== null && count <= t.invoicesPerMonth);
  return i === -1 ? site.tiers.length - 1 : i;
}
