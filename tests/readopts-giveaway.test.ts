import { describe, expect, it } from 'vitest';
import { givesAway } from '../src/ui/readopts';

const o = (...x: string[]) => x.map((c) => [c]);

describe('reading the options never tells the answer', () => {
  it('knows a question that names its answer', () => {
    expect(givesAway(['Tap the', 'boat'], o('car', 'boat', 'train'), 1)).toBe(true);
    expect(givesAway(['Tik op die', 'boot'], o('kar', 'boot'), 1)).toBe(true);
    expect(givesAway(['Listen closely. Which one is', '@en:pineapple'], o('@en:pineapple', '@en:bread'), 0)).toBe(true);
    // the wrong option is part of the name of the right one
    expect(givesAway(['Tap the', 'alarm clock'], o('clock', 'alarm clock'), 1)).toBe(true);
  });
  it('leaves other questions alone', () => {
    expect(givesAway(['What is this?'], o('boat', 'car'), 0)).toBe(false);
    expect(givesAway(['Which one lives in the sea?'], o('horse', 'crab'), 1)).toBe(false);
    expect(givesAway(['Is a bat a bird or a mammal?'], o('a bird', 'a mammal'), 1)).toBe(false);
    expect(givesAway(['1', 'times', '5'], o('4', '5'), 1)).toBe(false);
    expect(givesAway(['Which picture shows the ball?'], [[], []], 1)).toBe(false);
    // only whole words count
    expect(givesAway(['What is in the boathouse?'], o('boat', 'car'), 0)).toBe(false);
  });
});
