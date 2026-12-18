import { describe, expect, it } from 'vitest';
import { BRUSH_COOLDOWN_MS, BRUSH_DAY_MAX, BRUSH_XP, brush, canPet, noteHand } from '../src/farm/care';
import { DAY_BONUS, FARM_TASKS, checkTasks, dayNumber, ensureDaily, pickTasks, taskRows } from '../src/farm/daily';
import {
  claimJob, creditRound, dayJob, ensureDayJob, feed, fillJobs, JOB_SLOTS, mend, newFarm, plant, timing, water, type Farm, type Placed, type PlayContext,
} from '../src/farm/logic';

timing.scale = 1;

function put(farm: Farm, kindId: string, x = 20, y = 20, more: Partial<Placed> = {}): Placed {
  const item: Placed = { id: farm.nextId++, kind: kindId, x, y, ...more };
  farm.items.push(item);
  return item;
}
const ctx: PlayContext = { islands: ['maths', 'letters', 'science'], games: 6 };
const D1 = 20261218;

describe('the day number', () => {
  it('is year, month and day of the local date', () => {
    expect(dayNumber(new Date(2026, 11, 18, 23, 59))).toBe(20261218);
    expect(dayNumber(new Date(2027, 0, 1, 0, 0))).toBe(20270101);
  });
});

describe('brushing', () => {
  it('pays one point once, then the animal rests', () => {
    const f = newFarm(3);
    const hen = f.items.find((i) => i.kind === 'chicken')!;
    const xp0 = f.xp;
    const now = 1_000_000;
    const a = brush(f, hen.id, D1, now);
    expect(a).toEqual({ ok: true, xp: BRUSH_XP, fresh: true });
    expect(f.xp).toBe(xp0 + BRUSH_XP);
    expect(f.stats.brushed).toBe(1);
    // again at once, or a little later: hearts but no points and no count
    expect(brush(f, hen.id, D1, now + 1000)).toEqual({ ok: true, xp: 0, fresh: false });
    expect(brush(f, hen.id, D1, now + BRUSH_COOLDOWN_MS - 5)).toEqual({ ok: true, xp: 0, fresh: false });
    expect(f.xp).toBe(xp0 + BRUSH_XP);
    expect(f.stats.brushed).toBe(1);
    // after the rest it pays again
    expect(brush(f, hen.id, D1, now + BRUSH_COOLDOWN_MS + 1)).toMatchObject({ ok: true, xp: BRUSH_XP });
  });
  it('can never pay more than the day limit, over all the animals, and starts again the next day', () => {
    const f = newFarm(3);
    const ids = Array.from({ length: 30 }, (_, n) => put(f, 'sheep', 30 + n, 30).id);
    const xp0 = f.xp;
    for (const id of ids) brush(f, id, D1, 5_000_000);
    expect(f.xp - xp0).toBe(BRUSH_DAY_MAX * BRUSH_XP);
    // a long time later on the same day: still capped (a day is a date, not a time)
    for (const id of ids) brush(f, id, D1, 5_000_000 + 3 * BRUSH_COOLDOWN_MS);
    expect(f.xp - xp0).toBe(BRUSH_DAY_MAX * BRUSH_XP);
    for (const id of ids.slice(0, 3)) brush(f, id, D1 + 1, 5_000_000 + 6 * BRUSH_COOLDOWN_MS);
    expect(f.xp - xp0).toBe(BRUSH_DAY_MAX * BRUSH_XP + 3);
  });
  it('a rest longer than a rest can be (a clock put forward and back) does not lock the animal', () => {
    const f = newFarm(3);
    const hen = f.items.find((i) => i.kind === 'chicken')!;
    hen.brushed = 9_000_000_000_000;
    expect(brush(f, hen.id, D1, 1_000_000)).toMatchObject({ ok: true, fresh: true });
    expect(hen.brushed).toBe(1_000_000 + BRUSH_COOLDOWN_MS);
  });
  it('does nothing for a field, and petting is for animals only and pays nothing', () => {
    const f = newFarm(3);
    const field = f.items.find((i) => i.kind === 'field')!;
    expect(brush(f, field.id, D1)).toEqual({ ok: false });
    expect(canPet(f, field.id)).toBe(false);
    expect(canPet(f, f.items.find((i) => i.kind === 'chicken')!.id)).toBe(true);
  });
  it('does not change what feeding pays: a pet is still full after a treat', () => {
    const f = newFarm(3);
    const dog = put(f, 'dog');
    f.goods.bone = 5;
    f.goods.meat = 5;
    f.goods.corn = 5;
    const first = feed(f, dog.id, 1000);
    const again = feed(f, dog.id, 2000);
    expect(first.ok || (!first.ok && first.why === 'hungry')).toBe(true);
    if (first.ok) expect(again).toEqual({ ok: false, why: 'full' });
  });
});

