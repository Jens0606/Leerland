import { describe, expect, it } from 'vitest';
import { CLOSE_PAIRS, FAR_PAIRS, GROUPS, GROUP_PICS, TRIPLES, askedAndOthers, group } from '../src/content/groups';
import { EXTRA_PICS, WORD_BY_ID, WORDS } from '../src/content/words';
import { FARM_PICS } from '../src/farm/catalogue';
import { LANGS, SAY, setLang } from '../src/i18n';
import type { QuizSpec } from '../src/games/quiz';
import { COLOURS, SHAPES, edge, flip, identical, joined, same, tidy, turnRight, type Cell } from '../src/games/thinking/draw';
import { FIND_BANDS, findQuiz, kindOfThing, namedThing } from '../src/games/thinking/find';
import { LOGIC_BANDS, candidates, gridPuzzle, latin, logicQuiz, scales, solutions, sudoku4 } from '../src/games/thinking/logic';
import { MAZE_BANDS, buildMaze, distances, mazeFor, mazeQuiz, open, sameSpot, stepsAllowed, way } from '../src/games/thinking/maze';
import { MEMORY_BANDS, bestColumns, goneBoard, memoryQuiz, pairsBoard, turnsAllowed } from '../src/games/thinking/memory';
import { ODD_BANDS, isPrime, isSquare, oddNumbers, oddQuiz, oddWords } from '../src/games/thinking/odd';
import { ROBOT_BANDS, robotPuzzle, robotQuiz, run, shortest, squeeze, type Op } from '../src/games/thinking/robot';
import { SHAPE_BANDS, foldPuzzle, foldsLeftRight, foldsUpDown, mirrorPuzzle, quarterPuzzle, sameTurned, shapesQuiz, stackPuzzle, turnedPuzzle } from '../src/games/thinking/shapes';
import { SORT_BANDS, sortBoard, sortQuiz } from '../src/games/thinking/sort';
import { GRADE_BANDS, TIER_KEYS, type TierBands } from '../src/levels';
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
const MANY = 300;
const allDifferent = <T>(list: T[]) => new Set(list).size === list.length;

describe('groups of things', () => {
  it('only hold words the app has, each once in a group', () => {
    for (const g of GROUPS) {
      expect(g.words.length, g.id).toBeGreaterThanOrEqual(6);
      expect(allDifferent(g.words), g.id).toBe(true);
      for (const w of g.words) expect(WORD_BY_ID.has(w), `${g.id}: ${w}`).toBe(true);
      expect(g.name in SAY && g.ask in SAY).toBe(true);
    }
  });

  it('have a picture that is in the app', () => {
    const copied = new Set<string>([...WORDS.map((w) => w.pic), ...EXTRA_PICS, ...FARM_PICS]);
    for (const p of GROUP_PICS) expect(copied.has(p), p).toBe(true);
    for (const p of ['magnifying-glass-tilted-left', 'thinking-face', 'card-file-box', 'flower-playing-cards', 'triangular-ruler', 'compass', 'brain', 'robot', 'glowing-star', 'key', 'rock']) {
      expect(copied.has(p), p).toBe(true);
    }
  });

  it('that are paired leave enough things that belong to only one of the two', () => {
    for (const [a, b] of [...FAR_PAIRS, ...CLOSE_PAIRS]) {
      const ga = group(a), gb = group(b);
      expect(ga.words.filter((w) => !gb.words.includes(w)).length, `${a}/${b}`).toBeGreaterThanOrEqual(4);
      expect(gb.words.filter((w) => !ga.words.includes(w)).length, `${a}/${b}`).toBeGreaterThanOrEqual(4);
    }
    for (const [a, b] of FAR_PAIRS) expect(group(a).words.some((w) => group(b).words.includes(w)), `${a}/${b}`).toBe(false);
    for (const three of TRIPLES) {
      for (const id of three) {
        const own = group(id).words.filter((w) => three.every((o) => o === id || !group(o).words.includes(w)));
        expect(own.length, three.join('/')).toBeGreaterThanOrEqual(2);
      }
    }
  });
});

