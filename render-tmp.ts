import { writeFileSync } from 'node:fs';
const mods: any[] = [];
for (const f of ['body-1','body-2']) { try { mods.push(await import('/tmp/wt-deep-11/src/content/deep/'+f+'.ts')); } catch(e) { console.log('skip',f,String(e).slice(0,100)); } }
const units = mods.flatMap(m => Object.values(m).flat()) as any[];
const only = process.argv[2];
let html = '<html><body style="margin:0;background:#fff;font-family:sans-serif"><div style="display:flex;flex-wrap:wrap">';
for (const u of units) for (const [pi,p] of u.pages.entries()) if (p.diagram && (!only || u.id.includes(only))) {
  const d = p.diagram;
  html += `<div style="width:600px;margin:4px"><div style="font-size:12px">${u.id} p${pi} ${p.title.en}</div><svg viewBox="0 0 400 300" width="600" height="450" style="border:1px solid #ccc;background:#fdfdf5">${d.svg}${d.parts.map((q:any,i:number)=>`<circle cx="${q.x}" cy="${q.y}" r="8" fill="#e33" stroke="#fff" stroke-width="1.5"/><text x="${q.x}" y="${q.y+3.5}" font-size="10" text-anchor="middle" fill="#fff" font-weight="bold">${i+1}</text>`).join('')}</svg><div style="font-size:11px">${d.parts.map((q:any,i:number)=>`${i+1}=${q.name.en}`).join(', ')}</div></div>`;
}
html += '</div></body></html>';
writeFileSync('/tmp/claude-0/s/147329495020/scratchpad/b1/out.html', html);
