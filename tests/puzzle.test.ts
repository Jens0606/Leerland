import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { HISTORY } from '../src/content/know/history';
import { LANGS, setLang } from '../src/i18n';
import type { QuizSpec } from '../src/games/quiz';
import { HISTORY_STAGES, KIDS, PETS, TL_SETS, clueText, historyItem, puzzleClips, whoText, type Clue } from '../src/games/puzzle/content';
import { DEDUCE_BANDS, countAnswers, deduceQuiz, deduceRules, holds, makeDeduce } from '../src/games/puzzle/deduce';
import { MIRROR_BANDS, countLines, mirrorFor, mirrorQuiz, mirrorStep } from '../src/games/puzzle/mirror';
import { NUMGRID_BANDS, magic, numPuzzle, numgridQuiz, propagate, pyramid, sumsGrid } from '../src/games/puzzle/numgrid';
import { SEQ_BANDS, seqBoard, seqQuiz, seqStep, seqTiles } from '../src/games/puzzle/seq';
import { SUDOKU_BANDS, SIZE4, SIZE6, candidates, clashes, fullGrid, hintFor, makePuzzle, solve, sudokuQuiz, sudokuStep, type Grid } from '../src/games/puzzle/sudoku';
import { SYM_SHAPES, cellKey, inRegion, isSymmetric, lineChoices, mirrorCell, orbit, symmetryAxes, usable, type Axis } from '../src/games/puzzle/sym';
import { TIMELINE_BANDS, historyLine, timeline, timelineCount, timelineQuiz } from '../src/games/puzzle/timeline';
import { AGE_BANDS, type TierBands } from '../src/levels';
import { phrasesFor } from '../src/voice/phrases';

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

describe('pattern memory', () => {
  it('grows with the step, and the longest tier is 7 long', () => {
    expect(seqStep(1).length).toBe(2);
    for (let t = 2; t <= 8; t++) expect(seqStep(t).length).toBeGreaterThanOrEqual(seqStep(t - 1).length);
    expect(seqStep(8).length).toBe(7);
    expect(seqTiles(4)).toHaveLength(4);
    expect(new Set(seqTiles(9).map((x) => `${x.shape}/${x.colour}`)).size).toBe(9);
  });

  it('makes boards whose answer is what was shown, forwards or backwards or with a gap', () => {
    const rnd = seeded(1);
    const kinds = new Set<string>();
    for (let tier = 1; tier <= 8; tier++) {
      for (let i = 0; i < 200; i++) {
        const b = seqBoard(tier, rnd);
        kinds.add(`${tier}:${b.kind}`);
        if (b.kind === 'missing') {
          expect(tier).toBeGreaterThanOrEqual(5);
          expect(new Set(b.shown).size).toBe(b.shown.length);
          expect(new Set(b.choices).size).toBe(b.choices!.length);
          expect(b.choices![b.correct!]).toBe(b.shown[b.gap!]);
          // only the missing one is not in the row that is left
          expect(b.shown.filter((_, k) => k !== b.gap)).not.toContain(b.shown[b.gap!]);
          expect(b.choices!.length).toBeGreaterThanOrEqual(3);
        } else {
          expect(b.shown.length).toBeGreaterThanOrEqual(2);
          for (let k = 1; k < b.shown.length; k++) expect(b.shown[k]).not.toBe(b.shown[k - 1]);
          expect(b.expected).toEqual(b.kind === 'reverse' ? [...b.shown].reverse() : b.shown);
          for (const x of b.shown) expect(x).toBeLessThan(b.tiles.length);
          if (b.kind === 'reverse') expect(tier).toBeGreaterThanOrEqual(4);
        }
      }
    }
    // the youngest only ever repeat
    for (const t of [1, 2, 3]) expect(kinds.has(`${t}:reverse`) || kinds.has(`${t}:missing`)).toBe(false);
    expect(kinds.has('6:reverse') && kinds.has('6:missing') && kinds.has('6:repeat')).toBe(true);
  });
});

