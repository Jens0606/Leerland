// A farm as it looks after many weeks of playing, for the browser tests: nine
// pieces of land, every animal in its pen, the buildings, and one worker of
// each kind. It is laid over the stored farm with `app.seed(name, { farm: bigFarm() })`.
function bigFarm({ workers = false } = {}) {
  let id = 100;
  const items = [];
  const cleared = {};
  const put = (kind, x, y, more = {}) => items.push({ id: id++, kind, x, y, ...more });
  const plots = [];
  for (let px = -1; px <= 1; px++) {
    for (let py = -1; py <= 1; py++) {
      const name = `${px},${py}`;
      plots.push(name);
      if (name === '-1,-1') continue; // a plot with its wild trees left on it
      for (let x = px * 8; x < px * 8 + 8; x++) for (let y = py * 8; y < py * 8 + 8; y++) cleared[`${x},${y}`] = 0;
    }
  }
  /** A ring of fence round a block, with a gate in the middle of the lower-left edge. */
  const pen = (x0, y0, x1, y1) => {
    const gx = Math.floor((x0 + x1) / 2);
    for (let x = x0; x <= x1; x++) {
      put('fence', x, y0);
      put(x === gx ? 'gate' : 'fence', x, y1);
    }
    for (let y = y0 + 1; y < y1; y++) {
      put('fence', x0, y);
      put('fence', x1, y);
    }
  };
  // the home plot: house, fields, the first pen
  put('farmhouse', 1, 1);
  put('field', 4, 1, { crop: 'carrot', stage: 1 });
  put('field', 5, 1, { crop: 'corn', stage: 3 });
  put('field', 4, 2);
  put('field', 5, 2, { crop: 'wheat', stage: 0 });
  pen(1, 4, 5, 7);
  put('chicken', 3, 5, { ready: true });
  put('duck', 2, 5, { ready: true });
  put('rabbit', 4, 6);
  put('dog', 6, 5);
  put('cat', 6, 3);
  // to the right: buildings
  put('barn', 9, 1);
  put('silo', 12, 1);
  put('storehouse', 9, 4);
  put('sawmill', 12, 4);
  put('well', 14, 1);
  put('windpump', 14, 3);
  put('tractor', 14, 6);
  put('scarecrow', 11, 7);
  // to the left: sheep and goats
  pen(-7, 1, -2, 6);
  put('sheep', -5, 3);
  put('goat', -4, 4);
  put('pig', -6, 4);
  put('llama', -3, 3);
  put('appletree', -7, 7, { stage: 3 });
  put('orangetree', -5, 7);
  put('bananatree', -3, 7);
  // below: the big pens
  pen(0, 9, 7, 15);
  put('cow', 2, 11);
  put('horse', 4, 11);
  put('donkey', 6, 12);
  put('zebra', 2, 13);
  put('turkey', 5, 13);
  put('goose', 6, 10);
  put('swan', 1, 10);
  put('peacock', 5, 14);
  pen(8, 9, 15, 15);
  put('giraffe', 10, 11);
  put('hippo', 13, 11);
  put('elephant', 10, 13);
  put('rhino', 13, 14);
  pen(-7, 9, -1, 14);
  put('lion', -5, 11);
  put('tortoise', -3, 12);
  put('bees', -2, 15);
  put('kiln', -7, 15);
  put('oven', -4, 15);
  // above
  put('warehouse', 0, -7);
  put('dam', 3, -6);
  put('truck', 7, -3);
  put('tulip', 6, -2);
  put('rose', 7, -5);
  put('campfire', 5, -4);
  put('fountain', 9, -4);
  put('path', 8, -2);
  put('path', 9, -2);
  const owned = {};
  for (const i of items) owned[i.kind] = (owned[i.kind] || 0) + 1;
  for (const k of ['tent', 'hut', 'house']) owned[k] = 1;
  return {
    v: 2,
    seed: 4242,
    plots,
    items,
    cleared,
    hits: {},
    mats: { wood: 22, stone: 14, clay: 9, plank: 6, brick: 3 },
    workers: workers ? [
      { id: id++, job: 'lumberjack', x: 3, y: 9 },
      { id: id++, job: 'miner', x: 8, y: 8 },
      { id: id++, job: 'herder', x: 3, y: 8 },
      { id: id++, job: 'gardener', x: 6, y: 2 },
    ] : [],
    shed: { rock: 2, kite: 1 },
    nextId: id,
    goods: { carrot: 9, corn: 6, wheat: 7, tomato: 4, lettuce: 5, potato: 3, apple: 4, egg: 5, milk: 3, wool: 2, cheese: 1, bread: 1, sunflower: 2, banana: 3, grapes: 2, strawberry: 2, watermelon: 2 },
    water: 14,
    xp: 3850, // level 20
    jobs: [],
    orders: [],
    stats: { harvests: 130, produce: 60, orders: 12, cooked: 9, jobs: 14, rounds: 95, gathered: 120 },
    owned,
    seenLevel: 20,
    // the medals this farm has already been cheered for
    seenMedals: ['animals-15', 'animals-24', 'kinds-50', 'workers-3', 'pens-6', 'plots-10', 'harvests-1', 'harvests-25', 'harvests-100', 'produce-1', 'produce-25', 'orders-1', 'orders-10', 'cooked-1', 'jobs-1', 'jobs-10',
      'rounds-10', 'rounds-50', 'level-5', 'level-10', 'level-20', 'plots-3', 'plots-6', 'animals-3', 'animals-8', 'kinds-10', 'kinds-25',
      'pens-1', 'pens-3', 'workers-1', 'gathered-20', 'gathered-100'],
    welcomed: true,
  };
}

module.exports = { bigFarm };
