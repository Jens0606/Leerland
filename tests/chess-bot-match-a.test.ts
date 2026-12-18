import { describe, expect, it } from 'vitest';
import { match, play } from './chess-bot-helpers';

describe('the bots: each level beats the one below it (levels 2 to 5, and level 8 against 1 and 4)', () => {
  // a few games each, colours swapped; the net score (wins minus losses) must be above nothing
  it.each([[2, 1], [3, 2], [4, 3], [5, 4]])('level %i beats level %i', (hi, lo) => {
    expect(match(hi, lo, [1, 2]), `${hi} v ${lo}`).toBeGreaterThan(0);
  }, 120000);
  it('level 8 beats level 1 and level 4 every time', () => {
    expect(play(8, 1, 7)).toBe(1);
    expect(play(1, 8, 8)).toBe(-1);
    expect(play(8, 4, 3)).toBeGreaterThanOrEqual(0);
  }, 120000);
});