describe('mirror', () => {
  it('folds squares over every kind of line', () => {
    expect(mirrorCell('v', 6, 4, [1, 2])).toEqual([4, 2]);
    expect(mirrorCell('h', 6, 4, [1, 0])).toEqual([1, 3]);
    expect(mirrorCell('d', 5, 5, [1, 3])).toEqual([3, 1]);
    expect(mirrorCell('a', 5, 5, [0, 0])).toEqual([4, 4]);
    expect(orbit(['v', 'h'], 6, 6, [0, 0]).map(cellKey).sort()).toEqual(['0,0', '0,5', '5,0', '5,5']);
    expect(orbit(['d', 'a'], 6, 6, [0, 1])).toHaveLength(4);
    expect(usable(['d'], 6, 4)).toBe(false);
    expect(usable(['v'], 5, 5)).toBe(false);
  });

  it('makes patterns that are the same in the mirror, with something left to draw', () => {
    const rnd = seeded(3);
    for (let tier = 1; tier <= 9; tier++) {
      for (let i = 0; i < 100; i++) {
        const p = mirrorFor(tier, rnd);
        const all = [...p.given, ...p.missing];
        expect(isSymmetric(all, p.lines, p.w, p.h), `tier ${tier}`).toBe(true);
        expect(p.missing.length).toBeGreaterThanOrEqual(2);
        for (const c of p.given) expect(inRegion(p.lines, p.w, p.h, c)).toBe(true);
        expect(new Set(all.map(cellKey)).size).toBe(all.length);
        // the answer is the only way to make it the same: the missing squares are exactly the mirror images
        const given = new Set(p.given.map(cellKey));
        for (const c of p.missing) expect(given.has(cellKey(c))).toBe(false);
        expect(usable(p.lines, p.w, p.h)).toBe(true);
      }
    }
  });

  it('keeps the youngest to one line, and tiers 5 and up have the two-line boards', () => {
    expect(mirrorStep(1).lines).toEqual([['v']]);
    expect(MIRROR_BANDS['3-5'][1]).toBeLessThanOrEqual(2);
    const two = (t: number) => mirrorStep(t).lines.some((l: Axis[]) => l.length === 2);
    expect(two(5) && two(7) && two(8)).toBe(true);
    expect(two(2)).toBe(false);
  });

  it('counts the lines of symmetry of the shapes', () => {
    for (const sh of SYM_SHAPES) {
      expect(countLines(sh), sh.id).toBe(sh.lines);
    }
    expect(SYM_SHAPES.some((s) => s.lines === 0)).toBe(true);
    expect(symmetryAxes([[0, 0], [10, 0], [10, 10], [0, 10]])).toHaveLength(4);
  });

  it('offers the answer among four different numbers', () => {
    const rnd = seeded(4);
    for (const sh of SYM_SHAPES) {
      const c = lineChoices(sh.lines, rnd);
      expect(c).toContain(sh.lines);
      expect(new Set(c).size).toBe(4);
    }
  });
});

