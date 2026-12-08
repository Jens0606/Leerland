// Draws a detailed picture to a PNG so that it can be looked at:
//   npx vite-node scripts/art-preview.ts <id> [<id> ...]        -> build/art/<id>.png (the whole picture) and <id>-steps.png (step by step)
import { mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { ARTS } from '../src/draw/art';
import { lessonSvg } from '../src/draw/lessons';

mkdirSync('build/art', { recursive: true });
const ids = process.argv.slice(2);
const jobs: string[] = [];
for (const id of ids) {
  const l = ARTS.find((a) => a.id === id);
  if (!l) {
    console.log(`no picture with the id ${id}; there are: ${ARTS.map((a) => a.id).join(', ')}`);
    process.exit(1);
  }
  const size = l.size ?? 100;
  const wrap = (inner: string, px: number): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${px}" height="${px}" style="background:#fff">${inner}</svg>`;
  writeFileSync(`build/art/${id}.svg`, wrap(lessonSvg(l), 1000));
  const cells = l.steps.map((_, i) => `<div style="display:inline-block;border:1px solid #ddd;margin:2px;position:relative">${wrap(lessonSvg(l, i + 1), 300)}<span style="position:absolute;left:4px;top:2px;font:12px sans-serif;color:#c33">${i + 1}</span></div>`).join('');
  writeFileSync(`build/art/${id}-steps.html`, `<body style="margin:0;background:#fff;width:1000px">${cells}</body>`);
  jobs.push(id);
}
execFileSync('node', ['scripts/art-shot.cjs', ...jobs], { stdio: 'inherit', env: { ...process.env, NODE_PATH: process.env.NODE_PATH || '/opt/node-tools/node_modules' } });
console.log('looked at: ' + jobs.map((j) => `build/art/${j}.png, build/art/${j}-steps.png`).join(', '));
