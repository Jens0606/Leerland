// Batch 5, the rules: the zoo shop (prices the child sets, guests buy by mood), the night safari, the zoo train, themed zones, skins, tours that
// a guide leads over a few pens, and the extra beds of the animal hospital. Pure (the zoo and a random function in, changes and events out):
// the panels are in view-b5.ts, the words in text-b5.ts, the saved numbers in b5-state.ts.
import { BLOCK, ITEM, landPrice } from './catalogue';
import { cardOf } from './cards';
import { onDuty } from './crew';
import { speciesOf } from './data';
import { NOCTURNAL, phaseOf } from './hours';
import { idx, inside, route, type Layout } from './layout';
import { RESCUE } from './rescue';
import { HOSP, MAX_HOSP, hospLevel } from './b5-hosp';
import { giveXp } from './b4-staff';
import { PRICE_CAP, SOUVENIRS, SKINS, ZONE_THEMES, priceBounds, type Souvenir } from './b5-state';
import type { Zoo, ZooAnimal, ZooVisitor } from './types';

export const SHOP_ID = 'zoo-shop';
export const TRAIN_ID = 'zoo-train';
/** At most this many zoo trains (each draws a loop of track and a little train, so the count keeps the picture light). */
export const TRAIN_CAP = 2;

const clamp = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, v));
const clampI = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, Math.round(v)));

/** What batch 5 tells the screen. */
export type B5Ev =
  | { type: 'b5'; k: 'sale'; x: number; y: number; n: number; kind: string }
  | { type: 'b5'; k: 'tour-start'; riders: number; dollars: number }
  | { type: 'b5'; k: 'tour-stop'; sp: string; fact: string; x: number; y: number }
  | { type: 'b5'; k: 'tour-end'; riders: number; facts: number; dollars: number }
  | { type: 'b5'; k: 'ward-well'; sp: string }
  | { type: 'b5'; k: 'milestone'; what: 'sales' };

// ----- the zoo shop -----

export const hasShop = (zoo: Pick<Zoo, 'items'>): boolean => zoo.items.some((i) => i.kind === SHOP_ID);
export const shopOf = (id: string): Souvenir => SOUVENIRS.find((s) => s.id === id) ?? SOUVENIRS[0];
export const shopPrice = (zoo: Pick<Zoo, 'extra'>, id: string): number => zoo.extra.b5.shop.price[id] ?? shopOf(id).start;
/** Profit on one sale: the price less what it cost the zoo. */
export const profitOf = (s: Souvenir, price: number): number => price - s.cost;

/** The child sets a price; it stays between the cost (no profit) and three times the cost. Returns the price now set. */
export function setShopPrice(zoo: Zoo, id: string, price: number): number {
  const s = shopOf(id);
  const [lo, hi] = priceBounds(s);
  const p = clampI(price, lo, hi);
  zoo.extra.b5.shop.price[s.id] = p;
  return p;
}

/** The price a guest thinks fair: twice what it costs. */
export const fairPrice = (s: Souvenir): number => s.cost * 2;
/** How likely a guest in a mood (0..100) is to buy at a price: cheap sells nearly always, dear sells now and then, a cheerful guest spends more freely. */
export function buyChance(s: Souvenir, price: number, mood: number): number {
  const ratio = price / fairPrice(s);
  return clamp(1.3 - 0.6 * ratio + (mood - 50) / 200, 0.04, 0.97);
}
/** A word for the child: is the price low, fair or high (against what guests think fair)? */
export const priceTone = (s: Souvenir, price: number): 'low' | 'fair' | 'high' => (price < fairPrice(s) * 0.8 ? 'low' : price > fairPrice(s) * 1.25 ? 'high' : 'fair');

/** The shop day counter (so that "sold today" starts again each zoo day). */
function shopDay(zoo: Zoo): void {
  const sh = zoo.extra.b5.shop;
  if (sh.day !== zoo.day) { sh.day = zoo.day; sh.todayN = 0; sh.todayProfit = 0; }
}

/**
 * A guest has finished at the shop: kids like plush toys and sweets, grown-ups cards and shirts, and a guest buys one thing when the price feels right
 * for the mood. Returns what was sold (the guest's money and the zoo's dollars are changed here), or null.
 */