describe('find it', () => {
  it('names one of the pictures shown, all of them different', () => {
    const rnd = seeded(1);
    for (const tier of [1, 2]) {
      for (let i = 0; i < MANY; i++) {
        const f = namedThing(tier, rnd);
        expect(f.choices).toHaveLength(tier === 1 ? 3 : 4);
        expect(allDifferent(f.choices)).toBe(true);
        expect(f.choices).toContain(f.answer);
      }
    }
  });

  it('asks for a kind of thing of which there is exactly one', () => {
    const rnd = seeded(2);
    for (const tier of [3, 4]) {
      for (let i = 0; i < MANY; i++) {
        const f = kindOfThing(tier, rnd);
        const mine = group(f.ask!);
        expect(allDifferent(f.choices)).toBe(true);
        expect(f.choices.filter((c) => mine.words.includes(c))).toEqual([f.answer]);
        // a question with one answer: fruit can be eaten too, and a chicken lives on land
        expect(['otherfood', 'land']).not.toContain(f.ask);
        const sameQuestion = GROUPS.filter((g) => g.ask === mine.ask);
        for (const c of f.choices) if (c !== f.answer) expect(sameQuestion.some((g) => g.words.includes(c)), `${mine.ask}: ${c}`).toBe(false);
      }
    }
  });

  it('asks either way round where that is fair, and one way where it is not', () => {
    const rnd = seeded(77);
    const asked = new Set<string>();
    for (let i = 0; i < MANY; i++) {
      asked.add(askedAndOthers(['farm', 'wild'], rnd)[0].id);
      expect(askedAndOthers(['fruit', 'otherfood'], rnd).map((g) => g.id)).toEqual(['fruit', 'otherfood']);
      expect(askedAndOthers(['sea', 'land'], rnd).map((g) => g.id)).toEqual(['sea', 'land']);
      expect(askedAndOthers(['birds', 'land'], rnd).map((g) => g.id)).toEqual(['birds', 'land']);
    }
    expect([...asked].sort()).toEqual(['farm', 'wild']);
  });
});

describe('the odd one out', () => {
  it('pictures: all but one are of a kind', () => {
    const rnd = seeded(3);
    for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < MANY; i++) {
        const o = oddWords(tier, rnd);
        expect(o.choices.filter((c) => c === o.answer)).toHaveLength(1);
        if (tier === 1) expect(new Set(o.choices).size).toBe(2);
        else {
          expect(allDifferent(o.choices)).toBe(true);
          // a group that holds all the others but not the odd one
          const others = o.choices.filter((c) => c !== o.answer);
          expect(GROUPS.some((g) => others.every((w) => g.words.includes(w)) && !g.words.includes(o.answer)), `${o.choices.join(' ')} / ${o.answer}`).toBe(true);
        }
      }
    }
  });

  it('numbers: the others share something the odd one does not have', () => {
    const rnd = seeded(4);
    for (let tier = 6; tier <= 9; tier++) {
      for (let i = 0; i < MANY; i++) {
        const o = oddNumbers(tier, rnd);
        const others = o.choices.filter((n) => n !== o.answer);
        expect(allDifferent(o.choices)).toBe(true);
        expect(others.length).toBe(o.choices.length - 1);
        expect(o.answer).toBeGreaterThan(0);
        let test: (n: number) => boolean;
        if (o.rule === 'even') test = (n) => n % 2 === 0;
        else if (o.rule === 'odd') test = (n) => n % 2 === 1;
        else if (o.rule === 'prime') test = isPrime;
        else if (o.rule === 'square') test = isSquare;
        else {
          const k = Number(o.rule.split(' ')[1]);
          test = (n) => n % k === 0;
        }
        expect(others.every(test), `${o.rule}: ${o.choices.join(' ')}`).toBe(true);
        expect(test(o.answer), `${o.rule}: ${o.answer}`).toBe(false);
      }
    }
  });

  it('knows its primes and squares', () => {
    expect([2, 3, 5, 7, 11, 13, 47].every(isPrime)).toBe(true);
    expect([0, 1, 4, 9, 15, 21, 49].some(isPrime)).toBe(false);
    expect([1, 4, 9, 16, 100].every(isSquare)).toBe(true);
    expect([2, 8, 15, 99].some(isSquare)).toBe(false);
  });
});

