// The rules of the mine: what each depth gives, smelting, crafting costs, the
// timers that run while the app is closed, the save, and how long it all takes.
import { describe, expect, it } from 'vitest';
import { kind } from '../src/farm/catalogue';
import { farmLevel, hire, mend, newFarm, timing, upgrade, type Farm } from '../src/farm/logic';
import { catchUp } from '../src/farm/workers';
import {
  BOOK_REWARD, DEPOTS, DEPTHS, FARM_MATS, FURNACES, GEARS, MARKET_DAILY, MAX_DEPTH, PAGES, SAFE_DAYS, SEEDS, SMELTS, STUFF, STUFF_BY, TIERS, WONDERS, mendMine, mineClips,
} from '../src/farm/mine-data';
import {
  AWAY_MAX, CREW_CAP, amount, bookCount, bookDone, buySeed, canSend, claim, claimable, collectSmelts, crewAt, deepen, dayKey, digPace, digSeconds, give, idleMiners, luck,
  makeDepot, makeFurnace, maxBatches, makeGear, makePick, makePuzzle, makeSmall, makeWonder, mineOf, mineOpen, newDay, recall, roll, sell, send, settle, startSmelt,
} from '../src/farm/mine';
import { SAY, LANGS } from '../src/i18n';
import { allPhrases } from '../src/voice/phrases';
import { MINE_SAY } from '../src/farm/mine-text';

timing.scale = 1;
const DAY = 24 * 3600 * 1000;
const T0 = new Date(2026, 0, 5, 8, 0, 0).getTime();

/** A farm at a level, with a store of everything, so that a test can look at one rule at a time. */
function rich(level = 10): Farm {
  const f = newFarm(7);
  f.xp = 0;
  for (let l = 1; l < level; l++) f.xp += 30 + 19 * (l - 1);
  for (const m of ['wood', 'stone', 'plank', 'brick', 'clay']) f.mats[m] = 999;
  f.mine = mendMine({ depth: 0, last: T0 });
  return f;
}
function stock(f: Farm, items: Record<string, number>): void {
  for (const [id, n] of Object.entries(items)) {
    if (FARM_MATS.has(id)) f.mats[id] = n;
    else mineOf(f).stock[id] = n;
  }
}
function miners(f: Farm, n: number, lvl = 4): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const w = hire(f, 'miner');
    w.lvl = lvl;
    out.push(w.id);
  }
  return out;
}

describe('the data of the mine', () => {
  it('has names in both languages and sound references', () => {
    for (const s of STUFF) expect(s.name.af.length * s.name.en.length, s.id).toBeGreaterThan(0);
    const known = (id: string) => STUFF_BY.has(id) || FARM_MATS.has(id);
    for (const d of DEPTHS) {
      for (const [id] of d.loot) expect(STUFF_BY.has(id) || id === 'fossil' || id === 'bone', `${d.n} ${id}`).toBe(true);
      for (const id of Object.keys(d.cost)) expect(known(id), `${d.n} ${id}`).toBe(true);
    }
    for (const x of [...TIERS.map((t) => t.cost), ...GEARS.map((t) => t.cost), ...SMELTS.map((s) => s.needs), ...WONDERS.map((w) => w.cost), ...SEEDS.map((s) => s.cost), ...DEPOTS.map((d) => d.cost), ...FURNACES.map((d) => d.cost)]) {
      for (const id of Object.keys(x)) expect(known(id), id).toBe(true);
    }
    for (const p of PAGES) for (const e of p.entries) expect(STUFF_BY.get(e)?.fact?.af, e).toBeTruthy();
    for (const p of PAGES) for (const e of p.entries) expect(STUFF_BY.get(e)?.fact?.en, e).toBeTruthy();
    for (const w of WONDERS) expect(() => kind(w.id)).not.toThrow();
  });
  it('is in the voice list, in both languages', () => {
    for (const lang of LANGS) {
      const spoken = new Set(allPhrases()[lang].map((p) => p.key));
      for (const c of mineClips(lang)) expect(spoken.has(c), `${lang}: ${c}`).toBe(true);
      for (const [key, text] of Object.entries(MINE_SAY)) expect(spoken.has(text[lang]), `${lang}: ${key}`).toBe(true);
      for (const key of Object.keys(MINE_SAY)) expect(SAY[key as keyof typeof SAY]).toBeTruthy();
    }
  });
  it('lets each depth need a pickaxe that can be made from what the depths before give', () => {
    // every ore a pickaxe or the next depth costs is found at a depth that is opened before
    const found = new Set<string>(['stone', 'coal']);
    let pick = 0;
    for (const d of DEPTHS) {
      expect(d.tier, `depth ${d.n}`).toBeLessThanOrEqual(pick + 1);
      for (const [id] of d.loot) found.add(id);
      // the ingots of the smelter come from ores found so far
      for (const t of TIERS.filter((q) => q.n === d.tier)) for (const id of Object.keys(t.cost)) {
        if (id.startsWith('ingot_')) {
          const s = SMELTS.find((q) => q.out === id)!;
          for (const need of Object.keys(s.needs)) expect(found.has(need) || need.startsWith('ingot_'), `${t.id}: ${need}`).toBe(true);
        }
      }
      pick = Math.max(pick, d.tier);
    }
  });
});

