// Animals of the open water: whales and dolphins, sharks, rays, jellyfish, octopus, sea stars, seahorses,
// reef fish, seals, sea lions, walrus and manatee. Drawn at the water line, facing right.
import { type A, WET, eye, groundShadow, zzz } from './animal-kit';
import { type Ctx, type Pt, ball, blob, curve, mix, oval, poly, shade, stroke, taper } from './kit';

/** A ring of ripples on the water at the origin. */
export function ripples(a: A, rx: number, y = 0): void {
  if (WET.under) return;
  const { ctx } = a;
  const k = (a.t * 0.6) % 1;
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1;
  for (const o of [0, 0.5]) {
    const p = (k + o) % 1;
    ctx.globalAlpha = 1 - p;
    ctx.beginPath();
    ctx.ellipse(0, y, rx * (0.7 + p * 0.5), rx * (0.7 + p * 0.5) * 0.36, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/** The path of a smooth closed shape through the points (like blob, without filling). */
function bpath(ctx: Ctx, pts: Pt[]): void {
  const n = pts.length;
  ctx.beginPath();
  ctx.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
  }
  ctx.closePath();
}
/** Runs `fn` with the drawing clipped to a smooth shape. */
function within(ctx: Ctx, pts: Pt[], fn: () => void): void {
  ctx.save();
  bpath(ctx, pts);
  ctx.clip();
  fn();
  ctx.restore();
}
const scaled = (pts: Array<[number, number]>, w: number, h: number, cy = 0): Pt[] => pts.map(([x, y]) => [x * w, cy + y * h]);

/** A little foam at the water line under a floating animal. */
function foam(a: A, x0: number, x1: number, y: number): void {
  if (WET.under) return;
  const { ctx } = a;
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const x = x0 + ((x1 - x0) * (i + 0.5)) / 4 + Math.sin(a.t * 2 + i) * 1.5;
    ctx.beginPath();
    ctx.moveTo(x - 3, y + (i % 2));
    ctx.quadraticCurveTo(x, y - 1.5, x + 3, y + (i % 2));
    ctx.stroke();
  }
}

// ---------------------------------------------------------------- whales and dolphins

type CKind = 'dolphin' | 'orca' | 'beluga' | 'narwhal' | 'humpback' | 'right' | 'blue';
const Wd: Record<CKind, [number, number]> = { dolphin: [0.66, 0.2], orca: [0.76, 0.22], beluga: [0.62, 0.19], narwhal: [0.66, 0.18], humpback: [0.95, 0.24], right: [0.92, 0.27], blue: [1.0, 0.2] };

function cetacean(a: A, kind: CKind): void {
  const { ctx, L } = a;
  const [wk, hk] = Wd[kind];
  const w = L * wk;
  const h = L * hk;
  const big = kind === 'humpback' || kind === 'right' || kind === 'blue';
  const arc = a.walk ? Math.sin(a.t * 2.2) : 0;
  const cy = -h * 1.05 - L * 0.06 - arc * L * 0.16 + Math.sin(a.t * 1.3) * 0.8;
  const tilt = -arc * 0.28;
  ripples(a, w * 0.95);
  if (big && !a.walk) {
    // the blow
    const k = (a.t * 0.5) % 1;
    ctx.globalAlpha = Math.sin(k * Math.PI) * 0.85;
    for (const s of [-1, 1]) curve(ctx, [[w * 0.22, cy - h * 1.05], [w * 0.22 + s * 3, cy - h - 8 * k - 6], [w * 0.22 + s * 9, cy - h - 3 * k]], '#e8f6ff', 1.6);
    ctx.globalAlpha = 1;
  }
  ctx.save();
  ctx.translate(0, cy);
  ctx.rotate(tilt);
  const wag = Math.sin(a.t * (a.walk ? 7 : 2.6)) * 0.22;
  const dark = shade(a.c1, 0.8);

  // profile of the body: [x in w, y in h] from the tail along the back to the nose, and back along the belly
  let up: Array<[number, number]>;
  let lo: Array<[number, number]>;
  switch (kind) {
    case 'orca':
      up = [[-1.0, -0.05], [-0.72, -0.5], [-0.3, -0.95], [0.15, -1.02], [0.6, -0.9], [0.92, -0.6], [1.1, -0.25]];
      lo = [[1.12, 0.05], [0.9, 0.4], [0.5, 0.85], [0, 1.0], [-0.5, 0.62], [-0.85, 0.25]];
      break;
    case 'beluga':
      up = [[-1.0, 0.0], [-0.7, -0.5], [-0.25, -0.88], [0.3, -0.92], [0.62, -0.85], [0.82, -1.08], [1.02, -0.8], [1.13, -0.38]];
      lo = [[1.12, -0.05], [0.95, 0.25], [0.6, 0.62], [0.1, 1.0], [-0.4, 0.8], [-0.8, 0.3]];
      break;
    case 'narwhal':
      up = [[-1.0, 0.0], [-0.7, -0.5], [-0.25, -0.9], [0.3, -0.95], [0.65, -0.85], [0.88, -0.85], [1.05, -0.55], [1.12, -0.25]];
      lo = [[1.1, 0.0], [0.95, 0.3], [0.6, 0.65], [0.1, 1.0], [-0.4, 0.8], [-0.8, 0.3]];
      break;
    case 'humpback':
      up = [[-1.0, 0.0], [-0.75, -0.35], [-0.4, -0.75], [-0.1, -1.0], [0.25, -0.8], [0.65, -0.7], [0.98, -0.5], [1.14, -0.22]];
      lo = [[1.14, 0.1], [0.92, 0.42], [0.6, 0.95], [0.1, 1.2], [-0.4, 0.85], [-0.8, 0.3]];
      break;
    case 'right':
      up = [[-1.0, 0.0], [-0.72, -0.4], [-0.35, -0.85], [0.1, -1.0], [0.5, -0.9], [0.85, -0.8], [1.1, -0.55], [1.16, -0.2]];
      lo = [[1.14, 0.1], [0.95, 0.5], [0.55, 1.0], [0.05, 1.18], [-0.45, 0.8], [-0.82, 0.3]];
      break;
    case 'blue':
      up = [[-1.0, 0.0], [-0.72, -0.4], [-0.3, -0.85], [0.2, -0.95], [0.65, -0.7], [1.0, -0.5], [1.18, -0.2]];
      lo = [[1.18, 0.05], [0.9, 0.4], [0.5, 0.85], [0, 1.05], [-0.5, 0.7], [-0.85, 0.3]];
      break;
    default:
      up = [[-1.0, -0.05], [-0.72, -0.45], [-0.3, -0.9], [0.12, -1.02], [0.5, -0.88], [0.7, -0.72], [0.84, -0.62], [1.0, -0.28]];
      lo = [[1.0, -0.02], [0.8, 0.22], [0.62, 0.56], [0.25, 0.92], [-0.15, 0.95], [-0.58, 0.56], [-0.86, 0.25]];
  }
  const outline = scaled([...up, ...lo], w, h);

  // far flipper
  const flip = (colour: string, far: boolean): void => {
    const fx = w * (big ? 0.3 : 0.28);
    const fy = h * 0.55;
    const len = kind === 'humpback' ? w * 0.72 : big ? w * 0.4 : kind === 'orca' ? w * 0.34 : w * 0.28;
    const wid = kind === 'humpback' ? h * 0.2 : kind === 'orca' || kind === 'right' || kind === 'beluga' ? h * 0.42 : h * 0.26;
    ctx.save();
    ctx.translate(fx + (far ? w * 0.1 : 0), fy);
    ctx.rotate(far ? 1.7 : 1.95 + Math.sin(a.t * 2) * 0.05);
    blob(ctx, [[0, -wid * 0.5], [len * 0.5, -wid * 0.7], [len, -wid * 0.1], [len * 0.95, wid * 0.3], [len * 0.4, wid * 0.7], [0, wid * 0.5]], colour, 'rgba(0,0,0,0.2)');
    ctx.restore();
  };
  flip(shade(a.c1, 0.7), true);

  // tail stock and flukes: the tail is raised and the flukes lie flat, drawn as a wide crescent with a notch
  ctx.save();
  ctx.translate(-w * 0.98, -h * 0.02);
  ctx.rotate(wag - 0.32);
  const fl = h * (big ? 1.9 : 1.45);
  blob(ctx, [[w * 0.18, 0], [-w * 0.04, -fl * 0.3], [-w * 0.2, -fl * 0.95], [-w * 0.3, -fl * 1.25], [-w * 0.2, -fl * 0.55], [-w * 0.1, -fl * 0.05]], dark, 'rgba(0,0,0,0.25)');
  blob(ctx, [[w * 0.18, 0], [-w * 0.04, fl * 0.2], [-w * 0.2, fl * 0.6], [-w * 0.3, fl * 0.85], [-w * 0.2, fl * 0.36], [-w * 0.1, fl * 0.03]], shade(a.c1, 0.9), 'rgba(0,0,0,0.25)');
  if (kind === 'humpback') { stroke(ctx, [[-w * 0.05, -fl * 0.2], [-w * 0.25, -fl * 0.9]], '#f4f4ee', 1); stroke(ctx, [[-w * 0.05, fl * 0.15], [-w * 0.25, fl * 0.7]], '#f4f4ee', 0.9); }
  ctx.restore();

  // body
  blob(ctx, outline, a.c1, 'rgba(0,0,0,0.25)');
  // belly
  const bellyCol = kind === 'orca' ? '#fbfbf8' : kind === 'beluga' ? a.c1 : kind === 'humpback' ? '#e6eaee' : kind === 'right' ? '#d8d8d8' : kind === 'narwhal' ? mix(a.c1, '#ffffff', 0.5) : a.light;
  if (kind !== 'beluga') {
    within(ctx, outline, () => {
      ctx.beginPath();
      ctx.moveTo(w * 1.3, h * 0.0);
      ctx.bezierCurveTo(w * 0.8, h * 0.12, w * 0.3, h * 0.25, -w * 0.2, h * (kind === 'orca' ? -0.05 : 0.3));
      if (kind === 'orca') ctx.lineTo(-w * 0.5, -h * 0.25);
      ctx.bezierCurveTo(-w * 0.8, h * 0.2, -w * 1.1, h * 0.1, -w * 1.1, h * 0.1);
      ctx.lineTo(-w * 1.1, h * 2);
      ctx.lineTo(w * 1.3, h * 2);
      ctx.closePath();
      ctx.fillStyle = bellyCol;
      ctx.fill();
    });
  }
  if (kind === 'beluga') {
    // creases at the neck and a soft shine
    stroke(ctx, [[w * 0.62, -h * 0.5], [w * 0.55, -h * 0.1], [w * 0.62, h * 0.4]], 'rgba(120,130,140,0.35)', 0.9);
    oval(ctx, -w * 0.1, -h * 0.55, w * 0.35, h * 0.12, 'rgba(255,255,255,0.55)', -0.05);
  }
  if (kind === 'orca') {
    oval(ctx, w * 0.5, -h * 0.4, w * 0.2, h * 0.17, '#ffffff', -0.35);
    oval(ctx, -w * 0.12, -h * 0.82, w * 0.22, h * 0.13, '#b9bec6', -0.2);
  }
  if (kind === 'narwhal') {
    for (let i = 0; i < 16; i++) ball(ctx, -w * 0.8 + (i % 8) * w * 0.22 + (i > 7 ? w * 0.1 : 0), -h * (0.55 - (i > 7 ? -0.2 : 0.15)) + Math.sin(i * 2.3) * h * 0.18, h * 0.1 + (i % 3) * 0.2, a.c2, 0);
  }
  if (kind === 'humpback' || kind === 'right') {
    // grooves under the chin and belly (humpback) / white callosities on the head (right whale)
    if (kind === 'humpback') {
      for (let i = 0; i < 6; i++) curve(ctx, [[w * 1.05, h * (0.08 + i * 0.03)], [w * 0.5, h * (0.42 + i * 0.13)], [-w * 0.1, h * (0.78 + i * 0.07)]], 'rgba(40,60,90,0.4)', 0.8);
      for (let i = 0; i < 5; i++) ball(ctx, w * (1.02 - i * 0.07), -h * (0.4 - i * 0.02), 1, '#cdd6de', 0);
    } else {
      for (const [x, y, r] of [[0.98, -0.55, 0.14], [0.78, -0.72, 0.11], [0.9, 0.06, 0.1], [0.62, -0.85, 0.08]] as const) oval(ctx, w * x, h * y, h * r * 1.5, h * r, '#e8e4d6', 0);
    }
  }
  // dorsal fin
  if (kind === 'orca') poly(ctx, [[-w * 0.18, -h * 0.95], [-w * 0.08, -h * 3.1], [w * 0.2, -h * 0.9]], dark);
  else if (kind === 'dolphin') blob(ctx, [[-w * 0.3, -h * 0.9], [-w * 0.18, -h * 1.7], [w * 0.0, -h * 2.05], [w * 0.1, -h * 1.8], [-w * 0.06, -h * 1.45], [w * 0.2, -h * 0.9]], dark, false);
  else if (kind === 'humpback') poly(ctx, [[-w * 0.3, -h * 0.85], [-w * 0.2, -h * 1.5], [-w * 0.08, -h * 1.25], [-w * 0.02, -h * 0.95]], dark);
  else if (kind === 'blue') poly(ctx, [[-w * 0.65, -h * 0.55], [-w * 0.58, -h * 0.85], [-w * 0.45, -h * 0.55]], dark);
  else if (kind === 'beluga' || kind === 'narwhal') poly(ctx, [[-w * 0.3, -h * 0.9], [-w * 0.1, -h * 1.12], [w * 0.1, -h * 0.9]], dark);
  // near flipper
  flip(kind === 'humpback' ? '#f1f3f4' : shade(a.c1, 0.85), false);
  // mouth and eye
  if (kind === 'right') curve(ctx, [[w * 1.14, -h * 0.05], [w * 0.8, -h * 0.4], [w * 0.4, h * 0.05]], 'rgba(20,20,20,0.55)', 1);
  else if (big) curve(ctx, [[w * 1.14, h * 0.12], [w * 0.8, h * 0.22], [w * 0.55, h * 0.34]], 'rgba(20,20,20,0.5)', 0.9);
  else if (kind === 'dolphin') curve(ctx, [[w * 1.0, h * 0.0], [w * 0.8, h * 0.14], [w * 0.68, h * 0.12]], 'rgba(20,20,20,0.5)', 0.9);
  else curve(ctx, [[w * 1.08, h * 0.0], [w * 0.9, h * 0.22], [w * 0.74, h * 0.2]], 'rgba(20,20,20,0.5)', 0.9);
  const ex = kind === 'dolphin' ? 0.66 : kind === 'orca' ? 0.62 : 0.78;
  const ey = kind === 'dolphin' ? -h * 0.18 : kind === 'orca' ? -h * 0.3 : big ? h * 0.2 : -h * 0.06;
  eye(a, w * ex, ey, Math.max(1.1, h * (big ? 0.1 : 0.14)));
  if (kind === 'narwhal') {
    // the long spiral tusk
    const tx = w * 1.12;
    const ty = -h * 0.28;
    stroke(ctx, [[tx - 2, ty], [tx + w * 1.0, ty - h * 0.5]], '#f4ecd6', Math.max(2.2, h * 0.2));
    for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9; stroke(ctx, [[tx + w * u * 1.0 - 1, ty - h * 0.5 * u + 1.2], [tx + w * u * 1.0 + 1, ty - h * 0.5 * u - 1.2]], '#c9b88e', 0.8); }
  }
  if (a.sleep) zzz(a, w * 0.9, -h * 2.2, 2.5);
  ctx.restore();
  foam(a, -w * 0.6, w * 0.7, 0);
}

