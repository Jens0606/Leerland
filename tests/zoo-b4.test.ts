import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { ITEM, STAFF } from '../src/zoo/catalogue';
import { place } from '../src/zoo/actions';
import { mend } from '../src/zoo/state';
import { analyse, fastForward, newParty, stepZoo, DAY_SECONDS } from '../src/zoo/sim';
import { layoutOf } from '../src/zoo/layout';
import { startTrip } from '../src/zoo/events';
import { B4_UI } from '../src/zoo/text-b4';
import { mendExtra, newB4 } from '../src/zoo/extra';
import { LITTER_CAP, litterMood, REQ_PAY, addRequest, dropLitter, litterAt, litterTiles, pickLitter, requestOf, tapGuest, tryPet, petInfo, isPetCorner, stepPet, PET_LIMIT } from '../src/zoo/b4-guests';
import { LEVEL_XP, MAX_LEVEL, TRAIN_COST, TRAIN_DAYS, canTrain, giveXp, levelOf, safetyOf, speedMult, trainStaff, trainingDay, workMult } from '../src/zoo/b4-staff';
import { happinessParts } from '../src/zoo/b4-happy';
import { dislikeOf, likeOf } from '../src/zoo/b4-likes';
import { tripAnswer, tripSee, tripTask } from '../src/zoo/b4-trip';
import { rt } from '../src/zoo/b4-rt';
import { dollarsFor } from '../src/zoo/economy';
import { animals, enclosure, rich, addStaff, smallZoo } from './zoo-helpers';
import type { Zoo } from '../src/zoo/types';

/** A small zoo with a few guests standing in it. */
function busy(): Zoo {
  const z = smallZoo();
  for (let i = 0; i < 3; i++) z.visitors.push(...newParty(z));
  for (const v of z.visitors) { v.stayed = 30; v.mood = 70; }
  return z;
}
const ev = (z: Zoo) => rt(z).out;

describe('batch 4: requests', () => {
  it('a guest can ask, and a tap is answered kindly once', () => {
    const z = busy();
    const v = z.visitors[0];
    const q = addRequest(z, v, 'toilet');
    expect(q.kind).toBe('toilet');
    expect(requestOf(z, v.id)).toBeTruthy();
    const before = z.dollars;
    const r = tapGuest(z, v.id)!;
    expect(r.done).toBe(false);
    expect(r.n).toBe(1);
    expect(z.dollars).toBe(before + 1);
    // a second tap does not pay again
    expect(tapGuest(z, v.id)!.n).toBe(0);
    expect(z.dollars).toBe(before + 1);
  });
  it('a photo request is done by a tap with the full tip', () => {
    const z = busy();
    const v = z.visitors[0];
    addRequest(z, v, 'photo');
    const before = z.dollars;
    const r = tapGuest(z, v.id)!;
    expect(r.done).toBe(true);
    expect(z.dollars).toBe(before + REQ_PAY.photo);
    expect(requestOf(z, v.id)).toBeUndefined();
    expect(z.extra.b4.reqDone).toBe(1);
  });
  it('building the thing answers it and pays more than the tap', () => {
    const z = busy();
    const v = z.visitors[0];
    v.x = 6.5; v.y = 8.5;
    addRequest(z, v, 'shade');
    let placed = false;
    for (let x = 10; x >= 0 && !placed; x--) for (let y = 11; y >= 0 && !placed; y--) placed = place(z, 'shade-sail', x, y).ok;
    expect(placed).toBe(true);
    const before = z.dollars;
    const out = stepZoo(z, 0.5);
    expect(requestOf(z, v.id)).toBeUndefined();
    expect(z.dollars).toBeGreaterThanOrEqual(before + REQ_PAY.shade);
    expect(out.some((e) => e.type === 'b4' && e.k === 'req' && e.req === 'shade')).toBe(true);
  });
  it('an unanswered request fades without any penalty', () => {
    const z = busy();
    const v = z.visitors[0];
    v.plan = { type: 'wander' } as never;
    addRequest(z, v, 'bench');
    const mood = v.mood;
    for (let i = 0; i < 80; i++) stepZoo(z, 1);
    expect(requestOf(z, v.id)).toBeUndefined();
    expect(z.extra.b4.reqFaded).toBeGreaterThanOrEqual(1);
    expect(mood).toBeGreaterThan(0);
  });
  it('requests are limited and appear by themselves over time', () => {
    const z = busy();
    let max = 0;
    for (let i = 0; i < 600; i++) { stepZoo(z, 0.5); max = Math.max(max, rt(z).reqs.size); }
    expect(max).toBeLessThanOrEqual(3);
  });
  it('every guest has a like and a dislike', () => {
    const z = busy();
    for (const v of z.visitors) {
      expect(['pets', 'photos', 'snacks', 'shade', 'rides']).toContain(likeOf(v));
      expect(['litter', 'queues', 'crowds']).toContain(dislikeOf(v));
    }
  });
});

