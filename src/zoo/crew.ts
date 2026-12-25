// The staff that look after the guests, not the animals: the tour guide (walks with a group and tells a fun fact),
// the security guard (keeps the crowd calm: gentle, nothing scary), the photographer (a happy photo moment next
// to the animals) and the mascot (a costumed animal that cheers everybody up). The sim calls `stepCrew` for every
// step and `calmGuest` while a guest looks around; the picture reads `talk` of a guide. Pure.
import { effectMult, goodWith, guestMult, hasSpec, restMult, skillOf } from './traits';
import { doing, feel } from './mood';
import { nearestWalk, type Layout } from './layout';
import type { Analysis } from './sim';
import type { FbEv } from './events';
import { awayAtTraining, giveXp, levelOf } from './b4-staff';
import type { StaffKind, Thought, Zoo, ZooStaff, ZooVisitor } from './types';

/** The staff kinds of this part. */
export const CREW_KINDS: readonly StaffKind[] = ['security', 'photographer', 'mascot', 'ranger'];
export const isCrew = (k: StaffKind): boolean => CREW_KINDS.includes(k);

export interface CrewDeps {
  rnd: () => number;
  think: (v: ZooVisitor, t: Thought, about?: string, secs?: number, force?: boolean) => boolean;
}

/** How far each one reaches (tiles). */
export const REACH = { guard: 6, guide: 4.5, photo: 3.5, mascot: 5 } as const;

const clamp = (v: number, a = 0, b = 100): number => Math.max(a, Math.min(b, v));
const working = (zoo: Zoo, s: ZooStaff): boolean => !zoo.strike && !s.off && !awayAtTraining(s);
const near = (a: { x: number; y: number }, b: { x: number; y: number }, r: number): boolean => Math.hypot(a.x - b.x, a.y - b.y) < r;
const stamp = (zoo: Zoo): number => zoo.day * 1440 + zoo.minute;

/** The staff of a kind that are on duty. */
export const onDuty = (zoo: Zoo, kind: StaffKind): ZooStaff[] => zoo.staff.filter((s) => s.kind === kind && working(zoo, s));

/** Whether a guard is close enough to a place to keep it calm. */
export function guardNear(zoo: Zoo, x: number, y: number): boolean {
  return guardStaff(zoo, x, y) !== undefined;
}
/** How far a guard or ranger watches: further with each level, with skill, and when they are best at watching. */
const guardReach = (s: ZooStaff): number => REACH.guard + 0.4 * (levelOf(s) - 1) + 0.4 * skillOf(s) + (hasSpec(s, 'watch') ? 2 : 0);
/** The guard or ranger who is keeping an eye on a place (a higher level reaches a little further), or undefined. */
export function guardStaff(zoo: Zoo, x: number, y: number): ZooStaff | undefined {
  for (const s of zoo.staff) if ((s.kind === 'security' || s.kind === 'ranger') && working(zoo, s) && near(s, { x, y }, guardReach(s))) return s;
  return undefined;
}

const calmed = new WeakMap<ZooVisitor, number>();
/** A guard close by calms a guest: a crowd bothers less, litter bothers less, the queue feels shorter. Called each time the guest looks around. */
export function calmGuest(zoo: Zoo, v: ZooVisitor): void {
  const guard = guardStaff(zoo, v.x, v.y);
  if (!guard) return;
  v.crowd = Math.max(0, v.crowd - 5);
  v.litterNear = Math.max(0, v.litterNear - 2);
  const now = stamp(zoo);
  if (now - (calmed.get(v) ?? -1e9) > 120 && (v.crowd > 0 || v.wait > 0 || v.litterNear > 0 || v.mood < 70)) {
    calmed.set(v, now);
    zoo.extra.stats.calmed++;
    giveXp(zoo, guard, 0.5);
  }
}

const photoAt = new WeakMap<ZooVisitor, number>();
const cheerAt = new WeakMap<ZooVisitor, number>();
const cool = new WeakMap<ZooStaff, number>();

/** Where a guide, guard, photographer, mascot or entertainer walks to next (a tile), or null to just wander. */
export function crewGoal(zoo: Zoo, L: Layout, s: ZooStaff, rnd: () => number): [number, number] | null {
  const vs = zoo.visitors.filter((v) => v.plan.type !== 'leave');
  if (!vs.length) return null;
  let target: ZooVisitor | undefined;
  const pickBy = (list: ZooVisitor[], score: (v: ZooVisitor) => number): ZooVisitor | undefined => {
    let best: ZooVisitor | undefined;
    let bs = -1e9;
    for (const v of list) {
      const sc = score(v) + rnd() * 2 - Math.hypot(v.x - s.x, v.y - s.y) * 0.05;
      if (sc > bs) { bs = sc; best = v; }
    }
    return best;
  };
  switch (s.kind) {
    case 'guide': {
      // a group looking at an animal: the most guests together
      const viewing = vs.filter((v) => v.plan.type === 'view');
      target = pickBy(viewing.length ? viewing : vs, (v) => v.crowd + (v.gid && vs.filter((o) => o.gid === v.gid).length > 1 ? 3 : 0) + (v.kind === 'school' ? 5 : 0));
      break;
    }
    case 'mascot': target = pickBy(vs, (v) => (v.look.kid ? 4 : 0) + (60 - v.mood) * 0.05); break;
    case 'photographer': target = pickBy(vs.filter((v) => v.plan.type === 'view').concat(vs.filter((v) => v.kind === 'tourist')).concat(vs), () => 0); break;
    case 'security': target = pickBy(vs, (v) => v.crowd * 1.2 + v.wait * 0.2); break;
    default: target = vs[Math.floor(rnd() * vs.length)];
  }
  return target ? nearestWalk(L, Math.floor(target.x), Math.floor(target.y)) : null;
}

