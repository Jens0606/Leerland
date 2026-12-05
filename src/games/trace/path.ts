// Turns the outline of a pen stroke, written as an SVG path ("M 0 0 L 0 100"),
// into a row of evenly spaced points that the tracing game can follow.
// Supports the absolute commands M, L, Q, C and A.

export interface Point {
  x: number;
  y: number;
}

const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

function arcPoints(from: Point, rx: number, ry: number, rotDeg: number, large: boolean, sweep: boolean, to: Point, steps: number): Point[] {
  // The standard conversion from an SVG arc to its centre and angles.
  if (rx === 0 || ry === 0 || (from.x === to.x && from.y === to.y)) return [to];
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  const phi = (rotDeg * Math.PI) / 180;
  const cos = Math.cos(phi);
  const sin = Math.sin(phi);
  const dx = (from.x - to.x) / 2;
  const dy = (from.y - to.y) / 2;
  const x1 = cos * dx + sin * dy;
  const y1 = -sin * dx + cos * dy;
  const lambda = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry);
  if (lambda > 1) {
    const s = Math.sqrt(lambda);
    rx *= s;
    ry *= s;
  }
  const num = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1;
  const den = rx * rx * y1 * y1 + ry * ry * x1 * x1;
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, num / den));
  const cx1 = (k * rx * y1) / ry;
  const cy1 = (-k * ry * x1) / rx;
  const cx = cos * cx1 - sin * cy1 + (from.x + to.x) / 2;
  const cy = sin * cx1 + cos * cy1 + (from.y + to.y) / 2;
  const angle = (ux: number, uy: number, vx: number, vy: number) => {
    const a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    return a;
  };
  const t1 = angle(1, 0, (x1 - cx1) / rx, (y1 - cy1) / ry);
  let dt = angle((x1 - cx1) / rx, (y1 - cy1) / ry, (-x1 - cx1) / rx, (-y1 - cy1) / ry);
  if (!sweep && dt > 0) dt -= 2 * Math.PI;
  if (sweep && dt < 0) dt += 2 * Math.PI;
  const out: Point[] = [];
  const n = Math.max(2, Math.ceil((Math.abs(dt) / (2 * Math.PI)) * steps * 2));
  for (let i = 1; i <= n; i++) {
    const t = t1 + (dt * i) / n;
    const px = rx * Math.cos(t);
    const py = ry * Math.sin(t);
    out.push({ x: cos * px - sin * py + cx, y: sin * px + cos * py + cy });
  }
  out[out.length - 1] = to;
  return out;
}

/** The corner points of a path, with curves cut into many short lines. */
export function flatten(d: string, steps = 24): Point[] {
  const tokens = d.match(/[MLQCA]|-?\d*\.?\d+(?:e-?\d+)?/gi) ?? [];
  const pts: Point[] = [];
  let i = 0;
  let cur: Point = { x: 0, y: 0 };
  const num = () => {
    const v = Number(tokens[i++]);
    if (Number.isNaN(v)) throw new Error(`Bad number in path: ${d}`);
    return v;
  };
  while (i < tokens.length) {
    const cmd = tokens[i++];
    switch (cmd) {
      case 'M':
        if (pts.length) throw new Error(`A stroke is one line; second M in: ${d}`);
        cur = { x: num(), y: num() };
        pts.push(cur);
        break;
      case 'L':
        cur = { x: num(), y: num() };
        pts.push(cur);
        break;
      case 'Q': {
        const c = { x: num(), y: num() };
        const e = { x: num(), y: num() };
        const s = cur;
        for (let k = 1; k <= steps; k++) {
          const t = k / steps;
          const u = 1 - t;
          pts.push({ x: u * u * s.x + 2 * u * t * c.x + t * t * e.x, y: u * u * s.y + 2 * u * t * c.y + t * t * e.y });
        }
        cur = e;
        break;
      }
      case 'C': {
        const c1 = { x: num(), y: num() };
        const c2 = { x: num(), y: num() };
        const e = { x: num(), y: num() };
        const s = cur;
        for (let k = 1; k <= steps; k++) {
          const t = k / steps;
          const u = 1 - t;
          pts.push({
            x: u * u * u * s.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * e.x,
            y: u * u * u * s.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * e.y,
          });
        }
        cur = e;
        break;
      }
      case 'A': {
        const rx = num();
        const ry = num();
        const rot = num();
        const large = num() !== 0;
        const sweep = num() !== 0;
        const e = { x: num(), y: num() };
        pts.push(...arcPoints(cur, rx, ry, rot, large, sweep, e, steps));
        cur = e;
        break;
      }
      default:
        throw new Error(`Unknown path command "${cmd}" in: ${d}`);
    }
  }
  return pts;
}

export function pathLength(pts: Point[]): number {
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += dist(pts[i - 1], pts[i]);
  return len;
}

/** Points along the line, `spacing` apart, always including both ends. */
export function resample(pts: Point[], spacing: number): Point[] {
  if (pts.length < 2) return pts.slice();
  const total = pathLength(pts);
  const n = Math.max(1, Math.round(total / spacing));
  const step = total / n;
  const out: Point[] = [pts[0]];
  let seg = 1;
  let segStart = 0;
  for (let k = 1; k < n; k++) {
    const target = k * step;
    while (seg < pts.length - 1 && segStart + dist(pts[seg - 1], pts[seg]) < target) {
      segStart += dist(pts[seg - 1], pts[seg]);
      seg++;
    }
    const a = pts[seg - 1];
    const b = pts[seg];
    const d = dist(a, b) || 1;
    const t = (target - segStart) / d;
    out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/** The distance from a point to the nearest place on a line of points. */
export function distanceToLine(p: Point, pts: Point[]): number {
  let best = Infinity;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const vx = b.x - a.x;
    const vy = b.y - a.y;
    const len2 = vx * vx + vy * vy;
    const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / len2));
    const d = Math.hypot(p.x - (a.x + vx * t), p.y - (a.y + vy * t));
    if (d < best) best = d;
  }
  if (pts.length === 1) best = dist(p, pts[0]);
  return best;
}

export { dist };