export const dolphin = (a: A): void => cetacean(a, a.has('orca', 'killer') ? 'orca' : a.has('beluga') ? 'beluga' : a.has('narwhal') ? 'narwhal' : 'dolphin');
export const whale = (a: A): void => cetacean(a, a.has('right') ? 'right' : a.has('blue') ? 'blue' : 'humpback');

// ---------------------------------------------------------------- sharks

export function shark(a: A): void {
  const { ctx, L } = a;
  const hammer = a.has('hammer');
  const whale = a.has('whale');
  const tiger = a.has('ragged', 'tiger');
  const w = L * (whale ? 0.9 : 0.78);
  const h = L * (whale ? 0.26 : 0.19);
  const cy = -h * 1.1 - L * 0.04 + Math.sin(a.t * 1.2) * 0.8;
  const wag = Math.sin(a.t * (a.walk ? 6 : 3)) * 0.14;
  ripples(a, w * 0.9);
  ctx.save();
  ctx.translate(0, cy);
  const dark = shade(a.c1, 0.78);
  // tail: tall upper lobe, short lower lobe
  ctx.save();
  ctx.translate(-w * 0.92, 0);
  ctx.rotate(wag * 1.5);
  blob(ctx, [[w * 0.25, h * 0.05], [-w * 0.05, -h * 0.6], [-w * 0.42, -h * 2.5], [-w * 0.34, -h * 1.0], [-w * 0.3, 0], [-w * 0.34, h * 0.65], [-w * 0.05, h * 0.55]], dark, 'rgba(0,0,0,0.25)');
  ctx.restore();
  const up: Array<[number, number]> = hammer
    ? [[-0.95, -0.05], [-0.6, -0.5], [-0.1, -0.95], [0.4, -0.85], [0.8, -0.5]]
    : [[-0.95, -0.05], [-0.6, -0.55], [-0.1, -1.0], [0.4, -0.95], [0.8, -0.55], [1.05, -0.2]];
  const lo: Array<[number, number]> = hammer
    ? [[0.8, 0.2], [0.4, 0.75], [-0.2, 0.85], [-0.6, 0.45]]
    : [[1.08, 0.1], [0.75, 0.55], [0.3, 0.85], [-0.2, 0.85], [-0.6, 0.45]];
  const outline = scaled([...up, ...lo], w, h);
  // pectoral fin behind (far)
  poly(ctx, [[w * 0.12, h * 0.5], [w * 0.0, h * 1.75], [w * 0.4, h * 0.55]], shade(a.c1, 0.68));
  blob(ctx, outline, a.c1, 'rgba(0,0,0,0.25)');
  within(ctx, outline, () => {
    ctx.beginPath();
    ctx.moveTo(w * 1.3, h * 0.05);
    ctx.bezierCurveTo(w * 0.7, h * 0.2, w * 0.2, h * 0.3, -w * 0.5, h * 0.2);
    ctx.lineTo(-w * 1.1, h * 0.1);
    ctx.lineTo(-w * 1.1, h * 2);
    ctx.lineTo(w * 1.3, h * 2);
    ctx.closePath();
    ctx.fillStyle = '#f6f4ec';
    ctx.fill();
  });
  if (whale) {
    // a wide flat mouth and white spots in rows, pale stripes
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) ball(ctx, -w * 0.5 + i * w * 0.27 + (j % 2) * w * 0.1, -h * 0.75 + j * h * 0.42, 1.2, '#fffbe8', 0);
    for (const x of [-0.3, 0.1, 0.5]) stroke(ctx, [[w * x, -h * 0.95], [w * x, -h * 0.1]], 'rgba(255,255,255,0.32)', 1);
    stroke(ctx, [[w * 1.0, h * 0.05], [w * 0.68, h * 0.18]], '#1f2a36', 1.6);
  }
  if (tiger) for (let i = 0; i < 4; i++) stroke(ctx, [[-w * (0.1 + i * 0.2), -h * 0.9], [-w * (0.12 + i * 0.2), -h * 0.2]], 'rgba(60,50,40,0.4)', 1.2);
  // dorsal fin
  blob(ctx, [[-w * 0.12, -h * 0.95], [w * 0.1, -h * 2.9], [w * 0.2, -h * 2.4], [w * 0.38, -h * 0.9]], dark, false);
  // pectoral fin near
  poly(ctx, [[w * 0.25, h * 0.45], [w * 0.0, h * 1.9], [w * 0.5, h * 0.7]], dark);
  if (hammer) {
    // the hammer
    blob(ctx, [[w * 0.62, -h * 0.45], [w * 0.86, -h * 1.5], [w * 1.12, -h * 1.7], [w * 1.2, -h * 0.9], [w * 1.12, h * 0.2], [w * 1.0, h * 1.0], [w * 0.78, h * 0.8], [w * 0.66, h * 0.1]], a.c1, 'rgba(0,0,0,0.3)');
    oval(ctx, w * 1.0, h * 0.5, w * 0.18, h * 0.22, a.light, 0.3);
    eye(a, w * 1.13, -h * 1.55, 1.3);
    eye(a, w * 1.1, h * 0.75, 1.3);
  } else if (whale) {
    eye(a, w * 0.9, -h * 0.28, 1.1);
  } else {
    eye(a, w * 0.8, -h * 0.28, Math.max(1.2, h * 0.1), '#111', '#e8e4d0');
    // gills and the toothy grin
    for (let i = 0; i < 4; i++) stroke(ctx, [[w * (0.42 - i * 0.06), -h * 0.2], [w * (0.4 - i * 0.06), h * 0.3]], 'rgba(0,0,0,0.3)', 0.8);
    curve(ctx, [[w * 1.0, h * 0.35], [w * 0.8, h * 0.55], [w * 0.58, h * 0.4]], '#3a1c1c', 1.2);
    for (let i = 0; i < 5; i++) poly(ctx, [[w * (0.96 - i * 0.075), h * 0.38 + i * 0.4], [w * (0.91 - i * 0.075), h * 0.46 + i * 0.4], [w * (0.935 - i * 0.075), h * 0.68 + i * 0.4]], '#fff');
    if (tiger) for (let i = 0; i < 3; i++) poly(ctx, [[w * (0.6 + i * 0.1), h * 0.42], [w * (0.58 + i * 0.1), h * 0.78], [w * (0.64 + i * 0.1), h * 0.42]], '#fffaf0');
  }
  ctx.restore();
  foam(a, -w * 0.6, w * 0.7, 0);
  if (a.sleep) zzz(a, w * 0.8, cy - h * 2, 2.5);
}

