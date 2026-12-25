import { describe, expect, it } from 'vitest';
import { COURSE_META, collectUnits, contentLangOf, coursesFor, unitClips, unitsFor } from '../src/content/deep';
import { COURSES } from '../src/content/deep/all';
import { B, type Unit } from '../src/content/deep/kit';
import { hardnessOf, itemsOf, opensLesson, pickItem, roundSize, spotOf, unitRanges } from '../src/deep/plan';
import { askView } from '../src/deep/view';
import { SAY } from '../src/i18n';
import { deepPhrases } from '../src/voice/deep-phrases';

const unit = (id: string, ages: Unit['ages'] = ['9-11'], asks = 12): Unit => ({
  id, title: B(id, id), blurb: B('b', 'b'), pic: 'microscope', ages,
  pages: [{ title: B('t', 't'), text: B('a', 'b'), diagram: { svg: '', parts: [{ id: 'p1', x: 1, y: 1, name: B('x', 'x'), info: B('i', 'i') }, { id: 'p2', x: 5, y: 5, name: B('y', 'y'), info: B('i', 'i') }] } }],
  asks: Array.from({ length: asks }, (_, i) => ({ q: B(`q${i}`, `q${i}`), a: B('r', 'r'), wrong: [B('1', '1'), B('2', '2'), B('3', '3')] as Unit['asks'][0]['wrong'], hard: ((i % 5) + 1) as 1 | 2 | 3 | 4 | 5 })),
});

describe('the registry', () => {
  it('collects files by course and number, then array order', () => {
    const m = collectUnits({
      './body-2.ts': { UNITS_B: [unit('b3')] },
      './body-1.ts': { UNITS_A: [unit('b1'), unit('b2')] },
      './space-1.ts': { UNITS_S: [unit('s1')] },
      './sample-1.ts': { DEEP_COURSE: 'earth', UNITS_X: [unit('e1')] },
      './kit.ts': {},
    });
    expect(m.get('body')!.map((u) => u.id)).toEqual(['b1', 'b2', 'b3']);
    expect(m.get('space')!.length).toBe(1);
    expect(m.get('earth')!.map((u) => u.id)).toEqual(['e1']);
  });
  it('knows all the courses, with spoken titles', () => {
    expect(COURSE_META.map((c) => c.id)).toEqual(['body', 'space', 'earth', 'science', 'tech', 'sa', 'history', 'maths', 'english', 'afrikaans', 'geography', 'life']);
    for (const c of COURSE_META) {
      expect(SAY[c.say].af, c.id).toBe(c.title.af);
      expect(SAY[c.say].en, c.id).toBe(c.title.en);
    }
  });
  it('hides courses without units and filters units by age', () => {
    const courses = [{ id: 'body', title: B('a', 'a'), pic: 'x', units: [unit('u1', ['6-8', '9-11']), unit('u2', ['9-11'])] }];
    expect(unitsFor('body', '6-8', courses).map((u) => u.id)).toEqual(['u1']);
    expect(unitsFor('body', '9-11', courses).length).toBe(2);
    expect(coursesFor('3-5', courses)).toEqual([]);
    expect(COURSES.every((c) => c.units.length > 0)).toBe(true);
  });
  it('makes one voice pack per unit with a clip per page and per question', () => {
    const u = unit('vp');
    const clips = unitClips(u, 'en');
    expect(clips).toContain('b');
    expect(clips.filter((c) => c.startsWith('q')).length).toBe(12);
    const packs = deepPhrases();
    for (const c of COURSES) for (const x of c.units) {
      const cl = contentLangOf(c.id);
      // a language course has a pack in its own language only: the same text is not made twice
      expect(Boolean(packs[`af@deep/${x.id}`]), x.id).toBe(!cl || cl === 'af');
      expect(Boolean(packs[`en@deep/${x.id}`]), x.id).toBe(!cl || cl === 'en');
    }
    expect(unitClips(u, 'af', 'en')).toEqual([]);
  });
});

describe('the levels of a course', () => {
  it('spread 100 levels evenly over the units', () => {
    for (const n of [1, 3, 7, 20, 33, 100]) {
      const r = unitRanges(n);
      expect(r[0].from).toBe(1);
      expect(r[n - 1].to).toBe(100);
      for (let i = 1; i < n; i++) expect(r[i].from).toBe(r[i - 1].to + 1);
      const lens = r.map((x) => x.to - x.from + 1);
      expect(Math.max(...lens) - Math.min(...lens)).toBeLessThanOrEqual(1);
      for (let level = 1; level <= 100; level++) {
        const s = spotOf(n, level)!;
        expect(r[s.unit].from + s.k).toBe(level);
        expect(s.len).toBe(lens[s.unit]);
      }
    }
    expect(spotOf(0, 5)).toBeNull();
  });
  it('takes the units in turn on the extra levels of Hard, at their hardest and without a lesson', () => {
    for (const n of [1, 7, 20, 100]) {
      const seen = new Set<number>();
      for (let level = 101; level <= 300; level++) {
        const s = spotOf(n, level)!;
        seen.add(s.unit);
        expect(opensLesson(s)).toBe(false);
        expect(hardnessOf(s, 'hard', '4-5')).toBe(5);
      }
      expect(seen.size).toBe(n);
    }
  });
  it('makes the first level of a unit the lesson level', () => {
    expect(spotOf(10, 1)!.k).toBe(0);
    expect(spotOf(10, 11)).toEqual({ unit: 1, k: 0, len: 10 });
  });
  it('rises with the level in the unit and with the setting', () => {
    const at = (k: number, setting: 'gentle' | 'normal' | 'hard') => hardnessOf({ unit: 0, k, len: 5 }, setting, '4-5');
    expect(at(1, 'gentle')).toBeLessThan(at(4, 'gentle'));
    expect(at(2, 'gentle')).toBeLessThan(at(2, 'normal'));
    expect(at(2, 'normal')).toBeLessThan(at(2, 'hard'));
    expect(at(0, 'gentle')).toBeLessThan(2);
    expect(at(4, 'hard')).toBe(5);
    expect(hardnessOf({ unit: 0, k: 4, len: 5 }, 'hard', '2-3')).toBeLessThanOrEqual(3.5);
    expect(roundSize('2-3')).toBe(8);
    expect(roundSize('4-5')).toBe(10);
  });
});

