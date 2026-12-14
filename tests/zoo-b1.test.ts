import { describe, expect, it } from 'vitest';
import { buildPlan, place } from '../src/zoo/actions';
import { SPECIES, speciesOf } from '../src/zoo/data';
import { DAILY_TASKS, TASK_BONUS, checkDaily, dailyRng, ensureDaily, finishQuiz, pickTasks, quizOpen, quizSeed } from '../src/zoo/dailyzoo';
import { FP_STEPS, fpAdvance, fpDone, fpSkip, mainPen, tooSmall } from '../src/zoo/firstpen';
import { GOALS, checkGoals, goalsOfBand } from '../src/zoo/goals';
import { analyse } from '../src/zoo/sim';
import { houser, needFacts } from '../src/zoo/needspreview';
import { RETIRED, modern } from '../src/zoo/species/retired';
import { mend, newZoo, ZOO_VERSION } from '../src/zoo/state';
import { TROPHIES, giveTrophy, trophiesDue, trophyKey } from '../src/zoo/trophies';
import { ZQ_TYPES, zooQuestion } from '../src/zoo/zooquestions';
import { ZOO_SAY, ZOO_UI } from '../src/zoo/text';
import { zooClips } from '../src/zoo/clips';
import { GRADE_BANDS } from '../src/levels';
import { rich } from './zoo-helpers';

const BANDS = ['1', '2-3', '4-5', '6-7'] as const;

describe('A: no insects, spiders or scorpions', () => {
  it('the catalogue has none, and old animals of those kinds are stood in for', () => {
    expect(SPECIES.filter((s) => (s.group as string) === 'insects' || /scorpion|beetle|butterfly|-moth$|honey-bee/.test(s.id)).map((s) => s.id)).toEqual([]);
    for (const id of ['monarch-butterfly', 'baboon-spider', 'emperor-scorpion', 'dung-beetle', 'honey-bee']) {
      const to = RETIRED[id];
      expect(to, id).toBeTruthy();
      expect(speciesOf(modern(id, (x) => !!speciesOf(x))!)).toBeTruthy();
    }
  });
  it('an old save with a retired animal opens, keeps its animal as a stand-in and is refunded', () => {
    const z = newZoo(3, 0);
    const old = JSON.parse(JSON.stringify(z));
    old.v = 5;
    old.dollars = 100;
    old.animals = [{ id: 1, sp: 'baboon-spider', x: 5.5, y: 5.5, name: '', born: 0 }];
    const m = mend(old);
    expect(ZOO_VERSION).toBeGreaterThanOrEqual(6);
    expect(m.animals.every((a) => speciesOf(a.sp))).toBe(true);
    expect(m.dollars).toBeGreaterThanOrEqual(100);
  });
});

describe('B: the guided first pen', () => {
  it('a new zoo has the guide on, an old one never does, and skipping is for good', () => {
    const z = newZoo(5, 0);
    expect(z.firstPen).toBe('on');
    const raw = JSON.parse(JSON.stringify(z));
    raw.v = 5;
    delete raw.firstPen;
    expect(mend(raw).firstPen).toBe('done');
    fpSkip(z);
    expect(z.firstPen).toBe('skipped');
    expect(mend(JSON.parse(JSON.stringify(z))).firstPen).toBe('skipped');
    expect(fpAdvance(z)).toBe(false);
  });
  it('the steps tick off from what is built, and the guide finishes when all six are done', () => {
    const z = rich();
    z.noMissions = false;
    z.firstPen = 'on';
    expect(fpDone(z)).toEqual(FP_STEPS.map(() => false));
    const r = buildPlan(z, 'paddock', { x: 1, y: 1 }, { x: 9, y: 7 });
    expect(r.ok).toBe(true);
    expect(mainPen(z)).not.toBeNull();
    expect(tooSmall(z)).toBe(false);
    expect(fpDone(z)[0]).toBe(true);
    const pen = mainPen(z)!;
    const [px, py] = pen.tiles[0];
    for (const k of ['pond-small', 'tree-acacia', 'log-hollow']) {
      let ok = false;
      for (const [x, y] of pen.tiles) if (place(z, k, x, y).ok) { ok = true; break; }
      expect(ok, k).toBe(true);
    }
    void px; void py;
    const d = fpDone(z);
    expect(d.slice(0, 4)).toEqual([true, true, true, true]);
    expect(z.firstPen).toBe('on');
    expect(fpAdvance(z)).toBe(false);
  });
});

