// Raising a building one level (the farm's rules; the drawing and the buttons are in view.ts).
import { kind } from './catalogue';
import { BUILDING_MAX, buildingCap, buildingCost, buildingLevel, buildingPrice, isUpgradable } from './blevels';
import { farmLevel, lacking, payMats, type Farm, type Placed } from './logic';

export type BuildingCheck = 'ok' | 'top' | 'farm' | 'stars' | 'mats' | 'no';

/** The price (building points) and materials of the next level of this building. */
export function nextBuildingLevel(item: Placed): { lvl: number; stars: number; cost: Record<string, number> } | null {
  const k = kind(item.kind);
  const lvl = buildingLevel(item);
  if (!isUpgradable(item.kind) || lvl >= BUILDING_MAX) return null;
  return { lvl: lvl + 1, stars: buildingPrice(k.price, lvl), cost: buildingCost(k.cost, lvl) };
}

/** Can this building be raised: it is one that can, not at the top, not beyond what the farm's level allows, and the points and materials are there. */
export function canUpgradeBuilding(farm: Farm, item: Placed, points: number): BuildingCheck {
  const next = nextBuildingLevel(item);
  if (!isUpgradable(item.kind)) return 'no';
  if (!next) return 'top';
  if (buildingLevel(item) >= buildingCap(farmLevel(farm), kind(item.kind).level)) return 'farm';
  if (points < next.stars) return 'stars';
  return lacking(farm, next.cost).length ? 'mats' : 'ok';
}

/** Raises it a level and takes the materials. The caller takes the points. */
export function upgradeBuilding(farm: Farm, id: number): Placed | null {
  const item = farm.items.find((i) => i.id === id);
  if (!item || canUpgradeBuilding(farm, item, Infinity) !== 'ok') return null;
  const next = nextBuildingLevel(item)!;
  payMats(farm, next.cost);
  item.lvl = next.lvl;
  farm.xp += 6;
  return item;
}
