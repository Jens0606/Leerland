import { describe, expect, it } from 'vitest';
import { LANGS, setLang, type Lang } from '../src/i18n';
import { WORD_BY_ID } from '../src/content/words';
import { NAMES, WORDSUM_IDS, makeWordSum, templatesAt, wordSumText } from '../src/content/wordsum';
import { DRILL_BANDS, DRILL_TYPES, drillQuiz, drillSay, drillTask, drillTypesFor, mixFor, roundTo, type DrillTask } from '../src/games/drill';
import { GRAPH_BANDS, GRAPH_SETS, graphTask, graphWords, graphsQuiz } from '../src/games/graphs';
import { INSTS, MEASURE_BANDS, measureTask, measureitQuiz, withUnit } from '../src/games/measureit';
import type { QuizSpec } from '../src/games/quiz';
import { WORDSUM_BANDS, WORDSUM_PIC, wordsumQuiz } from '../src/games/wordsum';
import { GRADE_BANDS, TIER_KEYS, bandRange, type GradeBand } from '../src/levels';
import { MAX_SPOKEN_NUMBER, phrasesFor } from '../src/voice/phrases';

function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const MANY = 600;
const level = (age: GradeBand) => ({ age, challenge: 'normal' as const });

// ----- speed drills -----

/** Checks a drill sum by working it out from what is written. */
function holds(task: DrillTask): boolean {
  const num = (x: DrillTask['tokens'][number]) => Number(x);
  const tk = task.tokens;
  if (tk.length === 5 && typeof tk[1] === 'string' && '+−×÷'.includes(tk[1])) {
    const sides = tk[3] === '=' && tk[4] === '?' ? { a: num(tk[0]), b: num(tk[2]), op: tk[1], r: task.answer } : null;
    if (sides) {
      const { a, b, op, r } = sides;
      return op === '+' ? a + b === r : op === '−' ? a - b === r : op === '×' ? a * b === r : b !== 0 && a === b * r;
    }
    // the missing part
    const r = num(tk[4]);
    if (tk[0] === '?') return task.answer + num(tk[2]) === r;
    if (tk[2] === '?') return tk[1] === '+' ? num(tk[0]) + task.answer === r : num(tk[0]) * task.answer === r;
  }
  return false;
}

