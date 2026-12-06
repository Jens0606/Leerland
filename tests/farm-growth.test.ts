import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import { CROPS } from '../src/farm/catalogue';
import { growMinutes, growing, harvest, newFarm, plant, thirst, timing, water, type Farm } from '../src/farm/logic';

describe('plants grow on a timer', () => {
  let farm: Farm;
  let id: number;
  beforeEach(() => {
    timing.scale = 1;
    farm = newFarm(1);
    farm.water = 50;
    farm.xp = 10 ** 6;
    id = farm.items.find((i) => i.kind === 'field')!.id;
  });
  afterEach(() => {
    timing.scale = 0;
  });

  it('a plant that was watered cannot be watered or picked until it has grown', () => {
    expect(plant(farm, id, 'carrot')).toBe(true);
    const t0 = 1_000_000;
    expect(water(farm, id, t0)).toBe('ok');
    const item = farm.items.find((i) => i.id === id)!;
    expect(growing(item, t0 + 1000)).toBeGreaterThan(0);
    expect(water(farm, id, t0 + 1000)).toBe('wait');
    // after the time it can be watered again; after the last water and the time it is ripe
    let now = t0;
    while (thirst(item) > 0) {
      now += growing(item, now) + 1;
      expect(water(farm, id, now)).toBe('ok');
    }
    expect(harvest(farm, id, now + 1000)).toBeNull();
    now += growing(item, now) + 1;
    expect(harvest(farm, id, now)).not.toBeNull();
  });

  it('plants that unlock higher up take longer', () => {
    const levels = [...new Set(CROPS.map((c) => c.level))].sort((a, b) => a - b);
    for (let i = 1; i < levels.length; i++) expect(growMinutes(levels[i])).toBeGreaterThan(growMinutes(levels[i - 1]));
  });

  it('the timer runs on the clock, not on the screen: it is a time kept with the plant', () => {
    plant(farm, id, 'corn');
    water(farm, id, 5_000);
    const item = farm.items.find((i) => i.id === id)!;
    expect(item.until).toBeGreaterThan(5_000);
    // opened again an hour later: it has grown
    expect(growing(item, 5_000 + 3_600_000)).toBe(0);
  });
});