describe('sorting', () => {
  it('gives every basket something, and every thing exactly one basket', () => {
    const rnd = seeded(5);
    for (let tier = 1; tier <= 9; tier++) {
      for (let i = 0; i < MANY; i++) {
        const b = sortBoard(tier, rnd);
        expect(b.baskets.length).toBe(tier === 5 ? 3 : 2);
        expect(b.items.length).toBeGreaterThanOrEqual(4);
        expect(b.items.length).toBeLessThanOrEqual(8);
        b.baskets.forEach((_, k) => expect(b.items.some((it) => it.basket === k), `step ${tier}`).toBe(true));
        const faces = b.items.map((it) => JSON.stringify(it.face));
        expect(allDifferent(faces), `step ${tier}: ${faces.join(' ')}`).toBe(true);
      }
    }
  });

  it('puts words in the basket of their own group only', () => {
    const rnd = seeded(6);
    for (const tier of [1, 2, 4, 5]) {
      for (let i = 0; i < MANY; i++) {
        const b = sortBoard(tier, rnd);
        const groups = b.baskets.map((basket) => GROUPS.filter((g) => basket.face.kind === 'pic' && g.pic === basket.face.pic));
        for (const it of b.items) {
          if (it.face.kind !== 'word') throw new Error('a word expected');
          const w = it.face.word;
          expect(groups[it.basket].some((g) => g.words.includes(w))).toBe(true);
        }
      }
    }
  });

  it('sorts numbers by the rule on the baskets', () => {
    const rnd = seeded(7);
    for (let i = 0; i < MANY; i++) {
      const b = sortBoard(8, rnd);
      for (const it of b.items) {
        if (it.face.kind !== 'text') throw new Error('a number expected');
        expect(isPrime(Number(it.face.text))).toBe(it.basket === 0);
      }
      const t = sortBoard(7, rnd);
      const k = Number(t.baskets[0].label.replace('× ', ''));
      expect([3, 4, 5]).toContain(k);
      for (const it of t.items) {
        if (it.face.kind !== 'text') throw new Error('a number expected');
        expect(Number(it.face.text) % k === 0).toBe(it.basket === 0);
      }
    }
  });
});

describe('memory', () => {
  it('lays out every picture exactly twice', () => {
    const rnd = seeded(8);
    const pairs = [2, 3, 4, 6, 8, 10, 12];
    for (let tier = 1; tier <= 7; tier++) {
      for (let i = 0; i < 100; i++) {
        const b = pairsBoard(tier, rnd);
        expect(b.cards).toHaveLength(pairs[tier - 1] * 2);
        for (const w of new Set(b.cards)) expect(b.cards.filter((c) => c === w)).toHaveLength(2);
      }
    }
  });

  it('takes one picture away, and offers it among pictures that were never there', () => {
    const rnd = seeded(9);
    for (let tier = 1; tier <= 7; tier++) {
      for (let i = 0; i < MANY; i++) {
        const b = goneBoard(tier, rnd);
        expect(b.shown).toHaveLength(tier + 2);
        expect(allDifferent(b.shown)).toBe(true);
        expect(b.left).toHaveLength(b.shown.length - 1);
        expect(b.left).not.toContain(b.shown[b.gone]);
        expect(b.choices[b.correct]).toBe(b.shown[b.gone]);
        expect(allDifferent(b.choices)).toBe(true);
        for (const [k, c] of b.choices.entries()) if (k !== b.correct) expect(b.shown).not.toContain(c);
      }
    }
  });

  it('allows a fair number of turns, and fits the cards on any screen', () => {
    expect(turnsAllowed(2)).toBeGreaterThanOrEqual(4);
    expect(turnsAllowed(12)).toBeLessThan(40);
    for (const [w, h] of [[1240, 640], [328, 600], [760, 1100], [720, 260]]) {
      for (const count of [4, 6, 8, 12, 16, 20, 24]) {
        const { cols, size } = bestColumns(count, w, h);
        const rows = Math.ceil(count / cols);
        expect(cols * size + (cols - 1) * 8).toBeLessThanOrEqual(w);
        expect(rows * size + (rows - 1) * 8).toBeLessThanOrEqual(h);
        expect(size, `${count} cards in ${w}×${h}`).toBeGreaterThanOrEqual(40);
      }
    }
  });
});

