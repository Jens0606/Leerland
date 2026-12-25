// A child's zoo: a new one, reading an old save safely, keeping it on the device (IndexedDB, with
// everything else, one entry per profile) and adding the dollars that a finished activity pays.
import { mendTraits } from './traits';
import { getValue, setValue } from '../db';
import { normGrade, type Challenge } from '../levels';
import { validLogo, THEME_IDS, DEFAULT_LOGO } from './brand';
import { BLOCK, FENCE, ITEM, PATH, sizeOf } from './catalogue';
import { speciesOf } from './data';
import { RETIRED, RETIRED_PRICE } from './species/retired';
import { dollarsFor } from './economy';
import { mendExtra, newExtra } from './extra';
import { mapOldSave } from './b7a-xp';
import { pruneWalls } from './b6a-tiles';
import { dayNumber, noteLearning } from './bonus';
import { DAILY_GAME } from '../daily/streak';
import { ENTRANCE, key } from './layout';
import { clampLv } from './b6b';
import { facingOf, swapsSides } from './facing';
import type { DailyZoo, FirstPen, Terrain, ThemeId, Zoo, ZooStats } from './types';

/** 6: no insects, spiders or scorpions (their owners are paid back the difference), goals, daily tasks and trophies. 5: pens are no longer furnished when built (no change to the data: a pen that was furnished keeps its things). 3: logo, theme, animal book (best happiness), treats; no `seen` and no photos. 2: names, missions, stickers, more records, sickness flag. (Older saves are read and made whole.) */
export const ZOO_VERSION = 6;
/** What a new zoo starts with. */
export const START_DOLLARS = 600;
export const START_PRICE = 2;

export const zooKey = (profileId: string): string => `zoo1:${profileId}`;
/** One older copy, kept for the day the main one cannot be read. */
export const zooBackupKey = (profileId: string): string => `zoo1:${profileId}:bak`;

export const newDaily = (): DailyZoo => ({ day: 0, ids: [], base: {}, paid: [], bonus: false, quizDay: 0, allDone: 0, quizzes: 0 });

/** Reads the daily part of a save (anything odd falls back to the start values). */
/** The way an item stands, read safely from a save (an old save has only `f`). */
const turnOf = (i: { f?: boolean; r?: number }): { f?: true; r?: number } => {
  const r = facingOf(i);
  return r ? { r, ...(swapsSides(r) ? { f: true as const } : {}) } : {};
};

export function mendDaily(raw: unknown): DailyZoo {
  const d = newDaily();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return d;
  const r = raw as Partial<DailyZoo>;
  const day = (v: unknown): number => (typeof v === 'number' && Number.isInteger(v) && v >= 20000101 && v <= 29991231 ? v : 0);
  const strs = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && x.length < 40).slice(0, 3) : []);
  d.day = day(r.day);
  d.ids = strs(r.ids);
  d.paid = strs(r.paid).filter((x) => d.ids.includes(x));
  d.bonus = Boolean(r.bonus);
  d.quizDay = day(r.quizDay);
  d.allDone = Math.max(0, Math.min(9999, Math.floor(num(r.allDone, 0))));
  d.quizzes = Math.max(0, Math.min(9999, Math.floor(num(r.quizzes, 0))));
  if (r.base && typeof r.base === 'object' && !Array.isArray(r.base)) for (const [k, v] of Object.entries(r.base)) if (k.length < 24 && Object.keys(d.base).length < 12 && typeof v === 'number' && Number.isFinite(v)) d.base[k] = v;
  return d;
}

export const newStats = (): ZooStats => ({ guestsToday: 0, guestsTotal: 0, incomeToday: 0, costToday: 0, bestDay: 0, babies: 0, learned: 0, guestMoney: 0, rounds: 0, litterPicked: 0, animalsFed: 0, healed: 0, peakGuests: 0, bestIncome: 0, animalsBought: 0, animalsSent: 0, shows: 0, showGuests: 0, guided: 0, cheered: 0, sickened: 0, served: 0, treated: 0 });