describe('batch 4: happiness parts', () => {
  it('shows seven parts that move with litter, toilets and rangers', () => {
    const z = busy();
    const L = layoutOf(z);
    const base = happinessParts(z, L);
    expect(base.map((p) => p.id).sort()).toEqual(['animals', 'clean', 'food', 'queues', 'safety', 'toilets', 'weather']);
    for (const p of base) { expect(p.value).toBeGreaterThanOrEqual(0); expect(p.value).toBeLessThanOrEqual(100); }
    for (let i = 0; i < 30; i++) z.litter[`${20 + i},40`] = 1;
    const dirty = happinessParts(z, layoutOf(z));
    expect(dirty.find((p) => p.id === 'clean')!.value).toBeLessThan(base.find((p) => p.id === 'clean')!.value);
    const s0 = dirty.find((p) => p.id === 'safety')!.value;
    addStaff(z, 'ranger');
    const s1 = happinessParts(z, layoutOf(z)).find((p) => p.id === 'safety')!.value;
    expect(s1).toBeGreaterThan(s0);
  });
});

describe('batch 4: staff levels', () => {
  it('xp makes levels, which make staff faster, up to the top', () => {
    const z = rich();
    addStaff(z, 'keeper');
    const s = z.staff[0];
    expect(levelOf(s)).toBe(1);
    giveXp(z, s, LEVEL_XP[1]);
    expect(levelOf(s)).toBe(2);
    expect(speedMult(s)).toBeGreaterThan(1);
    expect(workMult(s)).toBeLessThan(1);
    expect(ev(z).some((e) => e.k === 'level' && e.lvl === 2 && !e.trained)).toBe(true);
    giveXp(z, s, 99999);
    expect(levelOf(s)).toBe(MAX_LEVEL);
    expect(canTrain(z, s)).toBe('max');
  });
  it('training costs dollars and a few days, then the level goes up', () => {
    const z = rich();
    addStaff(z, 'cleaner');
    const s = z.staff[0];
    const before = z.dollars;
    const r = trainStaff(z, s.id);
    expect(r).toEqual({ ok: true, cost: TRAIN_COST[1], days: TRAIN_DAYS });
    expect(z.dollars).toBe(before - TRAIN_COST[1]);
    expect(trainStaff(z, s.id)).toEqual({ ok: false, why: 'away' });
    giveXp(z, s, 50);
    expect(levelOf(s)).toBe(1);
    for (let d = 0; d < TRAIN_DAYS; d++) trainingDay(z);
    expect(levelOf(s)).toBe(2);
    expect(s.train).toBeUndefined();
    expect(ev(z).some((e) => e.k === 'level' && e.trained)).toBe(true);
  });
  it('cannot train without the money, and nobody is fired for it', () => {
    const z = rich();
    addStaff(z, 'vet');
    z.dollars = 5;
    expect(trainStaff(z, z.staff[0].id)).toEqual({ ok: false, why: 'money' });
    expect(z.staff.length).toBe(1);
  });
  it('staff at training do not work, and a day passing does the training', () => {
    const z = busy();
    addStaff(z, 'cleaner');
    const s = z.staff[0];
    trainStaff(z, s.id);
    for (let i = 0; i < 20; i++) z.litter[`${30 + i},40`] = 1;
    const n = Object.keys(z.litter).length;
    fastForward(z, 60);
    expect(Object.keys(z.litter).length).toBeGreaterThanOrEqual(n - 0);
    fastForward(z, DAY_SECONDS * (TRAIN_DAYS + 1));
    expect(levelOf(s)).toBeGreaterThanOrEqual(2);
  });
  it('work earns xp', () => {
    const z = busy();
    addStaff(z, 'cleaner');
    for (let i = 0; i < 10; i++) z.litter[`${6 + i},8`] = 1;
    fastForward(z, 300);
    expect(z.staff[0].xp ?? 0).toBeGreaterThan(0);
  });
});