describe('shapes', () => {
  const pictures = (cells: Cell[]) => tidy(cells).map((c) => c.join(',')).join(' ');

  it('turned: only the right one is the shape turned', () => {
    const rnd = seeded(10);
    for (let i = 0; i < MANY; i++) {
      const p = turnedPuzzle(rnd);
      expect(p.options).toHaveLength(4);
      p.options.forEach((o, k) => expect(sameTurned(p.shown, o), `option ${k}`).toBe(k === p.correct));
      expect(allDifferent(p.options.map(pictures))).toBe(true);
    }
  });

  it('folding: only the right one folds in half', () => {
    const rnd = seeded(11);
    for (let i = 0; i < MANY; i++) {
      const p = foldPuzzle(rnd);
      expect(p.options).toHaveLength(4);
      p.options.forEach((o, k) => {
        const moved = tidy(o);
        const size = Math.max(...moved.flat()) + 1;
        const folds = foldsLeftRight(o, p.size) || foldsUpDown(o, p.size) || identical(moved, flip(moved, size)) || identical(moved, moved.map(([x, y]) => [x, size - 1 - y] as Cell));
        if (k === p.correct) expect(foldsLeftRight(o, p.size) || foldsUpDown(o, p.size)).toBe(true);
        else expect(folds).toBe(false);
        expect(joined(o) || k !== p.correct).toBe(true);
      });
    }
  });

  it('mirror and quarter turn: the right picture, once', () => {
    const rnd = seeded(12);
    for (let i = 0; i < MANY; i++) {
      for (const n of [3, 4]) {
        const m = mirrorPuzzle(rnd, n);
        expect(identical(m.options[m.correct], flip(m.shown!, n))).toBe(true);
        expect(m.options.filter((o) => identical(o, flip(m.shown!, n)))).toHaveLength(1);
      }
      const q = quarterPuzzle(rnd, 4);
      expect(identical(q.options[q.correct], turnRight(q.shown!, 4))).toBe(true);
      expect(q.options.filter((o) => identical(o, turnRight(q.shown!, 4)))).toHaveLength(1);
      expect(q.options).toHaveLength(4);
    }
  });

  it('stacks of blocks hide nothing, and are counted right', () => {
    const rnd = seeded(13);
    for (const tier of [9, 11]) {
      for (let i = 0; i < MANY; i++) {
        const p = stackPuzzle(tier, rnd);
        expect(p.total).toBe(p.heights.flat().reduce((a, b) => a + b, 0));
        p.heights.forEach((row, y) => row.forEach((v, x) => {
          if (y > 0) expect(v).toBeLessThanOrEqual(p.heights[y - 1][x]);
          if (x > 0) expect(v).toBeLessThanOrEqual(row[x - 1]);
        }));
      }
    }
  });

  it('measures the edge of a shape', () => {
    expect(edge([[0, 0]])).toBe(4);
    expect(edge([[0, 0], [1, 0]])).toBe(6);
    expect(edge([[0, 0], [1, 0], [0, 1], [1, 1]])).toBe(8);
    expect(same([[3, 3], [4, 3]], [[0, 0], [1, 0]])).toBe(true);
    expect(SHAPES.find((s) => s.id === 'hexagon')!.corners).toBe(6);
    expect(allDifferent(COLOURS.map((c) => c.hex))).toBe(true);
  });
});