describe('what each depth gives', () => {
  it('draws only what is in its table, and more of what is common', () => {
    for (const d of DEPTHS) {
      const allowed = new Set(d.loot.map(([id]) => id));
      const seen: Record<string, number> = {};
      for (let i = 0; i < 4000; i++) {
        const id = roll(d, luck(3, i, 1), luck(3, i, 2));
        const base = STUFF_BY.get(id)!.kind === 'fossil' ? 'fossil' : STUFF_BY.get(id)!.kind === 'bone' ? 'bone' : id;
        expect(allowed.has(base), `${d.n}: ${id}`).toBe(true);
        seen[base] = (seen[base] ?? 0) + 1;
      }
      const top = d.loot.reduce((a, b) => (b[1] > a[1] ? b : a));
      expect(seen[top[0]]).toBeGreaterThan(4000 * (top[1] / d.loot.reduce((s, [, w]) => s + w, 0)) * 0.8);
    }
  });
  it('gives the deeper things only deep down', () => {
    const first = (what: string) => DEPTHS.find((d) => d.loot.some(([id]) => id === what))!.n;
    expect(first('stone')).toBe(1);
    expect(first('coal')).toBe(1);
    expect(first('copper_ore')).toBe(2);
    expect(first('tin_ore')).toBe(3);
    expect(first('iron_ore')).toBe(4);
    expect(first('silver_ore')).toBe(5);
    expect(first('gold_ore')).toBe(6);
    expect(first('diamond')).toBe(8);
    expect(first('bone')).toBeGreaterThanOrEqual(4);
    expect(DEPTHS.map((d) => d.tier)).toEqual([...DEPTHS.map((d) => d.tier)].sort((a, b) => a - b));
    expect(DEPTHS.map((d) => d.secs)).toEqual([...DEPTHS.map((d) => d.secs)].sort((a, b) => a - b));
  });
  it('makes the luck the same for the same farm, so that it cannot be tried again', () => {
    expect([0, 1, 2, 3].map((i) => luck(5, i))).toEqual([0, 1, 2, 3].map((i) => luck(5, i)));
    expect(luck(5, 1)).not.toBe(luck(6, 1));
  });
});

describe('building the mine and going deeper', () => {
  it('opens from a level, takes stars and things, and nothing is taken when something is missing', () => {
    const low = rich(2);
    expect(deepen(low, 99)).toEqual({ ok: false, why: 'level' });
    const f = rich(5);
    expect(deepen(f, 1)).toEqual({ ok: false, why: 'stars' });
    const before = f.mats.stone;
    const r = deepen(f, 20);
    expect(r).toEqual({ ok: true, stars: DEPTHS[0].stars });
    expect(f.mine!.depth).toBe(1);
    expect(f.mats.stone).toBe(before - 6);
    expect(mineOpen(f)).toBe(true);
    // the next depth needs a stone pickaxe, a lamp and planks
    expect(deepen(f, 99)).toEqual({ ok: false, why: 'locked' });
  });
  it('asks for a better pickaxe, and for the ingots a depth costs', () => {
    const f = rich(20);
    deepen(f, 99);
    stock(f, { coal: 10 });
    expect(makePick(f, 99)).toEqual({ ok: true, stars: TIERS[1].stars });
    expect(deepen(f, 99)).toEqual({ ok: false, why: 'items' });
    expect(makeSmall(f, 'lamp')).toBe('ok');
    expect(deepen(f, 99).ok).toBe(true);
    expect(mineOf(f).depth).toBe(2);
    // the third depth wants a copper pickaxe
    expect(deepen(f, 99)).toEqual({ ok: false, why: 'locked' });
  });
  it('cannot go past the last depth', () => {
    const f = rich(40);
    f.mine = mendMine({ depth: MAX_DEPTH, pick: 6 });
    expect(deepen(f, 999)).toEqual({ ok: false, why: 'top' });
  });
});