/** What the crew does for the guests, for `dt` seconds (`gm` game minutes). */
export function stepCrew(zoo: Zoo, an: Analysis, dt: number, gm: number, ev: FbEv[], d: CrewDeps): void {
  if (!zoo.staff.length) return;
  const now = stamp(zoo);
  for (const s of zoo.staff) {
    if (s.talk) {
      s.talk.left -= dt;
      if (s.talk.left <= 0) delete s.talk;
    }
    if (!working(zoo, s)) continue;
    const c = (cool.get(s) ?? 0) - dt;
    cool.set(s, c);
    switch (s.kind) {
      case 'guide': {
        if (c > 0) break;
        const audience = zoo.visitors.filter((v) => v.plan.type === 'view' && v.busy > 0 && near(v, s, REACH.guide));
        if (!audience.length) break;
        const all = an.byEx.get((audience[0].plan as { ex: number }).ex) ?? [];
        if (!all.length) break;
        const known = all.filter((a) => goodWith(s, a.sp));
        const from = known.length ? known : all;
        const sp = from[Math.floor(d.rnd() * from.length)].sp;
        s.talk = { sp, left: 7 };
        for (const v of audience) {
          v.happy = clamp(v.happy + (5 + 1.5 * (levelOf(s) - 1)) * effectMult(s) + (goodWith(s, sp) ? 5 : 0));
          v.fun = clamp(v.fun + (goodWith(s, sp) ? 16 : 10));
          d.think(v, 'wow', sp, 4, true);
        }
        zoo.stats.guided += audience.length;
        giveXp(zoo, s, 2);
        zoo.extra.stats.tours++;
        ev.push({ type: 'tour', sp, x: s.x, y: s.y });
        cool.set(s, 16 * restMult(s));
        break;
      }
      case 'photographer': {
        if (c > 0) break;
        const v = zoo.visitors.find((o) => o.plan.type !== 'leave' && near(o, s, REACH.photo) && now - (photoAt.get(o) ?? -1e9) > 90 && (o.plan.type === 'view' || d.rnd() < 0.5));
        if (!v) break;
        photoAt.set(v, now);
        doing(v, 'photo', 3);
        d.think(v, 'photo', undefined, 3, true);
        v.happy = clamp(v.happy + 6 * guestMult(s, v));
        v.fun = clamp(v.fun + 8 * guestMult(s, v));
        zoo.extra.stats.photographed++;
        giveXp(zoo, s, 1);
        // some guests buy the print
        if (v.money >= 2 && d.rnd() < 0.5) {
          v.money -= 2;
          zoo.dollars += 2;
          zoo.stats.incomeToday += 2;
          zoo.stats.guestMoney += 2;
        }
        cool.set(s, 5 * restMult(s));
        break;
      }
      case 'mascot': {
        for (const v of zoo.visitors) {
          if (v.plan.type === 'leave' || !near(v, s, REACH.mascot)) continue;
          v.happy = clamp(v.happy + 0.22 * gm * guestMult(s, v));
          v.fun = clamp(v.fun + 0.4 * gm * guestMult(s, v));
          if (v.wait > 0) v.wait = Math.max(0, v.wait - dt * 1.2);
          if (now - (cheerAt.get(v) ?? -1e9) > 40) {
            cheerAt.set(v, now);
            zoo.extra.stats.mascot++;
            giveXp(zoo, s, 0.3);
            if (v.look.kid || d.rnd() < 0.4) { doing(v, 'cheer', 2.5); if (v.mood > 35) feel(v, 'excited', 3); }
          }
        }
        break;
      }
      case 'ranger': {
        // a ranger on the paths: guests close by feel looked after
        for (const v of zoo.visitors) {
          if (!near(v, s, guardReach(s))) continue;
          v.happy = clamp(v.happy + 0.07 * gm * effectMult(s));
          if (v.wait > 0) v.wait = Math.max(0, v.wait - dt * (hasSpec(s, 'queues') ? 0.7 : 0.3));
        }
        break;
      }
      case 'security': {
        for (const v of zoo.visitors) {
          if (!near(v, s, guardReach(s))) continue;
          if (v.wait > 0) v.wait = Math.max(0, v.wait - dt * (hasSpec(s, 'queues') ? 1.6 : 0.8));
          v.happy = clamp(v.happy + 0.05 * gm * effectMult(s));
        }
        break;
      }
      default: break;
    }
  }
}