describe('mini sudoku', () => {
  const rnd = seeded(5);
  const valid = (g: Grid, s: typeof SIZE4) => g.every((row) => row.every((v) => v >= 1 && v <= s.n)) && clashes(g, s).length === 0;

  it('finishes grids, and counts the ways', () => {
    for (const s of [SIZE4, SIZE6]) {
      for (let i = 0; i < 20; i++) {
        const g = fullGrid(s, rnd);
        expect(valid(g, s)).toBe(true);
        expect(solve(g, s).count).toBe(1);
      }
    }
    // empty: many ways; two same in a row: none
    expect(solve(Array.from({ length: 4 }, () => Array(4).fill(0)), SIZE4, 5).count).toBe(5);
    const bad = Array.from({ length: 4 }, () => Array(4).fill(0));
    bad[0][0] = 1;
    bad[0][1] = 1;
    expect(clashes(bad, SIZE4)).toHaveLength(2);
  });

  it('makes puzzles with exactly one way to finish them, at every step', () => {
    for (let tier = 1; tier <= 8; tier++) {
      const step = sudokuStep(tier);
      for (let i = 0; i < 25; i++) {
        const p = makePuzzle(step.size, step.blanks, rnd);
        const r = solve(p.puzzle, step.size, 3);
        expect(r.count, `tier ${tier}`).toBe(1);
        expect(r.found).toEqual(p.solution);
        // enough was taken out for the step (4 by 4 can take about 11 out)
        expect(p.blanks, `tier ${tier}`).toBeGreaterThanOrEqual(Math.min(step.blanks, step.size.n === 4 ? 9 : 20) - (tier === 8 ? 2 : 0));
        // what is left is the solution
        p.puzzle.forEach((row, r2) => row.forEach((v, c) => v && expect(v).toBe(p.solution[r2][c])));
      }
    }
  });

  it('uses pictures at the first two steps, 4 by 4 up to step 4 and 6 by 6 from step 5', () => {
    expect(sudokuStep(1).pictures && sudokuStep(2).pictures).toBe(true);
    expect(sudokuStep(3).pictures).toBe(false);
    expect(sudokuStep(4).size.n).toBe(4);
    expect(sudokuStep(5).size.n).toBe(6);
    expect(SUDOKU_BANDS['6-8'][1]).toBe(4);
    expect(SUDOKU_BANDS['9-11'][0]).toBe(5);
  });

  it('gives a hint that is right, and keeps going until the grid is full', () => {
    for (const s of [SIZE4, SIZE6]) {
      const p = makePuzzle(s, s.n === 4 ? 10 : 20, rnd);
      const now = p.puzzle.map((r) => [...r]);
      // a wrong entry is replaced by the hint
      const blank = now.flatMap((row, r) => row.map((v, c) => [r, c, v] as const)).find(([, , v]) => v === 0)!;
      now[blank[0]][blank[1]] = (p.solution[blank[0]][blank[1]] % s.n) + 1;
      for (let guard = 0; guard < 60; guard++) {
        const h = hintFor(now, p.solution, s);
        if (!h) break;
        expect(h.value).toBe(p.solution[h.row][h.col]);
        expect(candidates(p.puzzle, s, h.row, h.col)).toContain(h.value);
        now[h.row][h.col] = h.value;
      }
      expect(now).toEqual(p.solution);
      expect(hintFor(now, p.solution, s)).toBeNull();
    }
  });
});

