// Three small tasks for each real day (local time) and a zoo quiz of the day. A task is measured from the start of the day (what the zoo had
// then is kept), so only what is done today counts. Each task pays a few dollars once; doing all three pays a small bonus. The quiz of the day
// is one question, once a day, with a bonus. The day is a number (year*10000+month*100+day), so that tests can choose it. Pure.
import type { Lang } from '../i18n';
import { ITEM } from './catalogue';
import type { Zoo } from './types';

export const TASK_BONUS = 25;
export const QUIZ_BONUS = 20;

export interface DailyTask {
  id: string;
  af: string;
  en: string;
  /** how much more than at the start of the day is needed */
  need: number;
  dollars: number;
  /** tasks of one group are not given together (a day is not three builds) */
  group: 'care' | 'build' | 'learn' | 'zoo';
  icon: string;
  /** the counter that is measured */
  measure: (zoo: Zoo) => number;
  /** whether the task makes sense for this zoo today (an animal to feed, the dollars to build) */
  offer: (zoo: Zoo) => boolean;
}

const count = (zoo: Zoo, tag: string): number => zoo.items.filter((i) => ITEM.get(i.kind)?.tag === tag).length;

export const DAILY_TASKS: readonly DailyTask[] = [
  { id: 'feed', af: 'Voer 3 diere met die hand', en: 'Feed 3 animals by hand', need: 3, dollars: 15, group: 'care', icon: 'zoo-feed', measure: (z) => z.stats.treated, offer: (z) => z.animals.length > 0 },
  { id: 'name', af: 'Gee ’n dier ’n naam', en: 'Name an animal', need: 1, dollars: 10, group: 'care', icon: 'name-badge', measure: (z) => z.animals.filter((a) => a.name).length, offer: (z) => z.animals.some((a) => !a.name) },
  { id: 'bin', af: 'Bou ’n asblik', en: 'Build a bin', need: 1, dollars: 15, group: 'build', icon: 'wastebasket', measure: (z) => count(z, 'bin'), offer: (z) => z.dollars >= 40 },
  { id: 'bench', af: 'Sit ’n bankie neer', en: 'Put down a bench', need: 1, dollars: 15, group: 'build', icon: 'chair', measure: (z) => count(z, 'bench'), offer: (z) => z.dollars >= 70 },
  { id: 'tree', af: 'Plant ’n boom', en: 'Plant a tree', need: 1, dollars: 15, group: 'build', icon: 'deciduous-tree', measure: (z) => count(z, 'tree'), offer: (z) => z.dollars >= 30 },
  { id: 'path', af: 'Lê 10 stukke pad', en: 'Lay 10 pieces of path', need: 10, dollars: 15, group: 'build', icon: 'zoo-path', measure: (z) => Object.keys(z.paths).length, offer: (z) => z.dollars >= 30 },
  { id: 'learn', af: 'Verdien $20 met leer', en: 'Earn $20 from learning', need: 20, dollars: 20, group: 'learn', icon: 'graduation-cap', measure: (z) => z.stats.learned, offer: () => true },
  { id: 'guests', af: 'Verwelkom 20 gaste', en: 'Welcome 20 guests', need: 20, dollars: 15, group: 'zoo', icon: 'busts-in-silhouette', measure: (z) => z.stats.guestsTotal, offer: (z) => z.animals.length > 0 },
  { id: 'buy', af: 'Koop ’n dier', en: 'Buy an animal', need: 1, dollars: 15, group: 'zoo', icon: 'paw-prints', measure: (z) => z.stats.animalsBought, offer: (z) => z.dollars >= 100 },
];
export const DAILY_TASK = new Map(DAILY_TASKS.map((t) => [t.id, t]));

/** A small repeatable random generator (the same day and zoo give the same tasks). */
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

/** Picks the three tasks of a day: one of each group of tasks as far as the zoo allows, then any that are left. */
export function pickTasks(zoo: Zoo, today: number): string[] {
  const rnd = rng(today * 31 + (zoo.seed >>> 0));
  const ok = DAILY_TASKS.filter((t) => t.offer(zoo));
  const pool = ok.length >= 3 ? ok : DAILY_TASKS;
  const out: DailyTask[] = [];
  const take = (list: readonly DailyTask[]): void => {
    const free = list.filter((t) => !out.includes(t));
    if (free.length && out.length < 3) out.push(free[Math.min(free.length - 1, Math.floor(rnd() * free.length))]);
  };
  // (the order of the groups also changes with the day)
  const groups = (['learn', 'build', 'care', 'zoo'] as const).slice();
  const start = Math.floor(rnd() * groups.length);
  for (let i = 0; i < groups.length; i++) take(pool.filter((t) => t.group === groups[(start + i) % groups.length]));
  while (out.length < 3) take(pool);
  return out.slice(0, 3).map((t) => t.id);
}

/** Starts a new day of tasks when the real day has changed. Returns true when it did. */
export function ensureDaily(zoo: Zoo, today: number): boolean {
  if (zoo.daily.day === today && zoo.daily.ids.length === 3) return false;
  const ids = pickTasks(zoo, today);
  zoo.daily = { ...zoo.daily, day: today, ids, base: Object.fromEntries(ids.map((id) => [id, DAILY_TASK.get(id)!.measure(zoo)])), paid: [], bonus: false };
  return true;
}

export interface DailyRow { task: DailyTask; have: number; need: number; done: boolean; paid: boolean }

export function dailyRows(zoo: Zoo): DailyRow[] {
  return zoo.daily.ids.map((id) => {
    const task = DAILY_TASK.get(id)!;
    const have = Math.max(0, Math.min(task.need, task.measure(zoo) - (zoo.daily.base[id] ?? 0)));
    return { task, have, need: task.need, done: have >= task.need, paid: zoo.daily.paid.includes(id) };
  });
}

/** Pays the tasks that are done and were not paid (once each), and the bonus when all three are paid. Returns them. */
export function checkDaily(zoo: Zoo): { tasks: DailyTask[]; bonus: number } {
  const tasks: DailyTask[] = [];
  for (const r of dailyRows(zoo)) {
    if (!r.done || r.paid) continue;
    zoo.daily.paid.push(r.task.id);
    zoo.dollars += r.task.dollars;
    tasks.push(r.task);
  }
  let bonus = 0;
  if (!zoo.daily.bonus && zoo.daily.ids.length === 3 && zoo.daily.ids.every((id) => zoo.daily.paid.includes(id))) {
    zoo.daily.bonus = true;
    zoo.daily.allDone++;
    zoo.dollars += TASK_BONUS;
    bonus = TASK_BONUS;
  }
  return { tasks, bonus };
}

/** The quiz of the day can be answered (it is once for each real day). */
export const quizOpen = (zoo: Zoo, today: number): boolean => zoo.daily.quizDay !== today;

/** The quiz of the day was answered: the bonus is paid (once). Returns the dollars. */
export function finishQuiz(zoo: Zoo, today: number): number {
  if (!quizOpen(zoo, today)) return 0;
  zoo.daily.quizDay = today;
  zoo.daily.quizzes++;
  zoo.dollars += QUIZ_BONUS;
  return QUIZ_BONUS;
}

/** The seed of the question of a day (the same for the same day and zoo, so that opening it twice shows the same question). */
export const quizSeed = (zoo: Zoo, today: number): number => today * 7919 + (zoo.seed >>> 0);
export const dailyRng = rng;

export function dailyNames(lang: Lang): string[] {
  return DAILY_TASKS.map((t) => t[lang]);
}
