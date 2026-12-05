import { describe, expect, it } from 'vitest';
import { LANGS, setLang } from '../src/i18n';
import { NAMED, THINGS, WHO, isMark, namedTimes, storyClips, timeName } from '../src/content/maths';
import { WORD_BY_ID } from '../src/content/words';
import { COMPARE_BANDS, compareQuiz, compareTask } from '../src/games/compare';
import { CLOCK_BANDS, clockQuiz, clockTask, digital, digital24, later, minutesOf, sameTime } from '../src/games/clock';
import { FRACTION_BANDS, bigger, fractionTask, fractionsQuiz, sameValue } from '../src/games/fractions';
import { MONEY_BANDS, PIECES, SHOP, money, moneyQuiz, moneyTask, payWith } from '../src/games/money';
import { PLUS_BANDS, plusQuiz, plusTask } from '../src/games/plus';
import { PUZZLE_BANDS, magicSquare, pairsThatMake, puzzleTask, puzzlesQuiz, pyramid, squareSolvable } from '../src/games/puzzles';
import type { QuizSpec } from '../src/games/quiz';
import { STORY_BANDS, makeStory, segsOf, storiesQuiz, storyText } from '../src/games/stories';
import { MIX, TABLE_BANDS, tableTask, tablesFor, tablesQuiz } from '../src/games/tables';
import { AGE_BANDS, type AgeBand } from '../src/levels';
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
const MANY = 400;
const once = <T>(list: T[], x: T) => list.filter((y) => y === x).length === 1;
const allDifferent = <T>(list: T[]) => new Set(list).size === list.length;

describe('more or less', () => {
  it('two groups that clearly differ, and the side that is asked for', () => {
    const rnd = seeded(11);
    for (let tier = 1; tier <= 3; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = compareTask(tier, rnd);
        if (task.kind !== 'groups') throw new Error('groups expected');
        const [a, b] = task.groups.map((g) => g.count);
        expect(a).not.toBe(b);
        expect(Math.max(a, b)).toBeLessThanOrEqual(tier === 1 ? 5 : 10);
        expect(Math.min(a, b)).toBeGreaterThanOrEqual(1);
        if (tier < 3) expect(Math.abs(a - b)).toBeGreaterThanOrEqual(2);
        if (tier === 1) expect(task.ask).toBe('more');
        const want = task.ask === 'more' ? Math.max(a, b) : Math.min(a, b);
        expect(task.groups[task.correct].count).toBe(want);
        expect(task.groups[0].word).not.toBe(task.groups[1].word);
        for (const g of task.groups) expect(WORD_BY_ID.has(g.word)).toBe(true);
      }
    }
  });

  it('numbers that are all different, and the biggest or smallest of them', () => {
    const rnd = seeded(12);
    for (const tier of [4, 5]) {
      for (let i = 0; i < MANY; i++) {
        const task = compareTask(tier, rnd);
        if (task.kind !== 'numbers') throw new Error('numbers expected');
        expect(task.numbers).toHaveLength(tier === 4 ? 2 : 3);
        expect(allDifferent(task.numbers)).toBe(true);
        expect(task.numbers[task.correct]).toBe(task.ask === 'more' ? Math.max(...task.numbers) : Math.min(...task.numbers));
        expect(Math.max(...task.numbers)).toBeLessThanOrEqual(tier === 4 ? 20 : 100);
      }
    }
  });

  it('the right sign between two sides, and all three signs come up', () => {
    const rnd = seeded(13);
    const seen = new Set<number>();
    for (let i = 0; i < MANY; i++) {
      const task = compareTask(6, rnd);
      if (task.kind !== 'sign') throw new Error('sign expected');
      const { left, right } = task;
      expect(task.correct).toBe(left.value < right.value ? 0 : left.value === right.value ? 1 : 2);
      for (const side of [left, right]) {
        // what is written is worth what it says
        const m = side.text.match(/^(\d+)(?: ([+−]) (\d+))?$/)!;
        expect(m, side.text).not.toBeNull();
        const worth = m[2] === '+' ? Number(m[1]) + Number(m[3]) : m[2] === '−' ? Number(m[1]) - Number(m[3]) : Number(m[1]);
        expect(worth).toBe(side.value);
        expect(side.value).toBeGreaterThan(0);
      }
      seen.add(task.correct);
    }
    expect(seen.size).toBe(3);
  });
});