describe('mazes', () => {
  it('reach every square, in exactly one way', () => {
    const rnd = seeded(14);
    for (const [w, h] of [[3, 2], [5, 3], [9, 6], [13, 8], [8, 13]]) {
      for (let i = 0; i < 40; i++) {
        const m = buildMaze(w, h, rnd, i % 2 === 0);
        const d = distances(m, [m.start]);
        expect(d.flat().every((v) => v >= 0)).toBe(true);
        // a tree: one opening fewer than there are squares
        const openings = m.east.flat().filter(Boolean).length + m.south.flat().filter(Boolean).length;
        expect(openings).toBe(w * h - 1);
        for (let y = 0; y < h; y++) expect(m.east[y][w - 1]).toBe(false);
        for (let x = 0; x < w; x++) expect(m.south[h - 1][x]).toBe(false);
      }
    }
  });

  it('have a way that walks only through openings, from the start past the key to the star', () => {
    const rnd = seeded(15);
    for (let tier = 1; tier <= 9; tier++) {
      for (const tall of [false, true]) {
        for (let i = 0; i < 40; i++) {
          const m = mazeFor(tier, rnd, tall);
          expect(m.w >= m.h).toBe(!tall);
          expect(sameSpot(m.solution[0], m.start)).toBe(true);
          expect(sameSpot(m.solution[m.solution.length - 1], m.goal)).toBe(true);
          for (let k = 1; k < m.solution.length; k++) expect(open(m, m.solution[k - 1], m.solution[k])).toBe(true);
          expect(sameSpot(m.start, m.goal)).toBe(false);
          if (m.key) {
            expect(tier === 7 || tier === 9).toBe(true);
            expect(m.solution.some((c) => sameSpot(c, m.key!))).toBe(true);
            expect(way(m, m.start, m.goal).some((c) => sameSpot(c, m.key!))).toBe(false);
          }
          expect(stepsAllowed(m.solution.length - 1)).toBeGreaterThan(m.solution.length + 3);
        }
      }
    }
  });

  it('grow with the steps', () => {
    const rnd = seeded(16);
    const size = (tier: number) => {
      const m = mazeFor(tier, rnd, false);
      return m.w * m.h;
    };
    for (let tier = 2; tier <= 9; tier++) expect(size(tier)).toBeGreaterThanOrEqual(size(tier - 1));
    expect(size(1)).toBeLessThanOrEqual(6);
  });
});

describe('brain teasers', () => {
  const rowsAndColumns = (g: number[][]) => {
    const n = g.length;
    for (let i = 0; i < n; i++) {
      expect(new Set(g[i]).size).toBe(n);
      expect(new Set(g.map((row) => row[i])).size).toBe(n);
    }
  };

  it('squares hold everything once in every row and column (and block)', () => {
    const rnd = seeded(17);
    for (let i = 0; i < MANY; i++) {
      rowsAndColumns(latin(3, rnd));
      const s = sudoku4(rnd);
      rowsAndColumns(s);
      for (const [r, c] of [[0, 0], [0, 2], [2, 0], [2, 2]]) expect(new Set([s[r][c], s[r][c + 1], s[r + 1][c], s[r + 1][c + 1]]).size).toBe(4);
    }
  });

  it('puzzles can be finished in one way only, and the answer is the one that fits', () => {
    const rnd = seeded(18);
    const cases: Array<[() => number[][], number, boolean, boolean]> = [
      [() => latin(3, rnd), 1, false, true], [() => latin(3, rnd), 3, false, true],
      [() => sudoku4(rnd), 5, true, true], [() => sudoku4(rnd), 7, true, true], [() => sudoku4(rnd), 8, true, false], [() => sudoku4(rnd), 10, true, false],
    ];
    for (const [make, blanks, blocks, direct] of cases) {
      let thinking = 0;
      for (let i = 0; i < 120; i++) {
        const full = make();
        const p = gridPuzzle(full, blanks, blocks, direct, rnd);
        const [r, c] = p.ask;
        expect(p.cells[r][c]).toBeNull();
        expect(p.answer).toBe(full[r][c]);
        expect(solutions(p.cells.map((row) => [...row]), blocks)).toBe(1);
        const empty = p.cells.flat().filter((v) => v === null).length;
        expect(empty).toBeGreaterThanOrEqual(1);
        expect(empty).toBeLessThanOrEqual(blanks);
        const can = candidates(p.cells, r, c, blocks);
        expect(can).toContain(p.answer);
        if (direct) expect(can).toEqual([p.answer]);
        else if (can.length > 1) thinking++;
        // what is given agrees with the finished square
        p.cells.forEach((row, y) => row.forEach((v, x) => {
          if (v !== null) expect(v).toBe(full[y][x]);
        }));
      }
      if (!direct && blanks >= 10) expect(thinking).toBeGreaterThan(30);
    }
  });

  it('scales tell which one is the heaviest and the lightest', () => {
    const rnd = seeded(19);
    for (const count of [3, 4]) {
      for (let i = 0; i < MANY; i++) {
        const s = scales(count, rnd);
        expect(s.shown).toHaveLength(count - 1);
        const heavier = new Set(s.shown.map(([a]) => a));
        const lighter = new Set(s.shown.map(([, b]) => b));
        // the heaviest is never the lighter one on a scale, and the other way round
        if (s.heaviest) expect(lighter.has(s.answer)).toBe(false);
        else expect(heavier.has(s.answer)).toBe(false);
        const only = [...Array(count).keys()].filter((k) => (s.heaviest ? !lighter.has(k) : !heavier.has(k)));
        expect(only).toEqual([s.answer]);
      }
    }
  });
});

