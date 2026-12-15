// Batch 5, the saved part: the zoo shop's prices and sales, the night safari level, the train fee, the themed zones, the whole-zoo skin, the
// ambience, the tour route and price, the hospital levels and the habitats game. It all lives in `zoo.extra.b5`, so the save keeps its version.
// Read safely: anything odd falls back to the start values. (The rules are in b5.ts; the words in text-b5.ts.)
import type { Patient } from './extra';

/** What the zoo shop sells: what one costs the zoo, the price it starts at and the highest price the child may set (the lowest is the cost). */
export interface Souvenir { id: 'plush' | 'postcard' | 'snack' | 'shirt'; cost: number; start: number; pic: string; /** who likes it most: kids or grown-ups */ kid: boolean }
export const SOUVENIRS: readonly Souvenir[] = [
  { id: 'plush', cost: 4, start: 7, pic: 'teddy-bear', kid: true },
  { id: 'postcard', cost: 1, start: 2, pic: 'envelope', kid: false },
  { id: 'snack', cost: 1, start: 2, pic: 'popcorn', kid: true },
  { id: 'shirt', cost: 6, start: 10, pic: 't-shirt', kid: false },
];
export type SouvId = Souvenir['id'];
export const SOUV_ID: ReadonlySet<string> = new Set(SOUVENIRS.map((s) => s.id));
/** The highest price is this many times the cost (the lowest is the cost: no profit at all). */
export const PRICE_CAP = 3;
export const priceBounds = (s: Souvenir): [number, number] => [s.cost, s.cost * PRICE_CAP];

/** The zones of the land and what lives in them: a zone theme is a home (a Habitat of the animals). */
export const ZONE_THEMES = ['savanna', 'jungle', 'arctic', 'ocean', 'forest', 'desert', 'wetland'] as const;
export type ZoneTheme = (typeof ZONE_THEMES)[number];
export const ZONE_SET: ReadonlySet<string> = new Set(ZONE_THEMES);

/** The whole-zoo skins (a soft tint over the picture): the child buys each one once. */
export const SKINS = ['classic', 'jungle', 'winter', 'fairground'] as const;
export type SkinId = (typeof SKINS)[number];
export const SKIN_SET: ReadonlySet<string> = new Set(SKINS);

export const MUSIC_STYLES = ['birds', 'crickets', 'stream', 'savanna', 'fair'] as const;
export type MusicStyle = (typeof MUSIC_STYLES)[number];
export const MUSIC_SET: ReadonlySet<string> = new Set(MUSIC_STYLES);

export const TOUR_STOPS = 4;
export const TOUR_PRICE = { min: 1, max: 20, start: 5 } as const;
export const TRAIN_FEE = { min: 1, max: 10, start: 3 } as const;

export interface B5 {
  shop: { price: Record<string, number>; sold: Record<string, number>; revenue: number; profit: number; day: number; todayN: number; todayProfit: number };
  /** night safari level 0 (none) to 2 */
  safari: number;
  /** the fee for the zoo train (set by the child), rides given and the dollars they took */
  trainFee: number;
  rides: number;
  rideDollars: number;
  /** land block "bx,by" to its zone theme */
  zones: Record<string, string>;
  skin: string;
  skins: string[];
  music: { on: boolean; style: string; vol: number };
  /** the tour: the ticket, the pens on the route (a tile of each pen, "x,y"), tours given, guests who joined, dollars taken, the facts that were learned ("species#n") */
  tour: { price: number; route: string[]; given: number; riders: number; earned: number; facts: string[] };
  /** the animal hospital: its level, the extra beds (patients beside the first), the rescues by helicopter */
  hosp: { level: number; ward: Patient[]; helis: number; released: number };
  /** the habitats game: rounds played, the best stars, and the pairs matched at the first try */
  habitat: { plays: number; best: number; right: number };
}

export const newB5 = (): B5 => ({
  shop: { price: Object.fromEntries(SOUVENIRS.map((s) => [s.id, s.start])), sold: {}, revenue: 0, profit: 0, day: 0, todayN: 0, todayProfit: 0 },
  safari: 0, trainFee: TRAIN_FEE.start, rides: 0, rideDollars: 0, zones: {}, skin: 'classic', skins: ['classic'],
  music: { on: false, style: 'birds', vol: 2 },
  tour: { price: TOUR_PRICE.start, route: [], given: 0, riders: 0, earned: 0, facts: [] },
  hosp: { level: 0, ward: [], helis: 0, released: 0 },
  habitat: { plays: 0, best: 0, right: 0 },
});