describe('plus and minus with pictures', () => {
  it('small sums with the answer among the choices exactly once', () => {
    const rnd = seeded(21);
    for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = plusTask(tier, rnd);
        expect(task.answer).toBe(task.op === '+' ? task.a + task.b : task.a - task.b);
        expect(task.answer).toBeGreaterThanOrEqual(0);
        expect(task.a).toBeGreaterThanOrEqual(1);
        expect(task.b).toBeGreaterThanOrEqual(1);
        expect(once(task.choices, task.answer)).toBe(true);
        expect(allDifferent(task.choices)).toBe(true);
        expect(Math.min(...task.choices)).toBeGreaterThanOrEqual(0);
        const biggest = Math.max(task.a, task.answer);
        expect(biggest).toBeLessThanOrEqual(tier === 1 || tier === 3 ? 5 : tier === 5 ? 20 : 10);
        expect(task.op).toBe(tier <= 2 ? '+' : tier <= 4 ? '−' : task.op);
        expect(WORD_BY_ID.has(task.word)).toBe(true);
      }
    }
    expect(PLUS_BANDS['3-5'][1]).toBeLessThanOrEqual(3);
  });
});

describe('times tables', () => {
  it('offers the easy tables to the middle level and all of them to the oldest', () => {
    expect(tablesFor('6-8')).toEqual(['2', '3', '4', '5', '10']);
    expect(tablesFor('9-11')).toContain('12');
    expect(tablesFor('9-11')).toContain(MIX);
  });

  it('goes through the table in order at the first step, with rows of dots', () => {
    const rnd = seeded(31);
    for (let turn = 0; turn < 10; turn++) {
      const task = tableTask(4, 1, rnd, turn);
      expect(task.n).toBe(turn + 1);
      expect(task.parts).toEqual([String(turn + 1), '×', '4', '=', '?']);
      expect(task.dots).toBe(true);
      expect(task.answer).toBe(4 * (turn + 1));
      expect(task.choices).toHaveLength(3);
      expect(once(task.choices, task.answer)).toBe(true);
    }
  });

  it('asks sums of the chosen table, with the right answer', () => {
    const rnd = seeded(32);
    for (const table of [2, 3, 5, 7, 12]) {
      for (let tier = 2; tier <= 4; tier++) {
        for (let i = 0; i < MANY; i++) {
          const task = tableTask(table, tier, rnd, i);
          expect(task.table).toBe(table);
          expect(task.n).toBeGreaterThanOrEqual(1);
          expect(task.n).toBeLessThanOrEqual(tier === 2 ? 10 : 12);
          if (task.kind === 'times') {
            expect(task.answer).toBe(table * task.n);
            expect([task.parts[0], task.parts[2]].map(Number).sort((a, b) => a - b)).toEqual([table, task.n].sort((a, b) => a - b));
          } else {
            expect(tier).toBe(4);
            expect(task.answer).toBe(task.n);
            expect(task.parts.join(' ')).toBe(task.kind === 'divide' ? `${table * task.n} ÷ ${table} = ?` : `${table} × ? = ${table * task.n}`);
          }
          if (tier === 2) {
            expect(task.choices).toHaveLength(4);
            expect(once(task.choices, task.answer)).toBe(true);
            expect(allDifferent(task.choices)).toBe(true);
            expect(Math.min(...task.choices)).toBeGreaterThan(0);
          } else expect(task.choices).toHaveLength(0);
        }
      }
    }
  });

  it('keeps its stars per table', () => {
    expect(tablesQuiz('7', '9-11').item).toBe('7');
    expect(tablesQuiz(MIX, '9-11').item).toBe(MIX);
  });
});

