import { readdirSync } from 'node:fs';
const dir = '/tmp/wt-deep/src/content/deep/';
const rows: Array<[string, number, number]> = [];
for (const f of readdirSync(dir).filter((x) => /^[a-z]+-\d+\.ts$/.test(x))) {
  const m: any = await import(dir + f); let bad = 0, n = 0;
  for (const [k, v] of Object.entries<any>(m)) if (k.startsWith('UNITS_')) for (const u of v) for (const a of u.asks) {
    n++; const rl = a.a.en.length, ws = a.wrong.map((w: any) => w.en.length), mx = Math.max(...ws), av = ws.reduce((x: number, y: number) => x + y, 0) / 3;
    if (rl > mx || rl > 1.35 * av) bad++;
  }
  rows.push([f, bad, n]);
}
rows.sort((a, b) => b[1] - a[1]);
console.log(rows.map(([f, b, n]) => `${f} ${b}/${n}`).join('\n'));
console.log('total flagged', rows.reduce((s, r) => s + r[1], 0), 'of', rows.reduce((s, r) => s + r[2], 0));
