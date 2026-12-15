// What batch 7a saves (inside `zoo.extra.b7a`, so that the save keeps its version): the player's XP, the tills, the charges of equipment, each animal's
// level, sex and small needs, the counters that XP is measured from, and a few totals. Read safely; an old save simply has none of it (b7a-xp.ts maps it).
export type Sex = 'm' | 'f';

export interface Till { n: number; lvl: number }
export interface Gear { c: number; lvl: number }
/** One animal's own numbers: XP (its level is worked out from it), sex, and how long since it played and drank (0 just now .. 100 needs it). */
export interface AnimalRec { xp: number; sex: Sex; play: number; thirst: number }

/** The counters of the zoo that XP is earned from, as last looked at (so that a change since is paid once). */
export interface Seen { treated: number; healed: number; litter: number; guests: number; babies: number; goals: number; missions: number; rounds: number; star: number }

export interface B7a {
  /** all the XP of the zoo and the highest level that was celebrated */
  xp: number;
  lvlSeen: number;
  /** false for a save from before 7a: its level is worked out once from what it has (b7a-xp.ts `mapOldSave`) */
  mapped: boolean;
  seen: Seen;
  /** tills by building: "gate" or the item id; the dollars in them and their level */
  tills: Record<string, Till>;
  /** charges of equipment by item id */
  gear: Record<string, Gear>;
  /** animals by id */
  an: Record<string, AnimalRec>;
  /** the real day (year*10000+month*100+day) and what was earned that day by tapping (for the daily XP limits) */
  day: number;
  dayPet: number;
  dayCare: number;
  /** totals */
  cleaned: number;
  played: number;
  petted: number;
  watered: number;
  collected: number;
  collectedDollars: number;
  refilled: number;
}

export const newSeen = (): Seen => ({ treated: 0, healed: 0, litter: 0, guests: 0, babies: 0, goals: 0, missions: 0, rounds: 0, star: 1 });
export const newB7a = (): B7a => ({ xp: 0, lvlSeen: 1, mapped: true, seen: newSeen(), tills: {}, gear: {}, an: {}, day: 0, dayPet: 0, dayCare: 0, cleaned: 0, played: 0, petted: 0, watered: 0, collected: 0, collectedDollars: 0, refilled: 0 });

const num = (v: unknown, d: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const clampN = (v: unknown, lo: number, hi: number, d = lo): number => Math.max(lo, Math.min(hi, num(v, d)));
const isObj = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const ID = /^[a-z0-9-]{1,40}$/;

/** Reads a stored `extra.b7a` (or nothing). Nothing at all gives `mapped: false`, so that an older zoo gets its level worked out once. Never throws. */
export function mendB7a(raw: unknown): B7a {
  const b = newB7a();
  if (!isObj(raw)) { b.mapped = false; return b; }
  b.xp = clampN(raw.xp, 0, 1e9, 0);
  b.lvlSeen = Math.floor(clampN(raw.lvlSeen, 1, 99, 1));
  b.mapped = raw.mapped !== false;
  if (isObj(raw.seen)) for (const k of Object.keys(b.seen) as Array<keyof Seen>) b.seen[k] = Math.floor(clampN(raw.seen[k], 0, 1e9, b.seen[k]));
  if (isObj(raw.tills)) for (const [k, v] of Object.entries(raw.tills)) if (ID.test(k) && isObj(v) && Object.keys(b.tills).length < 300) b.tills[k] = { n: Math.round(clampN(v.n, 0, 1e7, 0) * 100) / 100, lvl: Math.floor(clampN(v.lvl, 1, 5, 1)) };
  if (isObj(raw.gear)) for (const [k, v] of Object.entries(raw.gear)) if (/^\d{1,9}$/.test(k) && isObj(v) && Object.keys(b.gear).length < 1200) b.gear[k] = { c: Math.round(clampN(v.c, 0, 9999, 0) * 10) / 10, lvl: Math.floor(clampN(v.lvl, 1, 5, 1)) };
  if (isObj(raw.an)) for (const [k, v] of Object.entries(raw.an)) if (/^\d{1,9}$/.test(k) && isObj(v) && Object.keys(b.an).length < 1600) b.an[k] = { xp: clampN(v.xp, 0, 1e6, 0), sex: v.sex === 'f' ? 'f' : 'm', play: clampN(v.play, 0, 100, 0), thirst: clampN(v.thirst, 0, 100, 0) };
  b.day = Math.floor(clampN(raw.day, 0, 29991231, 0));
  b.dayPet = clampN(raw.dayPet, 0, 99999, 0);
  b.dayCare = clampN(raw.dayCare, 0, 99999, 0);
  for (const k of ['cleaned', 'played', 'petted', 'watered', 'collected', 'collectedDollars', 'refilled'] as const) b[k] = Math.floor(clampN(raw[k], 0, 1e9, 0));
  return b;
}