describe('fractions', () => {
  it('never offers two answers that are worth the same, and marks the right one', () => {
    const rnd = seeded(41);
    for (let tier = 1; tier <= 8; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = fractionTask(tier, rnd);
        const fracs = task.kind === 'shape' ? task.choices.map((c) => c.frac) : task.kind === 'name' || task.kind === 'compare' || task.kind === 'same' || task.kind === 'add' ? task.choices : [];
        for (let a = 0; a < fracs.length; a++) {
          expect(fracs[a].n).toBeGreaterThanOrEqual(1);
          expect(fracs[a].n).toBeLessThanOrEqual(fracs[a].d);
          for (let b = a + 1; b < fracs.length; b++) expect(sameValue(fracs[a], fracs[b]), `${tier}: ${JSON.stringify(fracs)}`).toBe(false);
        }
        if (fracs.length) expect(fracs.length).toBeGreaterThanOrEqual(2);
        switch (task.kind) {
          case 'name':
            expect(task.choices[task.correct]).toEqual(task.frac);
            expect(NAMED.af[`${task.frac.n}/${task.frac.d}`]).toBeTruthy();
            break;
          case 'shape':
            expect(task.choices[task.correct].frac).toEqual(task.frac);
            expect(task.choices).toHaveLength(4);
            break;
          case 'ofGroup':
            expect(task.total % task.frac.d).toBe(0);
            expect(task.answer).toBe((task.total / task.frac.d) * task.frac.n);
            expect(task.total).toBeLessThanOrEqual(12);
            expect(once(task.choices, task.answer)).toBe(true);
            expect(allDifferent(task.choices)).toBe(true);
            expect(task.choices).toHaveLength(4);
            break;
          case 'compare': {
            const best = task.choices[task.correct];
            for (const other of task.choices) if (other !== best) expect(bigger(best, other)).toBe(task.ask === 'more');
            break;
          }
          case 'same':
            expect(sameValue(task.choices[task.correct], task.frac)).toBe(true);
            expect(task.choices[task.correct]).not.toEqual(task.frac);
            expect(task.choices.length).toBeGreaterThanOrEqual(3);
            break;
          case 'ofNumber':
            expect(task.total % task.frac.d).toBe(0);
            expect(task.answer).toBe((task.total / task.frac.d) * task.frac.n);
            expect(task.total).toBeLessThanOrEqual(MAX_SPOKEN_NUMBER);
            break;
          case 'add': {
            expect(task.a.d).toBe(task.b.d);
            const n = task.op === '+' ? task.a.n + task.b.n : task.a.n - task.b.n;
            expect(task.choices[task.correct]).toEqual({ n, d: task.a.d });
            expect(n).toBeGreaterThanOrEqual(1);
            expect(n).toBeLessThan(task.a.d);
            expect(task.choices).toHaveLength(4);
            break;
          }
        }
      }
    }
  });

  it('starts with halves and quarters', () => {
    const rnd = seeded(42);
    for (let i = 0; i < MANY; i++) {
      const task = fractionTask(1, rnd);
      if (task.kind !== 'name') throw new Error('name expected');
      expect([2, 4]).toContain(task.frac.d);
    }
  });
});