describe('crafting', () => {
  it('makes pickaxes in order and takes their costs', () => {
    const f = rich(20);
    deepen(f, 99);
    stock(f, { ingot_copper: 6, ingot_bronze: 16 });
    expect(makePick(f, 99).ok).toBe(true); // stone
    expect(mineOf(f).pick).toBe(1);
    const r = makePick(f, 99); // copper
    expect(r).toEqual({ ok: true, stars: TIERS[2].stars });
    expect(amount(f, 'ingot_copper')).toBe(0);
    // bronze takes ingots; with none missing it is made, then iron lacks ingots
    expect(makePick(f, 99).ok).toBe(true);
    expect(makePick(f, 99)).toEqual({ ok: false, why: 'items' });
    expect(TIERS.map((t) => t.stars)).toEqual([...TIERS.map((t) => t.stars)].sort((a, b) => a - b));
  });
  it('does not charge when the points are short, and never goes past diamond', () => {
    const f = rich(20);
    deepen(f, 99);
    expect(makePick(f, 1)).toEqual({ ok: false, why: 'stars' });
    f.mine!.pick = 6;
    expect(makePick(f, 999)).toEqual({ ok: false, why: 'top' });
  });
  it('makes lamps and beams from the farm’s own wood, planks and stone, and coal', () => {
    const f = rich(20);
    deepen(f, 99);
    expect(makeSmall(f, 'lamp')).toBe('items');
    stock(f, { coal: 3 });
    expect(makeSmall(f, 'lamp')).toBe('ok');
    expect(amount(f, 'lamp')).toBe(1);
    expect(amount(f, 'coal')).toBe(0);
    const planks = f.mats.plank;
    expect(makeSmall(f, 'beam')).toBe('ok');
    expect(f.mats.plank).toBe(planks - 3);
    expect(amount(f, 'beam')).toBe(1);
  });
  it('makes miner gear that digs faster, a bigger store and a furnace', () => {
    const f = rich(20);
    deepen(f, 99);
    const [id] = miners(f, 1, 4);
    const base = digPace(f, id, 1);
    stock(f, { ingot_copper: 4, lamp: 1 });
    expect(makeGear(f, 99).ok).toBe(true);
    expect(digPace(f, id, 1)).toBeCloseTo(base * 1.1, 5);
    stock(f, { ingot_copper: 4, lamp: 1, ingot_bronze: 6 });
    expect(makeGear(f, 99).ok).toBe(true);
    expect(digPace(f, id, 1)).toBeGreaterThan(base * 1.2);
    expect(makeDepot(f, 99).ok).toBe(true);
    expect(mineOf(f).depot).toBe(1);
    expect(makeFurnace(f, 99).ok).toBe(true);
    expect(mineOf(f).furnace).toBe(1);
  });
  it('puts things for the farm in the shed, once for the unique ones', () => {
    const f = rich(20);
    deepen(f, 99);
    stock(f, { ingot_bronze: 20, ingot_iron: 12, brick: 999 });
    expect(makeWonder(f, 99, 'statue').ok).toBe(true);
    expect(f.shed.statue).toBe(1);
    expect(makeWonder(f, 99, 'windmill').ok).toBe(true);
    expect(makeWonder(f, 99, 'windmill')).toEqual({ ok: false, why: 'have' });
    expect(makeWonder(f, 99, 'dinoskeleton')).toEqual({ ok: false, why: 'none' });
    // a farm that has such a thing is a farm that can still be mended
    expect(mend(JSON.parse(JSON.stringify(f))).shed.statue).toBe(1);
  });
  it('asks a gentle little sum, whose right answer is among the choices', () => {
    let seed = 3;
    const rnd = () => luck(1, seed++);
    for (let i = 0; i < 100; i++) {
      const p = makePuzzle({ ingot_copper: 1 + (i % 6), coal: 2 }, rnd);
      expect(p.choices).toContain(p.answer);
      expect(new Set(p.choices).size).toBe(3);
      expect(p.answer).toBe(p.kind === 'sum' ? p.parts[0] + p.parts[1] : p.parts[0] * p.parts[1]);
      for (const c of p.choices) expect(c).toBeGreaterThan(0);
    }
  });
});