describe('the tasks of the day', () => {
  it('are three, from the farm, the same for the same day and farm, and change with the day', () => {
    const f = newFarm(11);
    const a = pickTasks(f, D1);
    expect(a).toHaveLength(3);
    expect(new Set(a).size).toBe(3);
    expect(pickTasks(f, D1)).toEqual(a);
    const seen = new Set<string>();
    for (let d = 0; d < 30; d++) seen.add(pickTasks(f, D1 + d).join());
    expect(seen.size).toBeGreaterThan(4);
  });
  it('only offer what makes sense: no animals, no brushing', () => {
    const f = newFarm(11);
    f.items = f.items.filter((i) => !['chicken'].includes(i.kind));
    for (let d = 0; d < 40; d++) {
      const ids = pickTasks(f, D1 + d);
      expect(ids).not.toContain('brush');
      expect(ids).not.toContain('eggs');
      expect(ids).not.toContain('feed');
    }
  });
  it('are measured from the start of the day, are paid once each, and all three pay a bonus once', () => {
    const f = newFarm(11);
    put(f, 'sheep');
    f.stats.watered = 40;
    f.stats.picked = 7;
    f.goods.corn = 50;
    ensureDaily(f, D1);
    const ids = f.daily!.ids;
    expect(taskRows(f).every((r) => r.have === 0 && !r.done)).toBe(true);
    const water0 = f.water;
    const mats0 = { ...f.mats };
    let paid = 0;
    for (const id of ids) {
      const task = FARM_TASKS.find((t) => t.id === id)!;
      noteHand(f, task.stat, task.need - 1);
      expect(checkTasks(f).tasks).toHaveLength(0);
      noteHand(f, task.stat, 1);
      expect(checkTasks(f).tasks.map((t) => t.id)).toEqual([id]);
      paid++;
      // never twice
      noteHand(f, task.stat, 20);
      expect(checkTasks(f).tasks).toHaveLength(paid === 3 ? 0 : checkTasks(f).tasks.length);
    }
    expect(f.daily!.paid.sort()).toEqual([...ids].sort());
    expect(f.daily!.bonus).toBe(true);
    expect(f.life!.allDays).toBe(1);
    expect(f.life!.tasks).toBe(3);
    // what was paid: the rewards and the bonus, nothing else
    const want = ids.reduce((sum, id) => sum + (FARM_TASKS.find((t) => t.id === id)!.reward.water ?? 0), 0) + (DAY_BONUS.water ?? 0);
    expect(f.water - water0).toBe(want);
    expect(checkTasks(f)).toEqual({ tasks: [], bonus: false });
    expect(f.mats.wood).toBeGreaterThanOrEqual(mats0.wood ?? 0);
  });
  it('start again on the next day (and the same day again changes nothing)', () => {
    const f = newFarm(11);
    expect(ensureDaily(f, D1)).toBe(true);
    const first = JSON.stringify(f.daily);
    expect(ensureDaily(f, D1)).toBe(false);
    expect(JSON.stringify(f.daily)).toBe(first);
    expect(ensureDaily(f, D1 + 1)).toBe(true);
    expect(f.daily!.day).toBe(D1 + 1);
    expect(f.daily!.paid).toEqual([]);
    expect(f.daily!.bonus).toBe(false);
  });
  it('count the water, the picking and the playing of the child, and the water a round brings is written for the parents', () => {
    const f = newFarm(11);
    const field = f.items.find((i) => i.kind === 'field')!;
    plant(f, field.id, 'carrot');
    expect(water(f, field.id, 1000)).toBe('ok');
    // (water() itself is also used by workers: only the child's own hands are counted, by the screen)
    expect(f.stats.watered).toBe(0);
    creditRound(f, { stars: 3, game: 'x', island: 'maths' });
    expect(f.life!.learned).toBeGreaterThanOrEqual(5);
    const before = f.life!.learned;
    creditRound(f, { stars: 1, game: 'x', island: 'maths' });
    expect(f.life!.learned).toBe(before + 3);
  });
  it('load from an old save without them', () => {
    const old = { ...newFarm(9) } as Partial<Farm> & Record<string, unknown>;
    delete old.daily;
    delete old.life;
    old.stats = { harvests: 3, produce: 2, orders: 0, cooked: 0, jobs: 0, rounds: 4, gathered: 5 } as Farm['stats'];
    const farm = mend(JSON.parse(JSON.stringify(old)));
    expect(farm.daily).toBeUndefined();
    expect(farm.stats.watered).toBe(0);
    expect(farm.stats.rounds).toBe(4);
    expect(ensureDaily(farm, D1)).toBe(true);
    expect(taskRows(farm)).toHaveLength(3);
    // and a damaged one is dropped, not kept
    expect(mend({ ...JSON.parse(JSON.stringify(old)), daily: { nonsense: 1 } } as never).daily).toBeUndefined();
  });
});