describe('choosing questions', () => {
  const u = unit('pick', ['9-11'], 25);
  const items = itemsOf(u);
  it('adds a tap-the-part question for every diagram part at hardness 1 or 2', () => {
    const taps = items.filter((x) => x.tap);
    expect(taps.length).toBe(2);
    expect(taps.every((x) => x.hard <= 2)).toBe(true);
    expect(items.length).toBe(27);
  });
  it('follows the hardness and does not repeat inside a round', () => {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const asked = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const x = pickItem(items, 4, rnd, asked);
      expect(asked.has(x.id)).toBe(false);
      expect(Math.abs(x.hard - 4)).toBeLessThanOrEqual(1.01);
      asked.add(x.id);
    }
    const easy = Array.from({ length: 30 }, () => pickItem(items, 1, rnd).hard);
    expect(Math.max(...easy)).toBeLessThanOrEqual(2);
  });
  it('falls back when everything was asked', () => {
    const all = new Set(items.map((x) => x.id));
    const got = pickItem(items, 3, Math.random, all);
    expect(items.includes(got)).toBe(true);
  });
  it('mixes the answers and finds the right one', () => {
    const v = askView(u.asks[0], 'en', Math.random);
    expect(v.answers.length).toBe(4);
    expect(v.answers[v.correct]).toBe('r');
  });
});

describe('the content of the courses', () => {
  const noun = (l: string) => l;
  for (const c of COURSES) {
    it(`${c.id}: every unit is well formed`, () => {
      const bad: string[] = [];
      const ids = new Set<string>();
      for (const x of c.units) {
        const at = (what: string) => bad.push(`${x.id}: ${what}`);
        if (ids.has(x.id)) at('duplicate id');
        ids.add(x.id);
        if (!x.ages.length) at('no ages');
        if (x.pages.length < 3) at(`only ${x.pages.length} pages`);
        if (x.ages.includes('9-11') && x.asks.length < 24) at(`only ${x.asks.length} asks for 9-11`);
        if (x.asks.length < 14) at(`only ${x.asks.length} asks`);
        for (const f of ['title', 'blurb'] as const) for (const l of ['af', 'en'] as const) if (!x[f][l]?.trim()) at(`empty ${f} ${noun(l)}`);
        x.pages.forEach((p, i) => {
          for (const l of ['af', 'en'] as const) if (!p.text[l]?.trim() || !p.title[l]?.trim()) at(`page ${i} empty ${l}`);
          for (const part of p.diagram?.parts ?? []) {
            if (!(part.x >= 0 && part.x <= 400 && part.y >= 0 && part.y <= 300)) at(`page ${i} part ${part.id} outside 400x300`);
          }
          if (p.diagram && new Set(p.diagram.parts.map((q) => q.id)).size !== p.diagram.parts.length) at(`page ${i} duplicate part ids`);
        });
        x.asks.forEach((a, i) => {
          if (![1, 2, 3, 4, 5].includes(a.hard)) at(`ask ${i} hardness ${a.hard}`);
          if (a.wrong.length !== 3) at(`ask ${i} has ${a.wrong.length} wrong answers`);
          for (const l of ['af', 'en'] as const) {
            const all = [a.a[l], ...a.wrong.map((w) => w[l])];
            if (all.some((t) => !t?.trim())) at(`ask ${i} empty answer ${l}`);
            else if (new Set(all).size !== 4) at(`ask ${i} answers not distinct ${l}`);
            if (!a.q[l]?.trim()) at(`ask ${i} empty question ${l}`);
          }
        });
      }
      expect(bad.slice(0, 20)).toEqual([]);
    });
  }
  it('unit ids are unique over all the courses', () => {
    const all = COURSES.flatMap((c) => c.units.map((u) => u.id));
    expect(new Set(all).size).toBe(all.length);
  });
  it('language courses have their text in their own language in both fields', () => {
    for (const m of COURSE_META.filter((c) => c.contentLang)) {
      const c = COURSES.find((x) => x.id === m.id);
      if (!c) continue;
      for (const u of c.units) for (const p of u.pages) expect(p.text.af, `${u.id}`).toBe(p.text.en);
    }
  });
  it('looks units up fast', () => {
    const t = performance.now();
    for (let i = 0; i < 2000; i++) for (const c of COURSES) unitsFor(c.id, '9-11', COURSES);
    // (the app looks them up in a map made once: see loadedUnits)
    expect(performance.now() - t).toBeLessThan(5000);
  });
});