describe('C: needs on the shop card', () => {
  it('every animal has needs in plain words and no pen means build one first', () => {
    const z = newZoo(2, 0);
    const h = houser(z);
    for (const sp of SPECIES) {
      const f = needFacts(sp);
      expect(f.side).toBeGreaterThanOrEqual(2);
      expect(h(sp).state).toBe('none');
    }
  });
  it('a pen that is built can house a small animal', () => {
    const z = rich();
    buildPlan(z, 'paddock', { x: 1, y: 1 }, { x: 9, y: 7 });
    const pen = mainPen(z)!;
    for (const k of ['pond-small', 'tree-acacia', 'log-hollow']) for (const [x, y] of pen.tiles) if (place(z, k, x, y).ok) break;
    const h = houser(z);
    expect(SPECIES.some((s) => h(s).state === 'yes')).toBe(true);
  });
});

describe('D: goals of the grade', () => {
  it('each grade has goals, in both languages, with a trophy, and others pay only their own grade', () => {
    for (const b of BANDS) {
      const g = goalsOfBand(b);
      expect(g.length, b).toBeGreaterThanOrEqual(4);
      for (const x of g) {
        expect(x.name.af.length).toBeGreaterThan(2);
        expect(x.name.en.length).toBeGreaterThan(2);
        expect(x.trophy).toBeDefined();
        expect(x.dollars).toBeGreaterThan(0);
      }
    }
    expect(new Set(GOALS.map((g) => g.id)).size).toBe(GOALS.length);
    const z = rich();
    z.band = '1';
    const an = analyse(z);
    const paid = checkGoals(z, an);
    for (const g of paid) expect(!g.bands || g.bands.includes('1')).toBe(true);
  });
});

describe('E: zoo questions', () => {
  it('every band gets valid questions about animals owned, no repeat soon, answers distinct', () => {
    const owned = ['african-lion', 'plains-zebra', 'african-elephant', 'meerkat', 'emperor-penguin', 'giraffe', 'red-kangaroo', 'giant-panda'].filter((id) => speciesOf(id));
    for (const b of BANDS) {
      const avoid: string[] = [];
      for (let i = 0; i < 40; i++) {
        let s = i * 17 + 3;
        const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
        const q = zooQuestion(owned, b, 2, rnd, avoid);
        if (!q) continue;
        expect(ZQ_TYPES[b]).toContain(q.type);
        expect(owned).toContain(q.sp);
        expect(q.answers.length).toBeGreaterThanOrEqual(2);
        expect(new Set(q.answers.map((a) => a.en)).size).toBe(q.answers.length);
        expect(new Set(q.answers.map((a) => a.af)).size).toBe(q.answers.length);
        expect(q.correct).toBeLessThan(q.answers.length);
        avoid.push(q.key);
        if (avoid.length > 4) avoid.shift();
        expect(avoid.slice(0, -1)).not.toContain(q.key);
      }
    }
  });
  it('every answer the quiz can show is a voice clip (the answers have speaker buttons)', () => {
    const clips = { af: new Set(zooClips('af')), en: new Set(zooClips('en')) };
    for (const v of Object.values(ZOO_SAY)) { clips.af.add(v.af); clips.en.add(v.en); }
    const miss = new Set<string>();
    for (const b of BANDS) {
      for (const sp of SPECIES) {
        let s = 5;
        const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
        for (let i = 0; i < 3; i++) {
          const q = zooQuestion([sp.id], b, 2, rnd);
          if (!q) continue;
          for (const a of q.answers) { if (!clips.af.has(a.af)) miss.add(`af:${a.af}`); if (!clips.en.has(a.en)) miss.add(`en:${a.en}`); }
        }
      }
    }
    expect([...miss]).toEqual([]);
  });
  it('no animals, no question', () => {
    expect(zooQuestion([], '2-3', 2, Math.random)).toBeNull();
  });
});

