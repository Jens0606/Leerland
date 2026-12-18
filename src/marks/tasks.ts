// Offline tasks: the rubric, how a parent's ticks become a mark, which task a child meets next, and where
// the marks are kept (the "kv" store of the database, one entry per child, so that nothing about the
// existing data changes). The pure parts are tested; the two functions at the end read and write.
import { getValue, setValue } from '../db';
import type { OfflineTask } from '../content/offline-tasks';
import { TASKS, tasksFor } from '../content/offline-tasks';
import type { MarkedTask } from './model';
import type { MarkSubject } from './subjects';

/** Not yet, Almost, Yes */
export type RubricScore = 0 | 1 | 2;
export const RUBRIC_SCORES: readonly RubricScore[] = [0, 1, 2];

export interface TaskMarkRecord {
  scores: Record<string, RubricScore>;
  /** 0 to 100 */
  percent: number;
  subject: MarkSubject;
  at: number;
}

export interface TaskStore {
  /** tasks the child says they have done and want to show: task id → when */
  shown: Record<string, number>;
  /** tasks a parent has marked */
  marked: Record<string, TaskMarkRecord>;
}

export const emptyStore = (): TaskStore => ({ shown: {}, marked: {} });

/** The mark of a task in percent: the points over the most points; null until every criterion has a score. */
export function taskPercent(task: Pick<OfflineTask, 'rubric'>, scores: Record<string, RubricScore | undefined>): number | null {
  if (task.rubric.length === 0 || task.rubric.some((c) => scores[c.id] === undefined)) return null;
  const points = task.rubric.reduce((n, c) => n + (scores[c.id] as number), 0);
  return Math.round((100 * points) / (2 * task.rubric.length));
}

/** Puts the parent's mark of a task into the store (a task that is marked again keeps the newest mark). */
export function withMark(store: TaskStore, task: OfflineTask, scores: Record<string, RubricScore>, at: number): TaskStore {
  const percent = taskPercent(task, scores);
  if (percent === null) return store;
  const shown = { ...store.shown };
  delete shown[task.id];
  return { shown, marked: { ...store.marked, [task.id]: { scores: { ...scores }, percent, subject: task.subject, at } } };
}

export const withShown = (store: TaskStore, taskId: string, at: number): TaskStore => ({ ...store, shown: { ...store.shown, [taskId]: at } });

export const isDone = (store: TaskStore, taskId: string): boolean => taskId in store.marked;

/** The task a child meets now in a subject: the first one for their age that no parent has marked yet. */
export function activeTask(subject: MarkSubject, age: string, store: TaskStore): OfflineTask | undefined {
  return tasksFor(subject, age).find((x) => !isDone(store, x.id));
}

/** Tasks the child has shown and that wait for the parent, oldest first. */
export function waitingTasks(store: TaskStore, byId: (id: string) => OfflineTask | undefined): OfflineTask[] {
  return Object.entries(store.shown)
    .filter(([id]) => !isDone(store, id))
    .sort((a, b) => a[1] - b[1])
    .map(([id]) => byId(id))
    .filter((x): x is OfflineTask => !!x);
}

/** The marked tasks as the marks model takes them. */
export const markedTasks = (store: TaskStore): MarkedTask[] =>
  Object.entries(store.marked).map(([id, m]) => ({ id, subject: m.subject, percent: m.percent, at: m.at }));

/** A marked task counts as covering its CAPS topics from this mark (percent) on: code 4, "adequate". */
export const TASK_COVER_PERCENT = 50;

/**
 * The CAPS topics of the offline tasks, shaped like lesson units, so that the coverage view of the report counts them:
 * a topic of a task is covered once a parent has marked that task with at least TASK_COVER_PERCENT.
 */
export function taskCoverage(store: TaskStore): { units: Array<{ id: string; caps: OfflineTask['caps'] }>; states: Map<string, { covered: boolean; completed: boolean }> } {
  const units = TASKS.filter((x) => x.caps.length > 0).map((x) => ({ id: `task:${x.id}`, caps: x.caps }));
  const states = new Map<string, { covered: boolean; completed: boolean }>();
  for (const u of units) {
    const m = store.marked[u.id.slice(5)];
    const done = !!m && m.percent >= TASK_COVER_PERCENT;
    states.set(u.id, { covered: done, completed: done });
  }
  return { units, states };
}

// ----- storage -----

const key = (profileId: string) => `tasks:${profileId}`;

export async function loadTaskStore(profileId: string): Promise<TaskStore> {
  const s = await getValue<Partial<TaskStore>>(key(profileId));
  const rec = (v: unknown): Record<string, never> => (typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, never>) : {});
  return { shown: rec(s?.shown), marked: rec(s?.marked) };
}

export async function saveTaskStore(profileId: string, store: TaskStore): Promise<void> {
  await setValue(key(profileId), store);
}