export function shopVisit(zoo: Zoo, v: Pick<ZooVisitor, 'money' | 'mood' | 'role'>, rnd: () => number): { kind: string; price: number; cost: number } | null {
  shopDay(zoo);
  const kid = v.role === 'child';
  const order = [...SOUVENIRS].sort((a, b) => Number(b.kid === kid) - Number(a.kid === kid) + (rnd() - 0.5) * 0.9);
  for (const s of order) {
    const price = shopPrice(zoo, s.id);
    if (price > v.money) continue;
    if (rnd() >= buyChance(s, price, v.mood)) continue;
    v.money -= price;
    const net = price - s.cost;
    zoo.dollars += net;
    zoo.stats.incomeToday += price;
    zoo.stats.costToday += s.cost;
    zoo.stats.guestMoney += net;
    const sh = zoo.extra.b5.shop;
    sh.sold[s.id] = (sh.sold[s.id] ?? 0) + 1;
    sh.revenue += price;
    sh.profit += net;
    sh.todayN++;
    sh.todayProfit += net;
    return { kind: s.id, price, cost: s.cost };
  }
  return null;
}
export const salesTotal = (zoo: Pick<Zoo, 'extra'>): number => Object.values(zoo.extra.b5.shop.sold).reduce((a, b) => a + b, 0);

// ----- the night safari -----

export interface SafariLevel { cost: number; share: number; worth: number }
/** Level 0: the plain night zoo. Level 1: a lantern walk. Level 2: the glow safari (more guests, a ticket that feels worth more, fireflies). */
export const SAFARI: readonly SafariLevel[] = [{ cost: 0, share: 1, worth: 1 }, { cost: 900, share: 1.3, worth: 1.2 }, { cost: 2400, share: 1.6, worth: 1.4 }];
export const safariLevel = (zoo: Pick<Zoo, 'extra'>): number => clampI(zoo.extra.b5.safari, 0, SAFARI.length - 1);
export const safariShare = (zoo: Pick<Zoo, 'extra'>): number => SAFARI[safariLevel(zoo)].share;
export const safariWorth = (zoo: Pick<Zoo, 'extra'>): number => SAFARI[safariLevel(zoo)].worth;
/** The kinds in the zoo that are awake at night (ids, once each). */
export const nightKinds = (zoo: Pick<Zoo, 'animals'>): string[] => [...new Set(zoo.animals.filter((a) => NOCTURNAL.has(a.sp)).map((a) => a.sp))];
export type Buy = { ok: true; cost: number } | { ok: false; why: 'money' | 'max' | 'need' };
export function buySafari(zoo: Zoo): Buy {
  const next = safariLevel(zoo) + 1;
  if (next >= SAFARI.length) return { ok: false, why: 'max' };
  if (zoo.dollars < SAFARI[next].cost) return { ok: false, why: 'money' };
  zoo.dollars -= SAFARI[next].cost;
  zoo.extra.b5.safari = next;
  return { ok: true, cost: SAFARI[next].cost };
}

// ----- the zoo train -----

export const trainCount = (zoo: Pick<Zoo, 'items'>): number => zoo.items.filter((i) => i.kind === TRAIN_ID).length;
export const trainFull = (zoo: Pick<Zoo, 'items'>): boolean => trainCount(zoo) >= TRAIN_CAP;
/** The fee for a ride on the zoo train, as the child set it. */
export const trainFee = (zoo: Pick<Zoo, 'extra'>): number => zoo.extra.b5.trainFee;
export function setTrainFee(zoo: Zoo, n: number): number {
  zoo.extra.b5.trainFee = clampI(n, 1, 10);
  return zoo.extra.b5.trainFee;
}
/** A guest has ridden the train (counts and dollars; the money itself moved in the sim). */
export function noteRide(zoo: Zoo, fee: number): void {
  zoo.extra.b5.rides++;
  zoo.extra.b5.rideDollars += fee;
}

// ----- zones -----

export const blockKey = (x: number, y: number): string => `${Math.floor(x / BLOCK)},${Math.floor(y / BLOCK)}`;
/** The first zone costs this; each zone that already has a theme makes the next one a little dearer. */
export const ZONE_BASE = 120;
export const ZONE_STEP = 60;
export const zoneCost = (zoo: Pick<Zoo, 'extra'>): number => ZONE_BASE + ZONE_STEP * Object.keys(zoo.extra.b5.zones).length;
/** The price of the next three plots of land (they rise with every plot owned; the buying itself is the land tool's). */
export const nextPlots = (zoo: Pick<Zoo, 'land'>, n = 3): number[] => Array.from({ length: n }, (_, i) => landPrice(zoo.land.length + i));
export const zoneName = (zoo: Pick<Zoo, 'land'>, key: string): number => zoo.land.indexOf(key) + 1;

