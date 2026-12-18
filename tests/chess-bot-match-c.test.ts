import { describe, expect, it } from 'vitest';
import { match } from './chess-bot-helpers';

describe('the bots: each level beats the one below it (level 8)', () => {
  it('level 8 beats level 7', () => {
    expect(match(8, 7, [1, 2]), '8 v 7').toBeGreaterThan(0);
  }, 300000);
});