describe('number grids', () => {
  const rnd = seeded(6);

  it('keeps every number in line with its sums', () => {
    for (let tier = 1; tier <= 9; tier++) {
      for (let i = 0; i < 60; i++) {
        const p = numPuzzle(tier, rnd);
        for (const e of p.eqs) expect(e.vars.reduce((s, v, k) => s + e.coef[k] * p.values[v], 0), `${p.kind} tier ${tier}`).toBe(e.total);
        expect(p.given.filter((g) => !g).length).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it('can always be worked out step by step from what is shown, which also means one answer', () => {
    for (let tier = 1; tier <= 9; tier++) {
      for (let i = 0; i < 60; i++) {
        const p = numPuzzle(tier, rnd);
        const known = p.values.map((v, k) => (p.given[k] ? v : null));
        expect(propagate(p.eqs, known), `${p.kind} tier ${tier}`).toEqual(p.values);
      }
    }
  });

  it('takes out as many numbers as the step says (where it can)', () => {
    const blanks = (p: { given: boolean[] }) => p.given.filter((g) => !g).length;
    expect(blanks(pyramid(3, 1, 5, 2, rnd))).toBe(2);
    expect(blanks(magic(3, 1, 0, 3, rnd))).toBe(3);
    expect(blanks(magic(4, 1, 0, 5, rnd))).toBe(5);
    expect(blanks(sumsGrid(3, 1, 9, 3, rnd))).toBe(3);
  });

  it('makes real magic squares: every line has the same sum', () => {
    for (const n of [3, 4] as const) {
      for (let i = 0; i < 40; i++) {
        const p = magic(n, 1 + (i % 3), i % 5, 3, rnd);
        const v = (r: number, c: number) => p.values[r * n + c];
        for (let k = 0; k < n; k++) {
          expect(Array.from({ length: n }, (_, c) => v(k, c)).reduce((a, b) => a + b)).toBe(p.sum);
          expect(Array.from({ length: n }, (_, r) => v(r, k)).reduce((a, b) => a + b)).toBe(p.sum);
        }
        expect(Array.from({ length: n }, (_, k) => v(k, k)).reduce((a, b) => a + b)).toBe(p.sum);
        expect(Array.from({ length: n }, (_, k) => v(k, n - 1 - k)).reduce((a, b) => a + b)).toBe(p.sum);
      }
    }
  });
});

describe('timeline', () => {
  const rnd = seeded(7);

  it('has history things that the history questions know', () => {
    for (const st of HISTORY_STAGES) for (const id of st.ids) expect(HISTORY.things.some((x) => x.id === id), id).toBe(true);
    expect(historyItem('dinosaur').pic).toBe('t-rex');
  });

  it('keeps its sets in a fixed order with different things', () => {
    for (const s of TL_SETS) {
      expect(s.items.length).toBeGreaterThanOrEqual(4);
      expect(new Set(s.items.map((x) => x.id)).size).toBe(s.items.length);
    }
  });

  it('asks for four to six things in the right order, at every step', () => {
    for (let tier = 1; tier <= 8; tier++) {
      const seen = new Set<string>();
      for (let i = 0; i < 100; i++) {
        const tl = timeline(tier, rnd);
        expect(tl.items.length, `tier ${tier}`).toBe(Math.min(timelineCount(tier), tl.items.length));
        expect(tl.items.length).toBeGreaterThanOrEqual(3);
        expect(tl.items.length).toBeLessThanOrEqual(6);
        expect(new Set(tl.items.map((x) => x.id)).size).toBe(tl.items.length);
        seen.add(tl.ask);
      }
      if (tier < 3) expect(seen.has('tlHistory')).toBe(false);
    }
  });

  it('puts history in the order of its stages, never two of one stage', () => {
    const stageOf = (id: string) => HISTORY_STAGES.findIndex((s) => s.ids.includes(id));
    for (const close of [false, true]) {
      for (let n = 3; n <= 6; n++) {
        for (let i = 0; i < 100; i++) {
          const line = historyLine(n, close, rnd).items.map((x) => stageOf(x.id));
          expect(line).toHaveLength(n);
          for (let k = 1; k < n; k++) expect(line[k]).toBeGreaterThan(line[k - 1]);
          if (close) expect(line[n - 1] - line[0]).toBe(n - 1);
        }
      }
    }
  });
});

describe('who has what', () => {
  const rnd = seeded(8);

  it('makes puzzles that have exactly one answer, none of the clues needless, all of them true', () => {
    for (let tier = 1; tier <= 5; tier++) {
      const rules = deduceRules(tier);
      for (let i = 0; i < 40; i++) {
        const p = makeDeduce(rules, rnd);
        expect(countAnswers(p.n, p.pets, p.clues, 3), `tier ${tier}`).toBe(1);
        for (const c of p.clues) expect(holds(c, p.truth)).toBe(true);
        for (const c of p.clues) expect(countAnswers(p.n, p.pets, p.clues.filter((o) => o !== c), 2), `tier ${tier}: needless clue`).toBeGreaterThan(1);
        const mine = p.ask.attr === 'hat' ? p.truth.hat : p.truth.pet!;
        expect(mine[p.answer]).toBe(p.ask.value);
        expect(p.clues.length).toBeGreaterThanOrEqual(2);
        expect(p.clues.length).toBeLessThanOrEqual(7);
        if (!rules.negative) expect(p.clues.every((c) => c.yes)).toBe(true);
        if (rules.needNegative) expect(p.clues.some((c) => !c.yes)).toBe(true);
        if (!rules.pets) expect(p.ask.attr).toBe('hat');
      }
    }
  });

  it('keeps to the number of children of the step', () => {
    expect(deduceRules(1).n).toBe(3);
    expect(deduceRules(5).n).toBe(4);
    expect(DEDUCE_BANDS['9-11'][1]).toBe(5);
    expect(deduceRules(1).negative).toBe(false);
  });

  it('counts the ways by itself: nothing known leaves every way open', () => {
    expect(countAnswers(3, false, [], Infinity)).toBe(6);
    expect(countAnswers(3, true, [], Infinity)).toBe(36);
    const c: Clue = { kind: 'has', attr: 'hat', kid: 0, value: 0, yes: true };
    expect(countAnswers(3, false, [c], Infinity)).toBe(2);
  });

  it('writes every clue in both languages, as one sentence', () => {
    const c: Clue = { kind: 'has', attr: 'hat', kid: 0, value: 0, yes: false };
    expect(clueText('en', c)).toBe('Anna does not have the red hat.');
    expect(clueText('af', c)).toBe('Anna het nie die rooi hoed nie.');
    expect(whoText('en', 'pet', PETS.indexOf('dog'))).toBe('Who has the dog?');
    expect(KIDS).toHaveLength(4);
  });
});

describe('what the puzzle games say', () => {
  const quizzes: Array<[QuizSpec, TierBands]> = [
    [seqQuiz, SEQ_BANDS], [mirrorQuiz, MIRROR_BANDS], [sudokuQuiz, SUDOKU_BANDS], [numgridQuiz, NUMGRID_BANDS], [timelineQuiz, TIMELINE_BANDS], [deduceQuiz, DEDUCE_BANDS],
  ];

  it('is all in the voice list, in both languages, at every step', () => {
    const rnd = seeded(9);
    for (const lang of LANGS) {
      setLang(lang);
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      for (const [quiz, bands] of quizzes) {
        const top = Math.max(...AGE_BANDS.map((a) => bands[a][1]));
        for (let tier = 1; tier <= top; tier++) {
          for (let i = 0; i < (quiz === sudokuQuiz ? 4 : 40); i++) {
            const q = quiz.make(tier, rnd, { age: tier > 6 ? '9-11' : '6-8', challenge: 'normal' });
            const clips = [...q.say, ...(q.sayEach ?? []), ...(q.explain ?? [])];
            if (q.answer.kind === 'choice') {
              expect(q.answer.correct).toBeGreaterThanOrEqual(0);
              expect(q.answer.correct).toBeLessThan(q.answer.options.length);
              for (const o of q.answer.options) if (o.say) clips.push(o.say);
            } else if (q.answer.kind === 'custom') expect(q.answer.key).toMatch(/^(seq|mirror|sudoku|magic|timeline):/);
            expect(q.say.length).toBeGreaterThan(0);
            for (const clip of clips) expect(keys.has(clip), `${quiz.game} step ${tier} (${lang}): "${clip}"`).toBe(true);
          }
        }
      }
      for (const clip of puzzleClips(lang)) expect(keys.has(clip), clip).toBe(true);
    }
  });

  it('only names pictures that the picture set has', () => {
    const set = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8'));
    const has = (n: string) => Boolean(set.icons[n] || set.aliases?.[n]);
    for (const s of TL_SETS) for (const x of s.items) expect(has(x.pic), x.pic).toBe(true);
    for (const k of KIDS) expect(has(k.pic), k.pic).toBe(true);
    for (const p of ['musical-keyboard', 'mirror', 'keycap-10', 'hourglass-not-done', 'detective', 'input-numbers', 'light-bulb']) expect(has(p), p).toBe(true);
  });
});
