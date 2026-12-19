// The saved extras of a zoo: opening hours and the night zoo, the days when events happened, the conservation
// centre (an offer, a patient and what was released) and a few counters. One object (`zoo.extra`) so that the
// rest of the save does not change. Read safely: anything odd falls back to the start values.
import { GARMENT, mendDress } from './wardrobe';
import { mendB5, newB5, type B5 } from './b5-state';
import { mendB7a, newB7a, type B7a } from './b7a-state';
import { mendB6A, newB6A, type B6A } from './b6a-state';
import { mendB6B, newB6B, type B6B } from './b6b';
import { mendB7b, newB7b, type B7b } from './b7b-state';

/** Batch 3: breeding bonds, troughs, the card album and the sound game. All of it lives in `extra`, so the save keeps its version. */
export interface B3 {
  /** animal id to the days that a pair has been ready for a baby */
  bond: Record<string, number>;
  /** animal id to the zoo day of its last baby (a parent rests for a few days) */
  last: Record<string, number>;
  /** item id of a food trough to what is in it (a food kind, and 0 .. 100 full) */
  troughs: Record<string, { food: string; fill: number }>;
  /** the cards that were opened in the album (so that a new one shows a badge) */
  seen: string[];
  /** the sound game: rounds played and the best stars */
  sounds: { plays: number; best: number };
  /** the right foods that were picked by hand, and the wrong ones (only for the hint; there is no penalty) */
  fedRight: number;
  fedWrong: number;
  /** the animals (ids) whose retirement was announced */
  retired: string[];
}
export const newB3 = (): B3 => ({ bond: {}, last: {}, troughs: {}, seen: [], sounds: { plays: 0, best: 0 }, fedRight: 0, fedWrong: 0, retired: [] });
const idKey = (k: string): boolean => /^\d{1,9}$/.test(k);
function mendB3(raw: unknown): B3 {
  const b = newB3();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return b;
  const r = raw as Partial<B3>;
  const nums = (v: unknown, hi: number): Record<string, number> => {
    const o: Record<string, number> = {};
    if (v && typeof v === 'object' && !Array.isArray(v)) for (const [k, x] of Object.entries(v)) if (idKey(k) && typeof x === 'number' && Number.isFinite(x) && Object.keys(o).length < 1600) o[k] = Math.max(0, Math.min(hi, Math.floor(x)));
    return o;
  };
  b.bond = nums(r.bond, 99);
  b.last = nums(r.last, 1e7);
  if (r.troughs && typeof r.troughs === 'object' && !Array.isArray(r.troughs)) {
    for (const [k, v] of Object.entries(r.troughs)) {
      if (idKey(k) && v && typeof v.food === 'string' && v.food.length < 12 && typeof v.fill === 'number' && Number.isFinite(v.fill) && Object.keys(b.troughs).length < 400) b.troughs[k] = { food: v.food, fill: Math.max(0, Math.min(100, Math.round(v.fill))) };
    }
  }
  b.seen = Array.isArray(r.seen) ? r.seen.filter((s): s is string => typeof s === 'string' && s.length < 60).slice(0, 400) : [];
  const so = r.sounds;
  if (so && typeof so === 'object') b.sounds = { plays: Math.max(0, Math.min(99999, Math.floor(num(so.plays, 0)))), best: Math.max(0, Math.min(3, Math.floor(num(so.best, 0)))) };
  b.fedRight = Math.max(0, Math.min(999999, Math.floor(num(r.fedRight, 0))));
  b.fedWrong = Math.max(0, Math.min(999999, Math.floor(num(r.fedWrong, 0))));
  b.retired = Array.isArray(r.retired) ? r.retired.filter((s): s is string => typeof s === 'string' && idKey(s)).slice(0, 1600) : [];
  return b;
}

