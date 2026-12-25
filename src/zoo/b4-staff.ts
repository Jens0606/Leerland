// Staff levels and training, and the ranger's patrol. A keeper, cleaner, vet, guide and the rest earn experience (XP) from the work they do and
// level up (1 to 5): faster on their feet, quicker at a job and a little better at it. A level can also be bought: the child sends someone
// to training for a few dollars and a couple of days, and they come back a level up (their wage stays the same). Kind: nobody is ever
// punished, nobody leaves, and a trainee is only away for a short while. Pure: the sim calls these.
import { speciesOf } from './data';
import { ENTRANCE, nearestWalk, type Layout } from './layout';
import { brand, rt, stampOf, type B4Ev } from './b4-rt';
import type { StaffKind, Zoo, ZooStaff } from './types';

export const MAX_LEVEL = 5;
/** The XP a staff member needs in all to reach level 2, 3, 4 and 5 (index = the level they are at now). */
export const LEVEL_XP: readonly number[] = [0, 15, 40, 80, 140];
export const TRAIN_DAYS = 2;
/** What training costs, by the level the person is at now (1 to 4). */
export const TRAIN_COST: readonly number[] = [0, 40, 80, 130, 190];

export const levelOf = (s: Pick<ZooStaff, 'lvl'>): number => Math.max(1, Math.min(MAX_LEVEL, Math.floor(s.lvl ?? 1)));
export const xpOf = (s: Pick<ZooStaff, 'xp'>): number => Math.max(0, s.xp ?? 0);
export const awayAtTraining = (s: Pick<ZooStaff, 'train'>): boolean => (s.train ?? 0) > 0;

/** How far into the current level (0 to 1), and the XP still needed for the next (0 at the top). */
export function levelProgress(s: Pick<ZooStaff, 'lvl' | 'xp'>): { pct: number; left: number; have: number; span: number } {
  const lvl = levelOf(s);
  if (lvl >= MAX_LEVEL) return { pct: 1, left: 0, have: 0, span: 0 };
  const from = LEVEL_XP[lvl - 1];
  const to = LEVEL_XP[lvl];
  const have = Math.max(0, Math.min(to - from, xpOf(s) - from));
  return { pct: have / (to - from), left: Math.max(0, Math.ceil(to - xpOf(s))), have: Math.round(have), span: to - from };
}

/** How much quicker a person walks (1 at level 1, 1.4 at level 5) and how much shorter a job takes (1, down to 0.68). */
export const speedMult = (s: Pick<ZooStaff, 'lvl'>): number => 1 + 0.1 * (levelOf(s) - 1);
export const workMult = (s: Pick<ZooStaff, 'lvl'>): number => 1 - 0.08 * (levelOf(s) - 1);

/** Adds experience; each level reached is told to the screen. Staff on strike or away earn nothing. */
export function giveXp(zoo: Zoo, s: ZooStaff, n: number): void {
  if (n <= 0 || levelOf(s) >= MAX_LEVEL || awayAtTraining(s)) return;
  s.xp = xpOf(s) + n;
  while (levelOf(s) < MAX_LEVEL && s.xp >= LEVEL_XP[levelOf(s)]) {
    s.lvl = levelOf(s) + 1;
    s.pts = (s.pts ?? 0) + 1;
    rt(zoo).out.push({ type: 'b4', k: 'level', id: s.id, kind: s.kind, lvl: s.lvl, trained: false });
  }
}

export type TrainWhy = 'max' | 'away' | 'money' | 'nobody';
export const trainCost = (s: Pick<ZooStaff, 'lvl'>): number => TRAIN_COST[levelOf(s)] ?? 0;
export function canTrain(zoo: Zoo, s: ZooStaff): TrainWhy | null {
  if (levelOf(s) >= MAX_LEVEL) return 'max';
  if (awayAtTraining(s)) return 'away';
  if (zoo.dollars < trainCost(s)) return 'money';
  return null;
}
/** Sends someone to training: it costs dollars, and they are away for `TRAIN_DAYS` days. */
export function trainStaff(zoo: Zoo, id: number): { ok: true; cost: number; days: number } | { ok: false; why: TrainWhy } {
  const s = zoo.staff.find((o) => o.id === id);
  if (!s) return { ok: false, why: 'nobody' };
  const why = canTrain(zoo, s);
  if (why) return { ok: false, why };
  const cost = trainCost(s);
  zoo.dollars -= cost;
  s.train = TRAIN_DAYS;
  s.route = [];
  s.job = null;
  s.busy = 0;
  delete s.talk;
  return { ok: true, cost, days: TRAIN_DAYS };
}

/** At the end of a day: everybody at training is a day closer to coming back, a level up. */
export function trainingDay(zoo: Zoo): void {
  for (const s of zoo.staff) {
    if (!awayAtTraining(s)) continue;
    s.train = (s.train ?? 1) - 1;
    if ((s.train ?? 0) > 0) continue;
    delete s.train;
    s.lvl = Math.min(MAX_LEVEL, levelOf(s) + 1);
    s.pts = (s.pts ?? 0) + 1;
    s.xp = Math.max(xpOf(s), LEVEL_XP[s.lvl - 1]);
    s.x = ENTRANCE.x + 0.5;
    s.y = ENTRANCE.y + 0.5;
    zoo.extra.b4.trained++;
    rt(zoo).out.push({ type: 'b4', k: 'level', id: s.id, kind: s.kind, lvl: s.lvl, trained: true });
  }
}

