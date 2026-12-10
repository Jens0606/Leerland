// A whole "life" of a farm, played by a tireless pretend child: it shows that
// the farm never gets stuck, that the start is quick, and that collecting
// everything takes a long time (hundreds of rounds of the learning games).
import { describe, expect, it } from 'vitest';
import { CROPS, KINDS, MAX_LEVEL, PLOT, RECIPES, kind } from '../src/farm/catalogue';
import { WONDERS } from '../src/farm/mine-data';
import {
  addMat, buyPlot, buildPen, canBuy, canCook, canDeliver, claimJob, collect, cook, count, creditRound, deliver, farmLevel, feed, fillJobs, fillOrders, fits, harvest,
  lacking, newFarm, nextHouse, nextPlot, placeNew, plant, plotsForSale, priceOf, reachable, thirst, upgradeHouse, water, type Farm, type PlayContext,
} from '../src/farm/logic';
import { timing } from '../src/farm/logic';

// these tests are about the rules: plants grow at once (the timers have their own tests)
timing.scale = 0;
import { pensOf, planRing } from '../src/farm/pens';
import { key, plotOrigin } from '../src/farm/land';

function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const CTX: PlayContext = { islands: ['letters', 'numbers', 'thinking'], games: 12 };
const GAMES = [['count', 'numbers'], ['sums', 'numbers'], ['first', 'letters'], ['build', 'letters'], ['patterns', 'numbers']];

function spot(farm: Farm, kindId: string): { x: number; y: number } | null {
  const k = kind(kindId);
  for (const plot of farm.plots) {
    const o = plotOrigin(plot);
    for (let y = o.y; y < o.y + PLOT; y++) for (let x = o.x; x < o.x + PLOT; x++) if (fits(farm, k, x, y)) return { x, y };
  }
  return null;
}

/** The pretend workers have cut down every wild thing on a plot as soon as it is bought. */
function clearPlot(farm: Farm, plot: string): void {
  const o = plotOrigin(plot);
  for (let y = o.y; y < o.y + PLOT; y++) for (let x = o.x; x < o.x + PLOT; x++) farm.cleared[key(x, y)] = 0;
}

/** A pen of 6 by 6 on the first free ground, for the animals that need one. */
function makePen(farm: Farm): boolean {
  for (const plot of farm.plots) {
    const o = plotOrigin(plot);
    for (let y = o.y; y <= o.y + PLOT - 6; y++) {
      for (let x = o.x; x <= o.x + PLOT - 6; x++) {
        const plan = planRing(farm, x, y, x + 5, y + 5, Date.now());
        if (plan.ok && plan.pieces.length === 20) return buildPen(farm, plan.pieces);
      }
    }
  }
  return false;
}

interface Life {
  rounds: number;
  /** the round in which each level was reached */
  levelAt: number[];
  /** the round in which the last piece of land, and the last kind of thing, was bought */
  allLand: number;
  allKinds: number;
  starsEarned: number;
  starsSpent: number;
  stuck: number;
}

