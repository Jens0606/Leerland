// The saved extras of a zoo: opening hours and the night zoo, the days when events happened, the conservation
// centre (an offer, a patient and what was released) and a few counters. One object (`zoo.extra`) so that the
// rest of the save does not change. Read safely: anything odd falls back to the start values.
import { GARMENT, mendDress } from './wardrobe';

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
  /** what the meerkat guide wears: the id of the garment in each slot (wardrobe.ts), and the garments bought with dollars */
  dress: Record<string, string>;
  bought: string[];
}

export const HOURS = { openMin: 6, openMax: 10, closeMin: 14, closeMax: 20, openDefault: 8, closeDefault: 18 } as const;
export const NIGHT_PRICE_DEFAULT = 8;

export const newExtraStats = (): ExtraStats => ({ photographed: 0, calmed: 0, mascot: 0, tours: 0, trips: 0, tripTips: 0, eggs: 0, rescued: 0, released: 0, nights: 0, named: 0, bonusDays: 0 });

export const newExtra = (): ZooExtra => ({
  open: HOURS.openDefault, close: HOURS.closeDefault, night: false, nightPrice: NIGHT_PRICE_DEFAULT, ev: {}, offer: null, patient: null, released: [], stats: newExtraStats(), guide: true, learnKey: 0, learnN: 0, bonusKey: 0, flip: false, dress: { scarf: 'red' }, bought: [],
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
    dress: mendDress(r.dress),
    bought: Array.isArray(r.bought) ? r.bought.filter((s): s is string => typeof s === 'string' && GARMENT.has(s)).slice(0, 80) : [],
  };
}
