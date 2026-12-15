// Shared parts for the animal drawings: the context handed to every family
// drawing function, poses and the small things most animals have (eyes, legs).
import { type Ctx, type Pt, ball, blob, clamp, curve, lerp, mix, oval, poly, shade, smooth, stroke, taper, zed } from './kit';

export type PoseName = 'idle' | 'walk' | 'eat' | 'sleep';
/** What the animal is doing: the pose and the time in seconds (for swinging legs, tails, blinking). */
export interface Frame {
  pose: PoseName;
  t: number;
}
/** The part of a Species that the drawing needs. */
export interface AnimalLook {
  id: string;
  shape: string;
  size: 1 | 2 | 3 | 4;
  colours: [string, string];
}

/** Everything a family drawing function gets. Drawing is at the origin (the feet / the water line), facing right. */
export interface A {
  ctx: Ctx;
  id: string;
  c1: string;
  c2: string;
  /** a darker and a lighter body colour, and the belly colour */
  dark: string;
  light: string;
  belly: string;
  /** the nominal length in pixels for this size */
  L: number;
  size: number;
  pose: PoseName;
  t: number;
  walk: boolean;
  eat: boolean;
  sleep: boolean;
  /** 0..1 how far into eating/sleeping the animal is (eased in by the time inside the pose) */
  /** a number that is the same every time for the same animal id (0..1) */
  seed: number;
  /** blinking now? */
  blink: boolean;
  has: (...parts: string[]) => boolean;
  /** whole words of the id ("barn-owl" has owl; "peafowl" does not) */
  word: (...words: string[]) => boolean;
}

export const SIZE_PX = [19, 28, 39, 54];

export function makeA(ctx: Ctx, s: AnimalLook, f: Frame): A {
  const id = s.id;
  const [c1, c2] = s.colours;
  let h = 7;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  const seed = (h % 1000) / 1000;
  const words = id.split('-');
  const blinkPhase = (f.t / 4.2 + seed) % 1;
  return {
    ctx, id, c1, c2,
    dark: shade(c1, 0.74),
    light: mix(c1, '#ffffff', 0.42),
    belly: mix(c1, '#fff4dc', 0.5),
    L: SIZE_PX[clamp(s.size, 1, 4) - 1],
    size: s.size,
    pose: f.pose,
    t: f.t,
    walk: f.pose === 'walk',
    eat: f.pose === 'eat',
    sleep: f.pose === 'sleep',
    seed,
    blink: f.pose === 'sleep' || blinkPhase > 0.965,
    has: (...parts) => parts.some((p) => id.includes(p)),
    word: (...ws) => ws.some((w) => words.includes(w)),
  };
}

/** A simple eye: dark with a spark, or a closed line when blinking/sleeping. */
export function eye(a: A, x: number, y: number, r: number, colour = '#1b1410', lid?: string): void {
  const { ctx } = a;
  if (a.blink) {
    stroke(ctx, [[x - r, y], [x, y + r * 0.45], [x + r, y - r * 0.1]], '#2a1c10', Math.max(0.8, r * 0.55));
    return;
  }
  // the big glossy cartoon eye: a bit larger, a soft dark rim, a warm lower glow, a big and a small highlight
  r *= 1.3;
  if (lid) oval(ctx, x, y, r * 1.45, r * 1.25, lid);
  ball(ctx, x, y, r * 1.12, 'rgba(30,18,10,0.55)', 0);
  ball(ctx, x, y, r, colour, 0);
  if (r > 1.2) ball(ctx, x - r * 0.05, y + r * 0.42, r * 0.38, 'rgba(255,210,150,0.35)', 0);
  if (r > 1.1) ball(ctx, x + r * 0.28, y - r * 0.34, r * 0.4, '#ffffff', 0);
  if (r > 1.6) ball(ctx, x - r * 0.35, y + r * 0.32, r * 0.16, 'rgba(255,255,255,0.85)', 0);
}

/** A cat-like eye: yellow with a slit. */
export function catEye(a: A, x: number, y: number, r: number, iris = '#e6c43a'): void {
  const { ctx } = a;
  if (a.blink) return eye(a, x, y, r);
  r *= 1.25;
  oval(ctx, x, y, r * 1.45, r * 1.2, 'rgba(30,18,10,0.55)', -0.2);
  oval(ctx, x, y, r * 1.35, r * 1.1, iris, -0.2);
  oval(ctx, x, y, r * 0.42, r * 1.0, '#141008', 0);
  ball(ctx, x + r * 0.5, y - r * 0.4, r * 0.32, '#fff', 0);
}

/** Zzz drifting up from a sleeper at (x, y). */
export function zzz(a: A, x: number, y: number, s: number): void {
  const k = (a.t * 0.5) % 1;
  for (let i = 0; i < 3; i++) {
    const p = (k + i / 3) % 1;
    const ctx = a.ctx;
    ctx.save();
    ctx.globalAlpha = Math.sin(p * Math.PI);
    zed(ctx, x + p * s * 2 + i * 0.5, y - p * s * 5, s * (0.5 + p * 0.5), '#ffffff');
    ctx.restore();
  }
}

/** Set while a picture is drawn for the inside of a water tank: no ripples, foam or ground shadows (the tank is the water). */
export const WET = { under: false };

/** Soft ground shadow of an animal of a given half length. */
export function groundShadow(a: A, rx: number, dx = 0, alpha = 0.24): void {
  if (WET.under) return;
  const { ctx } = a;
  // a small, soft, round contact shadow: dark in the middle, melting at the edge
  const ry = rx * 0.36;
  ctx.save();
  ctx.translate(dx, 0);
  ctx.scale(1, 0.36);
  const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  gr.addColorStop(0, `rgba(20,30,10,${alpha * 1.25})`);
  gr.addColorStop(0.6, `rgba(20,30,10,${alpha * 0.8})`);
  gr.addColorStop(1, 'rgba(20,30,10,0)');
  ctx.fillStyle = gr;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  void ry;
}

/** Walking phase (radians) for the animal. */
export const stepPhase = (a: A, speed = 1): number => a.t * lerp(9, 5.5, clamp(a.L / 54, 0, 1)) * speed;

/** A leg of two parts (a bent joint) from the hip to the foot. */
export function limb(ctx: Ctx, hip: Pt, foot: Pt, bend: number, w0: number, w1: number, fill: string): Pt {
  const mid: Pt = [(hip[0] + foot[0]) / 2 + bend, (hip[1] + foot[1]) / 2];
  taper(ctx, hip, mid, w0, w1, fill);
  taper(ctx, mid, foot, w1, w1 * 0.85, fill);
  ball(ctx, mid[0], mid[1], w1 * 0.55, fill, 0);
  return mid;
}

export { blob, curve, oval, poly, smooth };