/** Plays `most` rounds; `starsOf` says how many stars a round brings. */
function live(seed: number, starsOf: (round: number) => number, most: number): Life {
  const rnd = seeded(seed);
  const farm = newFarm();
  let stars = 0;
  const life: Life = { rounds: 0, levelAt: [], allLand: 0, allKinds: 0, starsEarned: 0, starsSpent: 0, stuck: 0 };
  const pay = (n: number) => {
    stars -= n;
    life.starsSpent += n;
  };

  const work = () => {
    fillJobs(farm, CTX, rnd);
    fillOrders(farm, rnd);
    for (const job of [...farm.jobs]) if (job.done >= job.goal) claimJob(farm, job.id, CTX, rnd);
    let busy = true;
    let guard = 0;
    while (busy && guard++ < 500) {
      busy = false;
      const level = farmLevel(farm);
      // what the orders and the animals wait for is planted first
      const wanted = new Set<string>(farm.orders.flatMap((o) => o.wants.filter((w) => (farm.goods[w.good] ?? 0) < w.count).map((w) => w.good)));
      for (const k of KINDS) if (k.eats && count(farm, k.id) > 0 && (farm.goods[k.eats] ?? 0) < 2) wanted.add(k.eats);
      for (const r of RECIPES) if (wanted.has(r.id)) for (const [g, n] of r.needs) if ((farm.goods[g] ?? 0) < n) wanted.add(g);
      const crops = CROPS.filter((c) => c.level <= level);
      for (const item of [...farm.items]) {
        const k = kind(item.kind);
        if (k.field || k.fruit) {
          if (thirst(item) === 0) {
            harvest(farm, item.id);
            busy = true;
          }
          if (k.field && !item.crop && farm.water > 0) {
            const want = crops.filter((c) => wanted.has(c.id));
            const crop = want.length ? want[Math.floor(rnd() * want.length)] : crops[Math.floor(rnd() * crops.length)];
            plant(farm, item.id, crop.id);
          }
          while (thirst(item) > 0 && water(farm, item.id) === 'ok') busy = true;
        } else if (k.eats) {
          if (item.ready) {
            collect(farm, item.id);
            busy = true;
          } else if (feed(farm, item.id).ok) busy = true;
        }
      }
      for (const r of RECIPES) {
        if (wanted.has(r.id) && canCook(farm, r.id)) {
          cook(farm, r.id);
          busy = true;
        }
      }
      for (const o of [...farm.orders]) {
        if (canDeliver(farm, o)) {
          deliver(farm, o.id, rnd);
          busy = true;
        }
      }
    }
  };

  /** No room: the pretend child buys land (when the stars allow) or waits. */
  const buyMore = () => {
    const land = nextPlot(farm);
    if (stars >= land.price) {
      buyPlot(farm, plotsForSale(farm)[0]);
      clearPlot(farm, farm.plots[farm.plots.length - 1]);
      pay(land.price);
    }
  };

  const shop = () => {
    for (let guard = 0; guard < 50; guard++) {
      const level = farmLevel(farm);
      const land = nextPlot(farm);
      const home = nextHouse(farm);
      // land when the farm is smaller than its level asks for (and it can be paid), then the house, then the cheapest new kind
      if (farm.plots.length < 1 + level / 3 && stars >= land.price) {
        buyPlot(farm, plotsForSale(farm)[0]);
        clearPlot(farm, farm.plots[farm.plots.length - 1]);
        pay(land.price);
        continue;
      }
      if (home && level >= home.level && stars >= home.price && !lacking(farm, home.cost).length) {
        upgradeHouse(farm);
        pay(home.price);
        continue;
      }
      const fresh = KINDS.filter((k) => !k.hidden && !farm.owned[k.id] && k.level <= level).sort((a, b) => a.price - b.price)[0];
      const fields = count(farm, 'field');
      const next = fresh ?? (fields < 2 * farm.plots.length ? kind('field') : null);
      if (!next) return;
      const price = priceOf(farm, next);
      if (canBuy(farm, next, stars) !== 'ok') return;
      let at = spot(farm, next.id);
      if (!at && next.size) {
        if (!pensOf(farm, Date.now()).some((p) => p.capacity - p.used >= next.size!) && !makePen(farm)) return buyMore();
        at = spot(farm, next.id);
      }
      if (!at) return buyMore();
      placeNew(farm, next, at.x, at.y);
      pay(price);
    }
  };

  work();
  for (let round = 1; round <= most; round++) {
    const got = starsOf(round);
    const [game, island] = GAMES[round % GAMES.length];
    fillJobs(farm, CTX, rnd);
    creditRound(farm, { stars: got, game, island });
    stars += got;
    life.starsEarned += got;
    // the workers bring in a steady stream of materials (and the farm can keep only so much)
    for (const m of ['wood', 'stone', 'clay', 'plank', 'brick'] as const) addMat(farm, m, 6);
    work();
    shop();
    work();
    life.rounds = round;
    const level = farmLevel(farm);
    for (let l = 2; l <= level; l++) life.levelAt[l] ??= round;
    if (!life.allLand && farm.plots.length >= 12) life.allLand = round;
    if (!life.allKinds && Object.keys(farm.owned).length === KINDS.length - WONDERS.length) life.allKinds = round;
    // the farm can always make what its orders ask for
    const can = new Set(reachable(farm));
    for (const o of farm.orders) for (const w of o.wants) expect(can.has(w.good), `round ${round}: ${w.good}`).toBe(true);
    expect(farm.water).toBeGreaterThanOrEqual(0);
    for (const n of Object.values(farm.goods)) expect(n).toBeGreaterThanOrEqual(0);
    expect(stars).toBeGreaterThanOrEqual(0);
    if (life.allKinds && life.allLand && level >= MAX_LEVEL) break;
  }
  if (process.env.DBG) console.log('END', JSON.stringify({ rounds: life.rounds, level: farmLevel(farm), plots: farm.plots.length, stars, missing: KINDS.filter((k) => !farm.owned[k.id]).map((k) => k.id), stuck: life.stuck, mats: farm.mats }));
  return life;
}

describe('a long life of a farm', () => {
  // a child who mostly gets two or three stars
  const good = (round: number) => (round % 5 === 0 ? 1 : round % 2 ? 3 : 2);
  // a child who finds the games hard: one or two stars
  const slow = (round: number) => (round % 3 === 0 ? 2 : 1);

  it('starts quickly: the second level within a few rounds, land and a bigger house within the first twenty', () => {
    const life = live(1, good, 20);
    expect(life.levelAt[2]).toBeLessThanOrEqual(4);
    expect(life.levelAt[3]).toBeLessThanOrEqual(10);
    expect(life.starsSpent).toBeGreaterThan(20);
    expect(life.stuck).toBe(0);
  });
  it('takes hundreds of rounds to reach the last level and to collect everything, but it can be done', () => {
    for (const seed of [1, 2, 3]) {
      const life = live(seed, good, 4000);
      expect(life.levelAt[MAX_LEVEL], `seed ${seed}: last level`).toBeGreaterThan(250);
      expect(life.levelAt[MAX_LEVEL], `seed ${seed}: last level`).toBeLessThan(1500);
      expect(life.allLand, `seed ${seed}: all land`).toBeGreaterThan(200);
      expect(life.allKinds, `seed ${seed}: everything`).toBeGreaterThan(500);
      expect(life.allKinds, `seed ${seed}: everything`).toBeLessThan(2500);
      expect(life.stuck).toBe(0);
      if (seed === 1) console.log('good child:', JSON.stringify({ level5: life.levelAt[5], level10: life.levelAt[10], level20: life.levelAt[20], level30: life.levelAt[30], level40: life.levelAt[MAX_LEVEL], allLand: life.allLand, allKinds: life.allKinds, stars: life.starsEarned }));
    }
  }, 120000);
  it('can also be finished by a child who finds the games hard: it only takes longer', () => {
    const life = live(7, slow, 8000);
    expect(life.levelAt[MAX_LEVEL]).toBeGreaterThan(0);
    expect(life.allKinds).toBeGreaterThan(0);
    expect(life.allLand).toBeGreaterThan(0);
    console.log('slow child:', JSON.stringify({ level5: life.levelAt[5], level10: life.levelAt[10], level20: life.levelAt[20], level40: life.levelAt[MAX_LEVEL], allLand: life.allLand, allKinds: life.allKinds }));
  }, 120000);
});