describe('the clock', () => {
  it('names the times the way they are said', () => {
    expect(timeName({ h: 3, m: 0 }, 'af')).toBe('3-uur');
    expect(timeName({ h: 3, m: 30 }, 'af')).toBe('half 4');
    expect(timeName({ h: 3, m: 30 }, 'af', true)).toBe('half vier');
    expect(timeName({ h: 12, m: 30 }, 'af')).toBe('half 1');
    expect(timeName({ h: 3, m: 15 }, 'af')).toBe('kwart oor 3');
    expect(timeName({ h: 3, m: 45 }, 'af')).toBe('kwart voor 4');
    expect(timeName({ h: 12, m: 45 }, 'af', true)).toBe('kwart voor een');
    expect(timeName({ h: 3, m: 0 }, 'en')).toBe("3 o'clock");
    expect(timeName({ h: 3, m: 30 }, 'en')).toBe('half past 3');
    expect(timeName({ h: 3, m: 15 }, 'en', true)).toBe('quarter past three');
    expect(timeName({ h: 12, m: 45 }, 'en')).toBe('quarter to 1');
  });

  it('counts on around the clock', () => {
    expect(later({ h: 11, m: 50 }, 20)).toEqual({ h: 12, m: 10 });
    expect(later({ h: 12, m: 40 }, 35)).toEqual({ h: 1, m: 15 });
    expect(later({ h: 1, m: 10 }, -20)).toEqual({ h: 12, m: 50 });
    expect(minutesOf({ h: 12, m: 5 })).toBe(5);
    expect(digital({ h: 3, m: 5 })).toBe('3:05');
    expect(digital24({ h: 3, m: 40 }, true)).toBe('15:40');
    expect(digital24({ h: 12, m: 5 }, true)).toBe('12:05');
  });

  it('offers different times, of which the marked one is right', () => {
    const rnd = seeded(51);
    for (let tier = 1; tier <= 8; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = clockTask(tier, rnd);
        if (task.kind === 'between') {
          const [fh, fm] = task.from.split(':').map(Number), [th, tm] = task.to.split(':').map(Number);
          expect(th * 60 + tm - (fh * 60 + fm)).toBe(task.answer);
          expect(th).toBeLessThan(24);
          expect(task.answer).toBeGreaterThan(0);
          expect(task.answer).toBeLessThanOrEqual(MAX_SPOKEN_NUMBER);
          continue;
        }
        expect(task.choices.length).toBe(tier <= 2 ? 3 : 4);
        for (let a = 0; a < task.choices.length; a++) {
          const x = task.choices[a];
          expect(x.h).toBeGreaterThanOrEqual(1);
          expect(x.h).toBeLessThanOrEqual(12);
          expect(x.m % 5).toBe(0);
          for (let b = a + 1; b < task.choices.length; b++) expect(sameTime(x, task.choices[b])).toBe(false);
        }
        const right = task.choices[task.correct];
        if (task.kind === 'later') {
          expect(sameTime(right, later(task.time, task.minutes))).toBe(true);
          expect(task.choices.some((c) => sameTime(c, task.time))).toBe(false);
        } else expect(sameTime(right, task.time)).toBe(true);
        if (task.kind === 'read' && task.words) for (const c of task.choices) expect(c.m % 15).toBe(0);
        if (tier === 1) expect(task.time.m).toBe(0);
        if (tier === 2) expect([0, 30]).toContain(task.time.m);
      }
    }
  });
});

describe('money', () => {
  it('writes amounts the South African way', () => {
    expect(money(50, 'af')).toBe('50c');
    expect(money(1200, 'af')).toBe('R12');
    expect(money(1250, 'af')).toBe('R12,50');
    expect(money(1205, 'en')).toBe('R12.05');
  });

  it('pays any amount with the fewest coins and notes', () => {
    expect(payWith(1380, [10, 20, 50, 100, 200, 500, 1000])).toEqual([1000, 200, 100, 50, 20, 10]);
    expect(payWith(700, [100, 200, 500, 1000])).toEqual([500, 200]);
    expect(payWith(250, [100, 200])).toEqual([]);
  });

  it('asks about what is on the table, and every price can be paid', () => {
    const rnd = seeded(61);
    const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
    for (const id of SHOP) expect(WORD_BY_ID.has(id), id).toBe(true);
    for (let tier = 1; tier <= 7; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = moneyTask(tier, rnd);
        if ('choices' in task) {
          expect(once(task.choices, task.answer)).toBe(true);
          expect(allDifferent(task.choices)).toBe(true);
          expect(task.choices).toHaveLength(4);
          expect(Math.min(...task.choices)).toBeGreaterThan(0);
        }
        switch (task.kind) {
          case 'count':
            expect(sum(task.pieces)).toBe(task.answer);
            for (const p of task.pieces) expect(PIECES).toContain(p);
            expect(task.pieces.length).toBeLessThanOrEqual(5);
            if (tier <= 2) expect(task.answer % 100).toBe(0);
            else expect(task.answer % 100).not.toBe(0);
            break;
          case 'pay': {
            const coins = payWith(task.price, task.tray);
            expect(coins.length).toBeGreaterThan(0);
            expect(coins.length).toBeLessThanOrEqual(10);
            expect(sum(coins)).toBe(task.price);
            expect(task.showTotal).toBe(tier === 3);
            break;
          }
          case 'change':
            expect(task.paid - task.price).toBe(task.answer * 100);
            expect(task.answer).toBeGreaterThanOrEqual(1);
            expect(task.price).toBeGreaterThanOrEqual(200);
            break;
          case 'total':
            expect(task.prices[0] + task.prices[1]).toBe(task.answer);
            expect(task.items[0]).not.toBe(task.items[1]);
            break;
          case 'changeCents':
            expect(task.paid - task.price).toBe(task.answer);
            expect(task.answer).toBeGreaterThan(0);
            expect(task.paid).toBeLessThanOrEqual(MAX_SPOKEN_NUMBER * 100);
            break;
        }
      }
    }
  });
});