/** Batch 4: visitor requests, staff training, litter taps, the petting corner, rangers and the school-trip questions. Counters only (the requests themselves live a minute and are not saved). */
export interface B4 {
  /** requests fulfilled and requests that faded away, and the dollars they paid */
  reqDone: number;
  reqFaded: number;
  reqDollars: number;
  /** the kinds of request that were ever fulfilled */
  reqKinds: string[];
  /** guests who petted an animal in a petting corner, and the dollars that paid */
  petted: number;
  petDollars: number;
  /** pieces of litter the child picked up by hand (and how many today, for the small reward) */
  litterTapped: number;
  tapDay: number;
  tapToday: number;
  /** staff trainings finished, pens a ranger walked past */
  trained: number;
  patrols: number;
  /** litter that went into a bin */
  binned: number;
  /** class reports given at the end of a school trip, the questions answered right, the best number of kinds seen on one trip */
  reports: number;
  tripRight: number;
  tripBest: number;
  /** farm points given for the little zoo activities on this real day (a few a day, so that tapping is not a way to grind) */
  creditDay: number;
  creditN: number;
}
export const newB4 = (): B4 => ({ reqDone: 0, reqFaded: 0, reqDollars: 0, reqKinds: [], petted: 0, petDollars: 0, litterTapped: 0, tapDay: 0, tapToday: 0, trained: 0, patrols: 0, binned: 0, reports: 0, tripRight: 0, tripBest: 0, creditDay: 0, creditN: 0 });
function mendB4(raw: unknown): B4 {
  const b = newB4();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return b;
  const r = raw as Partial<B4>;
  for (const k of Object.keys(b) as Array<keyof B4>) {
    if (k === 'reqKinds') continue;
    (b as unknown as Record<string, number>)[k] = Math.max(0, Math.min(99999999, Math.floor(num(r[k], 0))));
  }
  b.reqKinds = Array.isArray(r.reqKinds) ? r.reqKinds.filter((s): s is string => typeof s === 'string' && ['toilet', 'snack', 'shade', 'bench', 'species', 'photo'].includes(s)).slice(0, 12) : [];
  return b;
}

export interface ExtraStats {
  /** photos the photographer took, and guests calmed by the guard */
  photographed: number;
  calmed: number;
  /** guests cheered by the mascot and tours given by guides */
  mascot: number;
  tours: number;
  /** school trips and the tips they left; Easter eggs found */
  trips: number;
  tripTips: number;
  eggs: number;
  /** animals rescued and let go again */
  rescued: number;
  released: number;
  /** night zoo evenings */
  nights: number;
  /** babies the child gave a name */
  named: number;
  /** Learning Bonus Days that were held */
  bonusDays: number;
}

export interface Patient {
  sp: string;
  /** 0 .. 100: at 100 the animal is well and can go back to the wild */
  care: number;
  /** the zoo day it arrived, and the minute (of the zoo's whole time) the child last gave care */
  day: number;
  last: number;
}

export interface ZooExtra {
  /** the zoo opens and closes at these hours */
  open: number;
  close: number;
  /** the night zoo is on, and what its ticket costs */
  night: boolean;
  nightPrice: number;
  /** the last zoo day each kind of event happened (`trip`, `rescue`, `holiday`...) */
  ev: Record<string, number>;
  /** a rescued animal that is waiting to be taken in (species id) */
  offer: string | null;
  patient: Patient | null;
  /** every species ever let go (one entry for each release) */
  released: string[];
  stats: ExtraStats;
  /** the friendly meerkat guide gives hints (on by default) */
  guide: boolean;
  /** the real day (year*10000+month*100+day) of the last finished activity, how many that day, and the real day a Learning Bonus Day was held */
  learnKey: number;
  learnN: number;
  bonusKey: number;
  /** the view is flipped left to right (flip.ts) */
  flip: boolean;
  /** the view is turned this many quarter turns (turn.ts; 0 front, 1 right, 2 back, 3 left) */
  turn: 0 | 1 | 2 | 3;
  /** what the meerkat guide wears: the id of the garment in each slot (wardrobe.ts), and the garments bought with dollars */
  dress: Record<string, string>;
  bought: string[];
  /** breeding, feeding, toys' card album and the sound game (see B3) */
  b3: B3;
  /** batch 4: requests, training, litter, the petting corner, rangers, school-trip questions (see B4) */
  b4: B4;
  /** batch 5: the zoo shop, night safari, trains, zones, skins, ambience, tours, hospital levels and the habitats game (see b5-state.ts) */
  b5: B5;
  /** batch 7a: player XP, tills, equipment charges, animal levels (see b7a-state.ts) */
  b7a: B7a;
  /** batch 7b: family records, breeding luck, shelter and centre levels, the collector's album (see b7b-state.ts) */
  b7b: B7b;
  /** batch 6 (walls and moving pens): the level and colour of upgraded walls (see b6a-state.ts) */
  b6a: B6A;
  /** batch 6: the entrance gate's level and look, upgrades bought (see b6b.ts); the level of a building is on the placed thing */
  b6b: B6B;
}

