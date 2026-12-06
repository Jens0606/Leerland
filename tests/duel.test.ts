import { describe, expect, it } from 'vitest';
import { EXTRA_PICS, WORD_BY_ID } from '../src/content/words';
import {
  COUNT_PICS, DUEL_GAMES, DUEL_STARS_A_DAY, EYES_WIN, PAIRS_FOR, TUG_SECONDS, TUG_WIN, boardFull, drop, duelStars, eyesBoard, eyesSize, fourRules,
  newBoard, pairsDeck, triesATurn, tugTask, winningLine, youngest, younger,
} from '../src/games/duel/logic';
import { GAMES, ISLANDS } from '../src/games/registry';
import { registerGames } from '../src/games';
import { report } from '../src/progress';
import type { RoundRecord } from '../src/db';
import { LANGS, SAY } from '../src/i18n';
import { AGE_BANDS, CHALLENGES, type AgeBand, type Challenge } from '../src/levels';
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
const levels: Array<{ age: AgeBand; challenge: Challenge }> = AGE_BANDS.flatMap((age) => CHALLENGES.map((challenge) => ({ age, challenge })));

describe('tug of war', () => {
  it('every sum has its answer among three different numbers, none below zero', () => {
    const rnd = seeded(1);
    for (const level of levels) {
      for (let i = 0; i < 400; i++) {
        const t = tugTask(level, rnd);
        expect(t.options).toHaveLength(3);
        expect(new Set(t.options).size).toBe(3);
        expect(t.options).toContain(t.answer);
        expect(t.options.every((n) => Number.isInteger(n) && n >= 0)).toBe(true);
      }
    }
  });

  it('the youngest count things, the others have a sum that is right', () => {
    const rnd = seeded(2);
    for (const level of levels) {
      for (let i = 0; i < 300; i++) {
        const t = tugTask(level, rnd);
        if (level.age === '3-5') {
          expect(t.text).toBe('');
          expect(t.count!.n).toBe(t.answer);
          expect(COUNT_PICS).toContain(t.count!.pic);
          expect(t.answer).toBeGreaterThanOrEqual(1);
          expect(t.answer).toBeLessThanOrEqual(level.challenge === 'gentle' ? 5 : level.challenge === 'normal' ? 8 : 10);
        } else {
          const m = /^(\d+) ([+−×÷]) (\d+)$/.exec(t.text);
          expect(m, t.text).not.toBeNull();
          const [a, b] = [Number(m![1]), Number(m![3])];
          const sum = m![2] === '+' ? a + b : m![2] === '−' ? a - b : m![2] === '×' ? a * b : a / b;
          expect(sum, t.text).toBe(t.answer);
        }
      }
    }
  });

  it('the pictures to count are in the picture set', () => {
    for (const id of COUNT_PICS) expect(WORD_BY_ID.has(id), id).toBe(true);
  });

  it('the oldest get harder sums when the challenge is higher', () => {
    const rnd = seeded(3);
    const biggest = (challenge: Challenge) => Math.max(...Array.from({ length: 500 }, () => tugTask({ age: '9-11', challenge }, rnd).answer));
    expect(biggest('hard')).toBeGreaterThan(biggest('gentle'));
  });

  it('a match is not endless', () => {
    expect(TUG_WIN).toBeGreaterThanOrEqual(4);
    expect(TUG_SECONDS).toBeLessThanOrEqual(180);
  });
});

describe('quick eyes', () => {
  it('the word to find is on the board once, and the board has the size of the level', () => {
    const rnd = seeded(4);
    for (const level of levels) {
      for (let i = 0; i < 200; i++) {
        const b = eyesBoard(level, rnd);
        expect(b.cells).toHaveLength(eyesSize(level));
        expect(new Set(b.cells).size).toBe(b.cells.length);
        expect(b.cells.filter((c) => c === b.target)).toHaveLength(1);
        expect(b.cells.every((c) => WORD_BY_ID.has(c))).toBe(true);
      }
    }
  });

  it('how the target is shown follows the age: a picture, a word, the word of the other language', () => {
    const rnd = seeded(5);
    expect(eyesBoard({ age: '3-5', challenge: 'normal' }, rnd).show).toBe('pic');
    expect(eyesBoard({ age: '6-8', challenge: 'normal' }, rnd).show).toBe('word');
    expect(eyesBoard({ age: '9-11', challenge: 'normal' }, rnd).show).toBe('other');
  });

  it('the same word does not come twice in a row', () => {
    const rnd = seeded(6);
    let last: string | undefined;
    for (let i = 0; i < 300; i++) {
      const b = eyesBoard({ age: '3-5', challenge: 'gentle' }, rnd, last);
      expect(b.target).not.toBe(last);
      last = b.target;
    }
  });

  it('the words of a board can be told apart by their written word in both languages', () => {
    const rnd = seeded(7);
    for (let i = 0; i < 300; i++) {
      const b = eyesBoard({ age: '9-11', challenge: 'hard' }, rnd);
      for (const lang of LANGS) expect(new Set(b.cells.map((c) => WORD_BY_ID.get(c)![lang])).size).toBe(b.cells.length);
    }
  });

  it('the race is long enough to be a race', () => {
    expect(EYES_WIN).toBeGreaterThanOrEqual(5);
  });
});