/** Gives a block of land a theme (the first time costs dollars; changing it again is free; null takes the theme off). */
export function setZone(zoo: Zoo, key: string, theme: string | null): Buy {
  if (!zoo.land.includes(key)) return { ok: false, why: 'need' };
  const zones = zoo.extra.b5.zones;
  if (theme === null) { delete zones[key]; return { ok: true, cost: 0 }; }
  if (!(ZONE_THEMES as readonly string[]).includes(theme)) return { ok: false, why: 'need' };
  const cost = zones[key] ? 0 : zoneCost(zoo);
  if (zoo.dollars < cost) return { ok: false, why: 'money' };
  zoo.dollars -= cost;
  zones[key] = theme;
  return { ok: true, cost };
}

export interface ZoneRow { key: string; theme: string; zone: number; pens: number; match: number }
export interface ZoneReport { rows: ZoneRow[]; match: number; mult: number }
/** Each themed zone: the pens inside it and how many of them keep animals of that home (the majority of their animals). */
export function zoneReport(zoo: Pick<Zoo, 'extra' | 'land'>, L: Layout, byEx: ReadonlyMap<number, ZooAnimal[]>): ZoneReport {
  const zones = zoo.extra.b5.zones;
  const rows = new Map<string, ZoneRow>();
  for (const [k, theme] of Object.entries(zones)) rows.set(k, { key: k, theme, zone: zoneName(zoo, k), pens: 0, match: 0 });
  if (rows.size) {
    for (const ex of L.exhibits) {
      if (!ex.tiles.length) continue;
      const row = rows.get(blockKey(ex.tiles[0][0], ex.tiles[0][1]));
      if (!row) continue;
      row.pens++;
      const all = byEx.get(ex.id) ?? [];
      if (all.length && all.filter((a) => speciesOf(a.sp)?.habitat === row.theme).length * 2 > all.length) row.match++;
    }
  }
  const list = [...rows.values()];
  const match = list.reduce((n, r) => n + r.match, 0);
  return { rows: list, match, mult: 1 + Math.min(0.12, 0.02 * match) };
}

// ----- skins -----

export const SKIN_COST: Readonly<Record<string, number>> = { classic: 0, jungle: 400, winter: 400, fairground: 500 };
export function chooseSkin(zoo: Zoo, id: string): Buy {
  const b = zoo.extra.b5;
  if (!(SKINS as readonly string[]).includes(id)) return { ok: false, why: 'need' };
  if (b.skins.includes(id)) { b.skin = id; return { ok: true, cost: 0 }; }
  const cost = SKIN_COST[id] ?? 0;
  if (zoo.dollars < cost) return { ok: false, why: 'money' };
  zoo.dollars -= cost;
  b.skins.push(id);
  b.skin = id;
  return { ok: true, cost };
}

// ----- tours -----

export const tourPrice = (zoo: Pick<Zoo, 'extra'>): number => zoo.extra.b5.tour.price;
export function setTourPrice(zoo: Zoo, n: number): number {
  zoo.extra.b5.tour.price = clampI(n, 1, 20);
  return zoo.extra.b5.tour.price;
}
/** The pen (exhibit number) that a stored route tile belongs to now, or -1. */
export const penOf = (L: Layout, tile: string): number => {
  const [x, y] = tile.split(',').map(Number);
  return inside(L, x, y) ? L.ex[idx(L, x, y)] : -1;
};
/** A pen can be on a tour when it has animals in it and a path to look from. */
export const tourable = (L: Layout, byEx: ReadonlyMap<number, ZooAnimal[]>, ex: number): boolean => (byEx.get(ex)?.length ?? 0) > 0 && (L.views.get(ex)?.length ?? 0) > 0;
/** Puts a pen on the route or takes it off (at most four); the pen is stored by one of its tiles. Returns whether it is on the route now. */
export function toggleStop(zoo: Zoo, L: Layout, ex: number): boolean {
  const r = zoo.extra.b5.tour.route;
  const pens = r.map((t) => penOf(L, t));
  const at = pens.indexOf(ex);
  if (at >= 0) { r.splice(at, 1); return false; }
  const tile = L.exhibits[ex]?.tiles[0];
  if (!tile || r.length >= 4) return false;
  r.push(`${tile[0]},${tile[1]}`);
  return true;
}
/** The pens of the route that still exist and can be toured, in order. */
export function stopsOf(zoo: Zoo, L: Layout, byEx: ReadonlyMap<number, ZooAnimal[]>): number[] {
  const out: number[] = [];
  for (const t of zoo.extra.b5.tour.route) {
    const ex = penOf(L, t);
    if (ex >= 0 && !out.includes(ex) && tourable(L, byEx, ex)) out.push(ex);
  }
  return out;
}

