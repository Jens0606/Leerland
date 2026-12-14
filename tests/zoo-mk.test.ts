import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it } from 'vitest';
import { analyse, fastForward } from '../src/zoo/sim';
import { mend, newZoo, ZOO_VERSION, zooRound } from '../src/zoo/state';
import { newExtra, mendExtra } from '../src/zoo/extra';
import { GUIDE_FIRST, GUIDE_GAP, HINT_IDS, HINT_TEXT, fitting, newGuide, nextHint } from '../src/zoo/guide';
import { BONUS_FEE_CAP, BONUS_GUESTS, BONUS_TIP, LEARN_NEED, bonusPending, dayNumber, noteLearning } from '../src/zoo/bonus';
import { resetEvents, setDateSource, startBonus, bonusOn, type FbEv } from '../src/zoo/events';
import { runPreview, PREVIEWS } from '../src/zoo/preview';
import { GOAL } from '../src/zoo/goals';
import { stickerFor } from '../src/zoo/rewards';
import { zooClips } from '../src/zoo/clips';
import { ZOO_SAY } from '../src/zoo/text';
import { MK_SAY } from '../src/zoo/text-mk';
import { drawMeerkat, MEERKAT_H, MEERKAT_W } from '../src/zoo/art';
import { getValue } from '../src/db';
import { smallZoo } from './zoo-helpers';
import { hire } from '../src/zoo/actions';
import { phaseOf } from '../src/zoo/hours';

