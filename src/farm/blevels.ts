// Levels 1 to 5 for the working buildings of the farm (barn, silo, storehouse,
// warehouse and the three water makers), in the same way as for the workers:
// the farm must have grown too before a building may be raised.
// Pure rules, without any drawing: the farm's own rules (logic.ts) read the
// bonuses from here, and the upgrade itself is in upgrade-building.ts.
import type { Placed } from './logic';

export const BUILDING_MAX = 5;

/** The buildings that can be raised, and what each one does better when it is. */
export const UPGRADABLE: ReadonlySet<string> = new Set(['barn', 'silo', 'storehouse', 'warehouse', 'well', 'windpump', 'dam']);

export const isUpgradable = (kindId: string): boolean => UPGRADABLE.has(kindId);

/** The level of a placed building (a farm from before the levels has none: 1). */
export const buildingLevel = (item: Pick<Placed, 'lvl'>): number => Math.max(1, Math.min(BUILDING_MAX, Math.floor(item.lvl ?? 1)));

/** Extra things per harvest (silo) or per collecting (barn), by level. Level 1 is what the farm always had. */
const EXTRA = [1, 2, 3, 4, 5];
export const extraOf = (lvl: number): number => EXTRA[Math.max(1, Math.min(BUILDING_MAX, lvl)) - 1];

/** Extra room, in the store, by level (the storehouse and the warehouse). */
export const roomAt = (base: number, lvl: number): number => Math.round(base * (1 + 0.25 * (Math.max(1, Math.min(BUILDING_MAX, lvl)) - 1)));

/** Extra water for every round, by level (the well, wind pump and dam). */
const RAIN_PLUS = [0, 0, 1, 1, 2];
export const rainAt = (base: number, lvl: number): number => base + RAIN_PLUS[Math.max(1, Math.min(BUILDING_MAX, lvl)) - 1];

/** The best level a building may be raised to: the farm must be four levels further on for each step beyond the level the building opened at. */
export const buildingCap = (farmLevel: number, openedAt: number): number => Math.max(1, Math.min(BUILDING_MAX, 1 + Math.floor((farmLevel - openedAt) / 4)));

/** What it costs, in building points, to take a building from this level to the next. */
export const buildingPrice = (basePrice: number, lvl: number): number => Math.max(6, Math.ceil(basePrice * 0.6 * lvl));

/** The materials for it: a third of what the building took, for every level it has. */
export function buildingCost(cost: Partial<Record<string, number>> | undefined, lvl: number): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [m, n] of Object.entries(cost ?? {})) out[m] = Math.max(1, Math.ceil(((n ?? 0) * lvl) / 3));
  return out;
}
