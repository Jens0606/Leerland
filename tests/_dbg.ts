import { fastForward } from '../src/zoo/sim';
import { paint } from '../src/zoo/actions';
import { enclosure, furnish, animals, rich } from './zoo-helpers';
function busyZoo(withToilet: boolean) {
  const z = rich(7);
  enclosure(z, 1, 1, 9, 7, 'savanna'); furnish(z, 2, 2, ['log-hollow', 'pond']); animals(z, 'plains-zebra', 3, 3, 5);
  paint(z, { type: 'path', kind: 'stone' }, [[5, 8], [5, 9], [4, 8], [3, 8], [6, 8], [7, 8]]);
  furnish(z, 8, 9, withToilet ? ['toilets', 'bench', 'stall-burger'] : ['bench']); if (withToilet) furnish(z, 9, 10, ['stall-drinks', 'bin']); z.price = 3; return z;
}
for (const w of [true, false]) {
  const z = busyZoo(w); const rows: any[] = [];
  const seen = new Map<number, any>();
  for (let i = 0; i < 4 * 1300; i++) { fastForward(z, 0.25); for (const v of z.visitors) seen.set(v.id, { b: v.bladder, h: v.hunger, th: v.thirst, hp: v.happy, m: v.mood, fun: v.fun, w: v.wait, st: v.stuck, c: v.crowd, l: v.litterNear, stay: v.stayed }); }
  const a = [...seen.values()]; const avg = (k: string) => Math.round(a.reduce((n, x) => n + x[k], 0) / a.length);
  console.log(w, a.length, 'bladder', avg('b'), 'hunger', avg('h'), 'thirst', avg('th'), 'happy', avg('hp'), 'mood', avg('m'), 'fun', avg('fun'), 'wait', avg('w'), 'stuck', avg('st'), 'crowd', avg('c'), 'lit', avg('l'));
}