/** The next fact about an animal that the child has not heard on a tour yet (the fun fact comes after the card facts are used up). */
export function nextFact(zoo: Zoo, spId: string): { fact: { af: string; en: string }; key: string } | null {
  const sp = speciesOf(spId);
  if (!sp) return null;
  const facts = cardOf(sp).facts;
  const known = zoo.extra.b5.tour.facts;
  for (let i = 0; i < facts.length; i++) if (!known.includes(`${spId}#${i}`)) return { fact: facts[i], key: `${spId}#${i}` };
  return facts.length ? { fact: facts[known.length % facts.length], key: `${spId}#again` } : null;
}

interface Stop { ex: number; sp: string; views: Array<[number, number]> }
interface Active { guide: number; stops: Stop[]; i: number; riders: number[]; state: 'walk' | 'talk'; learned: number; dollars: number }
interface TourRt { next: number; active: Active | null }
const rts = new WeakMap<Zoo, TourRt>();
const rtOf = (zoo: Zoo): TourRt => {
  let r = rts.get(zoo);
  if (!r) { r = { next: zoo.day * 1440 + zoo.minute + 60, active: null }; rts.set(zoo, r); }
  return r;
};
export const tourActive = (zoo: Zoo): boolean => Boolean(rts.get(zoo)?.active);
const stampOf = (zoo: Zoo): number => zoo.day * 1440 + zoo.minute;
/** Game minutes between tours. */
export const TOUR_GAP = 150;

/**
 * Tours: while the day is open, a guide and at least one pen on the route, every couple of hours the guide takes up to six guests who have the
 * money for the ticket round the route; at each pen the guide stops and tells a fact (a bubble over the guide, a toast for the child).
 */
export function stepTour(zoo: Zoo, L: Layout, byEx: ReadonlyMap<number, ZooAnimal[]>, ev: B5Ev[]): void {
  const rt = rtOf(zoo);
  const t = zoo.extra.b5.tour;
  if (rt.active) return advance(zoo, L, rt, rt.active, ev);
  if (phaseOf(zoo) !== 'day' || stampOf(zoo) < rt.next || !t.route.length) return;
  const guide = onDuty(zoo, 'guide').find((s) => !s.job && !s.busy && !s.route.length);
  if (!guide) return;
  const stops: Stop[] = stopsOf(zoo, L, byEx).map((ex) => ({ ex, sp: (byEx.get(ex) ?? [])[0]?.sp ?? '', views: L.views.get(ex) ?? [] }));
  if (!stops.length) return;
  const riders = zoo.visitors.filter((v) => v.plan.type !== 'leave' && v.money >= t.price && v.mood >= 30 && !v.using).slice(0, 6);
  if (riders.length < 2) { rt.next = stampOf(zoo) + 30; return; }
  let dollars = 0;
  for (const v of riders) {
    v.money -= t.price;
    dollars += t.price;
    v.spent += t.price;
  }
  zoo.dollars += dollars;
  zoo.stats.incomeToday += dollars;
  zoo.stats.guestMoney += dollars;
  t.earned += dollars;
  t.riders += riders.length;
  rt.next = stampOf(zoo) + TOUR_GAP;
  rt.active = { guide: guide.id, stops, i: 0, riders: riders.map((v) => v.id), state: 'walk', learned: 0, dollars };
  ev.push({ type: 'b5', k: 'tour-start', riders: riders.length, dollars });
  goStop(zoo, L, rt.active);
}

function goStop(zoo: Zoo, L: Layout, a: Active): void {
  const g = zoo.staff.find((s) => s.id === a.guide);
  while (g && a.i < a.stops.length) {
    const r = route(L, Math.floor(g.x), Math.floor(g.y), a.stops[a.i].views, 2, 400);
    if (r) { g.route = r; g.job = { type: 'mind' }; a.state = 'walk'; return; }
    a.i++;
  }
}

