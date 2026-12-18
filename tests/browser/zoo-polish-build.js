// Builds a many-kinds zoo in rows of plans (used by zoo-polish.cjs and the audit). Returns the log of failures.
(() => {
  const A = window.__leerland.zooApi;
  const log = [];
  const rect = (x0, y0, x1, y1) => { const t = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) t.push([x, y]); return t; };
  const say = (what, r) => { if (!r.ok) log.push(`${what}: ${r.why}`); return r; };
  const ROWS = window.__POLISH_ROWS;
  let ox = 0;
  const views = [];
  for (const [plan, species, w = 9, h = 7] of ROWS) {
    const Y0 = -11; const a = { x: ox, y: Y0 }, b = { x: ox + w - 1, y: Y0 + h - 1 };
    say('plan ' + plan, A.act('buildPlan', plan, a, b));
    species.forEach((sp, i) => say('animal ' + sp, A.act('buyAnimal', sp, ox + 2 + (i % 4) * 2, Y0 + 2 + Math.floor(i / 4) * 2)));
    views.push([plan, ox + w / 2, Y0 + h / 2]);
    ox += w + 2;
  }
  // path along the front
  say('path', A.act('paint', { type: 'path', kind: 'stone' }, rect(0, -1, ox, -1)));
  return { log, views };
})()