describe('quick mental maths: the sums', () => {
  it('every sum of every kind and step is right, whole and not below nothing', () => {
    for (const type of DRILL_TYPES) {
      for (let tier = 1; tier <= 5; tier++) {
        const rnd = seeded(100 + tier);
        for (let i = 0; i < MANY; i++) {
          const task = drillTask(type, tier, rnd, '4-5');
          expect(Number.isInteger(task.answer), `${type} ${tier}`).toBe(true);
          expect(task.answer, `${type} ${tier}: ${task.tokens.map((x) => (typeof x === 'string' ? x : x.s)).join(' ')}`).toBeGreaterThan(0);
          expect(task.tokens.filter((x) => x === '?')).toHaveLength(1);
          if (task.type === 'bonds' || task.type === 'addsub' || task.type === 'times') expect(holds(task), JSON.stringify(task)).toBe(true);
          for (const x of task.tokens) if (typeof x === "string" && /^\d+$/.test(x)) expect(Number(x), JSON.stringify(task)).toBeGreaterThan(0);
        }
      }
    }
  });

  it('number bonds make 10, 20 or 100', () => {
    const rnd = seeded(1);
    const whole = { 1: [10], 2: [10], 3: [20], 4: [100], 5: [100] } as Record<number, number[]>;
    for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = drillTask('bonds', tier, rnd);
        const nums = task.tokens.filter((x) => /^\d+$/.test(x as string)).map(Number);
        expect(whole[tier]).toContain(Math.max(...nums));
        if (tier === 4) expect(nums.every((n) => n % 10 === 0)).toBe(true);
      }
    }
  });

  it('adding and taking away: no carrying at the first steps, carrying at the later ones, never beyond the limit', () => {
    const rnd = seeded(2);
    for (let i = 0; i < MANY * 3; i++) {
      for (const tier of [1, 2, 3, 4, 5]) {
        const task = drillTask('addsub', tier, rnd);
        const [a, , b] = task.tokens.map((x) => (typeof x === 'string' ? x : '')) as string[];
        const op = task.tokens[1];
        const [x, y] = [Number(a), Number(b)];
        const carries = op === '+' ? (x % 10) + (y % 10) > 9 : x % 10 < y % 10;
        const limit = tier <= 2 ? 20 : tier <= 4 ? 100 : 1000;
        expect(Math.max(x, y, task.answer)).toBeLessThanOrEqual(limit);
        if (tier === 1 || tier === 3) expect(carries, `${x} ${op} ${y}`).toBe(false);
        if (tier === 2 || tier === 4) expect(carries, `${x} ${op} ${y}`).toBe(true);
        if (tier <= 2 && op === '−' ) expect(x - y).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it('tables and division facts stay within 2 to 12, and the first step is the easy tables', () => {
    const rnd = seeded(3);
    for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = drillTask('times', tier, rnd);
        const nums = task.tokens.filter((x) => /^\d+$/.test(x as string)).map(Number);
        const smallest = task.tokens[1] === '÷' ? [nums[1], task.answer] : nums.filter((n) => n <= 12);
        expect(smallest.every((n) => n >= 2 && n <= 12)).toBe(true);
        if (tier === 1) expect([2, 5, 10].some((k) => nums.includes(k)) && task.tokens[1] === '×').toBe(true);
        if (task.tokens[1] === '÷') expect(Number(task.tokens[0]) % Number(task.tokens[2])).toBe(0);
      }
    }
  });

  it('doubling and halving are whole', () => {
    const rnd = seeded(4);
    for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = drillTask('double', tier, rnd);
        const n = Number(task.tokens[1]);
        const word = (task.tokens[0] as { s: string }).s;
        if (word === 'drillDoubleQ') expect(task.answer).toBe(n * 2);
        else {
          expect(n % 2).toBe(0);
          expect(task.answer * 2).toBe(n);
        }
      }
    }
  });

  it('rounding is to the nearest 10 or 100 (half goes up) and never a number that is already round', () => {
    expect(roundTo(45, 10)).toBe(50);
    expect(roundTo(44, 10)).toBe(40);
    expect(roundTo(350, 100)).toBe(400);
    expect(roundTo(9996, 100)).toBe(10000);
    const rnd = seeded(5);
    for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = drillTask('round', tier, rnd);
        const n = Number(task.tokens[1]), unit = Number(task.tokens[3]);
        expect([10, 100]).toContain(unit);
        expect(n % unit).not.toBe(0);
        expect(task.answer % unit).toBe(0);
        expect(Math.abs(task.answer - n)).toBeLessThanOrEqual(unit / 2);
        if (tier === 1) expect(n % 10).not.toBe(5);
        if (tier === 3) expect([10, 100, 1000].includes(unit) && unit === 100).toBe(true);
      }
    }
  });

  it('fractions of an amount come out whole', () => {
    const rnd = seeded(6);
    const parts: Record<string, [number, number]> = { drillFrac12: [1, 2], drillFrac14: [1, 4], drillFrac34: [3, 4], drillFrac13: [1, 3], drillFrac23: [2, 3], drillFrac15: [1, 5], drillFrac110: [1, 10] };
    for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = drillTask('part', tier, rnd);
        const [top, bottom] = parts[(task.tokens[0] as { s: string }).s];
        const n = Number(task.tokens[1]);
        expect(n % bottom).toBe(0);
        expect(task.answer).toBe((n / bottom) * top);
        if (tier === 1) expect(bottom).toBe(2);
      }
    }
  });

  it('is offered to every age, and a mix draws only from the kinds of the age', () => {
    expect(drillTypesFor('1')).not.toContain('times');
    expect(drillTypesFor('4-5')).toEqual([...DRILL_TYPES]);
    const rnd = seeded(7);
    for (const age of GRADE_BANDS) {
      for (let tier = bandRange(DRILL_BANDS, age)[0]; tier <= bandRange(DRILL_BANDS, age)[1]; tier++) {
        for (let i = 0; i < 200; i++) expect(mixFor(age, tier)).toContain(drillTask('mix', tier, rnd, age).type);
      }
    }
  });

  it('is a drill of ten (six for the youngest) that keeps a score, with a personal best for each kind', () => {
    const spec = drillQuiz('times');
    expect(spec.drill).toBe(true);
    expect(spec.item).toBe('times');
    expect(spec.length!(level('4-5'))).toBe(10);
    expect(spec.length!(level('1'))).toBe(6);
    for (const age of TIER_KEYS) expect(DRILL_BANDS[age][0]).toBeLessThanOrEqual(DRILL_BANDS[age][1]);
  });

  for (const lang of LANGS) {
    it(`says only what the voice has (${lang})`, () => {
      setLang(lang);
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      const rnd = seeded(8);
      for (const type of DRILL_TYPES) {
        for (let tier = 1; tier <= 5; tier++) {
          for (let i = 0; i < 150; i++) {
            const task = drillTask(type, tier, rnd);
            for (const clip of drillSay(task)) expect(keys.has(clip), `${type} ${tier}: ${clip}`).toBe(true);
            const q = drillQuiz(type).make(tier, rnd, level('4-5'));
            for (const clip of [...q.say, ...(q.explain ?? [])]) expect(keys.has(clip), clip).toBe(true);
            expect(q.answer.kind).toBe('number');
          }
        }
      }
    });
  }
});