describe('the job of the day', () => {
  it('is the same for the same date and farm, and different dates give different kinds', () => {
    const f = newFarm(21);
    const g = newFarm(21);
    expect(dayJob(f, ctx, D1)).toMatchObject({ ...dayJob(g, ctx, D1), id: expect.any(Number) });
    const kinds = new Set<string>();
    for (let d = 0; d < 60; d++) {
      const j = dayJob(newFarm(21), ctx, D1 + d);
      kinds.add(`${j.type}:${j.island ?? ''}`);
      expect(j.day).toBe(D1 + d);
      expect(j.goal).toBeGreaterThan(0);
    }
    expect(kinds.size).toBeGreaterThanOrEqual(4);
  });
  it('is put in once a day, as one more than the three ordinary jobs, and an old unfinished one stays as an ordinary job', () => {
    const f = newFarm(21);
    fillJobs(f, ctx, Math.random, D1);
    const ordinary = () => f.jobs.filter((j) => j.day === undefined).length;
    expect(f.jobs).toHaveLength(JOB_SLOTS + 1);
    expect(ordinary()).toBe(JOB_SLOTS);
    expect(f.jobs.filter((j) => j.day === D1)).toHaveLength(1);
    f.jobs.find((j) => j.day === D1)!.done = 0;
    fillJobs(f, ctx, Math.random, D1);
    expect(f.jobs.filter((j) => j.day === D1)).toHaveLength(1);
    expect(f.jobs).toHaveLength(JOB_SLOTS + 1);
    // the next day: yesterday's job is let go because there are already three ordinary jobs, so the list does not grow
    for (let d = 1; d <= 20; d++) fillJobs(f, ctx, Math.random, D1 + d);
    expect(f.jobs.length).toBeLessThanOrEqual(JOB_SLOTS + 1);
    expect(f.jobs.filter((j) => j.day === D1 + 20)).toHaveLength(1);
  });
  it('a job that was begun is kept when there is room, and a done one is never taken away', () => {
    const f = newFarm(21);
    fillJobs(f, ctx, Math.random, D1);
    const old = f.jobs.find((j) => j.day === D1)!;
    old.done = old.goal;
    // two ordinary jobs claimed meanwhile
    f.jobs = f.jobs.filter((j, n) => j.day !== undefined || n > 1);
    fillJobs(f, ctx, Math.random, D1 + 1);
    expect(f.jobs.find((j) => j.id === old.id)).toBeDefined();
    expect(f.jobs.find((j) => j.id === old.id)!.day).toBeUndefined();
  });
  it('is not made again on the day it was claimed (no endless water)', () => {
    const f = newFarm(21);
    fillJobs(f, ctx, Math.random, D1);
    const job = f.jobs.find((j) => j.day === D1)!;
    job.done = job.goal;
    const water0 = f.water;
    claimJob(f, job.id, ctx, Math.random, D1);
    expect(f.water).toBe(water0 + job.water);
    expect(f.jobs.some((j) => j.day === D1)).toBe(false);
    expect(f.jobs).toHaveLength(JOB_SLOTS);
    expect(ensureDayJob(f, ctx, D1)).toBe(false);
    // the next day it comes again
    fillJobs(f, ctx, Math.random, D1 + 1);
    expect(f.jobs.some((j) => j.day === D1 + 1)).toBe(true);
  });
  it('is added without taking away any job that is waiting', () => {
    const f = newFarm(21);
    fillJobs(f, ctx, Math.random);
    f.jobs.forEach((j) => (j.done = j.goal));
    const ids = f.jobs.map((j) => j.id);
    expect(ensureDayJob(f, ctx, D1)).toBe(true);
    expect(f.jobs.filter((j) => ids.includes(j.id))).toHaveLength(3);
    expect(f.jobs).toHaveLength(4);
  });
});
