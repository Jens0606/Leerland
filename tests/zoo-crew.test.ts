import { describe, expect, it } from 'vitest';
import { hire } from '../src/zoo/actions';
import { DRIVE_SECS, WALK_SECS, baysOf, comeBy, drivePath, forecourt, onForecourt, stepArrivals, vehicleFor, vehiclesNow, walkersNow } from '../src/zoo/arrivals';
import { giveXp, levelOf } from '../src/zoo/b4-staff';
import { LITTER_CAP, LITTER_MOST, crowdLitter, litterCap } from '../src/zoo/b4-guests';
import { SPECIES } from '../src/zoo/data';
import { CAPACITY_MAX, capacityOf } from '../src/zoo/economy';
import { mend, newZoo } from '../src/zoo/state';
import { guestOf, party } from '../src/zoo/guests';
import { ANIMAL_SPECS, ATTS, SPECS, attsOf, candidates, canLearnSpec, cleanersWanted, growAtt, jobMult, learnSpec, pointsOf, specOfAnimal, specsOf, wageFor, walkMult } from '../src/zoo/traits';
import type { StaffKind } from '../src/zoo/types';
import { CREW_UI } from '../src/zoo/text-crew';

const rich = () => { const z = newZoo(7); z.dollars = 100000; z.bestStars = 5; z.extra.b7a.xp = 0; return z; };
const newVisitor = (z: ReturnType<typeof newZoo>) => { const r = () => 0.4; return guestOf(r, z.nextId++, party(r, 'solo')[0], 'solo', 1, 0, { x: 5, y: 11 }); };
const KINDS = Object.keys(SPECS) as StaffKind[];

describe('workers are not all the same', () => {
  it('three different people offer themselves, the same ones all day', () => {
    const z = rich();
    for (const k of KINDS) {
      const c = candidates(z, k);
      expect(c).toHaveLength(3);
      expect(new Set(c.map((x) => x.name)).size).toBe(3);
      expect(candidates(z, k)).toEqual(c);
      for (const x of c) {
        expect(x.spec).toHaveLength(1);
        expect(SPECS[k]).toContain(x.spec[0]);
        expect(ATTS.filter((a) => x.att[a] >= 4)).toHaveLength(1);
        expect(x.wage).toBe(wageFor(k, x.att));
      }
      // each of the three is strong in something else
      expect(new Set(c.map((x) => ATTS.find((a) => x.att[a] >= 4))).size).toBe(3);
      z.extra.b7a.xp = 1e9; // (everybody can be hired)
      expect(hire(z, k, c[1])).toMatchObject({ ok: true });
      const s = z.staff[z.staff.length - 1];
      expect([s.name, s.spec, s.wage]).toEqual([c[1].name, c[1].spec, c[1].wage]);
    }
  });
  it('an ordinary worker works as before; hard workers and quick ones are faster', () => {
    expect(jobMult({})).toBe(1);
    expect(walkMult({})).toBe(1);
    expect(jobMult({ att: { work: 5, speed: 3, skill: 3 } })).toBeLessThan(0.8);
    expect(walkMult({ att: { work: 3, speed: 5, skill: 3 } })).toBeGreaterThan(1.2);
  });
  it('every animal belongs to a specialty, and every specialty has animals', () => {
    const seen = new Set(SPECIES.map(specOfAnimal));
    expect([...seen].sort()).toEqual([...ANIMAL_SPECS].sort());
  });
  it('a new level gives a point to spend, and at level 3 one more thing to be best with', () => {
    const z = rich();
    z.extra.b7a.xp = 1e9;
    hire(z, 'vet', candidates(z, 'vet')[0]);
    const s = z.staff[0];
    expect(growAtt(s, 'work')).toBe(false);
    giveXp(z, s, 45);
    expect(levelOf(s)).toBe(3);
    expect(pointsOf(s)).toBe(2);
    const weak = ATTS.find((a) => attsOf(s)[a] < 4)!;
    const was = attsOf(s)[weak];
    expect(growAtt(s, weak)).toBe(true);
    expect(attsOf(s)[weak]).toBe(was + 1);
    expect(pointsOf(s)).toBe(1);
    expect(canLearnSpec(s)).toBe(true);
    const other = SPECS.vet.find((k) => !specsOf(s).includes(k))!;
    expect(learnSpec(s, other)).toBe(true);
    expect(learnSpec(s, SPECS.vet.find((k) => !specsOf(s).includes(k))!)).toBe(false);
    // and all of it is saved
    const back = mend(JSON.parse(JSON.stringify(z)));
    expect(back.staff[0]).toMatchObject({ name: s.name, att: s.att, spec: s.spec, pts: 1 });
  });
  it('a worker of an older save gets a name, a strong side, a specialty and the points of the levels reached', () => {
    const z = rich();
    hire(z, 'keeper');
    const raw = JSON.parse(JSON.stringify(z));
    raw.staff[0].lvl = 4;
    raw.staff.push({ ...raw.staff[0], id: 999, kind: 'cleaner', att: { work: 99, speed: 'x', skill: -4 }, spec: ['africa', 'busy', 'busy'], pts: 1e9 });
    const back = mend(raw);
    const [a, b] = back.staff;
    expect(a.name).toBeTruthy();
    expect(a.att!.work + a.att!.speed + a.att!.skill).toBe(10);
    expect(a.spec).toHaveLength(1);
    expect(a.pts).toBe(3);
    expect(b.att).toEqual({ work: 5, speed: 3, skill: 1 });
    expect(b.spec).toEqual(['busy']);
    expect(b.pts).toBeLessThanOrEqual(5);
  });
  it('all the words are there in both languages', () => {
    for (const k of new Set(Object.values(SPECS).flat())) expect(CREW_UI).toHaveProperty(`crS_${k}`);
    for (const [k, v] of Object.entries(CREW_UI)) { expect(v.af, k).toBeTruthy(); expect(v.en, k).toBeTruthy(); }
  });
});