/** A brand new zoo: one block of land, the entrance gate and a short path. */
export function newZoo(seed = Math.floor(Math.random() * 2 ** 31), _now = 0): Zoo {
  const paths: Zoo['paths'] = {};
  // the gate plaza (three tiles wide: lost guests can stand there) and a short path going away from it. It stops well short of the middle
  // of the land: the child lays the rest, next to the first enclosure (the first lesson: guests walk only on paths).
  for (let x = ENTRANCE.x - 1; x <= ENTRANCE.x + 1; x++) paths[key(x, ENTRANCE.y)] = 'dirt';
  for (let y = ENTRANCE.y - 1; y >= ENTRANCE.y - 3; y--) paths[key(ENTRANCE.x, y)] = 'dirt';
  return {
    v: ZOO_VERSION, seed, rnd: seed >>> 0 || 1, day: 1, minute: 8 * 60, dollars: START_DOLLARS, price: START_PRICE,
    land: ['0,0'], ground: {}, paths, fences: {}, items: [], animals: [], staff: [], visitors: [], litter: {}, nextId: 1, rev: 1,
    unlocked: [], goals: [], everKept: [], welcomed: false, hints: [], score: 0, stars: 1, bestStars: 1, mood: 60,
    stats: newStats(), history: [], strike: false, news: [],
    name: '', missions: [], noMissions: false, aotdDay: 0, stickers: [], extra: newExtra(),
    logo: { ...DEFAULT_LOGO }, theme: 'classic', best: {}, treats: {},
    firstPen: 'on', band: '2-3', daily: newDaily(),
  };
}

const num = (v: unknown, d: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const obj = <T extends object>(v: unknown): T => (v && typeof v === 'object' && !Array.isArray(v) ? (v as T) : ({} as T));
const arr = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

const TERRAINS: ReadonlySet<string> = new Set<Terrain>(['grass', 'savanna', 'forest', 'jungle', 'sand', 'snow', 'rock', 'mud', 'wetland', 'ice', 'water', 'ocean']);

const TILE = /^-?\d+,-?\d+$/;
const MAX = { items: 4000, animals: 1500, staff: 60, litter: 200, news: 20, tiles: 60000 };
const short = (v: unknown, n: number): string => (typeof v === 'string' ? v.replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, n) : '');

/** The animal that stands in for a kind that left the game (the kind itself if it is still here, null if it never existed). */
export const standIn = (id: string): string | null => (speciesOf(id) ? id : speciesOf(RETIRED[id] ?? '') ? RETIRED[id] : null);

/** Reads a stored zoo (or nothing) and makes it whole: missing fields get their start values, nonsense is left out. Never throws. */
export function mend(raw: unknown, now = Date.now()): Zoo {
  try {
    return mendUnsafe(raw, now);
  } catch {
    return newZoo(num((raw as Partial<Zoo> | undefined)?.seed, 12345), now);
  }
}