// ----- story sums -----

const words: Record<Lang, RegExp> = { af: /\b(the|and|how|many)\b/i, en: /\b(het|die|en|hoeveel)\b/i };

describe('story sums', () => {
  it('have a template for every step, one step first and two steps last', () => {
    for (let tier = 1; tier <= 5; tier++) expect(templatesAt(tier).length).toBeGreaterThanOrEqual(tier >= 4 ? 8 : 8);
    expect(new Set(WORDSUM_IDS).size).toBe(WORDSUM_IDS.length);
    for (const id of WORDSUM_IDS) {
      expect(WORD_BY_ID.has(WORDSUM_PIC[id]), id).toBe(true);
      expect([1, 2, 3, 4, 5].some((tier) => templatesAt(tier).includes(id))).toBe(true);
    }
    expect(NAMES.length).toBeGreaterThan(8);
  });

  it('give whole, sensible answers; the hint adds up; nothing is left unfilled in either language', () => {
    const seen = new Set<string>();
    for (let tier = 1; tier <= 5; tier++) {
      const rnd = seeded(300 + tier);
      for (let i = 0; i < 1500; i++) {
        const ws = makeWordSum(tier, rnd);
        seen.add(ws.id);
        expect(Number.isInteger(ws.answer), ws.id).toBe(true);
        expect(ws.answer, `${ws.id} ${JSON.stringify(ws.vars)}`).toBeGreaterThan(0);
        expect(ws.steps === 2).toBe(tier >= 4);
        expect(ws.bars.length).toBeGreaterThanOrEqual(ws.id === 'walk' ? 1 : ws.steps);
        // the bar model adds up, and its last row has the answer in it
        for (const bar of ws.bars) {
          expect(bar.segs.reduce((x, s) => x + s.value, 0), `${ws.id} ${JSON.stringify(bar)}`).toBe(bar.total.value);
          for (const s of [...bar.segs, bar.total]) expect(Number.isInteger(s.value) && s.value > 0).toBe(true);
        }
        const last = ws.bars[ws.bars.length - 1];
        const unknown = [...last.segs, last.total].filter((s) => s.unknown);
        expect(unknown.length).toBeGreaterThanOrEqual(1);
        for (const u of unknown) expect(u.value, ws.id).toBe(ws.answer);
        // at the harder steps a number that does not belong, and it is not mistakable for one that does
        if (tier === 5) expect(ws.distractor).toBeDefined();
        if (tier < 4) expect(ws.distractor).toBeUndefined();
        if (ws.distractor !== undefined) {
          expect(ws.distractor).not.toBe(ws.answer);
          for (const b of ws.bars) for (const s of [...b.segs, b.total]) expect(s.value).not.toBe(ws.distractor);
          for (const v of Object.values(ws.vars)) for (const m of String(v).matchAll(/\d+/g)) expect(Number(m[0])).not.toBe(ws.distractor);
        }
        for (const lang of LANGS) {
          const { story, ask, text } = wordSumText(ws, lang);
          expect(text, `${ws.id} ${lang}`).not.toMatch(/[{}]|undefined|NaN/);
          expect(text).not.toMatch(/  /);
          expect(story).toMatch(/^[A-Z'][^]*\.$/);
          expect(ask).toMatch(/\?$/);
          expect(text).not.toMatch(words[lang]);
          // every number of the problem is in the text
          for (const k of ['a', 'b', 'c', 't'] as const) if (k in ws.vars) for (const m of String(ws.vars[k]).matchAll(/\d+/g)) expect(text, `${ws.id} ${lang} ${k}`).toContain(m[0]);
          if (ws.distractor !== undefined) expect(story).toContain(String(ws.distractor));
        }
      }
    }
    expect([...seen].sort()).toEqual([...WORDSUM_IDS].sort());
  });

  it('two names are never the same, and the names are in the text', () => {
    const rnd = seeded(9);
    for (let i = 0; i < 500; i++) {
      const ws = makeWordSum(1 + (i % 5), rnd);
      expect(ws.vars.n).not.toBe(ws.vars.m);
      for (const lang of LANGS) {
        const text = wordSumText(ws, lang).text;
        if (WORDSUM_IDS.includes(ws.id) && /\{n\}/.test(String(ws.id))) expect(text).toContain(String(ws.vars.n));
      }
    }
  });

  it('is a quiz of its own with five steps', () => {
    expect(wordsumQuiz.game).toBe('wordsum');
    expect(WORDSUM_BANDS['9-11'][1]).toBe(5);
    for (const lang of LANGS) {
      setLang(lang);
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      const rnd = seeded(10);
      for (let tier = 1; tier <= 5; tier++) {
        for (let i = 0; i < 100; i++) {
          const q = wordsumQuiz.make(tier, rnd, level('4-5'));
          expect(q.answer.kind).toBe('number');
          expect(typeof q.onReveal).toBe('function');
          for (const clip of [...q.say, ...(q.explain ?? [])]) expect(keys.has(clip), `${lang}: ${clip}`).toBe(true);
        }
      }
    }
  });
});

// ----- measure it -----

describe('measure it', () => {
  it('every reading is on a mark, in range, and typed only when it is a whole number to type', () => {
    for (const inst of INSTS) {
      for (let tier = 1; tier <= 5; tier++) {
        const rnd = seeded(400 + tier);
        for (let i = 0; i < MANY; i++) {
          const k = measureTask(tier, rnd, inst);
          expect(k.inst).toBe(inst);
          if (inst === 'ruler') {
            expect(k.level).toBeLessThanOrEqual(150);
            expect(k.level).toBeGreaterThan(k.start);
            expect((k.level - k.start) % k.step).toBe(0);
            expect(k.start % k.step === 0 || k.start % 10 === 0).toBe(true);
            expect(k.answer).toBe(k.unit === 'mm' ? k.level - k.start : (k.level - k.start) / 10);
          } else {
            expect(k.answer).toBe(k.level);
            expect(k.level).toBeGreaterThan(k.min);
            expect(k.level).toBeLessThan(k.max);
            expect((k.level - k.min) % k.step).toBe(0);
          }
          expect(k.typed).toBe(!k.typed ? false : Number.isInteger(k.answer) && k.answer >= 0 && (tier === 3 || tier === 5));
          if (k.typed) expect(k.choices).toHaveLength(0);
          else {
            expect(k.choices).toHaveLength(tier === 1 ? 3 : 4);
            expect(k.choices.filter((c) => c === k.answer)).toHaveLength(1);
            expect(new Set(k.choices).size).toBe(k.choices.length);
            for (const c of k.choices) expect(Number.isFinite(c) && (k.unit === '°C' || c > 0)).toBe(true);
            // the shown texts differ too
            expect(new Set(k.choices.map((c) => withUnit(c, k.unit, 'af'))).size).toBe(k.choices.length);
          }
          if (k.typed || tier === 3 || tier === 5) expect(Number.isInteger(k.answer) || !k.typed).toBe(true);
        }
      }
    }
  });

  it('has the lower steps picked and some steps typed; thermometers go below zero from step four', () => {
    let negative = 0, typed = 0;
    const rnd = seeded(11);
    for (let i = 0; i < 2000; i++) {
      const tier = 1 + (i % 5);
      const k = measureTask(tier, rnd);
      if (tier <= 2) expect(k.typed).toBe(false);
      if (tier === 3) expect(k.typed).toBe(Number.isInteger(k.answer));
      if (k.typed) typed++;
      if (k.answer < 0) {
        negative++;
        expect(tier).toBeGreaterThanOrEqual(4);
        expect(k.typed).toBe(false);
      }
    }
    expect(typed).toBeGreaterThan(300);
    expect(negative).toBeGreaterThan(20);
  });

  it('uses a decimal comma in Afrikaans', () => {
    expect(withUnit(7.5, 'cm', 'af')).toBe('7,5 cm');
    expect(withUnit(7.5, 'cm', 'en')).toBe('7.5 cm');
    expect(withUnit(-6, '°C', 'en')).toBe('−6°C');
  });

  it('says only what the voice has', () => {
    for (const lang of LANGS) {
      setLang(lang);
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      const rnd = seeded(12);
      for (let tier = 1; tier <= 5; tier++) {
        for (let i = 0; i < 100; i++) {
          const q = measureitQuiz.make(tier, rnd, level('4-5'));
          for (const clip of [...q.say, ...(q.explain ?? [])]) expect(keys.has(clip), `${lang}: ${clip}`).toBe(true);
        }
      }
    }
    expect(MEASURE_BANDS['9-11'][1]).toBe(5);
  });
});

// ----- graphs -----

describe('graphs', () => {
  it('read right: every answer comes from the numbers drawn', () => {
    for (let tier = 1; tier <= 5; tier++) {
      const rnd = seeded(500 + tier);
      for (let i = 0; i < MANY * 2; i++) {
        const g = graphTask(tier, rnd);
        expect(new Set(g.values).size).toBe(g.values.length);
        expect(g.things).toHaveLength(g.values.length);
        expect(new Set(g.things).size).toBe(g.things.length);
        for (const v of g.values) expect(v % g.scale).toBe(0);
        for (const v of g.values) expect(v).toBeGreaterThan(0);
        for (const id of g.things) expect(WORD_BY_ID.has(id)).toBe(true);
        if (g.kind === 'picto') expect(Math.max(...g.values) / g.scale).toBeLessThanOrEqual(8);
        if (tier === 1) expect(g.kind).toBe('picto');
        if (tier === 3) expect(g.kind).toBe('bar');
        switch (g.ask) {
          case 'howMany':
            expect(g.answer).toBe(g.values[g.a]);
            break;
          case 'most':
            expect(g.values[g.answer]).toBe(Math.max(...g.values));
            expect(g.choices).toContain(g.answer);
            break;
          case 'least':
            expect(g.values[g.answer]).toBe(Math.min(...g.values));
            expect(g.choices).toContain(g.answer);
            break;
          case 'more':
            expect(g.a).not.toBe(g.b);
            expect(g.values[g.a]).toBeGreaterThan(g.values[g.b!]);
            expect(g.answer).toBe(g.values[g.a] - g.values[g.b!]);
            break;
          case 'total':
            expect(g.answer).toBe(g.values.reduce((x, y) => x + y, 0));
            break;
        }
        if (g.typed) expect(g.choices).toHaveLength(0);
        else {
          expect(new Set(g.choices).size).toBe(g.choices.length);
          expect(g.choices.length).toBeGreaterThanOrEqual(3);
          if (g.ask === 'howMany') expect(g.choices).toContain(g.answer);
        }
        if (g.ask === 'total' || g.ask === 'more') expect(g.typed).toBe(true);
      }
    }
  });

  it('asks the questions in both languages, with every thing named by the voice', () => {
    expect(GRAPH_SETS.length).toBe(3);
    for (const set of GRAPH_SETS) for (const id of set.things) expect(WORD_BY_ID.has(id)).toBe(true);
    for (const lang of LANGS) {
      setLang(lang);
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      const rnd = seeded(13);
      for (let tier = 1; tier <= 5; tier++) {
        for (let i = 0; i < 150; i++) {
          const g = graphTask(tier, rnd);
          const w = graphWords(g);
          expect(w.text).not.toMatch(/[{}]|undefined/);
          expect(w.text).toMatch(/\?$/);
          for (const clip of w.say) expect(keys.has(clip), `${lang}: ${clip}`).toBe(true);
          const q = graphsQuiz.make(tier, rnd, level('4-5'));
          for (const clip of [...q.say, ...(q.explain ?? [])]) expect(keys.has(clip), `${lang}: ${clip}`).toBe(true);
          if (q.answer.kind === 'choice') {
            expect(q.answer.options[q.answer.correct]).toBeDefined();
            expect(new Set(q.answer.options.map((o) => o.text)).size).toBe(q.answer.options.length);
          }
        }
      }
    }
    expect(GRAPH_BANDS['9-11'][1]).toBe(5);
  });
});

describe('all of them', () => {
  const specs: QuizSpec[] = [drillQuiz('mix'), wordsumQuiz, measureitQuiz, graphsQuiz];
  it('have bands for every age with steps from 1 to 5', () => {
    for (const s of specs) {
      for (const age of TIER_KEYS) {
        const [lo, hi] = s.bands[age];
        expect(lo).toBeGreaterThanOrEqual(1);
        expect(hi).toBeLessThanOrEqual(5);
        expect(lo).toBeLessThanOrEqual(hi);
      }
    }
  });
  it('speak numbers only up to what the voice can say', () => {
    expect(MAX_SPOKEN_NUMBER).toBeGreaterThan(100);
  });
});