function advance(zoo: Zoo, L: Layout, rt: TourRt, a: Active, ev: B5Ev[]): void {
  const g = zoo.staff.find((s) => s.id === a.guide);
  const done = (): void => {
    const t = zoo.extra.b5.tour;
    t.given++;
    for (const id of a.riders) {
      const v = zoo.visitors.find((o) => o.id === id);
      if (v) { v.happy = clamp(v.happy + 8, 0, 100); v.fun = clamp(v.fun + 15, 0, 100); }
    }
    ev.push({ type: 'b5', k: 'tour-end', riders: a.riders.length, facts: a.learned, dollars: a.dollars });
    if (g) { g.job = null; delete g.talk; giveXp(zoo, g, 3); }
    rt.active = null;
  };
  if (!g || g.off || zoo.strike || phaseOf(zoo) !== 'day') return done();
  if (a.i >= a.stops.length) return done();
  if (a.state === 'walk') {
    if (g.route.length) return;
    // arrived at a pen: stand and tell a fact
    const stop = a.stops[a.i];
    const f = nextFact(zoo, stop.sp);
    g.job = null;
    g.busy = 5;
    g.talk = { sp: stop.sp, left: 5 };
    a.state = 'talk';
    if (f) {
      if (!f.key.endsWith('#again')) { zoo.extra.b5.tour.facts.push(f.key); a.learned++; }
      ev.push({ type: 'b5', k: 'tour-stop', sp: stop.sp, fact: JSON.stringify(f.fact), x: g.x, y: g.y });
    }
    for (const id of a.riders) {
      const v = zoo.visitors.find((o) => o.id === id);
      if (v && stop.sp && !v.seen.includes(stop.sp)) v.seen.push(stop.sp);
    }
    return;
  }
  if (g.busy > 0) return;
  a.i++;
  if (a.i >= a.stops.length) return done();
  goStop(zoo, L, a);
  if (a.state === 'talk') done();
}

// ----- the hospital's ward -----

/** Care a ward patient gets for each game minute (the vet and the level make it faster, as for the first patient). */
export function stepWard(zoo: Zoo, gm: number, heal: number, vet: boolean, ev: B5Ev[]): void {
  for (const p of zoo.extra.b5.hosp.ward) {
    if (p.care >= 100) continue;
    p.care = Math.min(100, p.care + (vet ? 100 / (3 * 1440) : 100 / (12 * 1440)) * gm * heal);
    if (p.care >= 100) ev.push({ type: 'b5', k: 'ward-well', sp: p.sp });
  }
}
/** A cuddle for a ward patient (the same rules as for the first patient). */
export function careWard(zoo: Zoo, i: number): boolean {
  const p = zoo.extra.b5.hosp.ward[i];
  const now = zoo.day * 1440 + zoo.minute;
  if (!p || p.care >= 100 || now - p.last < 20) return false;
  p.last = now;
  p.care = Math.min(100, p.care + 12);
  return true;
}
/** A ward patient that is well goes back to the wild: dollars and a place in the list of animals let go. */
export function releaseWard(zoo: Zoo, i: number): { sp: string; dollars: number } | null {
  const p = zoo.extra.b5.hosp.ward[i];
  if (!p || p.care < 100) return null;
  const dollars = RESCUE[p.sp]?.reward ?? 200;
  zoo.dollars += dollars;
  zoo.extra.b5.hosp.ward.splice(i, 1);
  zoo.extra.b5.hosp.released++;
  zoo.extra.released.push(p.sp);
  zoo.extra.stats.released++;
  return { sp: p.sp, dollars };
}

export function buyHospital(zoo: Zoo): Buy {
  if (!zoo.items.some((i) => i.kind === 'conservation-centre' && ITEM.has(i.kind))) return { ok: false, why: 'need' };
  const next = hospLevel(zoo) + 1;
  if (next > MAX_HOSP) return { ok: false, why: 'max' };
  if (zoo.dollars < HOSP[next].cost) return { ok: false, why: 'money' };
  zoo.dollars -= HOSP[next].cost;
  zoo.extra.b5.hosp.level = next;
  return { ok: true, cost: HOSP[next].cost };
}

export { PRICE_CAP };
