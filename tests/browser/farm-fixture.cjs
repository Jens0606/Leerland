// A farm as it looks after many weeks of playing, for the browser tests:
// seven pieces of land, a farmhouse, animals, trees, the oven and the truck.
// It is laid over the stored farm with `app.seed(name, { farm: bigFarm() })`.
function bigFarm() {
  let id = 100;
  const items = [];
  const put = (kind, x, y, more = {}) => items.push({ id: id++, kind, x, y, ...more });
  // the home piece (8..11, 3..5)
  put('farmhouse', 8, 3);
  put('field', 10, 3, { crop: 'carrot', stage: 1 });
  put('field', 11, 3, { crop: 'corn', stage: 3 });
  put('field', 10, 4);
  put('field', 11, 4, { crop: 'wheat', stage: 0 });
  put('chicken', 10, 5, { ready: true });
  put('cow', 11, 5);
  put('sheep', 8, 5);
  put('dog', 9, 5);
  // to the left (4..7, 3..5)
  put('well', 4, 3);
  put('barn', 5, 3);
  put('silo', 4, 4);
  put('oven', 7, 3);
  put('windpump', 7, 4);
  put('tractor', 4, 5);
  put('truck', 7, 5);
  put('scarecrow', 5, 5);
  // to the right (12..15, 3..5)
  put('appletree', 12, 3, { stage: 3 });
  put('orangetree', 13, 3, { stage: 1 });
  put('field', 14, 3, { crop: 'tomato', stage: 2 });
  put('field', 15, 3);
  put('goat', 12, 5);
  put('rabbit', 13, 5);
  put('duck', 14, 5, { ready: true });
  put('bees', 15, 5);
  // above (8..11, 0..2)
  for (let x = 8; x < 12; x++) put('fence', x, 0);
  put('tulip', 8, 1);
  put('rose', 9, 1);
  put('balloon', 10, 1);
  put('teddy', 11, 1);
  put('campfire', 9, 2);
  put('tree', 8, 2);
  // below (8..11, 6..8)
  put('dam', 8, 6);
  put('path', 10, 6);
  put('path', 10, 7);
  put('bicycle', 11, 7);
  put('slide', 11, 8);
  const owned = {};
  for (const i of items) owned[i.kind] = (owned[i.kind] || 0) + 1;
  for (const k of ['tent', 'hut', 'house']) owned[k] = 1;
  return {
    v: 1,
    plots: [7, 6, 8, 2, 12, 1, 3],
    items,
    shed: { rock: 2, kite: 1 },
    nextId: id,
    goods: { carrot: 9, corn: 6, wheat: 7, tomato: 4, lettuce: 5, potato: 3, apple: 4, egg: 5, milk: 3, wool: 2, cheese: 1, bread: 1, sunflower: 2 },
    water: 14,
    xp: 3850, // level 20
    jobs: [],
    orders: [],
    stats: { harvests: 130, produce: 60, orders: 12, cooked: 9, jobs: 14, rounds: 95 },
    owned,
    seenLevel: 20,
    // the medals this farm has already been cheered for
    seenMedals: ['harvests-1', 'harvests-25', 'harvests-100', 'produce-1', 'produce-25', 'orders-1', 'orders-10', 'cooked-1', 'jobs-1', 'jobs-10',
      'rounds-10', 'rounds-50', 'level-5', 'level-10', 'level-20', 'plots-3', 'plots-6', 'animals-3', 'animals-8', 'kinds-10', 'kinds-25'],
    welcomed: true,
  };
}

module.exports = { bigFarm };