// ---------------------------------------------------------------- rays (from above)

export function ray(a: A): void {
  const { ctx, L } = a;
  const manta = a.has('manta');
  const r = L * (manta ? 0.62 : a.size === 1 ? 0.6 : 0.48);
  const beat = Math.sin(a.t * (a.walk ? 4 : 2) + a.seed * 6);
  const cy = -L * 0.2 + Math.sin(a.t * 1.3) * 0.8;
  ripples(a, r * 1.3);
  ctx.save();
  ctx.translate(0, cy);
  ctx.scale(1, 0.62);
  const wing = r * (manta ? 1.25 : 0.85);
  const dark = shade(a.c1, 0.8);
  // the tail
  const sway = Math.sin(a.t * 3) * 2;
  curve(ctx, [[-r * 0.8, 0], [-r * 1.5, sway * 0.5], [-r * (manta ? 1.9 : 2.5), sway]], dark, manta ? 1.6 : 2.2);
  if (!manta) poly(ctx, [[-r * 1.6, sway * 0.5 - 1], [-r * 1.85, sway * 0.7], [-r * 1.6, sway * 0.5 + 1]], '#c9bfa8');
  // the body disc with flapping wing tips
  const flap = beat * r * 0.28;
  const pts: Array<[number, number]> = manta
    ? [[r * 0.95, 0], [r * 0.4, -wing * 0.5], [-r * 0.1, -wing - flap], [-r * 0.55, -wing * 0.55 - flap * 0.5], [-r * 0.85, 0], [-r * 0.55, wing * 0.55 + flap * 0.5], [-r * 0.1, wing + flap], [r * 0.4, wing * 0.5]]
    : [[r * 1.0, 0], [r * 0.6, -wing * 0.75], [-r * 0.1, -wing - flap * 0.5], [-r * 0.8, -wing * 0.6], [-r * 0.9, 0], [-r * 0.8, wing * 0.6], [-r * 0.1, wing + flap * 0.5], [r * 0.6, wing * 0.75]];
  blob(ctx, pts, a.c1, 'rgba(0,0,0,0.3)');
  within(ctx, pts, () => { ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(-r * 2, -wing * 2, r * 4, wing * 1.0); });
  if (manta) {
    oval(ctx, r * 0.15, 0, r * 0.45, wing * 0.35, a.c2, 0);
    for (const [x, y] of [[-0.35, -0.5], [-0.2, 0.55], [0.1, -0.3]] as const) ball(ctx, r * x, wing * y, 1.1, 'rgba(255,255,255,0.4)', 0);
    // the two horn-like head fins and the wide mouth
    poly(ctx, [[r * 0.9, -wing * 0.18], [r * 1.35, -wing * 0.32], [r * 1.0, -wing * 0.05]], dark);
    poly(ctx, [[r * 0.9, wing * 0.18], [r * 1.35, wing * 0.32], [r * 1.0, wing * 0.05]], dark);
    for (const s of [-1, 1]) { ball(ctx, r * 0.78, s * wing * 0.2, 1.7, '#14181f', 0); ball(ctx, r * 0.76, s * wing * 0.2 - 0.5, 0.5, '#fff', 0); }
  } else {
    for (let i = 0; i < 9; i++) ball(ctx, -r * 0.5 + (i % 3) * r * 0.45, -wing * 0.35 + Math.floor(i / 3) * wing * 0.35, r * 0.07, a.c2, 0);
    oval(ctx, r * 0.15, 0, r * 0.2, wing * 0.25, a.c2, 0);
    for (const s of [-1, 1]) { ball(ctx, r * 0.62, s * wing * 0.16, 1.7, '#14181f', 0); }
  }
  ctx.restore();
  if (a.sleep) zzz(a, r * 0.8, cy - r * 0.5, 2.2);
}