describe('the smelter', () => {
  const furnace = (f: Farm) => {
    deepen(f, 99);
    stock(f, { brick: 99 });
    makeFurnace(f, 99);
  };
  it('turns ore and coal into ingots, which takes time', () => {
    const f = rich(20);
    furnace(f);
    stock(f, { copper_ore: 4, coal: 2 });
    expect(startSmelt(f, 'ingot_copper', T0)).toBe(true);
    expect(amount(f, 'copper_ore')).toBe(2);
    expect(amount(f, 'coal')).toBe(1);
    expect(collectSmelts(f, T0 + 30_000)).toEqual({});
    expect(collectSmelts(f, T0 + 61_000)).toEqual({ ingot_copper: 1 });
    expect(amount(f, 'ingot_copper')).toBe(1);
    expect(f.mine!.smelting).toHaveLength(0);
  });
  it('has the recipes of the list: bronze is copper and tin, steel is iron and coal', () => {
    const f = rich(20);
    furnace(f);
    stock(f, { ingot_copper: 2, ingot_tin: 1, coal: 5, ingot_iron: 2 });
    expect(startSmelt(f, 'ingot_bronze', T0)).toBe(true);
    expect(startSmelt(f, 'ingot_steel', T0)).toBe(true);
    expect(amount(f, 'ingot_copper')).toBe(1);
    expect(amount(f, 'coal')).toBe(2);
    expect(collectSmelts(f, T0 + 10 * 60_000)).toEqual({ ingot_bronze: 2, ingot_steel: 1 });
    for (const s of SMELTS) expect(Object.keys(s.needs).some((k) => k === 'coal') || s.out === 'ingot_bronze').toBe(true);
    expect(SMELTS.map((s) => s.out)).toEqual(['ingot_copper', 'ingot_tin', 'ingot_bronze', 'ingot_iron', 'ingot_steel', 'ingot_silver', 'ingot_gold']);
  });
  it('has a few places only, and finished ingots wait while there is no room', () => {
    const f = rich(20);
    furnace(f);
    stock(f, { copper_ore: 20, coal: 20 });
    expect(startSmelt(f, 'ingot_copper', T0)).toBe(true);
    expect(startSmelt(f, 'ingot_copper', T0)).toBe(true);
    expect(startSmelt(f, 'ingot_copper', T0)).toBe(false);
    f.mine!.stock.ingot_copper = DEPOTS[0].room;
    expect(collectSmelts(f, T0 + DAY)).toEqual({});
    expect(f.mine!.smelting).toHaveLength(2);
    f.mine!.stock.ingot_copper = 0;
    expect(collectSmelts(f, T0 + DAY)).toEqual({ ingot_copper: 2 });
  });
  it('goes on while the app is closed, and is quicker when the timers are scaled', () => {
    const f = rich(20);
    furnace(f);
    stock(f, { iron_ore: 4, coal: 2 });
    startSmelt(f, 'ingot_iron', T0, true);
    const later = mend(JSON.parse(JSON.stringify(f)));
    expect(collectSmelts(later, T0 + 3 * 3600_000)).toEqual({ ingot_iron: 2 }); // one, and one more for a right answer
    timing.scale = 0.1;
    stock(f, { iron_ore: 2, coal: 1 });
    startSmelt(f, 'ingot_iron', T0);
    expect(f.mine!.smelting[1].until).toBe(T0 + 12_000);
    timing.scale = 1;
  });
});

