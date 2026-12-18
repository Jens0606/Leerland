// Prints how long the detailed pictures take to build and a hash of all of them (to prove that a speed-up changes nothing).
import { createHash } from 'node:crypto';
const t0 = performance.now();
const { ARTS } = await import('../src/draw/art');
const ms = Math.round(performance.now() - t0);
console.log(`${ARTS.length} pictures built in ${ms} ms; hash ${createHash('sha1').update(JSON.stringify(ARTS)).digest('hex')}`);