describe('memory for two', () => {
  it('a deck has every picture twice, as many pairs as the youngest of the two can follow', () => {
    const rnd = seeded(8);
    for (const age of AGE_BANDS) {
      const d = pairsDeck(age, rnd);
      expect(d).toHaveLength(PAIRS_FOR[age] * 2);
      const counts = new Map<string, number>();
      for (const id of d) counts.set(id, (counts.get(id) ?? 0) + 1);
      expect([...counts.values()].every((n) => n === 2)).toBe(true);
    }
    expect(PAIRS_FOR['3-5']).toBeLessThan(PAIRS_FOR['9-11']);
  });

  it('the younger child of two gets a second try, nobody else', () => {
    expect(triesATurn('3-5', '9-11')).toBe(2);
    expect(triesATurn('6-8', '9-11')).toBe(2);
    expect(triesATurn('9-11', '3-5')).toBe(1);
    expect(triesATurn('6-8', '6-8')).toBe(1);
    expect(triesATurn('3-5', '3-5')).toBe(1);
  });

  it('who is the younger', () => {
    expect(younger('3-5', '6-8')).toBe(true);
    expect(younger('9-11', '6-8')).toBe(false);
    expect(youngest('9-11', '6-8')).toBe('6-8');
    expect(youngest('3-5', '9-11')).toBe('3-5');
  });
});

describe('four in a row', () => {
  it('the youngest need three, the others four, two of the youngest play a small board', () => {
    expect(fourRules('3-5', '3-5')).toEqual({ cols: 5, rows: 4, need: [3, 3] });
    expect(fourRules('6-8', '3-5').need).toEqual([4, 3]);
    expect(fourRules('3-5', '9-11').need).toEqual([3, 4]);
    expect(fourRules('9-11', '6-8')).toEqual({ cols: 7, rows: 6, need: [4, 4] });
  });

  it('discs fall to the bottom, and a full column is refused', () => {
    const rules = fourRules('6-8', '6-8');
    const board = newBoard(rules);
    for (let i = 0; i < rules.rows; i++) expect(drop(board, rules, 2, i % 2)).toBe(i);
    expect(drop(board, rules, 2, 0)).toBe(-1);
    expect(drop(board, rules, -1, 0)).toBe(-1);
    expect(drop(board, rules, 7, 0)).toBe(-1);
    expect(board[2]).toHaveLength(6);
  });

  it('a line is found across, down and in both diagonals; three are enough for the youngest only', () => {
    const rules = fourRules('6-8', '3-5');
    const play = (moves: Array<[number, number]>) => {
      const board = newBoard(rules);
      for (const [col, who] of moves) drop(board, rules, col, who);
      return board;
    };
    expect(winningLine(play([[0, 0], [1, 0], [2, 0], [3, 0]]), rules, 0)).toHaveLength(4);
    expect(winningLine(play([[0, 0], [0, 0], [0, 0], [0, 0]]), rules, 0)).toHaveLength(4);
    expect(winningLine(play([[0, 0], [0, 0], [0, 0]]), rules, 0)).toBeNull();
    expect(winningLine(play([[0, 1], [0, 1], [0, 1]]), rules, 1)).toHaveLength(3);
    expect(winningLine(play([[0, 0], [1, 1], [1, 0], [2, 1], [2, 1], [2, 0], [3, 1], [3, 1], [3, 1], [3, 0]]), rules, 0)).toHaveLength(4);
    expect(winningLine(play([[3, 0], [2, 1], [2, 0], [1, 1], [1, 1], [1, 0], [0, 1], [0, 1], [0, 1], [0, 0]]), rules, 0)).toHaveLength(4);
    expect(winningLine(newBoard(rules), rules, 0)).toBeNull();
    expect(winningLine(play([[0, 0], [1, 0], [3, 0]]), rules, 0)).toBeNull();
  });

  it('a line does not run around the edge of the board', () => {
    const rules = fourRules('6-8', '6-8');
    const board = newBoard(rules);
    for (const c of [5, 6, 0, 1]) drop(board, rules, c, 0);
    expect(winningLine(board, rules, 0)).toBeNull();
  });

  it('a full board is a draw', () => {
    const rules = fourRules('3-5', '3-5');
    const board = newBoard(rules);
    expect(boardFull(board, rules)).toBe(false);
    for (let c = 0; c < rules.cols; c++) for (let r = 0; r < rules.rows; r++) drop(board, rules, c, 0);
    expect(boardFull(board, rules)).toBe(true);
  });
});

