import { writeFileSync } from 'node:fs';
const mods = await Promise.all(process.argv.slice(2).map((f) => import(f)));
const units = mods.flatMap((m) => Object.values(m).flat()) as any[];
let html = '<body style="margin:0;background:#fff;display:flex;flex-wrap:wrap;font-family:sans-serif">';
for (const u of units) for (const [pi, p] of u.pages.entries()) if (p.diagram) {
  const d = p.diagram;
  html += `<div style="margin:6px"><div style="font-size:12px">${u.id} p${pi}</div><svg width="520" height="390" viewBox="0 0 400 300" style="border:1px solid #999;background:#f7f7f7">${d.svg}${d.parts.map((q: any, i: number) => `<circle cx="${q.x}" cy="${q.y}" r="8" fill="#e91e63" stroke="#fff" stroke-width="2"/><text x="${q.x}" y="${q.y + 3.5}" font-size="10" fill="#fff" text-anchor="middle">${i + 1}</text>`).join('')}</svg></div>`;
}
writeFileSync(process.env.OUT ?? 'sheet.html', html);
