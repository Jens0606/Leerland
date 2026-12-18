import { describe, expect, it } from 'vitest';
import { match } from './chess-bot-helpers';

describe('the bots: each level beats the one below it (levels 6 and 7)', () => {
  it.each([[6, 5], [7, 6]])('level %i beats level %i', (hi, lo) => {
    expect(match(hi, lo, [1, 2]), `${hi} v ${lo}`).toBeGreaterThan(0);
  }, 300000);
});