function mendUnsafe(raw: unknown, now: number): Zoo {
  const base = newZoo(num((raw as Partial<Zoo> | undefined)?.seed, 12345), now);
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<Zoo>;
  const z: Zoo = { ...base };
  z.seed = num(r.seed, base.seed);
  z.rnd = num(r.rnd, base.rnd) >>> 0 || 1;
  z.day = Math.max(1, Math.floor(num(r.day, 1)));
  z.minute = Math.max(0, Math.min(1439, num(r.minute, base.minute)));
  z.dollars = Math.max(0, Math.min(1e9, Math.round(num(r.dollars, START_DOLLARS))));
  z.price = Math.max(0, Math.min(100, Math.round(num(r.price, START_PRICE))));
  const land = arr<string>(r.land).filter((b) => typeof b === 'string' && TILE.test(b));
  z.land = land.length ? [...new Set(land)].slice(0, 400) : base.land;
  // the layers: only tiles that are written like tiles, with kinds that exist
  z.ground = {};
  let n = 0;
  for (const [k, v] of Object.entries(obj<Record<string, string>>(r.ground))) if (TILE.test(k) && TERRAINS.has(v) && n++ < MAX.tiles) z.ground[k] = v as Terrain;
  z.paths = {};
  if (r.paths) {
    for (const [k, v] of Object.entries(obj<Zoo['paths']>(r.paths))) if (TILE.test(k) && PATH.has(v) && n++ < MAX.tiles * 2) z.paths[k] = v;
  } else z.paths = base.paths;
  z.fences = {};
  for (const [k, v] of Object.entries(obj<Zoo['fences']>(r.fences))) if (TILE.test(k) && v && FENCE.has(v.k) && n++ < MAX.tiles * 3) z.fences[k] = v.gate ? { k: v.k, gate: true } : { k: v.k };
  const ids = new Set<number>();
  let top = Math.max(num(r.nextId, 1), 1);
  const fresh = (id: number): number => {
    if (Number.isFinite(id) && !ids.has(id)) { ids.add(id); return id; }
    while (ids.has(top)) top++;
    ids.add(top);
    return top++;
  };
  z.items = arr<Zoo['items'][number]>(r.items).filter((i) => i && typeof i.kind === 'string' && ITEM.has(i.kind) && Number.isFinite(i.x) && Number.isFinite(i.y)).slice(0, MAX.items).map((i) => ({ id: fresh(i.id), kind: i.kind, x: Math.round(i.x), y: Math.round(i.y), ...turnOf(i), ...(clampLv(i.lv) > 1 ? { lv: clampLv(i.lv) } : {}) }));
  z.animals = arr<Zoo['animals'][number]>(r.animals).filter((a) => a && typeof a.sp === 'string' && standIn(a.sp) && Number.isFinite(a.x) && Number.isFinite(a.y)).slice(0, MAX.animals).map((a) => {
    const name = short(a.name, 16);
    return {
      id: fresh(a.id), sp: standIn(a.sp) as string, x: a.x, y: a.y, food: Math.max(0, Math.min(100, num(a.food, 70))), health: Math.max(10, Math.min(100, num(a.health, 100))), happy: Math.max(0, Math.min(100, num(a.happy, 50))),
      dirt: Math.max(0, Math.min(100, num(a.dirt, 0))), age: Math.max(0, num(a.age, 5)), baby: Boolean(a.baby), tx: num(a.tx, a.x), ty: num(a.ty, a.y), wait: 0, dir: a.dir === -1 ? -1 : 1,
      ...(name ? { name } : {}), ...(a.ill ? { ill: true } : {}),
    };
  });
  // (an animal that left the game in version 6 is paid back what the stand-in is worth less, once)
  if (num(r.v, 1) < 6) {
    let back = 0;
    for (const a of arr<Zoo['animals'][number]>(r.animals)) {
      const was = a && typeof a.sp === 'string' ? RETIRED_PRICE[a.sp] : undefined;
      const now = was !== undefined ? speciesOf(standIn(a.sp) ?? '')?.price : undefined;
      if (was !== undefined && now !== undefined) back += Math.max(0, was - now);
    }
    z.dollars = Math.min(1e9, z.dollars + back);
  }
  const kept = arr<Zoo['staff'][number]>(r.staff).filter((s) => s && typeof s.kind === 'string' && ['keeper', 'vet', 'cleaner', 'guide', 'entertainer', 'attendant', 'security', 'photographer', 'mascot', 'ranger'].includes(s.kind)).slice(0, MAX.staff);
  z.staff = kept.map((s) => ({
    id: fresh(s.id), kind: s.kind, x: num(s.x, ENTRANCE.x), y: num(s.y, ENTRANCE.y), route: [], job: null, busy: 0, face: Math.max(0, Math.round(num(s.face, 0))) % 6, dir: 1 as const, wage: Math.max(0, Math.min(500, num(s.wage, 20))), idle: 0,
    ...(num(s.lvl, 1) > 1 ? { lvl: Math.max(2, Math.min(5, Math.floor(num(s.lvl, 1)))) } : {}), ...(num(s.xp, 0) > 0 ? { xp: Math.min(9999, Math.floor(num(s.xp, 0))) } : {}), ...(num(s.train, 0) > 0 ? { train: Math.min(9, Math.floor(num(s.train, 0))) } : {}),
  }));
  z.staff.forEach((s, i) => Object.assign(s, mendTraits(kept[i], s.kind, s.id, z.seed)));
  z.visitors = [];
  z.litter = {};
  for (const [k, v] of Object.entries(obj<Record<string, number>>(r.litter))) if (TILE.test(k) && Number.isFinite(v) && Object.keys(z.litter).length < MAX.litter) z.litter[k] = Math.max(1, Math.min(3, Math.round(v)));
  z.nextId = Math.max(top, 1 + Math.max(0, ...ids));
  z.rev = 1;
  z.unlocked = arr<string>(r.unlocked).filter((s) => typeof s === 'string').slice(0, 800);
  z.goals = arr<string>(r.goals).filter((s) => typeof s === 'string').slice(0, 400);
  z.everKept = arr<string>(r.everKept).filter((s) => typeof s === 'string').slice(0, 500);
  z.welcomed = Boolean(r.welcomed);
  z.hints = arr<string>(r.hints).filter((s) => typeof s === 'string').slice(0, 60);
  z.score = Math.max(0, Math.min(100, num(r.score, 0)));
  z.stars = Math.max(1, Math.min(5, Math.round(num(r.stars, 1))));
  z.bestStars = Math.max(z.stars, Math.min(5, Math.round(num(r.bestStars, z.stars))));
  z.mood = Math.max(0, Math.min(100, num(r.mood, 60)));
  z.stats = { ...newStats(), ...obj<Partial<ZooStats>>(r.stats) };
  // (only the numbers that exist: a count that an older version kept, such as photos, is let go)
  for (const k of Object.keys(z.stats) as Array<keyof ZooStats>) {
    if (!(k in newStats())) delete z.stats[k];
    else z.stats[k] = Math.max(0, num(z.stats[k], 0));
  }
  z.history = arr<Zoo['history'][number]>(r.history).filter((d) => d && Number.isFinite(d.day)).slice(-14);
  z.strike = Boolean(r.strike);
  z.news = arr<string>(r.news).filter((s) => typeof s === 'string').slice(0, MAX.news);
  z.name = short(r.name, 24);
  z.missions = arr<string>(r.missions).filter((s) => typeof s === 'string').slice(0, 60);
  z.noMissions = Boolean(r.noMissions);
  z.aotdDay = Math.max(0, Math.floor(num(r.aotdDay, 0)));
  z.stickers = arr<string>(r.stickers).filter((s) => typeof s === 'string').slice(0, 200);
  z.extra = mendExtra(r.extra);
  pruneWalls(z);
  if (z.extra.patient) {
    const sp = standIn(z.extra.patient.sp);
    z.extra.patient = sp ? { ...z.extra.patient, sp } : null;
  }
  if (z.extra.offer) z.extra.offer = standIn(z.extra.offer);
  // (a released animal of a retired kind is counted as its stand-in, once)
  z.extra.released = [...new Set(z.extra.released.map(standIn).filter((s): s is string => s !== null))];
  z.logo = validLogo(r.logo);
  z.theme = (typeof r.theme === 'string' && THEME_IDS.has(r.theme) ? r.theme : 'classic') as ThemeId;
  // the animal book: the kinds that live here count as owned even in a zoo from before the book; the best happiness is kept for known kinds only
  for (const a of z.animals) if (!z.everKept.includes(a.sp)) z.everKept.push(a.sp);
  z.everKept = z.everKept.filter((id) => speciesOf(id));
  z.best = {};
  for (const [k, v] of Object.entries(obj<Record<string, number>>(r.best))) if (speciesOf(k) && Number.isFinite(v)) z.best[k] = Math.max(0, Math.min(100, Math.round(v)));
  z.treats = {};
  for (const [k, v] of Object.entries(obj<Record<string, { day: number; n: number; at: number }>>(r.treats))) {
    if (/^\d+$/.test(k) && v && Number.isFinite(v.day) && Number.isFinite(v.n) && Number.isFinite(v.at) && z.animals.some((a) => String(a.id) === k)) z.treats[k] = { day: Math.floor(v.day), n: Math.max(0, Math.min(99, Math.floor(v.n))), at: v.at };
  }
  // a zoo from before the missions existed that is already going: the tutorial is not for it
  if (num(r.v, 1) < 2 && z.welcomed && (z.animals.length > 0 || z.items.length > 0)) z.noMissions = true;
  // the guided first pen is for a brand new zoo only: a save from before it counts as done, so it never comes back
  z.firstPen = (['on', 'done', 'skipped'] as FirstPen[]).includes(r.firstPen as FirstPen) && num(r.v, 1) >= 6 ? (r.firstPen as FirstPen) : 'done';
  z.band = normGrade(r.band);
  z.daily = mendDaily(r.daily);
  // (7a: a zoo from before the player levels gets a level from what it already has, once; animals' and things' records of gone ones are let go)
  mapOldSave(z);
  joinGate(z);
  z.v = ZOO_VERSION;
  return z;
}