// ---------------------------------------------------------------- jellyfish

export function jelly(a: A): void {
  const { ctx, L } = a;
  const r = L * 0.52;
  const pulse = Math.sin(a.t * 3);
  const bob = Math.sin(a.t * 1.4 + a.seed * 5) * 1.5;
  const cy = -L * 0.62 + bob;
  ripples(a, r * 1.1);
  const bh = r * (0.82 - pulse * 0.07);
  const bw = r * (1 + pulse * 0.06);
  // long thin tentacles
  for (let i = -3; i <= 3; i++) {
    const x = i * bw * 0.26;
    curve(ctx, [[x, cy], [x + Math.sin(a.t * 2.2 + i) * 2, cy + r * 0.8], [x * 1.1 + Math.sin(a.t * 2 + i * 1.7) * 3, cy + r * 1.6], [x * 0.9 + Math.sin(a.t * 2.4 + i) * 3, cy + r * 2.1]], mix(a.c2, '#ffffff', 0.35), 0.9);
  }
  // frilly oral arms
  for (const i of [-1, 0, 1]) {
    const x = i * bw * 0.28;
    blob(ctx, [[x - 1.6, cy], [x - 2.2 + Math.sin(a.t * 2 + i) * 1.5, cy + r * 0.8], [x + Math.sin(a.t * 2 + i + 1) * 2, cy + r * 1.3], [x + 2.2, cy + r * 0.7], [x + 1.6, cy]], mix(a.c1, '#ffffff', 0.45), false);
  }
  // the bell
  const bell: Pt[] = [[-bw, cy], [-bw * 0.85, cy - bh * 0.7], [-bw * 0.4, cy - bh * 1.05], [0, cy - bh * 1.1], [bw * 0.4, cy - bh * 1.05], [bw * 0.85, cy - bh * 0.7], [bw, cy], [bw * 0.7, cy + bh * 0.18], [0, cy + bh * 0.1], [-bw * 0.7, cy + bh * 0.18]];
  ctx.save();
  ctx.globalAlpha = 0.9;
  blob(ctx, bell, mix(a.c1, '#ffffff', 0.15), 'rgba(255,255,255,0.7)');
  ctx.globalAlpha = 1;
  // four rings inside (the moon jelly's clover) and a rim of tiny scallops
  for (const [x, y] of [[-0.25, -0.35], [0.25, -0.35], [-0.2, -0.05], [0.2, -0.05]] as const) {
    ball(ctx, bw * x, cy + bh * y - bh * 0.2, bw * 0.17, mix(a.c2, '#c07ad8', 0.45), 0);
    ball(ctx, bw * x, cy + bh * y - bh * 0.2, bw * 0.09, mix(a.c2, '#ffffff', 0.5), 0);
  }
  for (let i = 0; i < 9; i++) ball(ctx, -bw * 0.9 + i * bw * 0.225, cy + bh * 0.06 + (i % 2) * 0.8, 1.1, 'rgba(255,255,255,0.8)', 0);
  oval(ctx, -bw * 0.32, cy - bh * 0.78, bw * 0.3, bh * 0.13, 'rgba(255,255,255,0.7)', -0.3);
  ctx.restore();
  if (a.sleep) zzz(a, bw, cy - bh * 1.2, 2);
}

