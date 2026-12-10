// Smooth curves through a handful of knots (centripetal Catmull-Rom), so that
// the handwriting can be designed with a few points per letter and still come
// out as a smooth line with no corners.
export interface Pt {
  x: number;
  y: number;
}
export type Knot = readonly [number, number];

const d = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);

/** One piece of the curve between p1 and p2 (p0 and p3 are the neighbours), `n` points, p1 excluded and p2 included. */
function piece(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n: number, out: Pt[]): void {
  const t0 = 0;
  const t1 = t0 + Math.sqrt(Math.max(d(p0, p1), 1e-6));
  const t2 = t1 + Math.sqrt(Math.max(d(p1, p2), 1e-6));
  const t3 = t2 + Math.sqrt(Math.max(d(p2, p3), 1e-6));
  const mix = (a: Pt, b: Pt, ta: number, tb: number, t: number): Pt => {
    const k = (t - ta) / (tb - ta);
    return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
  };
  for (let i = 1; i <= n; i++) {
    const t = t1 + ((t2 - t1) * i) / n;
    const a1 = mix(p0, p1, t0, t1, t);
    const a2 = mix(p1, p2, t1, t2, t);
    const a3 = mix(p2, p3, t2, t3, t);
    const b1 = mix(a1, a2, t0, t2, t);
    const b2 = mix(a2, a3, t1, t3, t);
    out.push(mix(b1, b2, t1, t2, t));
  }
}

/** A smooth line through all the knots, starting at the first and ending at the last. */
export function smooth(knots: readonly Knot[], perPiece = 10): Pt[] {
  const p = knots.map(([x, y]) => ({ x, y }));
  if (p.length < 2) return p;
  const out: Pt[] = [p[0]];
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? { x: 2 * p[i].x - p[i + 1].x, y: 2 * p[i].y - p[i + 1].y };
    const p3 = p[i + 2] ?? { x: 2 * p[i + 1].x - p[i].x, y: 2 * p[i + 1].y - p[i].y };
    // short pieces need fewer points
    const n = Math.max(3, Math.min(perPiece, Math.round(d(p[i], p[i + 1]) / 2.5)));
    piece(p0, p[i], p[i + 1], p3, n, out);
  }
  return out;
}

export function length(pts: readonly Pt[]): number {
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += d(pts[i - 1], pts[i]);
  return len;
}

/** Points `spacing` apart along the line, both ends included. */
export function evenly(pts: readonly Pt[], spacing: number): Pt[] {
  if (pts.length < 2) return pts.map((p) => ({ ...p }));
  const total = length(pts);
  const n = Math.max(1, Math.round(total / spacing));
  const step = total / n;
  const out: Pt[] = [{ ...pts[0] }];
  let seg = 1;
  let before = 0;
  for (let k = 1; k < n; k++) {
    const target = k * step;
    while (seg < pts.length - 1 && before + d(pts[seg - 1], pts[seg]) < target) {
      before += d(pts[seg - 1], pts[seg]);
      seg++;
    }
    const a = pts[seg - 1];
    const b = pts[seg];
    const t = (target - before) / (d(a, b) || 1);
    out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  }
  out.push({ ...pts[pts.length - 1] });
  return out;
}

export const SPACING = 4;
