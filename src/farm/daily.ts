// Three small tasks for each real day on the farm (local date), in the same way as the zoo's (src/zoo/dailyzoo.ts): a task is
// measured from the start of the day (what the child's own hands had done then is kept), pays a few drops of water or a little
// wood or stone once, and all three together pay a small bonus. The day is a number (year*10000+month*100+day) so that a test
// can choose it. Pure.
import { KIND } from './catalogue';
import { noteHand } from './care';
import { addMat, newLife, type Farm, type FarmDaily, type Stat } from './logic';
import type { Mat } from './catalogue';

export const dayNumber = (d: Date): number => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();

export interface Reward {
  water?: number;
  mat?: [Mat, number];
}

/** What all three tasks together pay on top. */
export const DAY_BONUS: Reward = { water: 3, mat: ['wood', 4] };

export interface FarmTask {
  id: string;
  af: string;
  en: string;
  need: number;
  reward: Reward;
  /** tasks of one group are not given together */
  group: 'water' | 'animals' | 'crops' | 'learn' | 'work';
  pic: string;
  stat: Stat;
  /** whether it makes sense for this farm now (a field to water, an animal to brush) */
  offer: (farm: Farm) => boolean;
}

const has = (farm: Farm, test: (k: NonNullable<ReturnType<typeof KIND.get>>) => boolean): boolean => farm.items.some((i) => {
  const k = KIND.get(i.kind);
  return Boolean(k && test(k));
});
const plants = (farm: Farm) => has(farm, (k) => Boolean(k.field || k.fruit));
const animals = (farm: Farm) => has(farm, (k) => Boolean(k.eats));
const makers = (farm: Farm) => has(farm, (k) => Boolean(k.makes));

export const FARM_TASKS: readonly FarmTask[] = [
  { id: 'water', af: 'Natmaak 5 plante', en: 'Water 5 plants', need: 5, reward: { water: 2 }, group: 'water', pic: 'droplet', stat: 'watered', offer: plants },
  { id: 'eggs', af: 'Haal 3 goed by die diere', en: 'Collect 3 goods from the animals', need: 3, reward: { mat: ['wood', 3] }, group: 'animals', pic: 'egg', stat: 'eggs', offer: makers },
  { id: 'brush', af: 'Borsel 2 diere', en: 'Brush 2 animals', need: 2, reward: { water: 2 }, group: 'animals', pic: 'paintbrush', stat: 'brushed', offer: animals },
  { id: 'feed', af: 'Voer 3 diere', en: 'Feed 3 animals', need: 3, reward: { mat: ['stone', 2] }, group: 'animals', pic: 'carrot', stat: 'fed', offer: animals },
  { id: 'harvest', af: 'Pluk 4 plante', en: 'Pick 4 plants', need: 4, reward: { water: 2 }, group: 'crops', pic: 'ear-of-corn', stat: 'picked', offer: plants },
  { id: 'play', af: 'Speel 2 rondtes in die speletjies', en: 'Play 2 rounds in the games', need: 2, reward: { water: 3 }, group: 'learn', pic: 'open-book', stat: 'rounds', offer: () => true },
  { id: 'gather', af: 'Maak 8 hout of klip bymekaar', en: 'Gather 8 wood or stone', need: 8, reward: { water: 1, mat: ['wood', 2] }, group: 'work', pic: 'axe', stat: 'chopped', offer: () => true },
];
export const FARM_TASK = new Map(FARM_TASKS.map((t) => [t.id, t]));

/** A small repeatable random generator (the same day and farm give the same tasks). */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Picks the three tasks of a day: from different groups as far as the farm allows. */
export function pickTasks(farm: Farm, today: number): string[] {
  const rnd = rng(today * 31 + (farm.seed >>> 0));
  const ok = FARM_TASKS.filter((t) => t.offer(farm));
  const pool = ok.length >= 3 ? ok : FARM_TASKS;
  const out: FarmTask[] = [];
  const take = (list: readonly FarmTask[]): void => {
    const free = list.filter((t) => !out.includes(t));
    if (free.length && out.length < 3) out.push(free[Math.min(free.length - 1, Math.floor(rnd() * free.length))]);
  };
  const groups = (['water', 'animals', 'crops', 'learn', 'work'] as const).slice();
  // (the order of the groups changes with the day)
  const start = Math.floor(rnd() * groups.length);
  for (let i = 0; i < groups.length; i++) take(pool.filter((t) => t.group === groups[(start + i) % groups.length]));
  while (out.length < 3) take(pool);
  return out.slice(0, 3).map((t) => t.id);
}

/** Starts a new day of tasks when the real day has changed. Returns true when it did. */
export function ensureDaily(farm: Farm, today: number): boolean {
  if (farm.daily && farm.daily.day === today && farm.daily.ids.length === 3) return false;
  const ids = pickTasks(farm, today);
  const old: Partial<FarmDaily> = farm.daily ?? {};
  farm.daily = { day: today, ids, base: Object.fromEntries(ids.map((id) => [id, farm.stats[FARM_TASK.get(id)!.stat] ?? 0])), paid: [], bonus: false, seen: old.seen };
  return true;
}

export interface TaskRow { task: FarmTask; have: number; need: number; done: boolean; paid: boolean }

export function taskRows(farm: Farm): TaskRow[] {
  const d = farm.daily;
  if (!d) return [];
  return d.ids.map((id) => {
    const task = FARM_TASK.get(id)!;
    const have = Math.max(0, Math.min(task.need, (farm.stats[task.stat] ?? 0) - (d.base[id] ?? 0)));
    return { task, have, need: task.need, done: have >= task.need, paid: d.paid.includes(id) };
  });
}

/** Pays a reward (the wood or stone that does not fit in the store room is not lost: it is kept as far as there is room). */
export function payReward(farm: Farm, r: Reward): void {
  if (r.water) farm.water += r.water;
  if (r.mat) addMat(farm, r.mat[0], r.mat[1]);
}

/** Pays the tasks that are done and were not paid (once each), and the bonus when all three are paid. */
export function checkTasks(farm: Farm): { tasks: FarmTask[]; bonus: boolean } {
  const d = farm.daily;
  const out = { tasks: [] as FarmTask[], bonus: false };
  if (!d) return out;
  for (const r of taskRows(farm)) {
    if (!r.done || r.paid) continue;
    d.paid.push(r.task.id);
    payReward(farm, r.task.reward);
    out.tasks.push(r.task);
  }
  farm.life = { ...newLife(), ...farm.life };
  farm.life.tasks += out.tasks.length;
  if (!d.bonus && d.ids.length === 3 && d.ids.every((id) => d.paid.includes(id))) {
    d.bonus = true;
    payReward(farm, DAY_BONUS);
    farm.life.allDays++;
    out.bonus = true;
  }
  return out;
}

export { noteHand };