// ---------------------------------------------------------------- octopus

export function octopus(a: A): void {
  const { ctx, L } = a;
  const r = L * 0.34;
  const cy = -L * 0.4 + Math.sin(a.t * 1.6) * 1.2;
  ripples(a, r * 1.8);
  const dark = shade(a.c1, 0.78);
  // eight curling arms
  for (let i = 0; i < 8; i++) {
    const u = (i - 3.5) / 3.5;
    const x0 = u * r * 0.7;
    const sw = Math.sin(a.t * (a.walk ? 5 : 2.4) + i * 1.3) * (a.walk ? 4 : 2.2);
    const out = u * r * 1.9;
    const pts: Pt[] = [[x0, cy + r * 0.5], [x0 + out * 0.4 + sw, cy + r * 1.05], [x0 + out * 0.9 + sw * 0.6, cy + r * 1.35], [x0 + out * 1.15 + (u > 0 ? r * 0.4 : -r * 0.4) + sw, cy + r * 1.2]];
    curve(ctx, pts, i % 2 ? a.c1 : dark, r * 0.38);
    curve(ctx, pts.map(([x, y]) => [x, y + r * 0.1] as Pt), mix(a.c2, a.c1, 0.4), r * 0.1);
  }
  // the mantle (head)
  blob(ctx, [[-r * 0.95, cy + r * 0.45], [-r * 1.0, cy - r * 0.2], [-r * 0.7, cy - r * 0.95], [-r * 0.1, cy - r * 1.45], [r * 0.5, cy - r * 1.2], [r * 0.95, cy - r * 0.4], [r * 0.95, cy + r * 0.45], [0, cy + r * 0.75]], a.c1, 'rgba(0,0,0,0.28)');
  for (const [x, y, s] of [[-0.35, -0.7, 0.11], [0.2, -0.95, 0.09], [-0.7, -0.15, 0.08], [0.55, -0.55, 0.1], [0.05, -0.4, 0.07]] as const) ball(ctx, r * x, cy + r * y, r * s, a.c2, 0);
  oval(ctx, -r * 0.3, cy - r * 1.0, r * 0.3, r * 0.14, 'rgba(255,255,255,0.35)', -0.5);
  // big cartoon eyes
  for (const x of [-0.35, 0.35]) {
    if (a.blink) { stroke(ctx, [[r * (x - 0.22), cy + r * 0.05], [r * (x + 0.22), cy + r * 0.05]], '#2a1c10', 1.2); continue; }
    ball(ctx, r * x, cy + r * 0.05, r * 0.27, '#fffdf4', 0);
    ball(ctx, r * (x + 0.07), cy + r * 0.08, r * 0.14, '#14110c', 0);
    ball(ctx, r * (x + 0.1), cy + r * 0.03, r * 0.045, '#fff', 0);
  }
  curve(ctx, [[-r * 0.2, cy + r * 0.45], [0, cy + r * 0.55], [r * 0.2, cy + r * 0.45]], 'rgba(60,20,10,0.5)', 0.9);
  if (a.sleep) zzz(a, r, cy - r * 1.3, 2);
}

// ---------------------------------------------------------------- starfish

export function starfish(a: A): void {
  const { ctx, L } = a;
  const r = L * 0.62;
  groundShadow(a, r * 1.0, 0, 0.14);
  ctx.save();
  ctx.translate(0, -r * 0.34);
  ctx.scale(1, 0.62);
  ctx.rotate(Math.sin(a.t * 0.3) * 0.05 + 0.3);
  const arms = 5;
  const pts: Pt[] = [];
  for (let i = 0; i < arms; i++) {
    const an = (i * 2 * Math.PI) / arms - Math.PI / 2;
    const bn = an + Math.PI / arms;
    pts.push([Math.cos(an) * r * 1.35, Math.sin(an) * r * 1.35]);
    pts.push([Math.cos(bn) * r * 0.45, Math.sin(bn) * r * 0.45]);
  }
  blob(ctx, pts, a.c1, 'rgba(90,30,10,0.4)');
  for (let i = 0; i < arms; i++) {
    const an = (i * 2 * Math.PI) / arms - Math.PI / 2;
    stroke(ctx, [[Math.cos(an) * r * 0.25, Math.sin(an) * r * 0.25], [Math.cos(an) * r * 1.15, Math.sin(an) * r * 1.15]], mix(a.c2, a.c1, 0.3), r * 0.13);
    for (let j = 1; j <= 4; j++) ball(ctx, Math.cos(an) * r * j * 0.27 + Math.cos(an + 1.57) * r * 0.1, Math.sin(an) * r * j * 0.27 + Math.sin(an + 1.57) * r * 0.1, r * 0.055, a.c2, 0);
  }
  ball(ctx, 0, 0, r * 0.24, a.c2, 0.2);
  ctx.restore();
  eye(a, r * 0.1, -r * 0.4, 0.01);
  if (a.sleep) zzz(a, r, -r * 0.8, 2);
}

