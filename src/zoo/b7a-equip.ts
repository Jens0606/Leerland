// Equipment with charges: troughs, water and toys run down as the animals of a pen use them, and the child refills them (feeders, water) or repairs them
// (toys) for a few cheap dollars; an upgrade level holds more charges. Nothing here is ever a fail state: an empty thing just stops helping and the
// animals are a little less happy until it is refilled. Pure.
import { ITEM } from './catalogue';
import { animalsIn } from './habitat';
import type { Exhibit, Layout } from './layout';
import type { Placed, Zoo } from './types';
import { EQUIP_KINDS, ZOO_CONFIG as C, type EquipClass } from './zoo-config';
import { makeTrack, upgradePrice, upgraded, valueAt, type Track } from './b7a-levels';
import { giveCareXp } from './b7a-xp';

export const GEAR_TRACK: Track = makeTrack('gear', C.equip.maxCharges, C.equip.upgrade);
export const equipClass = (kind: string): EquipClass | null => EQUIP_KINDS[kind] ?? null;
export const hasGear = (kind: string): boolean => kind in EQUIP_KINDS && ITEM.has(kind);

/** The charges of a thing (a new one starts full). */
export function gearOf(zoo: Pick<Zoo, 'extra'>, it: Pick<Placed, 'id'>): { c: number; lvl: number; max: number } {
  const g = (zoo.extra.b7a.gear[String(it.id)] ??= { c: valueAt(GEAR_TRACK, 1), lvl: 1 });
  const max = valueAt(GEAR_TRACK, g.lvl);
  g.c = Math.max(0, Math.min(max, g.c));
  return { c: g.c, lvl: g.lvl, max };
}
export const chargeShare = (zoo: Pick<Zoo, 'extra'>, it: Pick<Placed, 'id'>): number => { const g = gearOf(zoo, it); return g.max ? g.c / g.max : 0; };
export const isEmpty = (zoo: Pick<Zoo, 'extra'>, it: Pick<Placed, 'id'>): boolean => gearOf(zoo, it).c < 1;
export const isLow = (zoo: Pick<Zoo, 'extra'>, it: Pick<Placed, 'id'>): boolean => chargeShare(zoo, it) <= C.equip.lowAt;

/** What a refill (or a repair, for a toy) costs: the charges that are missing times the price of one, at least $1 when anything is missing. */
export function refillCost(zoo: Pick<Zoo, 'extra'>, it: Placed): { missing: number; cost: number } {
  const cls = equipClass(it.kind);
  const g = gearOf(zoo, it);
  const missing = Math.ceil(g.max - g.c);
  if (!cls || missing <= 0) return { missing: 0, cost: 0 };
  return { missing, cost: Math.max(1, Math.round(missing * C.equip.refillCost[cls])) };
}

export type RefillResult = { ok: true; cost: number } | { ok: false; why: 'full' | 'money' | 'nothing' };
export function refill(zoo: Zoo, itemId: number): RefillResult {
  const it = zoo.items.find((i) => i.id === itemId);
  if (!it || !equipClass(it.kind)) return { ok: false, why: 'nothing' };
  const q = refillCost(zoo, it);
  if (!q.missing) return { ok: false, why: 'full' };
  if (zoo.dollars < q.cost) return { ok: false, why: 'money' };
  zoo.dollars -= q.cost;
  const g = gearOf(zoo, it);
  zoo.extra.b7a.gear[String(it.id)].c = g.max;
  zoo.extra.b7a.refilled++;
  giveCareXp(zoo, 2);
  return { ok: true, cost: q.cost };
}

export const gearUpgradePrice = (zoo: Pick<Zoo, 'extra'>, it: Pick<Placed, 'id'>): number | null => upgradePrice(GEAR_TRACK, gearOf(zoo, it).lvl);
/** Upgrades a thing one level (it is filled up to the new most). */
export function upgradeGear(zoo: Zoo, itemId: number): { ok: true; lvl: number; cost: number } | { ok: false; why: 'max' | 'money' | 'nothing' } {
  const it = zoo.items.find((i) => i.id === itemId);
  if (!it || !equipClass(it.kind)) return { ok: false, why: 'nothing' };
  const g = gearOf(zoo, it);
  const r = upgraded(GEAR_TRACK, g.lvl, zoo.dollars);
  if (!r.ok) return r;
  const rec = zoo.extra.b7a.gear[String(it.id)];
  rec.lvl = r.lvl;
  rec.c = valueAt(GEAR_TRACK, r.lvl);
  zoo.dollars = r.dollars;
  return { ok: true, lvl: r.lvl, cost: r.cost };
}

/** Every little while: the things in a pen with animals lose charges in step with how many animals use them; gear of things that are gone is let go. */
export function stepGear(zoo: Zoo, L: Layout, gm: number): void {
  const live = new Set<string>();
  for (const ex of L.exhibits) {
    const gear = ex.items.filter((i) => hasGear(i.kind));
    for (const it of gear) live.add(String(it.id));
    if (!gear.length) continue;
    const n = Math.min(C.equip.useAnimals, animalsIn(zoo, L, ex).length);
    for (const it of gear) {
      const g = gearOf(zoo, it);
      if (!n) continue;
      zoo.extra.b7a.gear[String(it.id)].c = Math.max(0, g.c - (n * gm) / C.equip.useEvery);
    }
  }
  for (const it of zoo.items) if (hasGear(it.kind)) live.add(String(it.id));
  for (const k of Object.keys(zoo.extra.b7a.gear)) if (!live.has(k)) delete zoo.extra.b7a.gear[k];
}

/** Whether a pen has a thing of this class that still has charges (the animals can use it). */
export const working = (zoo: Pick<Zoo, 'extra'>, ex: Pick<Exhibit, 'items'>, cls: EquipClass): boolean => ex.items.some((i) => equipClass(i.kind) === cls && !isEmpty(zoo, i));

/** How much less happy (target points) the animals of a pen are for the empty things in it. 0 for a pen with nothing empty. */
export function emptyPenalty(zoo: Pick<Zoo, 'extra'>, ex: Pick<Exhibit, 'items'> | undefined): number {
  if (!ex) return 0;
  let n = 0;
  for (const i of ex.items) {
    if (!hasGear(i.kind)) continue;
    const g = zoo.extra.b7a.gear[String(i.id)];
    if (g && g.c < 1) n++;
  }
  return Math.min(C.equip.maxPenalty, n * C.equip.emptyPenalty);
}

export interface GearPin { id: number; cls: EquipClass; x: number; y: number; empty: boolean; ex: number }
/** The pins of things that are low on charges (only in a pen that has animals). */
export function gearPins(zoo: Zoo, L: Layout): GearPin[] {
  const out: GearPin[] = [];
  for (const ex of L.exhibits) {
    if (!animalsIn(zoo, L, ex).length) continue;
    for (const it of ex.items) {
      const cls = equipClass(it.kind);
      const d = ITEM.get(it.kind);
      if (!cls || !d || !isLow(zoo, it)) continue;
      out.push({ id: it.id, cls, x: it.x + d.w / 2, y: it.y + d.h / 2, empty: isEmpty(zoo, it), ex: ex.id });
    }
  }
  return out;
}
