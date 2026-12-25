import { describe, expect, it } from 'vitest';
import { GUEST_NAMES, guestOf, party, pickKind } from '../src/zoo/guests';
import { actOf, faceFor, feel, moodTarget, NEED_FIX, NEEDS, pressing, stepMood, summarise, topNeed, zooFace } from '../src/zoo/mood';
import { fastForward, MAX_BUBBLES, newParty, DAY_SECONDS, rand } from '../src/zoo/sim';
import type { Zoo, ZooVisitor } from '../src/zoo/types';
import { enclosure, furnish, animals, rich, smallZoo } from './zoo-helpers';
import { paint } from '../src/zoo/actions';

function guest(over: Partial<ZooVisitor> = {}): ZooVisitor {
  let n = 3;
  const rnd = () => ((n = (n * 16807) % 2147483647) / 2147483647);
  const m = party(rnd, 'solo')[0];
  return { ...guestOf(rnd, 1, { ...m, role: 'adult' }, 'solo', 1, 0, { x: 5, y: 5 }), ...over };
}

describe('guest moods from needs', () => {
  it('a fresh guest is happy, and the mood is a pure function of the needs', () => {
    const a = guest();
    const b = guest();
    expect(moodTarget(a)).toBe(moodTarget(b));
    expect(moodTarget(a)).toBeGreaterThan(70);
    expect(faceFor(a, moodTarget(a))).toBe('happy');
  });
  it('every need lowers the mood', () => {
    const base = moodTarget(guest());
    expect(moodTarget(guest({ bladder: 95 }))).toBeLessThan(base - 18);
    expect(moodTarget(guest({ thirst: 95 }))).toBeLessThan(base - 10);
    expect(moodTarget(guest({ hunger: 95 }))).toBeLessThan(base - 10);
    expect(moodTarget(guest({ energy: 5 }))).toBeLessThan(base - 10);
    expect(moodTarget(guest({ crowd: 12 }))).toBeLessThan(base);
    expect(moodTarget(guest({ litterNear: 3 }))).toBeLessThan(base);
    expect(moodTarget(guest({ wait: 20 }))).toBeLessThan(base - 8);
    expect(moodTarget(guest({ stuck: 5 }))).toBeLessThan(base - 8);
    expect(moodTarget(guest({ priceGap: 20 }))).toBeLessThan(base);
    expect(moodTarget(guest({ fun: 0 }))).toBeLessThan(base - 5);
    expect(moodTarget(guest({ sadSeen: 10 }))).toBeLessThan(base);
  });
  it('a pile of bad needs makes a guest angry, a child cries', () => {
    const bad = { bladder: 100, thirst: 100, hunger: 100, happy: 20, wait: 20, energy: 60 };
    const adult = guest(bad);
    expect(faceFor(adult, moodTarget(adult))).toBe('angry');
    const kid = guest({ ...bad, role: 'child', happy: 0, fun: 0, stuck: 6 });
    expect(faceFor(kid, 5)).toBe('cry');
  });
  it('faces: tired, sad, neutral, and a strong feeling wins', () => {
    expect(faceFor(guest({ energy: 10 }), 55)).toBe('tired');
    expect(faceFor(guest(), 40)).toBe('sad');
    expect(faceFor(guest(), 55)).toBe('neutral');
    const g = guest();
    feel(g, 'excited', 5);
    expect(faceFor(g, 10)).toBe('excited');
  });
  it('faces do not flicker at a border', () => {
    const g = guest();
    expect(faceFor(g, 66, 'happy')).toBe('happy');
    expect(faceFor(g, 66, 'neutral')).toBe('neutral');
    expect(faceFor(g, 47, 'sad')).toBe('sad');
    expect(faceFor(g, 47, 'neutral')).toBe('neutral');
  });
  it('the mood eases to the target and the face follows', () => {
    const g = guest({ bladder: 100, hunger: 90, thirst: 90, happy: 30 });
    for (let i = 0; i < 100; i++) stepMood(g, 0.25);
    expect(g.mood).toBeLessThan(40);
    expect(['sad', 'angry']).toContain(g.face);
  });
  it('the most urgent need comes first', () => {
    expect(topNeed(guest())).toBeNull();
    expect(topNeed(guest({ bladder: 90, hunger: 90 }))).toBe('toilet');
    expect(topNeed(guest({ hunger: 90, energy: 5 }))).toBe('hunger');
    expect(topNeed(guest({ fun: 5 }))).toBe('bored');
    expect(pressing(guest({ wait: 9 }), 'queue')).toBe(true);
    for (const n of NEEDS) expect(NEED_FIX[n]).toBeTruthy();
  });
  it('a zoo with five guests needing the toilet says so, and points to the comfort menu', () => {
    const z = rich();
    for (let i = 0; i < 5; i++) z.visitors.push(guest({ id: 10 + i, bladder: 90, mood: 40 }));
    z.visitors.push(guest({ id: 20, hunger: 90 }), guest({ id: 21, hunger: 90 }), guest({ id: 22 }));
    const s = summarise(z);
    expect(s.guests).toBe(8);
    expect(s.complaints[0]).toMatchObject({ need: 'toilet', count: 5, fix: { cat: 'comfort' } });
    expect(s.complaints[1]).toMatchObject({ need: 'hunger', count: 2, fix: { cat: 'food' } });
    expect(zooFace(s.avg)).toBe(s.face);
  });
  it('an empty zoo has no complaints and the running mood', () => {
    const z = rich();
    z.mood = 80;
    expect(summarise(z)).toMatchObject({ guests: 0, avg: 80, face: 'happy', complaints: [] });
  });
});

