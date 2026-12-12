// The guided missions of the first visit: a short chain (name the zoo, build an enclosure, get animals, lay a path,
// toilet and food, choose the price, hire a keeper, wait for guests, reach two stars). Each one pays a few dollars
// when it is done, in any order; the banner shows the first one that is not done and not put off. Pure.
import { ITEM } from './catalogue';
import { layoutOf } from './layout';
import type { Analysis } from './sim';
import type { ZooSayKey } from './text';
import type { Zoo } from './types';

export type MissionTool = 'name' | 'plans' | 'animals' | 'paths' | 'comfort' | 'price' | 'staff' | 'stars' | null;

export interface Mission {
  id: string;
  /** the text of the banner (in text.ts) */
  say: ZooSayKey;
  dollars: number;
  /** the button of the tool bar that the banner points at */
  tool: MissionTool;
  done: (zoo: Zoo, an: Analysis) => boolean;
  /** a sticker for the sticker book when this one is done */
  sticker?: boolean;
}

const has = (zoo: Zoo, ...tags: string[]): boolean => zoo.items.some((i) => tags.includes(ITEM.get(i.kind)?.tag ?? ''));

export const MISSIONS: readonly Mission[] = [
  { id: 'name', say: 'zooMiName', dollars: 20, tool: 'name', done: (z) => z.name.length > 0 },
  { id: 'fence', say: 'zooMiFence', dollars: 40, tool: 'plans', done: (z) => layoutOf(z).exhibits.some((e) => e.open.length > 0) },
  { id: 'animals', say: 'zooMiAnimals', dollars: 60, tool: 'animals', done: (_z, an) => [...an.byEx.values()].some((list) => Object.values(list.reduce<Record<string, number>>((m, a) => ({ ...m, [a.sp]: (m[a.sp] ?? 0) + 1 }), {})).some((n) => n >= 2)) },
  { id: 'path', say: 'zooMiPath', dollars: 40, tool: 'paths', done: (z, an) => { const L = layoutOf(z); return L.exhibits.some((e) => (an.byEx.get(e.id)?.length ?? 0) > 0 && e.open.length > 0 && (L.views.get(e.id)?.length ?? 0) > 0); } },
  { id: 'facilities', say: 'zooMiFacilities', dollars: 80, tool: 'comfort', done: (z) => has(z, 'toilet') && has(z, 'food', 'snack', 'drink', 'restaurant') },
  { id: 'price', say: 'zooMiPrice', dollars: 30, tool: 'price', done: (z) => z.hints.includes('priceset') },
  { id: 'keeper', say: 'zooMiKeeper', dollars: 50, tool: 'staff', done: (z) => z.staff.some((s) => s.kind === 'keeper') },
  { id: 'guests', say: 'zooMiGuests', dollars: 60, tool: null, done: (z) => z.stats.guestsTotal >= 5 },
  { id: 'star2', say: 'zooMiStar2', dollars: 150, tool: 'stars', done: (z) => z.bestStars >= 2, sticker: true },
];
export const MISSION = new Map(MISSIONS.map((m) => [m.id, m]));

/** The mission the banner shows: the first that is not done and not put off (null when there is none, or the tutorial was put away). */
export function currentMission(zoo: Zoo): Mission | null {
  if (zoo.noMissions) return null;
  return MISSIONS.find((m) => !zoo.missions.includes(m.id) && !zoo.hints.includes(`skip-${m.id}`)) ?? null;
}

/** Pays every mission that has just been done (once) and returns them. */
export function checkMissions(zoo: Zoo, an: Analysis): Mission[] {
  if (zoo.noMissions) return [];
  const won: Mission[] = [];
  for (const m of MISSIONS) {
    if (zoo.missions.includes(m.id) || !m.done(zoo, an)) continue;
    zoo.missions.push(m.id);
    zoo.dollars += m.dollars;
    won.push(m);
  }
  return won;
}

/** Puts the tutorial away: the missions are marked done without being paid. */
export function skipMissions(zoo: Zoo): void {
  zoo.noMissions = true;
  for (const m of MISSIONS) if (!zoo.missions.includes(m.id)) zoo.missions.push(m.id);
}

/** How many missions are done, and how many there are. */
export const missionCount = (zoo: Zoo): [number, number] => [MISSIONS.filter((m) => zoo.missions.includes(m.id)).length, MISSIONS.length];
