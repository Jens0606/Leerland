import { readdirSync } from 'node:fs';
const dir = '/tmp/wt-deep/src/content/deep/';
const per: Array<[string, number, number]> = []; let tot = 0, longest = 0;
for (const f of readdirSync(dir).filter((x) => /^[a-z]+-\d+\.ts$/.test(x))) {
  const m: any = await import(dir + f);
  for (const [k, v] of Object.entries<any>(m)) if (k.startsWith('UNITS_')) for (const u of v) {
    let n = 0;
    for (const a of u.asks) { if (a.a.en.length > Math.max(...a.wrong.map((w: any) => w.en.length))) n++; }
    tot += u.asks.length; longest += n; per.push([`${f}/${u.id}`, n / u.asks.length, u.asks.length]);
  }
}
per.sort((a, b) => b[1] - a[1]);
console.log('units', per.length, 'asks', tot, 'share where right answer is strictly longest:', (longest / tot).toFixed(2), '(chance would be about 0.25)');
console.log('units above 0.5:', per.filter((x) => x[1] > 0.5).length, ' above 0.4:', per.filter((x) => x[1] > 0.4).length);
console.log(per.slice(0, 12).map(([i, r]) => `${i} ${r.toFixed(2)}`).join('\n'));
