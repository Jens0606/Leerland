// A child's zoo: a new one, reading an old save safely, keeping it on the device (IndexedDB, with
// everything else, one entry per profile) and adding the dollars that a finished activity pays.
import { getValue, setValue } from '../db';
import type { Challenge } from '../levels';
import { BLOCK } from './catalogue';
import { dollarsFor } from './economy';
import { ENTRANCE, key } from './layout';
import type { Terrain, Zoo, ZooStats } from './types';

export const ZOO_VERSION = 1;
/** What a new zoo starts with. */
export const START_DOLLARS = 600;
export const START_PRICE = 5;

export const zooKey = (profileId: string): string => `zoo1:${profileId}`;

export const newStats = (): ZooStats => ({ guestsToday: 0, guestsTotal: 0, incomeToday: 0, costToday: 0, bestDay: 0, babies: 0, learned: 0, guestMoney: 0, rounds: 0, litterPicked: 0, animalsFed: 0, healed: 0 });

/** A brand new zoo: one block of land, the entrance gate and a short path. */
export function newZoo(seed = Math.floor(Math.random() * 2 ** 31), now = Date.now()): Zoo {
  const paths: Zoo['paths'] = {};
  for (let y = ENTRANCE.y - 1; y >= ENTRANCE.y - 5; y--) paths[key(ENTRANCE.x, y)] = 'dirt';
  return {
    v: ZOO_VERSION, seed, rnd: seed >>> 0 || 1, seen: now, day: 1, minute: 8 * 60, dollars: START_DOLLARS, price: START_PRICE,
    land: ['0,0'], ground: {}, paths, fences: {}, items: [], animals: [], staff: [], visitors: [], litter: {}, nextId: 1, rev: 1,
    unlocked: [], goals: [], everKept: [], welcomed: false, hints: [], score: 0, stars: 1, bestStars: 1, mood: 60,
    stats: newStats(), history: [], strike: false, news: [],
  };
}

const num = (v: unknown, d: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const obj = <T extends object>(v: unknown): T => (v && typeof v === 'object' && !Array.isArray(v) ? (v as T) : ({} as T));
const arr = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

const TERRAINS: ReadonlySet<string> = new Set<Terrain>(['grass', 'savanna', 'forest', 'jungle', 'sand', 'snow', 'rock', 'mud', 'wetland', 'ice', 'water', 'ocean']);

/** Reads a stored zoo (or nothing) and makes it whole: missing fields get their start values, nonsense is left out. Never throws. */
export function mend(raw: unknown, now = Date.now()): Zoo {
  const base = newZoo(num((raw as Partial<Zoo> | undefined)?.seed, 12345), now);
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<Zoo>;
  const z: Zoo = { ...base };
  z.seed = num(r.seed, base.seed);
  z.rnd = num(r.rnd, base.rnd) >>> 0 || 1;
  z.seen = num(r.seen, now);
  z.day = Math.max(1, Math.floor(num(r.day, 1)));
  z.minute = Math.max(0, Math.min(1439, num(r.minute, base.minute)));
  z.dollars = Math.max(0, Math.round(num(r.dollars, START_DOLLARS)));
  z.price = Math.max(0, Math.min(100, Math.round(num(r.price, START_PRICE))));
  const land = arr<string>(r.land).filter((b) => typeof b === 'string' && /^-?\d+,-?\d+$/.test(b));
  z.land = land.length ? [...new Set(land)] : base.land;
  z.ground = {};
  for (const [k, v] of Object.entries(obj<Record<string, string>>(r.ground))) if (TERRAINS.has(v)) z.ground[k] = v as Terrain;
  z.paths = r.paths ? { ...obj<Zoo['paths']>(r.paths) } : base.paths;
  z.fences = { ...obj<Zoo['fences']>(r.fences) };
  z.items = arr<Zoo['items'][number]>(r.items).filter((i) => i && typeof i.kind === 'string' && Number.isFinite(i.x) && Number.isFinite(i.y) && Number.isFinite(i.id));
  z.animals = arr<Zoo['animals'][number]>(r.animals).filter((a) => a && typeof a.sp === 'string' && Number.isFinite(a.x) && Number.isFinite(a.y) && Number.isFinite(a.id)).map((a) => ({
    ...a, food: num(a.food, 70), health: Math.max(10, num(a.health, 100)), happy: num(a.happy, 50), dirt: num(a.dirt, 0), age: num(a.age, 5), baby: Boolean(a.baby),
    tx: num(a.tx, a.x), ty: num(a.ty, a.y), wait: 0, dir: a.dir === -1 ? -1 : 1,
  }));
  z.staff = arr<Zoo['staff'][number]>(r.staff).filter((s) => s && typeof s.kind === 'string' && Number.isFinite(s.id)).map((s) => ({
    ...s, x: num(s.x, ENTRANCE.x), y: num(s.y, ENTRANCE.y), route: [], job: null, busy: 0, face: num(s.face, 0), dir: 1, wage: num(s.wage, 20), idle: 0,
  }));
  z.visitors = [];
  z.litter = { ...obj<Record<string, number>>(r.litter) };
  z.nextId = Math.max(num(r.nextId, 1), 1 + Math.max(0, ...z.items.map((i) => i.id), ...z.animals.map((a) => a.id), ...z.staff.map((s) => s.id)));
  z.rev = 1;
  z.unlocked = arr<string>(r.unlocked).filter((s) => typeof s === 'string');
  z.goals = arr<string>(r.goals).filter((s) => typeof s === 'string');
  z.everKept = arr<string>(r.everKept).filter((s) => typeof s === 'string');
  z.welcomed = Boolean(r.welcomed);
  z.hints = arr<string>(r.hints).filter((s) => typeof s === 'string');
  z.score = num(r.score, 0);
  z.stars = Math.max(1, Math.min(5, Math.round(num(r.stars, 1))));
  z.bestStars = Math.max(z.stars, Math.min(5, Math.round(num(r.bestStars, z.stars))));
  z.mood = Math.max(0, Math.min(100, num(r.mood, 60)));
  z.stats = { ...newStats(), ...obj<Partial<ZooStats>>(r.stats) };
  z.history = arr<Zoo['history'][number]>(r.history).slice(-14);
  z.strike = Boolean(r.strike);
  z.news = arr<string>(r.news).filter((s) => typeof s === 'string').slice(0, 20);
  z.v = ZOO_VERSION;
  return z;
}

export async function loadZoo(profileId: string): Promise<Zoo> {
  return mend(await getValue<unknown>(zooKey(profileId)));
}

export async function saveZoo(profileId: string, zoo: Zoo): Promise<void> {
  // (guests go home when the zoo is closed; they are not kept)
  await setValue(zooKey(profileId), { ...zoo, visitors: [], seen: zoo.seen });
}

/** What an activity paid: the zoo has the dollars at once, even when it is closed. Returns the dollars. */
export async function zooRound(profileId: string, stars: number, challenge: Challenge, factor = 1, level = 0): Promise<number> {
  const d = dollarsFor(stars, challenge, factor, level);
  if (d <= 0) return 0;
  const zoo = await loadZoo(profileId);
  zoo.dollars += d;
  zoo.stats.learned += d;
  zoo.stats.rounds++;
  await setValue(zooKey(profileId), { ...zoo, visitors: [] });
  return d;
}

export const blockOfTile = (x: number, y: number): string => `${Math.floor(x / BLOCK)},${Math.floor(y / BLOCK)}`;
