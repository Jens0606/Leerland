// The games index keeps its own copy of two zoo-quiz constants so that the zoo code can be loaded lazily; they must match.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { ZOO_QUIZ_BANDS, ZOO_QUIZ_GAME } from '../src/zoo/quiz';

describe('lazy zoo quiz registration', () => {
  it('uses the same id and bands as src/zoo/quiz.ts', () => {
    const src = readFileSync('src/games/index.ts', 'utf8');
    expect(src).toContain(`const ZOO_QUIZ_GAME = '${ZOO_QUIZ_GAME}';`);
    const m = /const ZOO_QUIZ_BANDS: TierBands = (\{[^}]*\});/.exec(src)!;
    expect(JSON.parse(m[1].replace(/'/g, '"'))).toEqual(ZOO_QUIZ_BANDS);
  });
});