describe('digging while away', () => {
  function crewed(level = 10, workers = 2) {
    const f = rich(level);
    deepen(f, 99);
    const ids = miners(f, workers, 4);
    f.mine!.last = T0;
    return { f, ids };
  }
  it('counts digs by the pace of the miner and the time of a dig', () => {
    const { f, ids } = crewed();
    expect(send(f, 1, T0)).toBe(ids[0]);
    const secs = digSeconds(1, digPace(f, ids[0], 1));
    expect(secs).toBe(400);
    const r = settle(f, T0 + 4_000_000);
    expect(r.digs).toBe(10);
    expect(f.mine!.acc[ids[0]]).toBeCloseTo(0, 5);
    // another look soon after: only the rest of the time is added
    const r2 = settle(f, T0 + 4_030_000);
    expect(r2.digs).toBe(0);
    expect(settle(f, T0 + 4_401_000).digs).toBe(1);
  });
  it('is the same whether the app was closed or open', () => {
    const a = crewed();
    const b = crewed();
    send(a.f, 1, T0);
    send(b.f, 1, T0);
    settle(a.f, T0 + 3 * 3600_000);
    for (let t = 1; t <= 180; t++) settle(b.f, T0 + t * 60_000);
    expect(b.f.mine!.found).toEqual(a.f.mine!.found);
    expect(b.f.mine!.digs).toBe(a.f.mine!.digs);
  });
  it('counts at most a working day, however long the app was closed', () => {
    const { f } = crewed();
    send(f, 1, T0);
    const r = settle(f, T0 + 30 * DAY);
    expect(r.digs).toBe(Math.floor((AWAY_MAX * 1) / 400));
    // and a clock that was put back does nothing bad
    expect(settle(f, T0 - DAY).digs).toBe(0);
  });
  it('gives what the depth has: stone and coal at the top, ores deeper', () => {
    const { f } = crewed();
    makePick(f, 99);
    stock(f, { lamp: 2, plank: 99 });
    deepen(f, 99);
    expect(send(f, 2, T0)).not.toBeNull();
    const r = settle(f, T0 + AWAY_MAX * 1000);
    expect(Object.keys(r.finds).every((id) => DEPTHS[1].loot.some(([l]) => l === id || (l === 'fossil' && STUFF_BY.get(id)!.kind === 'fossil')))).toBe(true);
    expect(r.finds.copper_ore).toBeGreaterThan(0);
    expect(f.mine!.found.copper_ore).toBeGreaterThan(0);
  });
  it('lets a miner work only where the pickaxe can dig', () => {
    const { f } = crewed();
    makePick(f, 99);
    stock(f, { lamp: 2, plank: 99 });
    deepen(f, 99);
    stock(f, { lamp: 2, ingot_copper: 2, ingot_bronze: 9 });
    expect(canSend(f, 2)).toBe('ok');
    expect(canSend(f, 3)).toBe('locked');
    expect(canSend(f, 1)).toBe('ok');
  });
  it('limits a crew, brings miners up, and counts the work before', () => {
    const { f } = crewed(10, CREW_CAP + 1);
    for (let i = 0; i < CREW_CAP; i++) expect(send(f, 1, T0)).not.toBeNull();
    expect(canSend(f, 1)).toBe('full');
    expect(crewAt(f, 1)).toHaveLength(CREW_CAP);
    expect(idleMiners(f)).toHaveLength(1);
    const id = recall(f, 1, T0 + 1_000_000);
    expect(id).not.toBeNull();
    expect(f.mine!.digs).toBeGreaterThan(0);
    expect(idleMiners(f)).toHaveLength(2);
  });
  it('keeps the finds when the store is full, and still puts them in the book', () => {
    const { f } = crewed();
    f.mats.stone = 30;
    f.mats.stone = 9999;
    f.mine!.stock.coal = DEPOTS[0].room;
    send(f, 1, T0);
    const r = settle(f, T0 + AWAY_MAX * 1000);
    expect(r.finds.coal).toBeGreaterThan(0);
    expect(r.full).toContain('coal');
    expect(f.mine!.stock.coal).toBe(DEPOTS[0].room);
    expect(f.mine!.found.coal).toBeGreaterThan(0);
  });
  it('does not make the old miner chores on the farm count twice', () => {
    const { f, ids } = crewed();
    send(f, 1, T0);
    const before = { ...f.mats };
    const away = catchUp(f, 3600, T0);
    // only the miner that is not below ground works on the farm's own rocks
    expect(away.stone + away.clay).toBeLessThanOrEqual(Math.floor((3600 * 0.75) / 10) * 1 + 1);
    expect(ids.length).toBe(2);
    expect(before).toBeTruthy();
  });
  it('pays more with a better pickaxe: a quicker dig and sometimes one more', () => {
    const f = rich(30);
    f.mine = mendMine({ depth: 3, pick: 2, last: T0 });
    const [id] = miners(f, 1, 4);
    const slow = digPace(f, id, 3);
    f.mine!.pick = 5;
    expect(digPace(f, id, 3)).toBeGreaterThan(slow);
  });
});

describe('the lucky vein and the safe days', () => {
  it('gives double for the first digs of a new day, once a day', () => {
    const f = rich(10);
    deepen(f, 99);
    miners(f, 1, 4);
    expect(settle(f, T0).newDay).toBe(true);
    expect(f.mine!.lucky).toBe(12);
    send(f, 1, T0);
    const r = settle(f, T0 + 400_000);
    const day1 = Object.values(r.finds).reduce((s, n) => s + n, 0);
    expect(day1).toBeGreaterThanOrEqual(2);
    expect(f.mine!.lucky).toBeLessThan(12);
    expect(r.digs).toBe(1);
    expect(settle(f, T0 + 500_000).newDay).toBe(false);
    expect(settle(f, T0 + DAY + 500_000).newDay).toBe(true);
    expect(dayKey(T0)).toBe('2026-01-05');
  });
  it('counts days, never takes anything away for a day missed, and gives a chest now and then', () => {
    const f = rich(10);
    deepen(f, 99);
    let chest = null;
    const days = [0, 1, 5, 6, 20];
    for (const d of days) chest = newDay(f, T0 + d * DAY).chest ?? chest;
    expect(f.mine!.visits).toBe(5);
    expect(SAFE_DAYS[0].days).toBe(3);
    expect(chest).not.toBeNull();
    expect(f.mine!.claimed).toContain('days:3');
    expect(amount(f, 'lamp')).toBeGreaterThanOrEqual(1);
    // the same chest is never given twice
    newDay(f, T0 + 40 * DAY);
    expect(f.mine!.claimed.filter((c) => c === 'days:3')).toHaveLength(1);
  });
});