export const HOURS = { openMin: 6, openMax: 10, closeMin: 14, closeMax: 20, openDefault: 8, closeDefault: 18 } as const;
export const NIGHT_PRICE_DEFAULT = 8;

export const newExtraStats = (): ExtraStats => ({ photographed: 0, calmed: 0, mascot: 0, tours: 0, trips: 0, tripTips: 0, eggs: 0, rescued: 0, released: 0, nights: 0, named: 0, bonusDays: 0 });

export const newExtra = (): ZooExtra => ({
  open: HOURS.openDefault, close: HOURS.closeDefault, night: false, nightPrice: NIGHT_PRICE_DEFAULT, ev: {}, offer: null, patient: null, released: [], stats: newExtraStats(), guide: true, learnKey: 0, learnN: 0, bonusKey: 0, flip: false, turn: 0, dress: { scarf: 'red' }, bought: [], b3: newB3(), b4: newB4(), b5: newB5(), b6a: newB6A(), b6b: newB6B(), b7a: newB7a(), b7b: newB7b(),
});

const num = (v: unknown, d: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const clampI = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, Math.round(v)));

/** A real day written as year*10000+month*100+day, or 0. */
const dayNum = (v: unknown): number => (typeof v === 'number' && Number.isInteger(v) && v >= 20000101 && v <= 29991231 ? v : 0);

/** Reads a stored `extra` (or nothing) and makes it whole. Never throws. */
export function mendExtra(raw: unknown): ZooExtra {
  const base = newExtra();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  const r = raw as Partial<ZooExtra>;
  const open = clampI(num(r.open, base.open), HOURS.openMin, HOURS.openMax);
  const close = clampI(num(r.close, base.close), HOURS.closeMin, HOURS.closeMax);
  const ev: Record<string, number> = {};
  if (r.ev && typeof r.ev === 'object') for (const [k, v] of Object.entries(r.ev)) if (typeof v === 'number' && Number.isFinite(v) && Object.keys(ev).length < 40) ev[k.slice(0, 24)] = Math.max(0, Math.floor(v));
  const stats = { ...newExtraStats() };
  if (r.stats && typeof r.stats === 'object') for (const k of Object.keys(stats) as Array<keyof ExtraStats>) stats[k] = Math.max(0, num((r.stats as Partial<ExtraStats>)[k], 0));
  const p = r.patient;
  const patient: Patient | null = p && typeof p === 'object' && typeof p.sp === 'string' && p.sp.length < 60
    ? { sp: p.sp, care: Math.max(0, Math.min(100, num(p.care, 0))), day: Math.max(1, Math.floor(num(p.day, 1))), last: num(p.last, 0) } : null;
  return {
    open, close, night: Boolean(r.night), nightPrice: clampI(num(r.nightPrice, base.nightPrice), 0, 100), ev,
    offer: typeof r.offer === 'string' && r.offer.length < 60 ? r.offer : null, patient,
    released: Array.isArray(r.released) ? r.released.filter((s): s is string => typeof s === 'string' && s.length < 60).slice(0, 300) : [],
    stats,
    guide: typeof r.guide === 'boolean' ? r.guide : true,
    learnKey: dayNum(r.learnKey), learnN: clampI(num(r.learnN, 0), 0, 999), bonusKey: dayNum(r.bonusKey),
    flip: r.flip === true,
    turn: r.turn === 1 || r.turn === 2 || r.turn === 3 ? r.turn : 0,
    dress: mendDress(r.dress),
    bought: Array.isArray(r.bought) ? r.bought.filter((s): s is string => typeof s === 'string' && GARMENT.has(s)).slice(0, 80) : [],
    b3: mendB3(r.b3),
    b4: mendB4(r.b4),
    b5: mendB5(r.b5),
    b7a: mendB7a(r.b7a),
    b7b: mendB7b(r.b7b),
    b6a: mendB6A(r.b6a),
    b6b: mendB6B(r.b6b),
  };
}
