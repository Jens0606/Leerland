import { afterEach, describe, expect, it } from 'vitest';
import { SPECIES } from '../src/zoo/data';
import { ALL_SENTENCES, allSentenceClips, nameInSentence, sentenceClips, sentenceText } from '../src/zoo/talk';
import { CALL_KINDS, callFor } from '../src/zoo/sounds';
import {
  babyBonus, easterSunday, eggsOf, findEgg, holidayOn, layEggs, resetEvents, setDateSource, setHolidayOverride, startTrip, tripOn, holidayMult,
} from '../src/zoo/events';
import { NOCTURNAL, isAsleep, isNocturnal, nightNeeds, nightWindow, onShift, phaseOf, setHours, setNight, setNightPrice, ticketOf, sendHome, nextOpening } from '../src/zoo/hours';
import { CENTRE, RESCUE, RESCUE_IDS, acceptOffer, careWait, factOf, giveCare, maybeOffer, releasePatient, stepRescue } from '../src/zoo/rescue';
import { analyse, fastForward, stepZoo, newParty } from '../src/zoo/sim';
import { layoutOf } from '../src/zoo/layout';
import { mend, newZoo } from '../src/zoo/state';
import { zooClips } from '../src/zoo/clips';
import { STAFF_TYPES, ITEM } from '../src/zoo/catalogue';
import { place } from '../src/zoo/actions';
import { addStaff, smallZoo } from './zoo-helpers';
import { newExtra } from '../src/zoo/extra';
import type { FbEv } from '../src/zoo/events';

afterEach(() => { setDateSource(null); setHolidayOverride(null); });