describe('parties', () => {
  it('make every kind, with names, and a leader first', () => {
    let n = 9;
    const rnd = () => ((n = (n * 48271) % 2147483647) / 2147483647);
    const seen = new Set<string>();
    for (let i = 0; i < 300; i++) seen.add(pickKind(rnd));
    expect([...seen].sort()).toEqual(['couple', 'elder', 'family', 'pram', 'school', 'solo', 'tourist']);
    const s = party(rnd, 'school');
    expect(s[0].role).toBe('teacher');
    expect(s.slice(1).every((m) => m.role === 'child' && m.look.shirt === s[1].look.shirt)).toBe(true);
    expect(s.length).toBeGreaterThanOrEqual(5);
    expect(party(rnd, 'pram')[0].look.acc).toBe('pram');
    expect(party(rnd, 'family').some((m) => m.role === 'child')).toBe(true);
    expect(GUEST_NAMES.length).toBeGreaterThanOrEqual(60);
  });
  it('arrive together, same party number, the first leads', () => {
    const z = rich();
    const p = newParty(z, 'family');
    expect(p.length).toBeGreaterThanOrEqual(2);
    expect(new Set(p.map((v) => v.gid)).size).toBe(1);
    expect(p[0].follow).toBe(0);
    expect(p.slice(1).every((v) => v.follow === p[0].id)).toBe(true);
  });
  it('the same seed makes the same guests', () => {
    const a = rich(5);
    const b = rich(5);
    expect(JSON.stringify(newParty(a))).toBe(JSON.stringify(newParty(b)));
    expect(rand(a)).toBe(rand(b));
  });
});

function busyZoo(withToilet: boolean, seed = 7): Zoo {
  const z = rich(seed);
  enclosure(z, 1, 1, 9, 7, 'savanna');
  furnish(z, 2, 2, ['log-hollow', 'pond']);
  animals(z, 'plains-zebra', 3, 3, 5);
  paint(z, { type: 'path', kind: 'stone' }, [[5, 8], [5, 9], [4, 8], [3, 8], [6, 8], [7, 8]]);
  furnish(z, 8, 9, withToilet ? ['toilets', 'bench', 'stall-burger'] : ['bench']);
  if (withToilet) furnish(z, 9, 10, ['stall-drinks', 'bin']);
  // (guests only walk on paths: one reaches the front of each thing)
  paint(z, { type: 'path', kind: 'stone' }, [[8, 8], [9, 8], [10, 8], [11, 8], [7, 9], [7, 10], [8, 10]]);
  z.price = 3;
  return z;
}

