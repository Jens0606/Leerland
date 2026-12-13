// Small vector helpers for the model builders.
import type { V3 } from './model';

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const len = (a: V3): number => Math.hypot(a[0], a[1], a[2]);
export const norm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
/** Radians a second of the walk cycle for an animal of nominal length L (the same for every family, so that 12 pictures loop). */
export const omega = (L: number): number => lerp(9, 5.5, Math.max(0, Math.min(1, L / 54))) * 0.9;
export const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
export const smooth = (t: number): number => { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); };

/** The middle joint of a two-bone leg from `hip` to `foot` (lengths l1, l2), bent towards `bend`. */
export function ik2(hip: V3, foot: V3, l1: number, l2: number, bend: V3): V3 {
  const d = sub(foot, hip);
  const dist = Math.max(0.001, Math.min(len(d), l1 + l2 - 0.01));
  const dn = mul(d, 1 / (len(d) || 1));
  const a = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(l1 * l1 - a * a, 0));
  let perp = sub(bend, mul(dn, dot(bend, dn)));
  if (len(perp) < 1e-4) perp = [0, 1, 0];
  perp = norm(perp);
  return add(add(hip, mul(dn, a)), mul(perp, h));
}

/** A string to a number between 0 and 1 that is the same every time. */
export function seedOf(id: string): number {
  let h = 7;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return (h % 1000) / 1000;
}