afterEach(() => setDateSource(null));
const rnd = (() => { let s = 3; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
const stamp = (z: { day: number; minute: number }) => z.day * 1440 + z.minute;

describe('the meerkat guide: state', () => {
  it('is on by default, saved in zoo.extra, and old saves are mended to on', () => {
    expect(newExtra().guide).toBe(true);
    expect(mend({ v: 3, land: ['0,0'], dollars: 5, paths: {}, animals: [] }).extra.guide).toBe(true);
    const off = newZoo(1);
    off.extra.guide = false;
    expect(mend(JSON.parse(JSON.stringify(off))).extra.guide).toBe(false);
    expect(mendExtra({ guide: 'yes' }).guide).toBe(true);
    expect(mendExtra({ learnKey: 'x', learnN: -4, bonusKey: 5 })).toMatchObject({ learnKey: 0, learnN: 0, bonusKey: 0 });
    expect(ZOO_VERSION).toBe(5);
  });
});

describe('the meerkat guide: hints', () => {
  it('has a text in af and en for every hint, and they are all voice clips', () => {
    for (const id of HINT_IDS) {
      const k = HINT_TEXT[id];
      expect(MK_SAY[k].af.length).toBeGreaterThan(5);
      expect(MK_SAY[k].en.length).toBeGreaterThan(5);
      expect(ZOO_SAY[k]).toBeDefined();
    }
    expect(Object.keys(MK_SAY).length).toBeGreaterThanOrEqual(18);
  });
  it('says what is missing: no animals, no toilet, no food stall', () => {
    const z = newZoo(5);
    z.dollars = 1000;
    expect(fitting(z, analyse(z))[0]).toBe('noAnimals');
    const s = smallZoo();
    s.items = s.items.filter((i) => i.kind !== 'toilets');
    s.rev++;
    expect(fitting(s, analyse(s))).toContain('noToilet');
    const f = smallZoo();
    f.items = f.items.filter((i) => !i.kind.startsWith('stall'));
    f.rev++;
    expect(fitting(f, analyse(f))).toContain('noFood');
  });
  it('notices hungry, sad and sick animals, litter, a low purse and closing time', () => {
    const z = smallZoo();
    z.dollars = 500000;
    z.animals[0].food = 10;
    expect(fitting(z, analyse(z))).toContain('hungry');
    z.animals[0].food = 90;
    z.animals[1].happy = 10;
    expect(fitting(z, analyse(z))).toContain('sad');
    z.animals[2].ill = true;
    expect(fitting(z, analyse(z))).toContain('sick');
    hire(z, 'vet');
    expect(fitting(z, analyse(z))).not.toContain('sick');
    z.dollars = 20;
    expect(fitting(z, analyse(z))).toContain('lowMoney');
    z.minute = z.extra.close * 60 - 20;
    expect(phaseOf(z)).toBe('day');
    expect(fitting(z, analyse(z))).toContain('closing');
    for (let i = 0; i < 10; i++) z.litter[`${i},20`] = 1;
    expect(fitting(z, analyse(z))).toContain('litter');
  });
  it('always has something to say (a goal, the rating or the learning island)', () => {
    const z = smallZoo();
    z.dollars = 99999;
    const list = fitting(z, analyse(z));
    expect(list.some((h) => h === 'nothing' || h === 'stars' || h === 'goals')).toBe(true);
  });
  it('gives at most one hint in two minutes of play and never the same twice in a row', () => {
    const z = smallZoo();
    const an = analyse(z);
    const st = newGuide(z);
    const given: string[] = [];
    let last = '';
    for (let step = 0; step < 600; step++) {
      z.minute += 5;
      if (z.minute >= 1439) { z.minute = 0; z.day++; }
      const before = stamp(z);
      const id = nextHint(z, an, st);
      if (id) {
        given.push(`${before}:${id}`);
        expect(id).not.toBe(last);
        last = id;
      }
    }
    expect(given.length).toBeGreaterThan(5);
    expect(GUIDE_GAP).toBeGreaterThanOrEqual(120);
    const times = given.map((g) => Number(g.split(':')[0]));
    for (let i = 1; i < times.length; i++) expect(times[i] - times[i - 1]).toBeGreaterThanOrEqual(GUIDE_GAP);
    expect(given[0].endsWith('hello')).toBe(true);
  });
  it('a paused zoo (time does not move) gets no new hint; a tap can ask for one', () => {
    const z = smallZoo();
    const an = analyse(z);
    const st = newGuide(z);
    z.minute += GUIDE_FIRST;
    expect(nextHint(z, an, st)).toBe('hello');
    expect(nextHint(z, an, st)).toBeNull();
    expect(nextHint(z, an, st, true)).not.toBe('hello');
  });
  it('the guide runs only while the zoo runs: the hints use the zoo time, so time away gives none', () => {
    const z = smallZoo();
    const st = newGuide(z);
    z.minute += GUIDE_FIRST;
    const first = nextHint(z, analyse(z), st);
    expect(first).not.toBeNull();
    // (the same zoo time on the next opening: nothing counts down while the child is away)
    expect(nextHint(z, analyse(z), st)).toBeNull();
  });
});

describe('the meerkat art', () => {
  it('draws with balanced save/restore and many calls, talking or not', () => {
    for (const talk of [false, true]) {
      let depth = 0;
      let calls = 0;
      const props: Record<string, unknown> = {};
      const ctx = new Proxy(props, {
        get(t, k: string) {
          if (k in t) return t[k];
          return () => { calls++; if (k === 'save') depth++; if (k === 'restore') depth--; };
        },
        set(t, k: string, v) { t[k] = v; return true; },
      }) as unknown as CanvasRenderingContext2D;
      drawMeerkat(ctx, MEERKAT_W / 2, MEERKAT_H - 6, 1, { t: 1.3, talk });
      expect(depth).toBe(0);
      expect(calls).toBeGreaterThan(60);
    }
  });
});

describe('the Learning Bonus Day: earning it', () => {
  it('three activities on one real day, or the daily challenge, earn it once per real day', () => {
    const x = newExtra();
    const d1 = 20261212;
    expect(bonusPending(x, d1)).toBe(false);
    for (let i = 1; i < LEARN_NEED; i++) noteLearning(x, d1);
    expect(bonusPending(x, d1)).toBe(false);
    noteLearning(x, d1);
    expect(bonusPending(x, d1)).toBe(true);
    x.bonusKey = d1;
    expect(bonusPending(x, d1)).toBe(false);
    // next real day: it starts again
    noteLearning(x, 20261213);
    expect(x.learnN).toBe(1);
    expect(bonusPending(x, 20261213)).toBe(false);
    noteLearning(x, 20261213, true);
    expect(bonusPending(x, 20261213)).toBe(true);
    expect(dayNumber(new Date(2026, 11, 2))).toBe(20261202);
  });
  it('a finished round adds to the count in the saved zoo (and the daily challenge counts as all)', async () => {
    const id = 'mk-test';
    await zooRound(id, 3, 'normal' as never, 1, 0, 'letters');
    const z1 = mend(await getValue(`zoo1:${id}`));
    expect(z1.extra.learnN).toBe(1);
    await zooRound(id, 3, 'normal' as never, 1, 0, 'daily');
    const z2 = mend(await getValue(`zoo1:${id}`));
    expect(z2.extra.learnN).toBeGreaterThanOrEqual(LEARN_NEED);
    expect(z2.extra.learnKey).toBe(dayNumber(new Date()));
  });
});

describe('the Learning Bonus Day: the guests', () => {
  it('brings twenty guests who pay a small gate fee, and tips when they leave happy', () => {
    const z = smallZoo();
    z.price = 9;
    resetEvents(z);
    const ev: FbEv[] = [];
    const start = z.dollars;
    const g0 = z.stats.guestsToday;
    const n = startBonus(z, analyse(z), rnd, ev, true, 20261212);
    expect(n).toBe(BONUS_GUESTS);
    expect(z.visitors.length).toBe(BONUS_GUESTS);
    expect(bonusOn(z)).toBe(true);
    expect(z.stats.guestsToday - g0).toBe(BONUS_GUESTS);
    expect(z.dollars - start).toBe(BONUS_GUESTS * BONUS_FEE_CAP);
    expect(z.extra.bonusKey).toBe(20261212);
    expect(z.extra.stats.bonusDays).toBe(1);
    expect(ev).toEqual([{ type: 'bonus', phase: 'start', guests: BONUS_GUESTS }]);
    expect(startBonus(z, analyse(z), rnd, [], true)).toBe(0);
  });
  it('stays a small bonus: at most the price of a few activities a day', () => {
    // (an activity is worth about $100; the bonus is at most 20 x (fee cap + tip))
    expect(BONUS_GUESTS * (BONUS_FEE_CAP + BONUS_TIP)).toBeLessThanOrEqual(150);
  });
  it('starts by itself the next time the zoo is open on that real day, once', () => {
    const z = smallZoo();
    z.minute = 9 * 60;
    resetEvents(z);
    setDateSource(() => new Date(2026, 11, 12, 10, 0));
    noteLearning(z.extra, 20261212, true);
    const ev: FbEv[] = [];
    fastForward(z, 2);
    const started = () => z.extra.stats.bonusDays;
    expect(started()).toBe(1);
    expect(z.extra.bonusKey).toBe(20261212);
    void ev;
    fastForward(z, 30);
    expect(started()).toBe(1);
  });
  it('does not start on another real day, without learning, or while closed', () => {
    const z = smallZoo();
    z.minute = 9 * 60;
    resetEvents(z);
    setDateSource(() => new Date(2026, 11, 13, 10, 0));
    noteLearning(z.extra, 20261212, true);
    fastForward(z, 3);
    expect(z.extra.stats.bonusDays).toBe(0);
    const c = smallZoo();
    c.minute = 3 * 60;
    resetEvents(c);
    setDateSource(() => new Date(2026, 11, 12, 10, 0));
    noteLearning(c.extra, 20261212, true);
    fastForward(c, 1);
    expect(c.extra.stats.bonusDays).toBe(0);
  });
  it('is a test-tool preview, a goal with a sticker, and has voice clips', () => {
    expect(PREVIEWS).toContain('bonus');
    const z = smallZoo();
    resetEvents(z);
    expect(runPreview(z, 'bonus')).toMatchObject([{ type: 'bonus', phase: 'start' }]);
    expect(GOAL.get('bonus-1')!.progress(z, analyse(z))).toEqual([1, 1]);
    expect(GOAL.get('bonus-1')!.dollars).toBeLessThanOrEqual(60);
    expect(stickerFor({ type: 'goal', id: 'bonus-1', dollars: 40 } as never)).not.toBeNull();
    for (const l of ['af', 'en'] as const) {
      const clips = new Set(zooClips(l));
      expect(clips.has(GOAL.get('bonus-1')!.name[l])).toBe(true);
      expect(ZOO_SAY.mkBonusDay[l].length).toBeGreaterThan(5);
    }
  });
});
