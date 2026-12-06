import { describe, expect, it } from 'vitest';
import { WORKER_PACE, upgradePrice, workerCap } from '../src/farm/catalogue';
import { canUpgrade, hire, newFarm, paceOf, upgrade } from '../src/farm/logic';

describe('worker levels', () => {
  it('a new worker is the slowest; each level is quicker and costs more', () => {
    const farm = newFarm(1);
    farm.xp = 10 ** 6;
    const w = hire(farm, 'lumberjack');
    expect(paceOf(w)).toBe(WORKER_PACE[0]);
    for (let i = 1; i < WORKER_PACE.length; i++) expect(WORKER_PACE[i]).toBeGreaterThan(WORKER_PACE[i - 1]);
    for (let l = 1; l < 5; l++) expect(upgradePrice(l + 1)).toBeGreaterThan(upgradePrice(l));
  });

  it('a worker is raised when there are points and the farm has grown enough, up to the top', () => {
    const farm = newFarm(1);
    farm.xp = 10 ** 6;
    const w = hire(farm, 'miner');
    expect(canUpgrade(farm, w, 0)).toBe('stars');
    expect(canUpgrade(farm, w, 1000)).toBe('ok');
    expect(upgrade(farm, w.id)?.lvl).toBe(2);
    while (canUpgrade(farm, w, 1e9) === 'ok') upgrade(farm, w.id);
    expect(w.lvl).toBe(5);
    expect(canUpgrade(farm, w, 1e9)).toBe('top');
    expect(upgrade(farm, w.id)).toBeNull();
  });

  it('a young farm cannot raise workers far', () => {
    expect(workerCap(1)).toBe(1);
    expect(workerCap(6)).toBe(2);
    expect(workerCap(24)).toBe(5);
    expect(workerCap(40)).toBe(5);
  });
});