// ---------------------------------------------------------------- seahorse

export function seahorse(a: A): void {
  const { ctx, L } = a;
  const r = L * 0.62;
  const sway = Math.sin(a.t * 1.6) * 0.06;
  ripples(a, r * 0.9);
  ctx.save();
  ctx.translate(0, 0);
  ctx.rotate(sway);
  const dark = shade(a.c1, 0.75);
  // curled tail
  const tail: Pt[] = [[-r * 0.05, -r * 0.95], [r * 0.25, -r * 0.55], [r * 0.2, -r * 0.2], [-r * 0.12, -r * 0.05], [-r * 0.38, -r * 0.25], [-r * 0.3, -r * 0.5]];
  curve(ctx, tail, a.c1, r * 0.3);
  curve(ctx, [tail[2], tail[3], tail[4], tail[5]], dark, r * 0.2);
  // belly and back
  blob(ctx, [[-r * 0.42, -r * 1.55], [r * 0.05, -r * 1.78], [r * 0.45, -r * 1.35], [r * 0.4, -r * 0.85], [r * 0.05, -r * 0.7], [-r * 0.35, -r * 0.95], [-r * 0.5, -r * 1.3]], a.c1, 'rgba(0,0,0,0.25)');
  for (let i = 0; i < 5; i++) stroke(ctx, [[-r * 0.42, -r * (1.45 - i * 0.14)], [r * 0.38, -r * (1.35 - i * 0.14)]], dark, 0.8);
  oval(ctx, r * 0.18, -r * 1.2, r * 0.17, r * 0.4, mix(a.c1, '#fff4dc', 0.55), 0.1);
  // dorsal fin (fluttering)
  const fl = Math.sin(a.t * 12) * 1.2;
  blob(ctx, [[-r * 0.38, -r * 1.35], [-r * 0.85 + fl, -r * 1.4], [-r * 0.88, -r * 1.1 + fl], [-r * 0.45, -r * 1.0]], mix(a.c2, '#ffffff', 0.25), 'rgba(0,0,0,0.2)');
  // the horse-like head with a long snout and a crown
  ball(ctx, r * 0.1, -r * 1.85, r * 0.36, a.c1, 0.1);
  stroke(ctx, [[r * 0.25, -r * 1.85], [r * 0.95, -r * 1.7]], a.c1, r * 0.22);
  ball(ctx, r * 0.95, -r * 1.7, r * 0.12, shade(a.c1, 0.9), 0);
  for (let i = 0; i < 3; i++) poly(ctx, [[-r * (0.15 - i * 0.12), -r * 2.1], [-r * (0.2 - i * 0.12), -r * (2.45 - (i % 2) * 0.08)], [-r * (0.0 - i * 0.12), -r * 2.12]], a.c2);
  stroke(ctx, [[-r * 0.1, -r * 1.6], [-r * 0.35, -r * 1.45]], a.c2, r * 0.1);
  eye(a, r * 0.18, -r * 1.9, Math.max(1.1, r * 0.1));
  ctx.restore();
  if (a.sleep) zzz(a, r, -r * 2.4, 2);
}

// ---------------------------------------------------------------- reef fish