const num = (v: unknown, d: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const clampI = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, Math.round(v)));
const isObj = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const TILE = /^-?\d+,-?\d+$/;

export function mendB5(raw: unknown): B5 {
  const b = newB5();
  if (!isObj(raw)) return b;
  const r = raw as Partial<Record<keyof B5, unknown>>;
  if (isObj(r.shop)) {
    const sh = r.shop as Record<string, unknown>;
    for (const s of SOUVENIRS) {
      const [lo, hi] = priceBounds(s);
      b.shop.price[s.id] = isObj(sh.price) ? clampI(num((sh.price as Record<string, unknown>)[s.id], s.start), lo, hi) : s.start;
      if (isObj(sh.sold)) b.shop.sold[s.id] = clampI(num((sh.sold as Record<string, unknown>)[s.id], 0), 0, 9999999);
    }
    b.shop.revenue = clampI(num(sh.revenue, 0), 0, 1e9);
    b.shop.profit = clampI(num(sh.profit, 0), -1e9, 1e9);
    b.shop.day = clampI(num(sh.day, 0), 0, 1e7);
    b.shop.todayN = clampI(num(sh.todayN, 0), 0, 1e6);
    b.shop.todayProfit = clampI(num(sh.todayProfit, 0), -1e8, 1e8);
  }
  b.safari = clampI(num(r.safari, 0), 0, 2);
  b.trainFee = clampI(num(r.trainFee, TRAIN_FEE.start), TRAIN_FEE.min, TRAIN_FEE.max);
  b.rides = clampI(num(r.rides, 0), 0, 1e9);
  b.rideDollars = clampI(num(r.rideDollars, 0), 0, 1e9);
  if (isObj(r.zones)) for (const [k, v] of Object.entries(r.zones)) if (TILE.test(k) && typeof v === 'string' && ZONE_SET.has(v) && Object.keys(b.zones).length < 400) b.zones[k] = v;
  b.skins = Array.isArray(r.skins) ? [...new Set(['classic', ...(r.skins as unknown[]).filter((s): s is string => typeof s === 'string' && SKIN_SET.has(s))])] : ['classic'];
  b.skin = typeof r.skin === 'string' && b.skins.includes(r.skin) ? r.skin : 'classic';
  if (isObj(r.music)) {
    const m = r.music as Record<string, unknown>;
    b.music = { on: m.on === true, style: typeof m.style === 'string' && MUSIC_SET.has(m.style) ? m.style : 'birds', vol: clampI(num(m.vol, 2), 1, 3) };
  }
  if (isObj(r.tour)) {
    const t = r.tour as Record<string, unknown>;
    b.tour.price = clampI(num(t.price, TOUR_PRICE.start), TOUR_PRICE.min, TOUR_PRICE.max);
    b.tour.route = Array.isArray(t.route) ? (t.route as unknown[]).filter((s): s is string => typeof s === 'string' && TILE.test(s)).slice(0, TOUR_STOPS) : [];
    b.tour.given = clampI(num(t.given, 0), 0, 1e9);
    b.tour.riders = clampI(num(t.riders, 0), 0, 1e9);
    b.tour.earned = clampI(num(t.earned, 0), 0, 1e9);
    b.tour.facts = Array.isArray(t.facts) ? (t.facts as unknown[]).filter((s): s is string => typeof s === 'string' && s.length < 70).slice(-400) : [];
  }
  if (isObj(r.hosp)) {
    const h = r.hosp as Record<string, unknown>;
    b.hosp.level = clampI(num(h.level, 0), 0, 3);
    b.hosp.helis = clampI(num(h.helis, 0), 0, 1e6);
    b.hosp.released = clampI(num(h.released, 0), 0, 1e6);
    if (Array.isArray(h.ward)) {
      for (const p of h.ward as unknown[]) {
        if (isObj(p) && typeof p.sp === 'string' && p.sp.length < 60 && b.hosp.ward.length < 3) b.hosp.ward.push({ sp: p.sp, care: Math.max(0, Math.min(100, num(p.care, 0))), day: Math.max(1, Math.floor(num(p.day, 1))), last: num(p.last, 0) });
      }
    }
  }
  if (isObj(r.habitat)) {
    const h = r.habitat as Record<string, unknown>;
    b.habitat = { plays: clampI(num(h.plays, 0), 0, 99999), best: clampI(num(h.best, 0), 0, 3), right: clampI(num(h.right, 0), 0, 9999999) };
  }
  return b;
}