describe('word sums', () => {
  it('have an answer that follows from the story, with numbers the voice can say', () => {
    const rnd = seeded(71);
    for (let tier = 1; tier <= 10; tier++) {
      for (let i = 0; i < MANY; i++) {
        const s = makeStory(tier, rnd);
        const n = s.numbers;
        const expected: Record<string, number> = {
          add: n[0] + n[1], basket: n[0] + n[1], sub: n[0] - n[1], more: n[0] - n[1], baskets: n[0] * n[1], share: n[0] / n[1],
          twoStep: n[0] + n[1] - n[2], basketsLost: n[0] * n[1] - n[2], timesAsMany: n[0] + n[0] * n[1], pack: (n[0] + n[1]) / n[2],
        };
        expect(s.answer, `${s.kind} ${n}`).toBe(expected[s.kind]);
        expect(Number.isInteger(s.answer)).toBe(true);
        expect(s.answer).toBeGreaterThanOrEqual(1);
        for (const x of [...n, s.answer]) {
          expect(x).toBeGreaterThanOrEqual(1);
          expect(x).toBeLessThanOrEqual(MAX_SPOKEN_NUMBER);
        }
        // "2 apples", never "1 apples"
        expect(n[0]).toBeGreaterThanOrEqual(2);
        if (tier <= 2) expect(Math.max(...n, s.answer)).toBeLessThanOrEqual(10);
        if (tier === 3) expect(Math.max(...n, s.answer)).toBeLessThanOrEqual(20);
        expect(WORD_BY_ID.has(s.thing)).toBe(true);
        if (s.who) expect(WORD_BY_ID.has(s.who)).toBe(true);
      }
    }
  });

  it('read as proper sentences in both languages', () => {
    const story = { kind: 'twoStep' as const, who: 'monkey', thing: 'nut', numbers: [24, 13, 9], answer: 28 };
    expect(storyText(segsOf(story, 'af'))).toBe('Die aap het 24 neute, kry nog 13 by en gee 9 weg. Hoeveel bly oor?');
    expect(storyText(segsOf(story, 'en'))).toBe('The monkey has 24 nuts, gets 13 more and gives 9 away. How many are left?');
    const baskets = { kind: 'baskets' as const, who: null, thing: 'egg', numbers: [4, 3], answer: 12 };
    expect(storyText(segsOf(baskets, 'af'))).toBe('Daar is 4 mandjies. In elke mandjie is 3 eiers. Hoeveel is dit saam?');
    expect(storyText(segsOf(baskets, 'en'))).toBe('There are 4 baskets. In each basket there are 3 eggs. How many is that altogether?');
  });

  it('are made of pieces that all have a clip', () => {
    const rnd = seeded(72);
    for (const lang of LANGS) {
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      for (const clip of storyClips(lang)) expect(keys.has(clip), clip).toBe(true);
      for (let tier = 1; tier <= 10; tier++) {
        for (let i = 0; i < 100; i++) {
          for (const seg of segsOf(makeStory(tier, rnd), lang)) if (!isMark(seg)) expect(keys.has(String(seg)), String(seg)).toBe(true);
        }
      }
    }
    for (const w of WHO) expect(WORD_BY_ID.has(w.id)).toBe(true);
    for (const x of THINGS) expect(WORD_BY_ID.has(x.id)).toBe(true);
  });
});