describe('the robot', () => {
  it('gets a puzzle that can be done, with the shortest program as the answer', () => {
    const rnd = seeded(20);
    for (let tier = 1; tier <= 8; tier++) {
      for (let i = 0; i < 60; i++) {
        const p = robotPuzzle(tier, rnd);
        const r = run(p, p.solution);
        expect(r.result, `step ${tier}`).toBe('star');
        expect(p.solution.length).toBeLessThanOrEqual(p.slots);
        expect(p.turns).toBe(tier >= 5);
        expect(p.repeats).toBe(tier >= 7);
        expect(p.key !== null).toBe(tier === 8);
        const ops = p.solution.flatMap((c) => Array<Op>(c.n).fill(c.op));
        expect(shortest(p)).toHaveLength(ops.length);
        expect(ops.length).toBeGreaterThanOrEqual(2);
        for (const c of p.solution) {
          expect(c.n).toBeGreaterThanOrEqual(1);
          expect(c.n).toBeLessThanOrEqual(p.repeats ? 4 : 1);
          expect(p.turns ? ['F', 'TL', 'TR'] : ['U', 'R', 'D', 'L']).toContain(c.op);
        }
        // nothing lies on top of anything else
        const spots = [p.start, p.goal, ...(p.key ? [p.key] : []), ...p.rocks].map((s) => `${s.x},${s.y}`);
        expect(allDifferent(spots)).toBe(true);
        if (p.key) expect(r.states.some((s) => s.x === p.key!.x && s.y === p.key!.y)).toBe(true);
      }
    }
  });

  it('walks, bumps and stops', () => {
    const p = { w: 3, h: 1, rocks: [{ x: 2, y: 0 }], start: { x: 0, y: 0 }, dir: 1, goal: { x: 1, y: 0 }, key: null, turns: false, repeats: false, slots: 4, solution: [] };
    expect(run(p, [{ op: 'R', n: 1 }]).result).toBe('star');
    expect(run(p, [{ op: 'L', n: 1 }]).result).toBe('stuck');
    expect(run(p, [{ op: 'U', n: 1 }]).result).toBe('stuck');
    expect(run(p, []).result).toBe('short');
    const far = { ...p, goal: { x: 0, y: 0 }, start: { x: 1, y: 0 } };
    expect(run(far, [{ op: 'R', n: 1 }]).result).toBe('stuck');
    const turning = { ...p, turns: true, dir: 0 };
    expect(run(turning, [{ op: 'TR', n: 1 }, { op: 'F', n: 1 }]).result).toBe('star');
    expect(run(turning, [{ op: 'F', n: 1 }]).result).toBe('stuck');
    expect(run(turning, [{ op: 'TR', n: 1 }]).result).toBe('short');
    const withKey = { ...p, w: 4, rocks: [], goal: { x: 1, y: 0 }, key: { x: 3, y: 0 } };
    expect(run(withKey, [{ op: 'R', n: 1 }]).result).toBe('short');
    expect(run(withKey, [{ op: 'R', n: 3 }, { op: 'L', n: 2 }]).result).toBe('star');
  });

  it('squeezes the same arrows into one, four at most', () => {
    expect(squeeze(['F', 'F', 'F', 'TL', 'F'])).toEqual([{ op: 'F', n: 3 }, { op: 'TL', n: 1 }, { op: 'F', n: 1 }]);
    expect(squeeze(['F', 'F', 'F', 'F', 'F', 'F'])).toEqual([{ op: 'F', n: 4 }, { op: 'F', n: 2 }]);
  });
});