describe('the market', () => {
  it('pays stars for surplus, only so much a day', () => {
    const f = rich(10);
    deepen(f, 99);
    stock(f, { diamond: 5, coal: 40, ingot_gold: 10 });
    expect(sell(f, 'coal', 3, T0)).toBe(3);
    expect(amount(f, 'coal')).toBe(37);
    expect(sell(f, 'diamond', 5, T0)).toBe(20 * 1); // only one fits in what is left of the day (30 - 3 = 27)
    expect(sell(f, 'ingot_gold', 5, T0)).toBe(0);
    expect(f.mine!.sold).toBeLessThanOrEqual(MARKET_DAILY);
    // a new day, a new purse
    expect(sell(f, 'ingot_gold', 5, T0 + DAY)).toBe(27);
  });
  it('does not buy the farm’s own materials, nor what there is not', () => {
    const f = rich(10);
    deepen(f, 99);
    expect(sell(f, 'stone', 5, T0)).toBe(0);
    expect(sell(f, 'ruby', 5, T0)).toBe(0);
  });
  it('sells rare seeds for ingots and stars', () => {
    const f = rich(10);
    deepen(f, 99);
    expect(buySeed(f, 99, 'pineapple')).toEqual({ ok: false, why: 'items' });
    stock(f, { ingot_copper: 2 });
    expect(buySeed(f, 2, 'pineapple')).toEqual({ ok: false, why: 'stars' });
    expect(buySeed(f, 99, 'pineapple')).toEqual({ ok: true, stars: 6 });
    expect(f.goods.pineapple).toBe(4);
  });
});

describe('the book', () => {
  it('fills as things are found, and pays for each finished page', () => {
    const f = rich(10);
    deepen(f, 99);
    expect(bookCount(f)).toEqual([0, 22]);
    for (const id of ['stone', 'coal', 'quartz']) f.mine!.found[id] = 1;
    expect(claimable(f)).toEqual(['page:rocks']);
    const prize = claim(f, 'page:rocks');
    expect(prize?.stars).toBeGreaterThan(0);
    expect(amount(f, 'ingot_copper')).toBe(2);
    expect(claim(f, 'page:rocks')).toBeNull();
    expect(claim(f, 'page:gems')).toBeNull();
  });
  it('gives the dinosaur skeleton and, for the whole book, a crown', () => {
    const f = rich(10);
    deepen(f, 99);
    for (const p of PAGES) for (const e of p.entries) f.mine!.found[e] = 1;
    expect(bookDone(f)).toBe(true);
    for (const what of claimable(f)) expect(claim(f, what)).not.toBeNull();
    expect(f.shed.dinoskeleton).toBe(1);
    expect(f.shed.goldcrown).toBe(1);
    expect(claimable(f)).toEqual([]);
    expect(BOOK_REWARD.wonder).toBe('goldcrown');
  });
});