describe('number puzzles', () => {
  it('have exactly one pair of tiles that makes the number', () => {
    const rnd = seeded(81);
    for (const tier of [1, 3, 6]) {
      for (let i = 0; i < MANY; i++) {
        const task = puzzleTask(tier, rnd);
        if (task.kind !== 'pair') throw new Error('pair expected');
        expect(task.tiles).toHaveLength(tier === 1 ? 4 : tier === 3 ? 5 : 6);
        const pairs = pairsThatMake(task.tiles, task.target, task.op);
        expect(pairs).toHaveLength(1);
        expect(pairs[0]).toEqual(task.pair);
        expect(task.op).toBe(tier === 6 ? '×' : '+');
        if (tier === 1) expect(task.target).toBe(10);
        expect(Math.min(...task.tiles)).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it('build pyramids in which every brick is the sum of the two below it', () => {
    expect(pyramid([1, 2, 3])).toEqual([[8], [3, 5], [1, 2, 3]]);
    const rnd = seeded(82);
    for (const tier of [2, 4, 7]) {
      for (let i = 0; i < MANY; i++) {
        const task = puzzleTask(tier, rnd);
        if (task.kind !== 'pyramid') throw new Error('pyramid expected');
        const [r, c] = task.ask;
        expect(task.rows[r][c]).toBeNull();
        // with the answer put in, the bottom row can be worked out and gives every brick that is shown
        const bottom = task.rows[task.rows.length - 1].map((x, i) => (r === task.rows.length - 1 && i === c ? task.answer : x));
        if (bottom.every((x) => x !== null)) {
          const full = pyramid(bottom as number[]);
          task.rows.forEach((row, ri) => row.forEach((x, ci) => {
            if (x !== null) expect(full[ri][ci]).toBe(x);
            if (ri === r && ci === c) expect(full[ri][ci]).toBe(task.answer);
          }));
        } else {
          // two rows: the top and one brick below it
          expect(task.rows).toHaveLength(2);
          expect(task.rows[0][0]).toBe((task.rows[1][0] ?? task.answer) + (task.rows[1][1] ?? task.answer));
        }
        expect(task.answer).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it('show a machine that does the same to every number', () => {
    const rnd = seeded(83);
    for (const tier of [5, 8]) {
      for (let i = 0; i < MANY; i++) {
        const task = puzzleTask(tier, rnd);
        if (task.kind !== 'machine') throw new Error('machine expected');
        const m = task.rule.match(/^([+−×]) (\d+)(?: \+ (\d+))?$/)!;
        expect(m, task.rule).not.toBeNull();
        const f = (x: number) => (m[1] === '+' ? x + Number(m[2]) : m[1] === '−' ? x - Number(m[2]) : x * Number(m[2]) + Number(m[3] ?? 0));
        expect(task.examples).toHaveLength(3);
        for (const [x, y] of task.examples) expect(f(x)).toBe(y);
        expect(f(task.input)).toBe(task.answer);
        expect(allDifferent([...task.examples.map((e) => e[0]), task.input])).toBe(true);
        expect(task.answer).toBeGreaterThanOrEqual(1);
        expect(task.answer).toBeLessThanOrEqual(MAX_SPOKEN_NUMBER);
      }
    }
  });

  it('make magic squares that can be solved from what is shown', () => {
    const rnd = seeded(84);
    for (let i = 0; i < MANY; i++) {
      const sq = magicSquare(rnd, 2, 1);
      for (const line of [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]) expect(line.reduce((s, c) => s + sq[c], 0)).toBe(21);
      const task = puzzleTask(9, rnd);
      if (task.kind !== 'square') throw new Error('square expected');
      expect(task.cells[task.ask]).toBeNull();
      expect(squareSolvable(task.cells, task.ask)).toBe(true);
      expect(task.cells.filter((x) => x !== null)).toHaveLength(5);
      expect(task.sum).toBe(3 * task.cells[4]!);
      expect(task.answer).toBeGreaterThanOrEqual(1);
    }
  });
});

describe('every number game', () => {
  const quizzes: Array<[QuizSpec, typeof COMPARE_BANDS]> = [
    [compareQuiz, COMPARE_BANDS], [plusQuiz, PLUS_BANDS], [fractionsQuiz, FRACTION_BANDS], [clockQuiz, CLOCK_BANDS],
    [moneyQuiz, MONEY_BANDS], [storiesQuiz, STORY_BANDS], [puzzlesQuiz, PUZZLE_BANDS], [tablesQuiz('7', '9-11'), TABLE_BANDS], [tablesQuiz(MIX, '9-11'), TABLE_BANDS],
  ];

  it('only says things the voice has a clip for, in both languages, at every step', () => {
    const rnd = seeded(91);
    for (const lang of LANGS) {
      setLang(lang);
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      for (const [quiz, bands] of quizzes) {
        const top = Math.max(...AGE_BANDS.map((a) => bands[a][1]));
        for (let tier = 1; tier <= top; tier++) {
          for (let i = 0; i < 150; i++) {
            const q = quiz.make(tier, rnd, { age: '6-8', challenge: 'normal' });
            const clips = [...q.say, ...(q.sayEach ?? []), ...(q.explain ?? [])];
            if (q.answer.kind === 'choice') {
              expect(q.answer.correct).toBeGreaterThanOrEqual(0);
              expect(q.answer.correct).toBeLessThan(q.answer.options.length);
              expect(q.answer.options.length).toBeGreaterThanOrEqual(2);
              expect(q.answer.options.length).toBeLessThanOrEqual(4);
              for (const o of q.answer.options) if (o.say) clips.push(o.say);
            } else if (q.answer.kind === 'number') {
              expect(Number.isInteger(q.answer.value)).toBe(true);
              expect(q.answer.value).toBeGreaterThanOrEqual(0);
              expect(q.answer.value).toBeLessThanOrEqual(999);
            }
            expect(q.say.length).toBeGreaterThan(0);
            for (const clip of clips) expect(keys.has(clip), `${quiz.game} step ${tier} (${lang}): "${clip}"`).toBe(true);
          }
        }
      }
    }
    setLang('af');
  });

  it('has steps for the age levels it is offered at, the youngest starting lowest', () => {
    for (const [, bands] of quizzes) {
      for (const age of AGE_BANDS) expect(bands[age][0]).toBeLessThanOrEqual(bands[age][1]);
      expect(bands['3-5'][0]).toBeLessThanOrEqual(bands['6-8'][0]);
      expect(bands['6-8'][0]).toBeLessThanOrEqual(bands['9-11'][0]);
      expect(bands['6-8'][1]).toBeLessThanOrEqual(bands['9-11'][1]);
    }
  });

  it('has a clip for every time and fraction that has a name', () => {
    for (const lang of LANGS) {
      const phrases = phrasesFor(lang);
      const byKey = new Map(phrases.map((p) => [p.key, p.text]));
      for (const x of namedTimes()) {
        // shown with numbers, said in words
        expect(byKey.get(timeName(x, lang))).toBe(timeName(x, lang, true));
        expect(/\d/.test(timeName(x, lang, true))).toBe(false);
      }
      for (const name of Object.values(NAMED[lang])) expect(byKey.has(name)).toBe(true);
    }
    expect(new Set(namedTimes().map((x) => timeName(x, 'af'))).size).toBe(48);
    const ages: AgeBand[] = ['6-8', '9-11'];
    for (const age of ages) expect(tablesFor(age).length).toBeGreaterThan(0);
  });
});
