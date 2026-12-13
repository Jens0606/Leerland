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
  const buy = (sp, x, y, n = 1) => { for (let i = 0; i < n; i++) say(`animal ${sp}`, A.act('buyAnimal', sp, x + (i % 3), y + Math.floor(i / 3))); };
  path('stone', rect(5, -11, 5, 10)); path('stone', rect(0, -2, 40, -2)); path('brick', rect(0, 7, 40, 7));
  // pens along y 0..5, 9 tiles each
  const pen = (x0, terr, gate) => { ground(terr, x0, 0, x0 + 7, 5); fence('wood', x0 - 1, -1, x0 + 8, 6, gate ?? [x0 + 3, -1]); };
  pen(8, 'savanna'); put('tree-acacia', 10, 1); buy('african-lion', 10, 2, 2); buy('siberian-tiger', 13, 3, 1);
  pen(19, 'savanna'); put('tree-baobab', 22, 1); buy('african-elephant', 21, 2, 2);
  pen(30, 'savanna'); put('tree-acacia', 31, 1); buy('giraffe', 32, 2, 2); buy('plains-zebra', 33, 3, 3); buy('springbok', 34, 1, 3);
  pen(41, 'savanna'); ground('water', 44, 3, 47, 5); buy('hippo', 43, 2, 2); buy('white-rhino', 45, 1, 1);
  pen(52, 'wetland'); ground('water', 54, 2, 58, 4); buy('greater-flamingo', 55, 1, 5);
  pen(63, 'snow'); ground('ice', 64, 1, 68, 5); buy('emperor-penguin', 65, 2, 5);
  for (const k of ['keeper', 'cleaner', 'guide']) say('hire ' + k, A.act('hire', k));
  A.act('setPrice', 5);
  return log;
})()