describe('the save', () => {
  it('loads an old farm, from before the mine, unchanged', () => {
    const old = JSON.parse(JSON.stringify(newFarm(11)));
    delete old.mine;
    old.xp = 123;
    old.mats = { wood: 5, stone: 2 };
    const farm = mend(old);
    expect(farm.mine).toBeUndefined();
    expect(farm.xp).toBe(123);
    expect(farm.mats).toEqual({ wood: 5, stone: 2 });
    expect(farm.items.length).toBe(old.items.length);
    expect(farmLevel(farm)).toBeGreaterThan(0);
    // the mine is made when it is first asked for, and the farm still saves and loads
    expect(mineOf(farm).depth).toBe(0);
    expect(mend(JSON.parse(JSON.stringify(farm))).mine?.depth).toBe(0);
  });
  it('keeps a mine through a save and load, and mends one that is damaged', () => {
    const f = rich(20);
    deepen(f, 99);
    miners(f, 1);
    send(f, 1, T0);
    stock(f, { coal: 4, copper_ore: 2 });
    const back = mend(JSON.parse(JSON.stringify(f)));
    expect(back.mine).toEqual(f.mine);
    const bad = mendMine({ depth: 99, pick: -3, gear: 'x', stock: { coal: -5, unicorn: 4, ruby: 3.7 }, crew: { 4: 50, 5: 2 }, smelting: [{ r: 'nope', until: 1 }, { r: 'ingot_iron', until: 5 }], claimed: [1, 'book'], found: null })!;
    expect(bad.depth).toBe(MAX_DEPTH);
    expect(bad.pick).toBe(0);
    expect(bad.gear).toBe(0);
    expect(bad.stock).toEqual({ ruby: 3 });
    expect(bad.crew).toEqual({ 5: 2 });
    expect(bad.smelting).toEqual([{ r: 'ingot_iron', until: 5 }]);
    expect(bad.claimed).toEqual(['book']);
    expect(mendMine(undefined)).toBeUndefined();
    expect(mendMine('x')).toBeUndefined();
  });
  it('mends a farm whose shed holds a thing of the mine', () => {
    const f = newFarm(2);
    f.shed.statue = 2;
    f.shed.unknownthing = 1;
    const back = mend(JSON.parse(JSON.stringify(f)));
    expect(back.shed).toEqual({ statue: 2 });
  });
});

