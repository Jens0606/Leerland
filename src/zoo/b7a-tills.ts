// Tills: the gate and every shop, stall and ride that takes a fee keep what guests paid in a till (up to what its level holds) until the child taps
// the coin pin to collect it. Bills are paid from the tills if the wallet runs short, so that nobody is ever on strike just because a coin was not collected.
// A full till is gentle: part of what comes in after that goes straight to the wallet (config). Pure.
import { ITEM, sizeOf } from './catalogue';
import { ENTRANCE } from './layout';
import type { Zoo } from './types';
import { ZOO_CONFIG as C } from './zoo-config';
import { makeTrack, maxLevel, upgradePrice, upgraded, valueAt, type Track } from './b7a-levels';
import { giveCareXp } from './b7a-xp';

export const GATE = 'gate';
export const GATE_TRACK: Track = makeTrack('gate-till', C.tills.gateCap, C.tills.upgrade);
export const SHOP_TRACK: Track = makeTrack('shop-till', C.tills.shopCap, C.tills.upgrade);

/** Whether a placed thing has a till (everything that takes a fee, the zoo shop included). */
export const hasTill = (kind: string): boolean => { const d = ITEM.get(kind); return Boolean(d && d.fee > 0); };
const trackOf = (key: string): Track => (key === GATE ? GATE_TRACK : SHOP_TRACK);

export const tillLevel = (zoo: Pick<Zoo, 'extra'>, key: string): number => zoo.extra.b7a.tills[key]?.lvl ?? 1;
export const tillCap = (zoo: Pick<Zoo, 'extra'>, key: string): number => valueAt(trackOf(key), tillLevel(zoo, key));
export const tillHas = (zoo: Pick<Zoo, 'extra'>, key: string): number => zoo.extra.b7a.tills[key]?.n ?? 0;
export const tillRate = (zoo: Pick<Zoo, 'extra'>, key: string): number => C.tills.rate[Math.min(C.tills.rate.length, tillLevel(zoo, key)) - 1] ?? 1;

/** What a guest paid goes into the till of the place (the wallet when the money is a loss or the amount is nothing). Returns the dollars that went into the till. */
export function payIn(zoo: Zoo, key: string, amount: number): number {
  if (!(amount > 0)) { zoo.dollars += amount; return 0; }
  const t = (zoo.extra.b7a.tills[key] ??= { n: 0, lvl: 1 });
  const add = amount * tillRate(zoo, key);
  const room = Math.max(0, tillCap(zoo, key) - t.n);
  const stored = Math.min(add, room);
  t.n = Math.round((t.n + stored) * 100) / 100;
  const over = add - stored;
  if (over > 0) zoo.dollars += Math.floor(over * C.tills.overflowKeep);
  return stored;
}

/** The child collects a till: the whole dollars go to the wallet (the cents stay). Returns the dollars. */
export function collect(zoo: Zoo, key: string): number {
  const t = zoo.extra.b7a.tills[key];
  if (!t) return 0;
  const n = Math.floor(t.n);
  if (n <= 0) return 0;
  t.n = Math.round((t.n - n) * 100) / 100;
  zoo.dollars += n;
  const b = zoo.extra.b7a;
  b.collected++;
  b.collectedDollars += n;
  giveCareXp(zoo, 1);
  return n;
}

/** The dollars in the tills that a bill could be paid from. */
export const tillTotal = (zoo: Pick<Zoo, 'extra'>): number => Object.values(zoo.extra.b7a.tills).reduce((n, t) => n + Math.floor(t.n), 0);

/** Before the bills of a day: when the wallet cannot cover them, the tills pay the rest (fullest first), so that staff never strike for an uncollected coin. */
export function bankFor(zoo: Zoo, need: number): number {
  let lack = need - zoo.dollars;
  if (lack <= 0) return 0;
  let got = 0;
  const keys = Object.keys(zoo.extra.b7a.tills).sort((a, b) => zoo.extra.b7a.tills[b].n - zoo.extra.b7a.tills[a].n);
  for (const k of keys) {
    if (lack <= 0) break;
    const t = zoo.extra.b7a.tills[k];
    const n = Math.min(Math.floor(t.n), Math.ceil(lack));
    if (n <= 0) continue;
    t.n = Math.round((t.n - n) * 100) / 100;
    zoo.dollars += n;
    lack -= n;
    got += n;
  }
  return got;
}

export function upgradeTill(zoo: Zoo, key: string): { ok: true; lvl: number; cost: number } | { ok: false; why: 'max' | 'money' } {
  const t = (zoo.extra.b7a.tills[key] ??= { n: 0, lvl: 1 });
  const r = upgraded(trackOf(key), t.lvl, zoo.dollars);
  if (!r.ok) return r;
  t.lvl = r.lvl;
  zoo.dollars = r.dollars;
  return { ok: true, lvl: r.lvl, cost: r.cost };
}
export const tillUpgradePrice = (zoo: Pick<Zoo, 'extra'>, key: string): number | null => upgradePrice(trackOf(key), tillLevel(zoo, key));
export const tillMaxLevel = (key: string): number => maxLevel(trackOf(key));

/** Things that are gone: what was in their till goes to the wallet. (Once a few seconds.) */
export function pruneTills(zoo: Zoo): void {
  const t = zoo.extra.b7a.tills;
  for (const k of Object.keys(t)) {
    if (k === GATE) continue;
    if (!zoo.items.some((i) => String(i.id) === k)) { zoo.dollars += Math.floor(t[k].n); delete t[k]; }
  }
}

export interface TillPin { key: string; /** the middle of the building, in tiles */ x: number; y: number; n: number; full: boolean; kind: string }
/** The coin pins: every till that holds enough to be worth a tap. */
export function tillPins(zoo: Zoo): TillPin[] {
  const out: TillPin[] = [];
  for (const [k, t] of Object.entries(zoo.extra.b7a.tills)) {
    if (t.n < C.tills.pinAt) continue;
    if (k === GATE) { out.push({ key: k, x: ENTRANCE.x + 0.5, y: ENTRANCE.y + 0.5, n: Math.floor(t.n), full: t.n >= tillCap(zoo, k) * C.tills.fullAt, kind: 'gate' }); continue; }
    const it = zoo.items.find((i) => String(i.id) === k);
    const d = it && ITEM.get(it.kind);
    if (!it || !d) continue;
    const s = sizeOf(d, it);
    out.push({ key: k, x: it.x + s.w / 2, y: it.y + s.h / 2, n: Math.floor(t.n), full: t.n >= tillCap(zoo, k) * C.tills.fullAt, kind: it.kind });
  }
  return out;
}