/**
 * Guests only walk on paths, so the gate must touch one: the gate tile is a path, and a zoo with no path anywhere next to the gate
 * (a save from the days when guests crossed the grass) gets the first piece of path north of it. Nothing else is touched.
 */
function joinGate(z: Zoo): void {
  const free = (x: number, y: number): boolean => {
    if (z.fences[key(x, y)]) return false;
    return !z.items.some((i) => { const d = ITEM.get(i.kind); if (!d?.solid) return false; const z2 = sizeOf(d, i); return x >= i.x && x < i.x + z2.w && y >= i.y && y < i.y + z2.h; });
  };
  if (!z.paths[key(ENTRANCE.x, ENTRANCE.y)]) z.paths[key(ENTRANCE.x, ENTRANCE.y)] = 'dirt';
  let touching = false;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && z.paths[key(ENTRANCE.x + dx, ENTRANCE.y + dy)]) touching = true;
  if (!touching && free(ENTRANCE.x, ENTRANCE.y - 1)) z.paths[key(ENTRANCE.x, ENTRANCE.y - 1)] = 'dirt';
}

/** Whether a stored value looks like a zoo at all (so that a broken one can be given up for the backup). */
export function looksLikeZoo(raw: unknown): boolean {
  if (!raw || typeof raw !== 'object') return false;
  const r = raw as Partial<Zoo>;
  return Array.isArray(r.land) && r.land.length > 0 && typeof r.dollars === 'number' && Number.isFinite(r.dollars) && typeof r.paths === 'object' && Array.isArray(r.animals);
}