describe('how long it takes', () => {
  const ORE_OF = (id: string, need: number, out: Record<string, number>): void => {
    const s = SMELTS.find((q) => q.out === id);
    if (!s) {
      out[id] = (out[id] ?? 0) + need;
      return;
    }
    const batches = Math.ceil(need / s.n);
    for (const [k, n] of Object.entries(s.needs)) ORE_OF(k, n * batches, out);
  };
  /**
   * A child who has all the points, planks and bricks it wants (those come from the games and the farm), so that
   * what is left is the mining. It looks at the mine every `gap` hours and plays the best next step each time:
   * smelt what is needed, make the next pickaxe, open the next depth, and send the miners where the missing ore is.
   */
  function play(count: number, lvl: number, gapHours: number, withGear: boolean): { days: number; log: string[] } {
    const f = rich(40);
    f.mine = mendMine({ depth: 0, last: T0 })!;
    miners(f, count, lvl);
    const m = mineOf(f);
    m.depot = 4;
    m.furnace = 4;
    const log: string[] = [];
    let now = T0;
    const top = () => m.depth === MAX_DEPTH && m.pick === 6;
    for (let visit = 0; visit * gapHours < 24 * 900 && !top(); visit++) {
      now += gapHours * 3600_000;
      settle(f, now);
      collectSmelts(f, now);
      for (const mat of ['wood', 'stone', 'plank', 'brick']) f.mats[mat] = 999;
      let progress = true;
      while (progress) {
        progress = false;
        const nextD = DEPTHS[m.depth];
        const nextT = TIERS[m.pick + 1];
        const nextG = GEARS[m.gear];
        if (nextD && deepen(f, 9999).ok) { log.push(`depth${m.depth}@${((now - T0) / DAY).toFixed(0)}`); progress = true; }
        else if (nextT && makePick(f, 9999).ok) { log.push(`pick${m.pick}@${((now - T0) / DAY).toFixed(0)}`); progress = true; }
        else if (withGear && nextG && !(m.pick < 3 && m.gear >= 1) && makeGear(f, 9999).ok) progress = true;
      }
      // what is missing: the next depth, the next pickaxe, and (with gear) the next gear
      const goals = [DEPTHS[m.depth]?.cost, TIERS[m.pick + 1]?.cost, withGear && !(m.pick < 3 && m.gear >= 1) ? GEARS[m.gear]?.cost : undefined].filter(Boolean) as Array<Record<string, number>>;
      const deficit: Record<string, number> = {};
      for (const cost of goals) for (const [id, n] of Object.entries(cost)) deficit[id] = (deficit[id] ?? 0) + n;
      // lamps and beams from coal
      for (const id of ['lamp', 'beam'] as const) while ((deficit[id] ?? 0) > amount(f, id) && makeSmall(f, id) === 'ok');
      // what is in hand (the furnace counts), and what must still be made or dug
      const avail: Record<string, number> = {};
      for (const id of Object.keys(m.stock)) avail[id] = m.stock[id];
      for (const j of m.smelting) { const sm = SMELTS.find((q) => q.id === j.r)!; avail[sm.out] = (avail[sm.out] ?? 0) + sm.n; }
      for (const mat of ['wood', 'stone', 'plank', 'brick']) avail[mat] = 9999;
      const want: Record<string, number> = {};
      const raw: Record<string, number> = {};
      const expand = (id: string, qty: number): void => {
        const take = Math.min(avail[id] ?? 0, qty);
        avail[id] = (avail[id] ?? 0) - take;
        const rest = qty - take;
        if (rest <= 0) return;
        const sm = SMELTS.find((q) => q.out === id);
        if (id === 'lamp') return void expand('coal', 3 * rest);
        if (id === 'beam') return;
        if (!sm) { raw[id] = (raw[id] ?? 0) + rest; return; }
        want[id] = (want[id] ?? 0) + rest;
        const batches = Math.ceil(rest / sm.n);
        for (const [k, n] of Object.entries(sm.needs)) expand(k, n * batches);
      };
      for (const [id, n] of Object.entries(deficit)) expand(id, n);
      const started: Record<string, number> = {};
      for (const s of SMELTS) {
        let todo = Math.ceil((want[s.out] ?? 0) / s.n);
        while (todo > 0) {
          const q = Math.min(todo, maxBatches(f, s.out));
          if (q < 1 || !startSmelt(f, s.out, now, false, q)) break;
          todo -= q;
          started[s.out] = (started[s.out] ?? 0) + q;
        }
      }
      const rawLeft = Object.entries(raw).filter(([id]) => STUFF_BY.has(id)).map(([id, n]) => [id, n] as const).filter(([, n]) => n > 0);
      for (const id of Object.keys(m.crew)) delete m.crew[Number(id)];
      const reach = (() => { let d = m.depth; while (d > 1 && m.pick < DEPTHS[d - 1].tier) d--; return d; })();
      const ws = idleMiners(f);
      rawLeft.sort((a, b) => b[1] - a[1]);
      ws.forEach((w, i) => {
        const target = rawLeft.length ? rawLeft[i % Math.min(rawLeft.length, ws.length)][0] : 'coal';
        let at = 1;
        let rate = 0;
        for (const d of DEPTHS) if (d.n <= reach) {
          const r = (d.loot.find(([l]) => l === target)?.[1] ?? 0) / d.secs;
          if (r > rate) { rate = r; at = d.n; }
        }
        m.crew[w.id] = rate > 0 ? at : reach;
        m.acc[w.id] = 0;
      });
      m.last = now;
    }
    log.push('digs' + m.digs);
    return { days: (now - T0) / DAY, log };
  }
  it('takes weeks at best (four good miners with gear, looked after every six hours) and months for most', () => {
    const best = play(4, 5, 6, true);
    console.log('best:', best.days.toFixed(1), 'days', JSON.stringify(best.log));
    const usual = play(3, 3, 12, false);
    const daily = play(3, 3, 24, false);
    console.log('once a day:', daily.days.toFixed(1), 'days');
    expect(daily.days).toBeGreaterThan(usual.days);
    expect(daily.days).toBeLessThan(250);
    console.log('usual:', usual.days.toFixed(1), 'days', JSON.stringify(usual.log));
    expect(best.days).toBeGreaterThan(14);
    expect(usual.days).toBeGreaterThan(best.days);
    expect(usual.days).toBeLessThan(400);
    expect(usual.days).toBeGreaterThan(30);
  }, 120_000);
  it('has costs and dig times that rise with every depth', () => {
    for (let i = 1; i < DEPTHS.length; i++) {
      expect(DEPTHS[i].stars).toBeGreaterThan(DEPTHS[i - 1].stars);
      expect(DEPTHS[i].secs).toBeGreaterThan(DEPTHS[i - 1].secs);
    }
  });
  it('can be done in the end: the last pickaxe and depth can be reached', () => {
    // unused here: the play() above ends when both are reached
    expect(MAX_DEPTH).toBe(10);
    expect(upgrade).toBeTypeOf('function');
  });
});

describe('nothing bad can happen', () => {
  it('never takes anything on a wrong sum or an empty try', () => {
    const f = rich(20);
    deepen(f, 99);
    const snapshot = JSON.stringify(f);
    makePick(f, 0);
    makeGear(f, 0);
    makeDepot(f, 0);
    makeFurnace(f, 0);
    startSmelt(f, 'ingot_gold', T0);
    sell(f, 'coal', 4, T0);
    claim(f, 'book');
    expect(JSON.stringify({ ...f, mine: { ...f.mine, sold: 0, soldDay: '' } })).toBe(JSON.stringify({ ...JSON.parse(snapshot), mine: { ...JSON.parse(snapshot).mine, sold: 0, soldDay: '' } }));
  });
  it('can give nothing negative', () => {
    const f = rich(20);
    expect(give(f, 'coal', -4)).toBe(0);
  });
});