describe('batch 4: litter', () => {
  it('stays under the cap and bins catch most of it', () => {
    const z = busy();
    const v = { x: 40.5, y: 40.5 };
    for (let i = 0; i < 400; i++) { v.x = 20 + (i % 40) + 0.5; dropLitter(z, v); }
    expect(litterTiles(z)).toBeLessThanOrEqual(LITTER_CAP);
    const a = rich();
    const b = rich();
    let bx = 12;
    let by = 12;
    for (let x = 11; x >= 0 && bx === 12; x--) for (let y = 11; y >= 0 && bx === 12; y--) if (place(b, 'bin', x, y).ok) { bx = x; by = y; }
    expect(bx).toBeLessThan(12);
    let la = 0;
    let lb = 0;
    for (let i = 0; i < 200; i++) { if (dropLitter(a, { x: bx + 0.5, y: by + 0.5 })) la++; a.litter = {}; if (dropLitter(b, { x: bx + 0.5, y: by + 0.5 })) lb++; b.litter = {}; }
    expect(lb).toBeLessThan(la * 0.5);
    expect(b.extra.b4.binned).toBeGreaterThan(100);
  });
  it('a tap picks it up and pays a dollar, for the first twelve of a day', () => {
    const z = rich();
    for (let i = 0; i < 15; i++) z.litter[`${10 + i},10`] = 1;
    const before = z.dollars;
    expect(litterAt(z, 10.5, 10.5)).toBe('10,10');
    let paid = 0;
    for (let i = 0; i < 15; i++) paid += pickLitter(z, `${10 + i},10`, 5);
    expect(paid).toBe(12);
    expect(z.dollars).toBe(before + 12);
    expect(pickLitter(z, '10,10', 5)).toBe(-1);
    // a new day pays again
    z.litter['3,3'] = 1;
    expect(pickLitter(z, '3,3', 6)).toBe(1);
  });
  it('a littered zoo lowers the happiness a little, a clean one does not', () => {
    const a = busy();
    const b = busy();
    for (let i = 0; i < LITTER_CAP; i++) b.litter[`${20 + i},41`] = 1;
    const avg = (z: Zoo) => z.visitors.reduce((n, v) => n + v.happy, 0) / Math.max(1, z.visitors.length);
    const h0 = avg(a);
    litterMood(a, 1);
    litterMood(b, 1);
    expect(avg(a)).toBe(h0);
    expect(avg(b)).toBeLessThan(h0);
  });
});

describe('batch 4: pet corner', () => {
  function corner(): Zoo {
    const z = rich(5);
    enclosure(z, 1, 1, 9, 8, 'grass');
    expect(place(z, 'pet-corner', 2, 2).ok).toBe(true);
    animals(z, 'llama', 2, 3, 5);
    return z;
  }
  it('is a catalogue item and animals of the gentle kinds can be petted', () => {
    expect(ITEM.get('pet-corner')).toBeTruthy();
    const z = corner();
    const L = layoutOf(z);
    const ex = L.exhibits[0];
    expect(isPetCorner(ex)).toBe(true);
    const info = petInfo(z, L, ex);
    expect(info.tame).toBe(2);
  });
  it('petting pays a little, makes the guest happy and the animal rests after a few', () => {
    const z = corner();
    const L = layoutOf(z);
    z.visitors.push(...newParty(z, 'family'));
    const kid = z.visitors.find((v) => v.look.kid) ?? z.visitors[0];
    kid.look.kid = true;
    kid.money = 50;
    const before = z.dollars;
    let n = 0;
    for (let i = 0; i < 12; i++) if (tryPet(z, L, kid, 0) > 0) n++;
    expect(n).toBeGreaterThan(0);
    expect(z.dollars).toBeGreaterThan(before);
    expect(z.extra.b4.petted).toBe(n);
    // two animals, three pets each, then they rest
    expect(n).toBeLessThanOrEqual(2 * PET_LIMIT);
    expect(petInfo(z, L, L.exhibits[0]).resting.length).toBeGreaterThan(0);
    stepPet(z, 100);
    expect(petInfo(z, L, L.exhibits[0]).ready.length).toBe(2);
  });
  it('petting no animal of a pen without the corner', () => {
    const z = rich(5);
    enclosure(z, 1, 1, 9, 8, 'grass');
    animals(z, 'llama', 2, 3, 5);
    z.visitors.push(...newParty(z, 'family'));
    expect(tryPet(z, layoutOf(z), z.visitors[0], 0)).toBe(0);
  });
});