describe('what the thinking games say', () => {
  const quizzes: Array<[QuizSpec, TierBands]> = [
    [findQuiz, FIND_BANDS], [oddQuiz, ODD_BANDS], [sortQuiz, SORT_BANDS], [memoryQuiz, MEMORY_BANDS],
    [shapesQuiz, SHAPE_BANDS], [mazeQuiz, MAZE_BANDS], [logicQuiz, LOGIC_BANDS], [robotQuiz, ROBOT_BANDS],
  ];

  it('is all in the voice list, in both languages, at every step', () => {
    const rnd = seeded(21);
    for (const lang of LANGS) {
      setLang(lang);
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      for (const [quiz, bands] of quizzes) {
        const top = Math.max(...TIER_KEYS.map((a) => bands[a][1]));
        for (let tier = 1; tier <= top; tier++) {
          for (let i = 0; i < 60; i++) {
            const q = quiz.make(tier, rnd, { age: tier > 6 ? '4-5' : '2-3', challenge: 'normal' });
            const clips = [...q.say, ...(q.sayEach ?? []), ...(q.explain ?? [])];
            if (q.answer.kind === 'choice') {
              expect(q.answer.correct, `${quiz.game} step ${tier}`).toBeGreaterThanOrEqual(0);
              expect(q.answer.correct).toBeLessThan(q.answer.options.length);
              expect(q.answer.options.length).toBeGreaterThanOrEqual(3);
              expect(q.answer.options.length).toBeLessThanOrEqual(5);
              for (const o of q.answer.options) if (o.say) clips.push(o.say);
            } else if (q.answer.kind === 'number') {
              expect(q.answer.value).toBeGreaterThanOrEqual(1);
              expect(q.answer.value).toBeLessThanOrEqual(99);
            } else expect(q.answer.key).toMatch(/^(sort|pairs|gone|maze|robot):/);
            expect(q.say.length).toBeGreaterThan(0);
            for (const clip of clips) expect(keys.has(clip), `${quiz.game} step ${tier} (${lang}): "${clip}"`).toBe(true);
          }
        }
      }
      // the baskets and the things that are sorted say their names when tapped
      for (let tier = 1; tier <= 9; tier++) {
        for (let i = 0; i < 40; i++) for (const b of sortBoard(tier, rnd).baskets) for (const clip of b.name) expect(keys.has(clip), `basket: "${clip}"`).toBe(true);
      }
    }
    setLang('af');
  });

  it('has steps for every age level, the youngest starting lowest', () => {
    for (const [quiz, bands] of quizzes) {
      for (const age of TIER_KEYS) expect(bands[age][0], quiz.game).toBeLessThanOrEqual(bands[age][1]);
      expect(bands['3-5'][0]).toBeLessThanOrEqual(bands['6-8'][0]);
      expect(bands['6-8'][0]).toBeLessThanOrEqual(bands['9-11'][0]);
      expect(bands['3-5'][1]).toBeLessThanOrEqual(bands['9-11'][1]);
    }
  });

  it('keeps long games short: a few boards in a round', () => {
    for (const quiz of [sortQuiz, memoryQuiz, mazeQuiz, robotQuiz]) {
      for (const age of GRADE_BANDS) {
        const n = quiz.length!({ age, challenge: 'normal' });
        expect(n).toBeGreaterThanOrEqual(3);
        expect(n).toBeLessThanOrEqual(5);
      }
    }
  });
});