describe('a better zoo holds more guests, and more guests make more litter', () => {
  it('each level of the zoo makes room for more, up to a most', () => {
    const z = rich();
    const a = capacityOf(z, 2);
    z.extra.b7a.xp = 1e9;
    const b = capacityOf(z, 2);
    expect(b.all).toBeGreaterThan(a.all + 60);
    for (let i = 0; i < 20; i++) z.items.push({ id: 900 + i, kind: 'car-park', x: 0, y: 0, rot: 0 } as never);
    expect(capacityOf(z, 2).all).toBe(CAPACITY_MAX);
  });
  it('a crowd leaves more litter and asks for more cleaners', () => {
    const z = rich();
    expect(litterCap(z)).toBe(LITTER_CAP);
    while (z.visitors.length < 100) z.visitors.push({} as never);
    expect(litterCap(z)).toBeGreaterThan(80);
    while (z.visitors.length < 250) z.visitors.push({} as never);
    expect(litterCap(z)).toBe(LITTER_MOST);
    expect([crowdLitter(10), crowdLitter(150)]).toEqual([1, 2]);
    expect([5, 30, 41, 200].map(cleanersWanted)).toEqual([0, 1, 2, 5]);
  });
});

describe('guests come by road', () => {
  it('a school comes by school bus, a crowd by coach, a family by car, bakkie or minibus', () => {
    expect(vehicleFor('school', 6, 0.5)).toBe('school');
    expect(vehicleFor('tourist', 10, 0.5)).toBe('coach');
    const fam = new Set([...Array(50).keys()].map((i) => vehicleFor('family', 4, i / 50)));
    expect(fam).toEqual(new Set([undefined, 'minibus', 'bakkie', 'car']));
  });
  it('the parking ground lies outside the gate, on land that is not the zoo, and grows with the zoo', () => {
    const z = rich();
    const c = forecourt(z);
    expect(c.bays.length).toBe(baysOf(z).cars + baysOf(z).buses);
    for (const b of c.bays) expect(b.y).toBeGreaterThan(c.y0);
    expect(onForecourt(z, c.bays[0].x, c.bays[0].y)).toBe(true);
    z.extra.b7a.xp = 1e9;
    expect(forecourt(z).bays.length).toBeGreaterThan(c.bays.length);
    z.land.push('0,1'); // the block in front of the gate is bought
    expect(forecourt(z).y0).toBe(c.y0 + 12);
  });
  it('vehicles drive without jumps, end in their bay and leave the road at its end', () => {
    const z = rich();
    z.extra.b7a.xp = 1e9;
    const c = forecourt(z);
    c.bays.forEach((b, bay) => {
      for (const way of ['in', 'out'] as const) {
        let last = drivePath(c, { bay, slot: -1, kind: b.bus ? 'coach' : 'car' }, way, 0);
        for (let t = 0.005; t <= 1; t += 0.005) {
          const p = drivePath(c, { bay, slot: -1, kind: b.bus ? 'coach' : 'car' }, way, t);
          expect(Math.hypot(p.x - last.x, p.y - last.y), `${bay} ${way} ${t}`).toBeLessThan(0.75);
          last = p;
        }
      }
      const end = drivePath(c, { bay, slot: -1, kind: b.bus ? 'coach' : 'car' }, 'in', 1);
      expect(Math.hypot(end.x - b.x, end.y - b.y)).toBeLessThan(0.05);
      expect(end.angle).toBeCloseTo(b.angle, 1);
    });
  });
  it('a car drives in, its people walk to the gate, and it takes them home again', () => {
    const z = rich();
    const party = [newVisitor(z), newVisitor(z)];
    z.visitors.push(...party);
    comeBy(z, party, 'car');
    const step = (t: number, now: number) => { for (const v of z.visitors) if (v.come) v.come = Math.max(0, v.come - t) || undefined; stepArrivals(z, now); };
    let now = 0;
    const run = (secs: number, look?: () => void) => { for (let i = 0; i < secs * 10; i++) { now += 0.1; step(0.1, now); look?.(); } };
    let walked = 0;
    run(1);
    expect(vehiclesNow(z)).toHaveLength(1);
    expect(walkersNow(z)).toHaveLength(0);
    run(DRIVE_SECS + WALK_SECS, () => { walked = Math.max(walked, walkersNow(z).length); });
    expect(walked).toBe(2);
    expect(z.visitors.every((v) => !v.come)).toBe(true);
    const car = vehiclesNow(z)[0];
    expect(Math.hypot(car.x - forecourt(z).bays[0].x, car.y - forecourt(z).bays[0].y)).toBeLessThan(0.1);
    z.visitors = [];
    run(1);
    expect(walkersNow(z).length).toBeGreaterThan(0);
    run(12);
    expect(walkersNow(z)).toHaveLength(0);
    expect(vehiclesNow(z)).toHaveLength(0);
  });
});
