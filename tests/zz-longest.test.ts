import { it } from 'vitest';
import { UNITS_AFRIKAANS3 } from '/tmp/wt-deep-33/src/content/deep/afrikaans-3';
it('x', () => { for (const u of UNITS_AFRIKAANS3) { const r = u.asks.map((a, i) => [i + 1, a.a.af.length > Math.max(...a.wrong.map((w) => w.af.length))] as const).filter((x) => x[1]).map((x) => x[0]); console.log(u.id, r.length + '/' + u.asks.length, r.join(',')); } });
