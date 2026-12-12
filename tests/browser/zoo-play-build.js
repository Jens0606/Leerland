(() => {
  const A = window.__leerland.zooApi;
  const log = [];
  const rect = (x0, y0, x1, y1) => { const t = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) t.push([x, y]); return t; };
  const ring = (x0, y0, x1, y1) => { const t = []; for (let x = x0; x <= x1; x++) { t.push([x, y0]); t.push([x, y1]); } for (let y = y0 + 1; y < y1; y++) { t.push([x0, y]); t.push([x1, y]); } return t; };
  const say = (what, r) => { if (!r.ok) log.push(`${what}: ${r.why}`); return r; };
  const ground = (t, x0, y0, x1, y1) => say(`ground ${t}`, A.act('paint', { type: 'ground', terrain: t }, rect(x0, y0, x1, y1)));
  const fence = (k, x0, y0, x1, y1, gate) => { say(`fence ${k}`, A.act('paint', { type: 'fence', kind: k }, ring(x0, y0, x1, y1))); if (gate) say('gate', A.act('paint', { type: 'fence', kind: k, gate: true }, [gate])); };
  const path = (k, tiles) => say(`path ${k}`, A.act('paint', { type: 'path', kind: k }, tiles));
  const put = (kind, x, y) => say(`place ${kind} ${x},${y}`, A.act('place', kind, x, y));
  const buy = (sp, x, y, n = 1) => { for (let i = 0; i < n; i++) say(`animal ${sp} ${x + (i % 3)},${y + Math.floor(i / 3)}`, A.act('buyAnimal', sp, x + (i % 3), y + Math.floor(i / 3))); };
  // streets: the spine up from the gate, a street north of the middle row (A, y=-2) and one south of it (B, y=7)
  path('stone', rect(5, -11, 5, 10));
  path('stone', rect(0, -2, 23, -2));
  path('wood', rect(24, -2, 35, -2));
  path('brick', rect(0, 7, 35, 7));
  path('plaza', rect(2, 10, 8, 10));
  // aquarium (north row): deep sea in glass
  ground('ocean', 7, -10, 15, -4); fence('glass', 6, -11, 16, -3, [10, -3]);
  put('coral', 8, -9); put('seaweed', 10, -9); put('shipwreck', 12, -8); put('coral', 14, -5); put('seaweed', 8, -6);
  buy('clownfish', 8, -7, 3); buy('blue-tang', 11, -6, 3); buy('green-sea-turtle', 13, -7, 1);
  // penguins: snow, ice and water, glass
  ground('snow', 19, -10, 27, -4); ground('ice', 19, -10, 22, -7); ground('water', 23, -7, 26, -5);
  fence('glass', 18, -11, 28, -3, [22, -3]);
  put('shelter-den', 20, -6); put('ice-block', 24, -9); put('ice-pile', 26, -9); put('tree-snowpine', 27, -4);
  buy('emperor-penguin', 19, -5, 4);
  // aviary: jungle, mesh all round
  ground('jungle', 30, -10, 34, -4); fence('mesh', 29, -11, 35, -3, [32, -3]);
  put('tree-jungle', 30, -9); put('tree-palm', 34, -9); put('perch', 32, -7); put('nest', 31, -5);
  buy('scarlet-macaw', 31, -8, 3);
  // lions: savanna, stone, a pond of water, a hollow log, rocks
  ground('savanna', 8, 0, 15, 5); ground('water', 13, 3, 14, 4);
  fence('stone', 7, -1, 16, 6, [11, -1]);
  put('log-hollow', 8, 0); put('tree-acacia', 11, 1); put('rock-big', 9, 4); put('scratch-post', 12, 0); put('boulders', 14, 0);
  buy('african-lion', 9, 2, 2);
  // zebras: a herd with a hollow, shade and water
  ground('savanna', 19, 0, 27, 5); ground('water', 25, 3, 26, 4);
  fence('wood', 18, -1, 28, 6, [22, -1]);
  put('log-hollow', 19, 0); put('tree-acacia', 22, 1); put('tree-baobab', 25, 0); put('feeding-station', 20, 5); put('termite-mound', 23, 4);
  buy('plains-zebra', 20, 2, 5);
  // giraffes
  ground('savanna', 30, 0, 34, 5); ground('water', 33, 4, 34, 5);
  fence('wood', 29, -1, 35, 6, [32, -1]);
  put('tree-acacia', 30, 1); put('log-hollow', 31, 5);
  buy('giraffe', 31, 2, 2);
  // kids' corner and gardens
  put('playground', 1, 0); put('carousel', 1, -9); put('flower-bed', 2, 4); put('statue-lion', 3, 3); put('tree-oak', 0, 6);
  // facilities along street B
  put('info-kiosk', 1, 8); put('toilets', 8, 8); put('bench', 11, 8); put('picnic-table', 13, 8); put('bin', 16, 8); put('lamp-post', 17, 8); put('drinking-fountain', 19, 8);
  put('stall-burger', 21, 8); put('stall-icecream', 23, 8); put('stall-drinks', 25, 8); put('shop-souvenir', 27, 8); put('cafe', 30, 8);
  put('fountain', 9, 10); put('lamp-post', 4, 8); put('bin', 6, 8); put('bench', 7, 9);
  for (const k of ['keeper', 'keeper', 'cleaner', 'vet', 'guide', 'attendant', 'entertainer']) say('hire ' + k, A.act('hire', k));
  A.act('setPrice', 12);
  return log;
})()