describe('the stars of a match', () => {
  it('two for the winner and for a draw, one for the other; none after five matches a day', () => {
    expect(duelStars('win', 0)).toBe(2);
    expect(duelStars('draw', 3)).toBe(2);
    expect(duelStars('lose', 0)).toBe(1);
    expect(duelStars('win', DUEL_STARS_A_DAY - 1)).toBe(2);
    expect(duelStars('win', DUEL_STARS_A_DAY)).toBe(0);
    expect(duelStars('lose', DUEL_STARS_A_DAY + 4)).toBe(0);
  });

  it('losing is never worth nothing before the daily limit, and winning is never worth less than losing', () => {
    for (let n = 0; n < DUEL_STARS_A_DAY; n++) {
      expect(duelStars('lose', n)).toBeGreaterThanOrEqual(1);
      expect(duelStars('win', n)).toBeGreaterThanOrEqual(duelStars('lose', n));
    }
  });
});

describe('the island for two', () => {
  registerGames();
  const mine = GAMES.filter((g) => g.island === 'together');

  it('has the four games, for every age, each with a picture', () => {
    expect(mine.map((g) => g.id)).toEqual([...DUEL_GAMES]);
    for (const g of mine) {
      expect(g.ages).toEqual(['3-5', '6-8', '9-11']);
      expect(g.fun).toBe(true);
      expect([...WORD_BY_ID.values()].map((w) => w.pic).concat([...EXTRA_PICS])).toContain(g.pic);
    }
    expect(ISLANDS.map((i) => i.id)).toContain('together');
  });

  it('every picture it shows is in the set that is copied into the app', () => {
    for (const name of ['handshake', 'knot', 'eyes', 'joker', 'chequered-flag', 'triangular-flag', 'trophy']) expect(EXTRA_PICS as readonly string[], name).toContain(name);
  });

  it('what is said is in both languages, and the voice has it', () => {
    const keys = ['islandTogether', 'gameTug', 'gameEyes', 'gamePairs2', 'gameFour', 'duelWho', 'tugRule', 'eyesRule', 'pairsRule', 'fourRule', 'fourRuleSmall', 'fourRuleThree', 'duelWon', 'duelDraw', 'duelWell', 'duelNoStars'] as const;
    for (const lang of LANGS) {
      const phrases = new Set(phrasesFor(lang).map((p) => p.key));
      for (const key of keys) {
        expect(SAY[key][lang].length, key).toBeGreaterThan(3);
        expect(phrases.has(SAY[key][lang]), `${lang} ${key}`).toBe(true);
      }
    }
  });
});

describe('the parents see games for two as fun, not as marks', () => {
  const round = (game: string, at: number, firstTry: number, total: number): RoundRecord => ({
    profileId: 'p', game, item: 'match', age: '6-8', challenge: 'normal', lang: 'af', tier: 1, total, firstTry, stars: 1, duration: 60000, at,
  });

  it('is "played together" and never "needs practice", however many matches were lost', () => {
    const rounds = [1, 2, 3, 4, 5, 6].map((i) => round('tug', i * 1000, 0, 0));
    const r = report(rounds, [], [{ id: 'tug', island: 'together', picker: true, fun: true }]);
    expect(r.islands[0].games[0].mood).toBe('fun');
    expect(r.islands[0].games[0].accuracy).toBeNull();
    expect(r.practise).toEqual([]);
    expect(r.strong).toEqual([]);
    expect(r.rounds).toBe(6);
    expect(r.stars).toBe(6);
  });

  it('other games are judged as before', () => {
    const rounds = [1, 2, 3].map((i) => round('count', i * 1000, 0, 5));
    const r = report(rounds, [], [{ id: 'count', island: 'numbers' }]);
    expect(r.islands[0].games[0].mood).toBe('practice');
  });
});