/** What a kind of staff does better with each level (the sentence key is in text-b4.ts). */
export const PERK: Record<StaffKind, 'keeper' | 'cleaner' | 'vet' | 'guide' | 'cheer' | 'shop' | 'guard' | 'photo' | 'ranger'> = {
  keeper: 'keeper', cleaner: 'cleaner', vet: 'vet', guide: 'guide', entertainer: 'cheer', mascot: 'cheer', attendant: 'shop', security: 'guard', photographer: 'photo', ranger: 'ranger',
};

/** How many extra pieces of litter around the one it picks a cleaner clears too (level 3: the next tile, level 5: two tiles out). */
export const sweepRadius = (s: Pick<ZooStaff, 'lvl'>): number => (levelOf(s) >= 5 ? 2 : levelOf(s) >= 3 ? 1 : 0);
/** The little extra happiness a keeper's or vet's care gives an animal (0 at level 1 and 2). */
export const careBonus = (s: Pick<ZooStaff, 'lvl'>): number => Math.max(0, (levelOf(s) - 2) * 2);

// ----- the ranger -----

const working = (zoo: Zoo, s: ZooStaff): boolean => !zoo.strike && !s.off && !awayAtTraining(s);
export const rangersOn = (zoo: Zoo): ZooStaff[] => zoo.staff.filter((s) => s.kind === 'ranger' && working(zoo, s));
export function rangerNear(zoo: Zoo, x: number, y: number, r = 7): boolean {
  for (const s of zoo.staff) if (s.kind === 'ranger' && working(zoo, s) && Math.hypot(s.x - x, s.y - y) < r) return true;
  return false;
}

/** The next tile for a ranger to walk to: beside the pen that has been walked past least recently. */
export function patrolGoal(zoo: Zoo, L: Layout, _s: ZooStaff): [number, number] | null {
  const r = rt(zoo);
  let best: { id: number; at: number } | null = null;
  for (const ex of L.exhibits) {
    if (!(L.views.get(ex.id)?.length)) continue;
    const at = (r.patrolled.get(ex.id) ?? -1e9) + brand(zoo) * 40;
    if (!best || at < best.at) best = { id: ex.id, at };
  }
  if (!best) return null;
  const spots = L.views.get(best.id)!;
  const [x, y] = spots[Math.floor(brand(zoo) * spots.length) % spots.length];
  return nearestWalk(L, x, y);
}

/** Once a second: a ranger who is beside a pen has walked past it (the pen counts as patrolled for a while, and the ranger learns something). */
export function stepPatrol(zoo: Zoo, L: Layout, dt: number): void {
  const r = rt(zoo);
  r.clock += dt;
  const rs = rangersOn(zoo);
  if (!rs.length) return;
  const sec = Math.floor(r.clock);
  if (sec === Math.floor(r.clock - dt)) return;
  const now = stampOf(zoo);
  for (const s of rs) {
    for (const ex of L.exhibits) {
      const spots = L.views.get(ex.id);
      if (!spots?.length || !spots.some(([x, y]) => Math.hypot(x + 0.5 - s.x, y + 0.5 - s.y) < 1.7)) continue;
      const last = r.patrolled.get(ex.id) ?? -1e9;
      r.patrolled.set(ex.id, now);
      if (now - last > 60) {
        zoo.extra.b4.patrols++;
        giveXp(zoo, s, 1.5);
      }
    }
  }
}

/** How safe the guests are (0 to 100): strong fences, rangers and guards in step with the number of pens, and pens that were walked past lately. */
export function safetyOf(zoo: Zoo, L: Layout): number {
  const r = rt(zoo);
  const kept = new Set<number>();
  const strongNeeded = new Set<number>();
  for (const a of zoo.animals) {
    const ex = L.ex[(Math.floor(a.y) - L.minY) * L.w + (Math.floor(a.x) - L.minX)];
    if (ex === undefined || ex < 0) continue;
    kept.add(ex);
    const sp = speciesOf(a.sp);
    if (sp && (sp.predator || sp.size >= 3)) strongNeeded.add(ex);
  }
  const n = kept.size;
  const rangers = rangersOn(zoo);
  const guards = zoo.staff.filter((s) => s.kind === 'security' && working(zoo, s)).length;
  const reach = rangers.reduce((t, s) => t + 3 + 0.5 * (s.lvl ? s.lvl - 1 : 0), 0) + guards * 1.5;
  const cover = n === 0 ? (rangers.length ? 1 : 0) : Math.min(1, reach / n);
  const now = stampOf(zoo);
  let fresh = 0;
  let fence = 0;
  for (const id of kept) {
    if (rangers.length && now - (r.patrolled.get(id) ?? -1e9) < 180) fresh++;
    const ex = L.exhibits[id];
    if (!ex || ex.weakest >= (strongNeeded.has(id) ? 2 : 1)) fence++;
  }
  const v = Math.round(30 + 25 * (n ? fence / n : 1) + 25 * cover + 20 * (n ? fresh / n : rangers.length ? 1 : 0));
  return Math.max(0, Math.min(100, v));
}

/** The same, looked at again only every couple of seconds (for the guests' sums). */
export function safetyNow(zoo: Zoo, L: Layout): number {
  const r = rt(zoo);
  if (r.safety.at >= 0 && r.clock - r.safety.at < 2) return r.safety.v;
  r.safety = { v: safetyOf(zoo, L), at: r.clock };
  return r.safety.v;
}

export type { B4Ev };