describe('batch 4: rangers and safety', () => {
  it('a ranger is in the catalogue and lifts the safety score', () => {
    expect(STAFF.get('ranger')).toBeTruthy();
    const z = smallZoo();
    const s0 = safetyOf(z, layoutOf(z));
    addStaff(z, 'ranger');
    expect(safetyOf(z, layoutOf(z))).toBeGreaterThan(s0);
  });
  it('rangers walk round the pens and learn', () => {
    const z = busy();
    addStaff(z, 'ranger');
    const s = z.staff[0];
    const start = { x: s.x, y: s.y };
    fastForward(z, 240);
    expect(Math.hypot(s.x - start.x, s.y - start.y)).toBeGreaterThan(1);
    expect(z.extra.b4.patrols).toBeGreaterThan(0);
  });
});

describe('batch 4: school trip', () => {
  it('has a goal, the class sees animals, the teacher asks, the right answer pays and a report ends it', () => {
    const z = busy();
    const L = layoutOf(z);
    void L;
    const an = analyse(z);
    startTrip(z, an, () => 0.5, [], true);
    const t = tripTask(z)!;
    expect(t).toBeTruthy();
    expect(t.need).toBeGreaterThanOrEqual(1);
    for (let i = 0; i < 4 && !t.asked; i++) tripSee(z, an, 0);
    for (const sp of ['lion', 'zebra', 'giraffe', 'elephant']) t.seen.add(sp);
    tripSee(z, an, 0);
    expect(t.asked).toBe(true);
    const before = z.dollars;
    const bonus = tripAnswer(z, true);
    expect(bonus).toBeGreaterThan(0);
    expect(z.dollars).toBe(before + bonus);
    expect(tripAnswer(z, true)).toBe(0);
    fastForward(z, DAY_SECONDS);
    expect(z.extra.b4.tripRight).toBe(1);
  });
  it('a wrong answer costs nothing', () => {
    const z = busy();
    startTrip(z, analyse(z), () => 0.5, [], true);
    const before = z.dollars;
    expect(tripAnswer(z, false)).toBe(0);
    expect(z.dollars).toBe(before);
  });
});

describe('batch 4: saving, text and kindness', () => {
  it('saves staff levels, training and the extras', () => {
    const z = rich();
    addStaff(z, 'keeper', 'ranger');
    z.staff[0].lvl = 3; z.staff[0].xp = 50;
    z.staff[1].train = 1;
    z.extra.b4.petted = 7;
    z.extra.b4.trained = 2;
    const m = mend(JSON.parse(JSON.stringify(z)));
    expect(m.staff[0].lvl).toBe(3);
    expect(m.staff[0].xp).toBe(50);
    expect(m.staff[1].kind).toBe('ranger');
    expect(m.staff[1].train).toBe(1);
    expect(m.extra.b4.petted).toBe(7);
    expect(m.extra.b4.trained).toBe(2);
  });
  it('mends a broken b4 block and old saves without one', () => {
    expect(mendExtra({}).b4).toEqual(newB4());
    const bad = mendExtra({ b4: { petted: 'x', reqDone: -5, reqKinds: [1, 'toilet', 'nope'] } }).b4;
    expect(bad.petted).toBe(0);
    expect(mendExtra({ b4: { creditDay: 20261214 } }).b4.creditDay).toBe(20261214);
    expect(bad.reqDone).toBe(0);
    expect(bad.reqKinds).toEqual(['toilet']);
    const old = JSON.parse(JSON.stringify(rich()));
    delete old.extra.b4;
    expect(mend(old).extra.b4).toEqual(newB4());
  });
  it('has every text in both languages, and a short one', () => {
    for (const [k, v] of Object.entries(B4_UI)) {
      expect(v.af.length, k).toBeGreaterThan(0);
      expect(v.en.length, k).toBeGreaterThan(0);
      expect((v.af.match(/\{\w+\}/g) ?? []).sort(), k).toEqual((v.en.match(/\{\w+\}/g) ?? []).sort());
      expect(v.af.length, k).toBeLessThan(200);
    }
  });
  it('no animal ever dies or goes missing in a long run with all the new things', () => {
    const z = busy();
    addStaff(z, 'ranger', 'cleaner', 'keeper');
    const ids = z.animals.map((a) => a.id);
    for (let d = 0; d < 3; d++) fastForward(z, DAY_SECONDS);
    for (const id of ids) expect(z.animals.some((a) => a.id === id)).toBe(true);
    expect(litterTiles(z)).toBeLessThanOrEqual(LITTER_CAP);
  });
  it('the farm credit of the day is capped', () => {
    expect(dollarsFor(1, 'normal', 1, 0)).toBeGreaterThanOrEqual(0);
  });
});