/** The last load could not read the device's storage: the screen then saves nothing, so that the stored zoo is not written over by a fresh one. */
let readFailed = false;
export const zooReadFailed = (): boolean => readFailed;

export async function loadZoo(profileId: string): Promise<Zoo> {
  let raw: unknown;
  readFailed = false;
  try {
    raw = await getValue<unknown>(zooKey(profileId));
  } catch {
    // the storage could not be read: the copy from an earlier day if it can be read, else a zoo to look at that is never saved
    const bak = await getValue<unknown>(zooBackupKey(profileId)).catch(() => undefined);
    readFailed = true;
    return mend(looksLikeZoo(bak) ? bak : undefined);
  }
  if (raw !== undefined && !looksLikeZoo(raw)) {
    // damaged: the copy from an earlier day, if there is one
    const bak = await getValue<unknown>(zooBackupKey(profileId)).catch(() => undefined);
    if (looksLikeZoo(bak)) return mend(bak);
  }
  const z = mend(raw);
  // an earlier day is kept as a backup (once a day of the zoo's time)
  if (looksLikeZoo(raw)) {
    const bak = await getValue<{ day?: number }>(zooBackupKey(profileId)).catch(() => undefined);
    if (!bak || (typeof bak.day === 'number' ? bak.day : 0) < z.day) await setValue(zooBackupKey(profileId), raw).catch(() => undefined);
  }
  return z;
}

export async function saveZoo(profileId: string, zoo: Zoo): Promise<void> {
  // (guests go home when the zoo is closed; they are not kept)
  await setValue(zooKey(profileId), { ...zoo, visitors: [] });
}

/** What an activity paid: the zoo has the dollars at once, even when it is closed. Returns the dollars. */
export async function zooRound(profileId: string, stars: number, challenge: Challenge, factor = 1, level = 0, game = ''): Promise<number> {
  const d = dollarsFor(stars, challenge, factor, level);
  if (d <= 0) return 0;
  const zoo = await loadZoo(profileId);
  zoo.dollars += d;
  zoo.stats.learned += d;
  zoo.stats.rounds++;
  // (three activities on one real day, or the daily challenge, earn the Learning Bonus Day)
  noteLearning(zoo.extra, dayNumber(new Date()), game === DAILY_GAME);
  await setValue(zooKey(profileId), { ...zoo, visitors: [] });
  return d;
}

export const blockOfTile = (x: number, y: number): string => `${Math.floor(x / BLOCK)},${Math.floor(y / BLOCK)}`;