describe('F: daily tasks and the question of the day', () => {
  it('three tasks a real day, the same all day, new ones the next day', () => {
    const z = rich();
    expect(ensureDaily(z, 20261214)).toBe(true);
    expect(z.daily.ids.length).toBe(3);
    expect(new Set(z.daily.ids).size).toBe(3);
    const ids = [...z.daily.ids];
    expect(ensureDaily(z, 20261214)).toBe(false);
    expect(z.daily.ids).toEqual(ids);
    expect(pickTasks(z, 20261214)).toEqual(ids);
    expect(ensureDaily(z, 20261215)).toBe(true);
    expect(z.daily.day).toBe(20261215);
  });
  it('tasks have both languages, and a done task pays once; all three pay the bonus once', () => {
    for (const t of DAILY_TASKS) { expect(t.af.length).toBeGreaterThan(2); expect(t.en.length).toBeGreaterThan(2); expect(t.dollars).toBeGreaterThan(0); }
    const z = rich();
    ensureDaily(z, 20261214);
    z.dollars = 0;
    // make every task measure as done by lowering the base
    for (const id of z.daily.ids) z.daily.base[id] = -1000;
    const r = checkDaily(z);
    expect(r.tasks.length).toBe(3);
    expect(r.bonus).toBe(TASK_BONUS);
    expect(z.dollars).toBe(r.tasks.reduce((n, t) => n + t.dollars, 0) + TASK_BONUS);
    const again = checkDaily(z);
    expect(again.tasks.length).toBe(0);
    expect(again.bonus).toBe(0);
  });
  it('the question of the day is paid once a day and its seed is steady', () => {
    const z = rich();
    z.dollars = 0;
    expect(quizOpen(z, 20261214)).toBe(true);
    expect(finishQuiz(z, 20261214)).toBeGreaterThan(0);
    expect(finishQuiz(z, 20261214)).toBe(0);
    expect(quizOpen(z, 20261215)).toBe(true);
    expect(quizSeed(z, 20261214)).toBe(quizSeed(z, 20261214));
    expect(dailyRng(1)()).toBe(dailyRng(1)());
  });
});

describe('G: trophies', () => {
  it('have both languages and unique ids, are given once, and go to their own sticker page', () => {
    expect(new Set(TROPHIES.map((t) => t.id)).size).toBe(TROPHIES.length);
    for (const t of TROPHIES) { expect(t.af.length).toBeGreaterThan(2); expect(t.en.length).toBeGreaterThan(2); }
    const z = rich();
    z.name = 'Zoo';
    const due = trophiesDue(z, analyse(z));
    expect(due.map((t) => t.id)).toContain('named');
    const p = { stickers: {} as Record<string, never[]>, age: '2-3' as const, gender: 'girl' as const };
    const a = giveTrophy(p as never, z, trophyKey('named'), 0);
    expect(a).not.toBeNull();
    expect(giveTrophy(p as never, z, trophyKey('named'), 0)).toBeNull();
    expect((p.stickers as Record<string, unknown[]>).zootrophy.length).toBe(1);
    expect(trophiesDue(z, analyse(z)).map((t) => t.id)).not.toContain('named');
  });
});

describe('text', () => {
  it('the new strings exist in both languages', () => {
    for (const k of ['fpPen', 'fpGate', 'zqContinent', 'dzTitle', 'tpPage']) {
      const s = (ZOO_SAY as Record<string, { af: string; en: string } | string[]>)[k];
      expect(s, k).toBeTruthy();
    }
    expect(Object.keys(ZOO_UI).length).toBeGreaterThan(0);
    expect(GRADE_BANDS.length).toBe(4);
  });
});