export function fish(a: A): void {
  const { ctx, L } = a;
  const clown = a.has('clown');
  const tang = a.has('tang', 'doctor');
  const puffer = a.has('puffer', 'blowfish');
  const angel = a.has('angel', 'discus');
  const wag = Math.sin(a.t * (a.walk ? 10 : 4) + a.seed * 6) * (a.walk ? 0.22 : 0.12);
  const bob = Math.sin(a.t * 1.3 + a.seed * 4) * 1.2;
  const r = L * (a.size === 1 ? 0.72 : 0.48);
  const cy = -r * 0.9 + bob;
  ripples(a, r * 1.3);
  const bl = r * (puffer ? 0.9 : angel ? 0.8 : 1.15);
  const bh = r * (puffer ? 0.9 : angel ? 1.0 : tang ? 0.85 : 0.68);
  const tailCol = tang ? '#f6d23a' : clown ? a.c1 : shade(a.c1, 0.9);
  // tail
  ctx.save();
  ctx.translate(-bl * 0.85, cy);
  ctx.rotate(wag);
  poly(ctx, [[bl * 0.25, 0], [-bl * 0.6, -bh * (angel ? 1.0 : 0.8)], [-bl * 0.38, 0], [-bl * 0.6, bh * (angel ? 1.0 : 0.8)]], tailCol);
  ctx.restore();
  // fins on top and below
  const finCol = clown ? '#e86a10' : puffer ? shade(a.c1, 0.9) : shade(a.c1, 0.85);
  if (angel) {
    poly(ctx, [[-bl * 0.4, cy - bh * 0.7], [-bl * 0.2, cy - bh * 2.0], [bl * 0.3, cy - bh * 0.85]], finCol);
    poly(ctx, [[-bl * 0.4, cy + bh * 0.7], [-bl * 0.25, cy + bh * 2.0], [bl * 0.3, cy + bh * 0.85]], finCol);
  } else if (!puffer) {
    blob(ctx, [[-bl * 0.45, cy - bh * 0.7], [-bl * 0.2, cy - bh * (tang ? 1.5 : 1.35)], [bl * 0.3, cy - bh * (tang ? 1.4 : 1.2)], [bl * 0.55, cy - bh * 0.7]], finCol, false);
    poly(ctx, [[-bl * 0.2, cy + bh * 0.7], [-bl * 0.1, cy + bh * 1.2], [bl * 0.2, cy + bh * 0.7]], finCol);
  }
  // body
  const body = (): void => { ctx.beginPath(); ctx.ellipse(0, cy, bl, bh, 0, 0, Math.PI * 2); };
  body();
  ctx.fillStyle = a.c1;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.save();
  body();
  ctx.clip();
  oval(ctx, 0, cy + bh * 0.55, bl * 1.1, bh * 0.5, puffer ? '#f6efd8' : a.light, 0);
  if (clown) {
    for (const x of [-0.5, 0.18, 0.72]) {
      const wd = bl * (x > 0.5 ? 0.16 : 0.2);
      stroke(ctx, [[bl * x, cy - bh * 1.1], [bl * x, cy + bh * 1.1]], '#1a1410', wd + 1.6, 'butt');
      stroke(ctx, [[bl * x, cy - bh * 1.1], [bl * x, cy + bh * 1.1]], '#fbfaf5', wd, 'butt');
    }
  } else if (tang) {
    // the black "palette" and a dark fin edge
    curve(ctx, [[bl * 0.3, cy - bh * 0.5], [-bl * 0.1, cy - bh * 0.62], [-bl * 0.6, cy - bh * 0.35], [-bl * 0.98, cy - bh * 0.02]], '#161a2a', bh * 0.34);
    curve(ctx, [[bl * 0.12, cy - bh * 0.2], [bl * 0.22, cy + bh * 0.15], [-bl * 0.08, cy + bh * 0.4]], '#161a2a', bh * 0.28);
    stroke(ctx, [[-bl * 0.9, cy - bh * 0.6], [bl * 0.9, cy - bh * 0.4]], 'rgba(20,30,70,0.35)', 1);
  } else if (angel) {
    for (const x of [-0.45, -0.05, 0.35]) stroke(ctx, [[bl * x, cy - bh], [bl * (x - 0.1), cy + bh]], a.c2, bl * 0.12);
  } else if (puffer) {
    for (let i = 0; i < 10; i++) ball(ctx, -bl * 0.6 + (i % 5) * bl * 0.3, cy - bh * 0.45 + Math.floor(i / 5) * bh * 0.55 + (i % 2) * 2, bl * 0.07, shade(a.c1, 0.6), 0);
  } else for (let i = 0; i < 4; i++) ball(ctx, -bl * 0.3 + i * bl * 0.3, cy - bh * 0.1 + (i % 2) * bh * 0.2, bl * 0.06, a.c2, 0);
  ctx.restore();
  if (puffer) for (let i = 0; i < 11; i++) { const an = (i / 11) * Math.PI * 2; if (Math.cos(an) > 0.85) continue; stroke(ctx, [[Math.cos(an) * bl * 0.95, cy + Math.sin(an) * bh * 0.95], [Math.cos(an) * bl * 1.3, cy + Math.sin(an) * bh * 1.3]], '#f2ead0', 1.1); }
  // pectoral fin
  oval(ctx, bl * 0.05, cy + bh * 0.2, bl * 0.28, bh * 0.2, clown ? '#e86a10' : shade(a.c1, 0.82), 0.5 + wag);
  // gill, eye and mouth
  stroke(ctx, [[bl * 0.38, cy - bh * 0.4], [bl * 0.32, cy + bh * 0.4]], 'rgba(0,0,0,0.22)', 0.9);
  eye(a, bl * 0.56, cy - bh * 0.18, Math.max(1.5, bh * 0.24), '#111', '#fff');
  if (puffer) curve(ctx, [[bl * 0.98, cy + bh * 0.16], [bl * 0.9, cy + bh * 0.28], [bl * 0.78, cy + bh * 0.2]], 'rgba(120,50,30,0.7)', 1.2);
  else curve(ctx, [[bl * 0.98, cy + bh * 0.1], [bl * 0.82, cy + bh * 0.22]], 'rgba(0,0,0,0.5)', 0.9);
  if (a.sleep) zzz(a, bl, cy - bh * 1.5, 2);
}

// ---------------------------------------------------------------- seals, sea lions, walrus

export function seal(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const walrus = has('walrus');
  const lion = has('sea-lion', 'fur-seal');
  const eleph = has('elephant');
  const leopard = has('leopard');
  const w = L * (walrus ? 0.5 : eleph ? 0.62 : 0.52);
  const h = L * (walrus ? 0.26 : eleph ? 0.22 : 0.17);
  const up = a.sleep ? 0 : 1;
  const hump = a.walk ? Math.sin(a.t * 6) * 0.5 : 0;
  groundShadow(a, w * 1.05);
  const rise = up * L * (lion ? 0.3 : walrus ? 0.1 : 0.16);
  const dark = shade(a.c1, 0.75);
  // rear flippers: a fan at the tail, held up a little
  const fl = a.walk ? Math.sin(a.t * 6) * 0.2 : 0;
  ctx.save();
  ctx.translate(-w * 0.9, -h * 0.55);
  ctx.rotate(fl - 0.12);
  blob(ctx, [[w * 0.2, 0], [-w * 0.2, -h * 0.75], [-w * 0.42, -h * 0.85], [-w * 0.3, -h * 0.1], [-w * 0.42, h * 0.7], [-w * 0.2, h * 0.5]], dark, 'rgba(0,0,0,0.25)');
  ctx.restore();
  // body: a fat sausage sloping up to the chest
  const body: Pt[] = [[-w * 1.0, -h * 0.4], [-w * 0.6, -h * 1.0 - hump], [-w * 0.0, -h * 1.45 - rise * 0.35], [w * 0.55, -h * 1.5 - rise * 0.75], [w * 0.85, -h * 1.0 - rise * 0.6], [w * 0.8, -h * 0.2], [w * 0.2, h * 0.05], [-w * 0.5, h * 0.05]];
  blob(ctx, body, a.c1, 'rgba(0,0,0,0.25)');
  within(ctx, body, () => {
    oval(ctx, w * 0.1, -h * 0.05, w * 0.95, h * 0.62, a.light, 0);
    if (has('weddell', 'leopard', 'harbour', 'harbor', 'common', 'grey', 'gray')) for (let i = 0; i < 14; i++) ball(ctx, -w * 0.75 + (i % 7) * w * 0.25 + (i > 6 ? w * 0.1 : 0), -h * (0.55 + (i > 6 ? 0.3 : 0) + (i % 3) * 0.28), (leopard ? 1.1 : 1.4) + (i % 2) * 0.4, leopard ? shade(a.c1, 0.55) : has('weddell') ? '#eef0f0' : shade(a.c1, 0.6), 0);
    if (walrus) for (let i = 0; i < 6; i++) stroke(ctx, [[-w * 0.6 + i * w * 0.25, -h * 1.4], [-w * 0.55 + i * w * 0.25, -h * 0.4]], 'rgba(90,50,30,0.2)', 1);
    if (has('monk')) oval(ctx, -w * 0.1, -h * 0.3, w * 0.35, h * 0.2, '#f1ecdc', 0);
  });
  // front flipper
  const ff = lion ? w * 0.55 : w * 0.38;
  const fx = w * (lion ? 0.62 : 0.5);
  ctx.save();
  ctx.translate(fx, -h * 0.85);
  ctx.rotate(lion ? 1.15 : 1.5 - (a.walk ? Math.sin(a.t * 6) * 0.25 : 0));
  blob(ctx, [[0, -h * 0.3], [ff * 0.6, -h * 0.45], [ff, -h * 0.1], [ff * 0.9, h * 0.25], [ff * 0.4, h * 0.4], [0, h * 0.25]], dark, 'rgba(0,0,0,0.25)');
  ctx.restore();
  // head
  const hr = h * (walrus ? 0.95 : lion ? 0.62 : 0.72);
  const hx = w * (lion ? 0.88 : 0.92) + (a.eat ? hr * 0.4 * Math.max(0, Math.sin(a.t * 2)) : 0);
  const hy = -h * 1.35 - rise * (lion ? 1.5 : 1.05) + (a.sleep ? h * 0.9 : 0) + (a.eat ? h * 0.9 * Math.max(0, Math.sin(a.t * 2)) : 0);
  if (lion) taper(ctx, [w * 0.6, -h * 1.3], [hx - hr * 0.2, hy + hr * 0.2], h * 1.3, h * 0.95, a.c1);
  ball(ctx, hx, hy, hr, a.c1, 0.08);
  // muzzle
  const mx = hx + hr * 0.62;
  const my = hy + hr * 0.25;
  if (leopard) { blob(ctx, [[hx - hr * 0.2, hy - hr * 0.6], [hx + hr * 1.2, hy - hr * 0.2], [hx + hr * 1.5, hy + hr * 0.3], [hx + hr * 0.4, hy + hr * 0.8], [hx - hr * 0.4, hy + hr * 0.5]], a.c1, false); curve(ctx, [[hx + hr * 1.5, hy + hr * 0.3], [hx + hr * 0.7, hy + hr * 0.55], [hx + hr * 0.2, hy + hr * 0.3]], '#2a1818', 1); }
  else if (walrus) { oval(ctx, mx, my + hr * 0.1, hr * 0.8, hr * 0.62, mix(a.c1, '#e8c8a8', 0.5)); for (const s of [0, 1]) stroke(ctx, [[mx + hr * (0.1 + s * 0.35), my + hr * 0.3], [mx + hr * (0.05 + s * 0.35), my + hr * 1.9]], '#f6f0dc', Math.max(1.8, hr * 0.26)); }
  else if (eleph) { oval(ctx, mx, my, hr * 0.5, hr * 0.38, a.light); taper(ctx, [hx + hr * 0.7, hy - hr * 0.1], [hx + hr * 1.25, hy + hr * 0.75], hr * 0.85, hr * 0.5, shade(a.c1, 0.92)); }
  else oval(ctx, mx, my, hr * (lion ? 0.85 : 0.6), hr * (lion ? 0.4 : 0.45), a.light);
  ball(ctx, mx + hr * (lion ? 0.6 : 0.32), my - hr * 0.2, Math.max(1.2, hr * 0.17), '#16100c', 0);
  if (lion) poly(ctx, [[hx - hr * 0.5, hy - hr * 0.5], [hx - hr * 0.8, hy - hr * 1.0], [hx - hr * 0.3, hy - hr * 0.8]], dark);
  // whiskers
  for (let i = 0; i < 3; i++) stroke(ctx, [[mx + hr * 0.25, my + hr * 0.05 + i * 0.6], [mx + hr * (0.9 + (walrus ? 0.2 : 0.3)), my + hr * (0.0 + i * 0.28) - 1]], 'rgba(255,255,255,0.85)', 0.6);
  eye(a, hx + hr * 0.3, hy - hr * 0.2, Math.max(1.3, hr * 0.2));
  if (a.sleep) zzz(a, hx + hr, hy - hr, 2.5);
}