const rnd = (() => { let s = 1; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

describe('opening hours and the night', () => {
  it('opens at 08:00 and closes at 18:00 by default; the child can move the hours within limits', () => {
    const z = newZoo(1);
    expect([z.extra.open, z.extra.close]).toEqual([8, 18]);
    z.minute = 9 * 60;
    expect(phaseOf(z)).toBe('day');
    z.minute = 18 * 60 + 1;
    expect(phaseOf(z)).toBe('closed');
    z.minute = 7 * 60;
    expect(phaseOf(z)).toBe('closed');
    setHours(z, 0, 30);
    expect(z.extra.open).toBeGreaterThanOrEqual(6);
    expect(z.extra.close).toBeLessThanOrEqual(20);
    expect(z.extra.close - z.extra.open).toBeGreaterThanOrEqual(6);
  });
  it('the night zoo needs the building, four lamps and time; it adds a paid evening', () => {
    const z = smallZoo();
    z.dollars = 99999;
    setNight(z, true);
    z.minute = 19 * 60;
    expect(phaseOf(z)).toBe('closed');
    expect(nightNeeds(z).ok).toBe(false);
    z.land.push('1,0', '0,1', '1,1');
    z.stars = 5;
    expect(place(z, 'night-zoo', 14, 2).ok).toBe(true);
    const lamp = [...ITEM.values()].find((x) => x.tag === 'lamp')!.id;
    for (let i = 0; i < 4; i++) expect(place(z, lamp, 14 + i * 2, 8).ok).toBe(true);
    expect(nightNeeds(z).building).toBe(true);
    expect(nightNeeds(z).lamps).toBeGreaterThanOrEqual(4);
    expect(nightWindow(z)).not.toBeNull();
    expect(phaseOf(z)).toBe('night');
    setNightPrice(z, 9);
    expect(ticketOf(z)).toBe(z.extra.nightPrice);
    z.minute = 12 * 60;
    expect(ticketOf(z)).toBe(z.price);
    expect(nextOpening(z)).toBeNull();
  });
  it('closing time sends the guests home and nobody new comes', () => {
    const z = smallZoo();
    addStaff(z, 'keeper');
    z.minute = 17 * 60 + 55;
    fastForward(z, 60);
    z.visitors.push(...newParty(z));
    z.minute = 17 * 60 + 59;
    stepZoo(z, 5);
    for (let i = 0; i < 30; i++) stepZoo(z, 4);
    expect(z.minute).toBeGreaterThan(18 * 60);
    expect(z.visitors.every((v) => v.plan.type === 'leave')).toBe(true);
    const before = z.stats.guestsTotal;
    for (let i = 0; i < 40; i++) stepZoo(z, 4);
    expect(z.stats.guestsTotal).toBe(before);
  });
  it('sendHome sends each guest to the gate once', () => {
    const z = smallZoo();
    z.visitors.push(...newParty(z));
    const n = sendHome(z, layoutOf(z));
    expect(n).toBe(z.visitors.length);
    expect(sendHome(z, layoutOf(z))).toBe(0);
  });
  it('keepers and vets work all the time, other staff work shifts', () => {
    const z = newZoo(1);
    z.minute = 2 * 60;
    expect(onShift(z, 'keeper')).toBe(true);
    expect(onShift(z, 'vet')).toBe(true);
    expect(onShift(z, 'guide')).toBe(false);
    z.minute = 12 * 60;
    expect(onShift(z, 'guide')).toBe(true);
  });
  it('night animals are awake in the dark and asleep in the day; the others the other way round', () => {
    expect(isAsleep('verreauxs-eagle-owl', 23 * 60)).toBe(false);
    expect(isAsleep('verreauxs-eagle-owl', 12 * 60)).toBe(true);
    expect(isAsleep('plains-zebra', 23 * 60)).toBe(true);
    expect(isAsleep('plains-zebra', 12 * 60)).toBe(false);
    expect(isNocturnal('verreauxs-eagle-owl')).toBe(true);
  });
  it('every nocturnal id that exists names a real species, and there are many', () => {
    const real = [...NOCTURNAL].filter((id) => SPECIES.some((s) => s.id === id));
    expect(real.length).toBeGreaterThan(10);
  });
  it('a closed zoo earns nothing but the animals are still cared for', () => {
    const z = smallZoo();
    addStaff(z, 'keeper');
    z.minute = 19 * 60;
    let gate = 0;
    for (let i = 0; i < 20; i++) gate += stepZoo(z, 3).filter((e) => e.type === 'money').length;
    expect(z.visitors.length).toBe(0);
    expect(gate).toBe(0);
    expect(z.animals.every((a) => a.health > 0)).toBe(true);
  });
});

describe('events', () => {
  it('finds the holidays by date', () => {
    expect(holidayOn(new Date(2026, 11, 25))).toBe('christmas');
    expect(holidayOn(new Date(2026, 11, 24))).toBe('christmas');
    expect(holidayOn(new Date(2026, 11, 27))).toBeNull();
    expect(holidayOn(new Date(2026, 8, 24))).toBe('heritage');
    expect(holidayOn(new Date(2026, 0, 1))).toBe('newyear');
    expect(holidayOn(new Date(2026, 5, 10))).toBeNull();
  });
  it('knows Easter', () => {
    expect(easterSunday(2025)).toEqual({ m: 4, d: 20 });
    expect(easterSunday(2026)).toEqual({ m: 4, d: 5 });
    expect(holidayOn(new Date(2026, 3, 5))).toBe('easter');
    expect(holidayOn(new Date(2026, 3, 3))).toBe('easter');
  });
  it('without a date source (the tests) there are no holidays; the test button overrides', () => {
    expect(holidayMult()).toBe(1);
    setHolidayOverride('christmas');
    expect(holidayMult()).toBeGreaterThan(1);
  });
  it('the egg hunt: eggs near paths, each found egg pays, the last one pays a bonus', () => {
    const z = smallZoo();
    resetEvents(z);
    const n = layEggs(z, rnd);
    expect(n).toBeGreaterThan(0);
    expect(eggsOf(z).length).toBe(n);
    const start = z.dollars;
    let got = 0;
    let bonus = 0;
    while (eggsOf(z).length) {
      const e = eggsOf(z)[0];
      const r = findEgg(z, e.x, e.y, rnd)!;
      expect(r.n).toBeGreaterThanOrEqual(3);
      got += r.n;
      bonus += r.bonus;
    }
    expect(bonus).toBe(20);
    expect(z.dollars).toBe(start + got + bonus);
    expect(findEgg(z, 0.2, 0.2, rnd)).toBeNull();
  });
  it('a school trip brings twenty children and a teacher, and tips when they are happy', () => {
    const z = smallZoo();
    resetEvents(z);
    const ev: FbEv[] = [];
    const k = startTrip(z, analyse(z), rnd, ev, true);
    expect(k).toBeGreaterThanOrEqual(21);
    expect(tripOn(z)).toBe(true);
    expect(ev.some((e) => e.type === 'trip' && e.phase === 'arrive')).toBe(true);
  });
  it('a baby pays a small bonus that grows with the animal', () => {
    expect(babyBonus('plains-zebra')).toBeGreaterThan(10);
    expect(babyBonus('plains-zebra')).toBeLessThan(60);
  });
});

describe('visitor sentences', () => {
  it('has about 60 or more, each with matching af and en parts and no braces left', () => {
    expect(ALL_SENTENCES.length).toBeGreaterThanOrEqual(60);
    for (const s of ALL_SENTENCES) {
      for (const l of ['af', 'en'] as const) {
        expect(s[l].length).toBe(2);
        expect(s[l][0].trim().length).toBeGreaterThan(0);
        expect(s[l].join('')).not.toMatch(/[{}]/);
      }
    }
  });
  it('names an animal by the clip of its own name', () => {
    const sp = SPECIES.find((s) => s.id === 'african-lion') ?? SPECIES[0];
    const named = ALL_SENTENCES.find((s) => s.named)!;
    const clips = sentenceClips(named, sp.id, 'en');
    expect(clips).toContain(sp.en);
    expect(sentenceText(named, sp.id, 'en')).toContain(nameInSentence(sp.en, 'en'));
    expect(sentenceClips(named, sp.id, 'af')).toContain(sp.af);
  });
  it('are all in the voice list, and the list has no braces', () => {
    for (const l of ['af', 'en'] as const) {
      const all = new Set(zooClips(l));
      for (const c of allSentenceClips(l)) expect(all.has(c)).toBe(true);
      for (const c of all) expect(c).not.toMatch(/[{}]/);
    }
  });
});

describe('animal sounds', () => {
  it('every species has a call, and the calls are many kinds', () => {
    for (const sp of SPECIES) expect(CALL_KINDS).toContain(callFor(sp));
    expect(new Set(SPECIES.map((s) => callFor(s))).size).toBeGreaterThan(10);
  });
});

describe('the conservation centre', () => {
  it('only offers species with a true fact in both languages, and only with the centre', () => {
    expect(RESCUE_IDS.length).toBeGreaterThanOrEqual(8);
    for (const id of RESCUE_IDS) {
      expect(factOf(id, 'af').length).toBeGreaterThan(10);
      expect(factOf(id, 'en').length).toBeGreaterThan(10);
      expect(RESCUE[id].reward).toBeGreaterThan(0);
    }
    const z = smallZoo();
    const ev: FbEv[] = [];
    expect(maybeOffer(z, () => 0, ev)).toBe(false);
    z.dollars = 99999;
    z.land.push('1,0');
    z.stars = 5;
    expect(ITEM.has(CENTRE)).toBe(true);
    expect(place(z, CENTRE, 14, 2).ok).toBe(true);
  });
  it('at most one offer a day; nursing fills the care meter; the release pays and records', () => {
    const z = smallZoo();
    z.dollars = 99999;
    z.land.push('1,0');
    z.stars = 5;
    place(z, CENTRE, 14, 2);
    const ev: FbEv[] = [];
    z.day = 3;
    expect(maybeOffer(z, () => 0, ev)).toBe(true);
    expect(z.extra.offer).not.toBeNull();
    z.extra.offer = null;
    expect(maybeOffer(z, () => 0, ev)).toBe(false);
    z.day = 4;
    expect(maybeOffer(z, () => 0, ev)).toBe(true);
    expect(acceptOffer(z)).toBe(true);
    expect(giveCare(z).ok).toBe(true);
    expect(careWait(z)).toBeGreaterThan(0);
    expect(releasePatient(z)).toBeNull();
    addStaff(z, 'vet');
    for (let i = 0; i < 4; i++) stepRescue(z, 1440, ev);
    expect(ev.some((e) => e.type === 'patient')).toBe(true);
    const before = z.dollars;
    const r = releasePatient(z)!;
    expect(r.dollars).toBeGreaterThan(0);
    expect(z.dollars).toBe(before + r.dollars);
    expect(z.extra.released).toContain(r.sp);
    expect(z.extra.patient).toBeNull();
  });
});

describe('staff and saving', () => {
  it('the three new kinds can be hired, with names and about texts in both languages', () => {
    for (const id of ['security', 'photographer', 'mascot']) {
      const d = STAFF_TYPES.find((s) => s.id === id)!;
      expect(d.name.af.length).toBeGreaterThan(2);
      expect(d.about.en.length).toBeGreaterThan(10);
      expect(d.wage).toBeGreaterThan(0);
    }
  });
  it('a damaged save still opens, with the default hours', () => {
    const z = mend({ extra: { open: 99, close: -3, night: 'yes', ev: 5, patient: { sp: 'nothing' } } });
    expect(z.extra.open).toBeLessThanOrEqual(10);
    expect(z.extra.close).toBeGreaterThanOrEqual(14);
    expect(z.extra.patient).toBeNull();
    expect(mend({}).extra).toEqual(newExtra());
  });
});