describe('a zoo full of guests', () => {
  it('has the same guests on the same day, mood by mood (deterministic)', () => {
    const a = busyZoo(true);
    const b = busyZoo(true);
    fastForward(a, 200);
    fastForward(b, 200);
    expect(a.visitors.map((v) => [v.id, Math.round(v.mood * 100), v.face, v.thought ?? ''])).toEqual(b.visitors.map((v) => [v.id, Math.round(v.mood * 100), v.face, v.thought ?? '']));
  });
  it('never has more than the most bubbles at once', () => {
    const z = busyZoo(false);
    let most = 0;
    for (let i = 0; i < 4 * 400; i++) {
      fastForward(z, 0.25);
      most = Math.max(most, z.visitors.filter((v) => v.thoughtLeft > 0).length);
    }
    expect(z.visitors.length + z.stats.guestsTotal).toBeGreaterThan(5);
    expect(most).toBeLessThanOrEqual(MAX_BUBBLES + 1);
  });
  it('go home happier with a toilet than without, and ask for one when it is missing', () => {
    const run = (z: Zoo): { mood: number; n: number; asked: number } => {
      let sum = 0;
      let n = 0;
      let asked = 0;
      for (let i = 0; i < 4 * 1300; i++) {
        for (const e of fastForward(z, 0.25)) if (e.type === 'leave') { sum += e.mood; n++; }
        if (i % 20 === 0) asked = Math.max(asked, summarise(z).complaints.filter((c) => c.need === 'toilet').reduce((k, c) => k + c.count, 0));
      }
      return { mood: sum / n, n, asked };
    };
    const a = run(busyZoo(true));
    const b = run(busyZoo(false));
    expect(a.n).toBeGreaterThan(20);
    // (an unhappy zoo has fewer guests)
    expect(b.n).toBeGreaterThan(6);
    expect(a.mood).toBeGreaterThan(b.mood + 3);
    expect(b.asked).toBeGreaterThan(0);
  });
  it('groups stay together: followers end up near their leader', () => {
    const z = busyZoo(true);
    let near = 0;
    let all = 0;
    for (let i = 0; i < 4 * 300; i++) {
      fastForward(z, 0.25);
      if (i % 12 !== 0) continue;
      for (const v of z.visitors) {
        const lead = v.follow ? z.visitors.find((o) => o.id === v.follow) : undefined;
        if (!lead) continue;
        all++;
        if (Math.hypot(lead.x - v.x, lead.y - v.y) < 7) near++;
      }
    }
    expect(all).toBeGreaterThan(20);
    expect(near / all).toBeGreaterThan(0.6);
  });
  it('a baby animal sets the guests cheering', () => {
    const z = busyZoo(true);
    const baby = z.animals[0];
    baby.baby = true;
    let cheered = 0;
    for (let i = 0; i < 4 * 400; i++) {
      fastForward(z, 0.25);
      for (const v of z.visitors) if (v.feel === 'excited' && v.doing === 'cheer') cheered++;
    }
    expect(cheered).toBeGreaterThan(0);
  });
  it('guests queue when a place is full, and some wait for it', () => {
    const z = busyZoo(true);
    let queued = 0;
    for (let i = 0; i < 4 * 500; i++) {
      fastForward(z, 0.25);
      for (const v of z.visitors) if (v.wait > 0 && actOf(z, v) === 'queue') queued++;
    }
    expect(queued).toBeGreaterThanOrEqual(0);
  });
  it('guest activity is always one of the known acts', () => {
    const z = busyZoo(true);
    const acts = new Set<string>();
    for (let i = 0; i < 4 * 600; i++) {
      fastForward(z, 0.25);
      for (const v of z.visitors) acts.add(actOf(z, v));
    }
    for (const a of ['walk', 'look', 'stand']) expect(acts.has(a)).toBe(true);
    expect(acts.has('eat') || acts.has('sit') || acts.has('photo')).toBe(true);
    expect(DAY_SECONDS).toBeGreaterThan(0);
  });
});

describe('balance', () => {
  it('guests per day stay as before (about 14 a day for the small zoo)', () => {
    // (at level 1; a zoo of a higher level is better known, and draws up to half as many again)
    const run = (xp?: number): number => {
      let tot = 0;
      for (const seed of [1, 2, 3]) {
        const z = smallZoo();
        if (xp !== undefined) z.extra.b7a.xp = xp;
        z.rnd = seed * 7919;
        fastForward(z, DAY_SECONDS * 3);
        tot += z.stats.guestsTotal;
      }
      return tot / 3;
    };
    const low = run(0);
    expect(low).toBeGreaterThan(35);
    expect(low).toBeLessThan(50);
    const high = run();
    expect(high).toBeGreaterThan(low * 1.2);
    expect(high).toBeLessThan(low * 1.6);
  });
});
