import * as m1 from './src/content/deep/space-1';
import * as m2 from './src/content/deep/space-2';
import { readFileSync } from 'node:fs';
const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons;
const units = [...(m1 as any).UNITS_SPACE1, ...((m2 as any).UNITS_SPACE2 ?? [])];
let bad = 0;
const err = (m: string) => { bad++; console.log('ERR', m); };
const ids = new Set<string>();
const wc = (s: string) => s.trim().split(/\s+/).length;
for (const u of units) {
  if (ids.has(u.id)) err('dup id ' + u.id); ids.add(u.id);
  if (u.pages.length < 4 || u.pages.length > 6) err(u.id + ' pages ' + u.pages.length);
  const spread = [0, 0, 0, 0, 0, 0];
  for (const a of u.asks) spread[a.hard]++;
  const min = u.ages.includes('9-11') ? 24 : 14;
  if (u.asks.length < min) err(u.id + ' asks ' + u.asks.length);
  console.log(u.id, 'pages', u.pages.length, 'asks', u.asks.length, spread.slice(1).join('/'), 'diagrams', u.pages.filter((p: any) => p.diagram).length);
  if (!icons[u.pic]) err(u.id + ' pic ' + u.pic);
  for (const [i, p] of u.pages.entries()) {
    if (p.pic && !icons[p.pic]) err(u.id + ' page pic ' + p.pic);
    for (const l of ['af', 'en'] as const) {
      const w = wc(p.text[l]);
      if (w < 40 || w > 100) console.log('  words', u.id, 'p' + i, l, w);
      if (!p.title[l] || !p.text[l]) err('empty page');
    }
    if (p.diagram) {
      const n = p.diagram.parts.length; if (n < 4 || n > 8) err(u.id + ' parts ' + n);
      if (/<text|<script|<image/.test(p.diagram.svg)) err('svg bad');
      for (const q of p.diagram.parts) if (q.x < 0 || q.x > 400 || q.y < 0 || q.y > 300) err('part out ' + q.id);
      const pids = new Set(p.diagram.parts.map((q: any) => q.id)); if (pids.size !== n) err('dup part id');
    }
  }
  for (const [i, a] of u.asks.entries()) {
    if (a.pic && !icons[a.pic]) err('ask pic');
    for (const l of ['af', 'en'] as const) {
      const all = [a.a[l], ...a.wrong.map((w: any) => w[l])];
      if (a.wrong.length !== 3) err('wrong count');
      if (all.some((s: string) => !s || !s.trim())) err(u.id + ' ask' + i + ' empty');
      if (new Set(all.map((s: string) => s.trim().toLowerCase())).size !== 4) err(u.id + ' ask' + i + ' ' + l + ' dup answers');
      if (!a.q[l] || !a.why?.[l]) err(u.id + ' ask' + i + ' q/why');
    }
  }
  const qs = u.asks.map((a: any) => a.q.en); if (new Set(qs).size !== qs.length) err(u.id + ' dup q');
}
console.log(bad ? bad + ' errors' : 'ALL OK');