// ---------------------------------------------------------------- manatee

export function manatee(a: A): void {
  const { ctx, L } = a;
  const w = L * 0.56;
  const h = L * 0.22;
  const cy = -h * 1.0 - L * 0.04 + Math.sin(a.t * 1.2) * 0.8;
  ripples(a, w * 0.95);
  ctx.save();
  ctx.translate(0, cy);
  const dark = shade(a.c1, 0.8);
  const wag = Math.sin(a.t * (a.walk ? 4 : 2)) * 0.12;
  // the round paddle tail
  ctx.save();
  ctx.translate(-w * 0.85, 0);
  ctx.rotate(wag);
  blob(ctx, [[w * 0.2, -h * 0.2], [-w * 0.1, -h * 0.85], [-w * 0.5, -h * 0.75], [-w * 0.55, 0], [-w * 0.5, h * 0.6], [-w * 0.1, h * 0.7], [w * 0.2, h * 0.3]], dark, 'rgba(0,0,0,0.25)');
  ctx.restore();
  const body: Pt[] = [[-w * 0.95, 0], [-w * 0.6, -h * 0.75], [-w * 0.1, -h * 1.05], [w * 0.45, -h * 0.95], [w * 0.85, -h * 0.65], [w * 1.0, -h * 0.2], [w * 0.95, h * 0.3], [w * 0.55, h * 0.85], [0, h * 1.05], [-w * 0.55, h * 0.7]];
  blob(ctx, body, a.c1, 'rgba(0,0,0,0.25)');
  within(ctx, body, () => {
    oval(ctx, w * 0.1, h * 0.95, w * 1.1, h * 0.5, a.light, 0);
    for (let i = 0; i < 4; i++) stroke(ctx, [[-w * (0.5 - i * 0.28), -h * 0.9], [-w * (0.45 - i * 0.28), -h * 0.2]], 'rgba(0,0,0,0.12)', 1);
  });
  for (const [x, y] of [[-0.3, -0.5], [0.1, -0.65], [-0.55, -0.15], [0.4, -0.45]] as const) ball(ctx, w * x, h * y, 1.2, 'rgba(230,240,230,0.55)', 0);
  // flipper
  ctx.save();
  ctx.translate(w * 0.5, h * 0.4);
  ctx.rotate(1.1 + Math.sin(a.t * 2) * 0.12);
  blob(ctx, [[0, -h * 0.25], [w * 0.4, -h * 0.4], [w * 0.5, 0], [w * 0.4, h * 0.35], [0, h * 0.3]], dark, 'rgba(0,0,0,0.25)');
  ctx.restore();
  // whiskery snout
  oval(ctx, w * 1.0, h * 0.1, w * 0.18, h * 0.5, mix(a.c1, '#d9d2c4', 0.35), 0.2, 'rgba(0,0,0,0.2)');
  for (let i = 0; i < 4; i++) stroke(ctx, [[w * 1.08, h * (0.15 + i * 0.1)], [w * 1.25, h * (0.25 + i * 0.14)]], 'rgba(255,255,255,0.8)', 0.6);
  ball(ctx, w * 1.12, -h * 0.05, 1.1, '#2a2420', 0);
  eye(a, w * 0.88, -h * 0.28, Math.max(1, h * 0.09));
  ctx.restore();
  foam(a, -w * 0.6, w * 0.7, 0);
  if (a.sleep) zzz(a, w * 0.8, cy - h * 1.4, 2.5);
}
