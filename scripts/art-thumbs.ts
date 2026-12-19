// Draws a small picture file for every detailed colouring page (public/art-thumbs/<id>.svg), so the list can show them as
// plain images instead of building hundreds of lines in the browser (a tab of heavy pictures took seconds on a slow phone).
import { mkdirSync, readdirSync, statSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const out = join('public', 'art-thumbs');
const stamp = join(out, '.stamp');
const newest = Math.max(...readdirSync(join('src', 'draw', 'art')).map((f) => statSync(join('src', 'draw', 'art', f)).mtimeMs), statSync(join('src', 'draw', 'lessons.ts')).mtimeMs);
if (existsSync(stamp) && statSync(stamp).mtimeMs > newest) {
  console.log('art-thumbs: up to date');
} else {
  const { ARTS } = await import('../src/draw/art');
  const { lessonSvg } = await import('../src/draw/lessons');
  const { isColourable } = await import('../src/draw/catalogue');
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  let n = 0;
  for (const a of ARTS) {
    if ((a.size ?? 100) < 300 || !isColourable(a)) continue;
    const box = a.size ?? 400;
    const body = lessonSvg(a).replace(/(\d+\.\d)\d+/g, '$1');
    writeFileSync(join(out, `${a.id}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box} ${box}">${body}</svg>`);
    n++;
  }
  writeFileSync(stamp, String(Date.now()));
  console.log(`art-thumbs: ${n} pictures`);
}
