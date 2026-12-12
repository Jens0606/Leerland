// The Fossil Park: dinosaurs, flying and sea reptiles, and the ice-age giants. Same style as the other animals
// (flat shapes with a soft outline, facing right, feet on the origin). Families: theropod, sauropod, ceratopsian,
// armored, hadrosaur, pterosaur, marine-reptile; the rest are told apart by id inside the families they belong to
// (mammoth/mastodon in elephant, smilodon in bigcat, ... see the dispatch in animals.ts).
import { type A, eye, groundShadow, stepPhase, zzz } from './animal-kit';
import { type Ctx, type Pt, ball, blob, mix, oval, poly, shade, stroke, taper, curve } from './kit';
import { ripples } from './animals-sea';

const OUT = 'rgba(30,20,10,0.35)';
const TOOTH = '#fbf6e4';

/** The ids of the animals of the Fossil Park that live inside the families of the living animals. */
export const FOSSIL_IN: Record<string, string[]> = {
  elephant: ['mammoth', 'mastodon'], bigcat: ['smilodon'], rhino: ['woolly-rhino'], sloth: ['ground-sloth'], armadillo: ['glyptodon'],
  hoofed: ['irish-elk', 'aurochs', 'quagga'], dog: ['dire-wolf', 'thylacine'], bear: ['cave-bear'], marsupial: ['diprotodon'],
  bigbird: ['terror-bird', 'gastornis', 'moa', 'dodo'], reptile: ['dimetrodon'], turtle: ['archelon'],
};
export const isFossil = (a: A, family: string): boolean => (FOSSIL_IN[family] ?? []).some((w) => a.id.includes(w));

// ---------------------------------------------------------------- small helpers

function teeth(ctx: Ctx, x0: number, y0: number, x1: number, y1: number, n: number, size: number, down = true): void {
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0 : i / (n - 1);
    const x = x0 + (x1 - x0) * t;
    const y = y0 + (y1 - y0) * t;
    poly(ctx, [[x - size * 0.45, y], [x + size * 0.45, y], [x, y + (down ? size : -size)]], TOOTH);
  }
}
/** A tail: a tapering line of segments that sways. */
function tailLine(a: A, from: Pt, len: number, droop: number, sway: number, w0: number, col: string, w1 = 0.12): Pt[] {
  const { ctx } = a;
  const pts: Pt[] = [];
  const n = 8;
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    const s = (a.walk ? 1 : 0.35) * Math.sin(a.t * (a.walk ? 5 : 1.6) - k * 2.4) * sway * k;
    pts.push([from[0] - len * k, from[1] + droop * k * k + s]);
  }
  for (let i = 0; i < n; i++) taper(ctx, pts[i], pts[i + 1], w0 * (1 - (i / n) * (1 - w1)), w0 * (1 - ((i + 1) / n) * (1 - w1)), col);
  return pts;
}
/** A column leg (sauropods, armoured and horned dinosaurs). */
function pillar(a: A, x: number, hipY: number, w: number, ph: number, col: string, swing = 0.1, toes = 3): void {
  const { ctx, L } = a;
  const s = a.walk ? Math.sin(ph) * swing * L : 0;
  const lift = a.walk ? Math.max(0, Math.cos(ph)) * L * 0.05 : 0;
  taper(ctx, [x, hipY], [x + s, -lift - w * 0.3], w, w * 0.85, col);
  oval(ctx, x + s + w * 0.12, -lift - w * 0.2, w * 0.62, w * 0.32, shade(col, 0.86));
  for (let i = 0; i < toes; i++) ball(ctx, x + s + w * (0.3 + i * 0.16), -lift - w * 0.14, w * 0.09, '#efe6cc', 0);
}
/** A hind leg of a two-legged dinosaur: thigh, back-bent shin, long foot. */
function hindLeg(a: A, hx: number, hy: number, U: number, ph: number, col: string, toe = 0.16, thick = 1): void {
  const { ctx } = a;
  const s = a.walk ? Math.sin(ph) : 0;
  const lift = a.walk ? Math.max(0, Math.cos(ph)) : 0;
  const knee: Pt = [hx + 0.13 * U + s * 0.08 * U, hy + 0.2 * U];
  const ank: Pt = [hx - 0.02 * U + s * 0.15 * U, -0.14 * U - lift * 0.08 * U];
  const toeP: Pt = [ank[0] + toe * U, -lift * 0.08 * U - 0.6];
  taper(ctx, [hx, hy], knee, 0.22 * U * thick, 0.12 * U * thick, col);
  taper(ctx, knee, ank, 0.12 * U * thick, 0.07 * U * thick, col);
  taper(ctx, ank, toeP, 0.07 * U * thick, 0.05 * U * thick, shade(col, 0.9));
  for (const k of [0, 1]) poly(ctx, [[toeP[0] + k * 0.02 * U, toeP[1] - 0.04 * U], [toeP[0] + 0.06 * U, toeP[1] + 0.3], [toeP[0] - 0.02 * U, toeP[1] + 0.5]], '#efe6cc');
}
function sleepZ(a: A, x: number, y: number): void {
  if (a.sleep) zzz(a, x, y, 2.4);
}
/** The eye of a dinosaur: round, with a ring and a spark. */
function dEye(a: A, x: number, y: number, r: number, ring = '#f2d24a'): void {
  eye(a, x, y, r, '#1b1410', ring);
}
function spots(a: A, pts: Array<[number, number, number]>, col: string): void {
  for (const [x, y, r] of pts) ball(a.ctx, x, y, r, col, 0);
}

// ---------------------------------------------------------------- theropods

/** T. rex, Allosaurus, Spinosaurus, Velociraptor (feathered) and Compsognathus. */
export function theropod(a: A): void {
  const { ctx, L } = a;
  const rex = a.has('rex'), allo = a.has('allosaurus'), spino = a.has('spinosaurus'), rap = a.has('velociraptor'), comp = a.has('compsognathus');
  const slim = rap || comp;
  const U = L * (comp ? 1.7 : rap ? 1.3 : 1);
  const sleep = a.sleep;
  const dark = a.dark;
  const ph = stepPhase(a, 0.8);
  const lie = sleep ? U * 0.3 : 0;
  const bob = a.walk ? Math.abs(Math.sin(ph)) * U * 0.02 : 0;
  const by = -U * (slim ? 0.56 : 0.62) + lie - bob;
  const bl = U * (slim ? 0.26 : 0.31);
  const bh = U * (slim ? 0.12 : 0.17) * (spino ? 0.9 : 1);
  groundShadow(a, U * 0.7, -U * 0.22);
  // far leg
  if (!sleep) hindLeg(a, -U * 0.03, by + bh * 0.4, U, ph + Math.PI, dark, 0.16, slim ? 0.8 : 1);
  // tail
  const tailPts = tailLine(a, [-bl * 0.9, by - bh * 0.1], U * (slim ? 0.95 : 0.72), U * 0.06 + lie * 0.5, U * 0.05, bh * 1.3, a.c1, 0.1);
  if (rap) {
    // a fan of feathers on the tail
    const e = tailPts[8];
    const m = tailPts[6];
    blob(ctx, [m, [(m[0] + e[0]) / 2, m[1] - U * 0.05], [e[0] - U * 0.06, e[1]], [(m[0] + e[0]) / 2, m[1] + U * 0.05]], a.c2, OUT);
  }
  // spino sail goes behind the body
  const sailH = U * 0.34;
  if (spino) {
    const base: Pt[] = [];
    const tops: Pt[] = [];
    for (let i = 0; i <= 8; i++) {
      const x = -bl * 0.8 + (i / 8) * bl * 1.5;
      const h = sailH * Math.sin((i / 8) * Math.PI * 0.95 + 0.15) * (0.7 + 0.3 * Math.sin(i * 1.9));
      base.push([x, by - bh * 0.7]);
      tops.push([x, by - bh * 0.7 - Math.max(2, h)]);
    }
    poly(ctx, [...tops, ...base.reverse()], a.c2, OUT);
    for (let i = 0; i < tops.length; i++) stroke(ctx, [base[base.length - 1 - i], tops[i]], shade(a.c2, 0.7), 0.8);
    const stripeCol = mix(a.c2, '#ffffff', 0.35);
    for (let i = 1; i < tops.length - 1; i += 2) stroke(ctx, [[tops[i][0], tops[i][1] + 2], [tops[i][0], by - bh * 0.9]], stripeCol, 1);
  }
  // body
  blob(ctx, [[-bl * 1.1, by + bh * 0.1], [-bl * 0.6, by - bh * 0.95], [bl * 0.4, by - bh * 1.0], [bl * 1.1, by - bh * 0.55], [bl * 1.15, by + bh * 0.2], [bl * 0.5, by + bh * 0.95], [-bl * 0.5, by + bh * 0.8]], a.c1, OUT);
  oval(ctx, bl * 0.1, by + bh * 0.55, bl * 0.85, bh * 0.38, a.belly, 0);
  // markings
  if (rex) for (let i = 0; i < 5; i++) stroke(ctx, [[-bl * 0.6 + i * bl * 0.3, by - bh * 0.9], [-bl * 0.55 + i * bl * 0.3, by - bh * 0.3]], shade(a.c1, 0.8), 1.3);
  if (allo) for (let i = 0; i < 6; i++) stroke(ctx, [[-bl * 0.7 + i * bl * 0.26, by - bh * 0.9], [-bl * 0.6 + i * bl * 0.26, by - bh * 0.1]], a.c2, 1.8);
  if (rap) for (let i = 0; i < 5; i++) stroke(ctx, [[-bl * 0.6 + i * bl * 0.3, by - bh * 0.9], [-bl * 0.5 + i * bl * 0.3, by - bh * 0.25]], a.c2, 1.6);
  if (spino) spots(a, [[-bl * 0.2, by - bh * 0.1, bh * 0.14], [bl * 0.2, by - bh * 0.35, bh * 0.12], [bl * 0.5, by, bh * 0.1]], shade(a.c1, 0.78));
  if (comp) for (let i = 0; i < 5; i++) ball(ctx, -bl * 0.6 + i * bl * 0.3, by - bh * 0.4 + (i % 2) * bh * 0.3, bh * 0.14, a.c2, 0);
  // neck and head
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 2.2)) : 0;
  const neckBase: Pt = [bl * 0.85, by - bh * 0.35];
  const hr = U * (rex ? 0.15 : spino ? 0.1 : allo ? 0.12 : slim ? 0.065 : 0.07);
  const hx = bl * 1.2 + U * (rex ? 0.16 : 0.11) + eatD * U * 0.18;
  const hy = by - bh * (rex ? 1.55 : spino ? 1.3 : 1.45) + lie * 0.1 + eatD * (U * 0.55 + (rex ? 0 : 0));
  const neckMid: Pt = [(neckBase[0] + hx) / 2 - U * 0.03, (neckBase[1] + hy) / 2 - U * 0.02];
  taper(ctx, neckBase, neckMid, bh * 1.5, bh * 1.05, a.c1);
  taper(ctx, neckMid, [hx - hr * 0.4, hy], bh * 1.05, bh * (rex ? 1.1 : 0.75), a.c1);
  if (!sleep) {
    // head: skull and jaw, mouth opens a little when eating
    const open = a.eat ? 0.1 + eatD * 0.1 : 0.02;
    const jawY = hy + hr * (0.55 + open * 4);
    if (spino) {
      // a long crocodile snout
      blob(ctx, [[hx - hr * 1.3, hy - hr * 0.8], [hx + hr * 0.5, hy - hr * 0.9], [hx + hr * 2.8, hy - hr * 0.25], [hx + hr * 2.9, hy + hr * 0.2], [hx + hr * 0.3, hy + hr * 0.8], [hx - hr * 1.2, hy + hr * 0.5]], a.c1, OUT);
      blob(ctx, [[hx - hr * 0.5, jawY - hr * 0.2], [hx + hr * 2.6, jawY - hr * 0.15], [hx + hr * 2.5, jawY + hr * 0.2], [hx - hr * 0.8, jawY + hr * 0.45]], shade(a.c1, 0.88), OUT);
      teeth(ctx, hx + hr * 0.5, hy + hr * 0.25, hx + hr * 2.7, hy + hr * 0.18, 5, hr * 0.55);
      poly(ctx, [[hx - hr * 0.3, hy - hr * 0.95], [hx + hr * 0.1, hy - hr * 1.5], [hx + hr * 0.7, hy - hr * 0.8]], a.c2);
      ball(ctx, hx + hr * 2.8, hy - hr * 0.1, hr * 0.28, shade(a.c1, 0.85), 0);
    } else if (slim) {
      blob(ctx, [[hx - hr * 1.2, hy - hr * 0.8], [hx + hr * 0.8, hy - hr * 0.9], [hx + hr * 2.2, hy - hr * 0.1], [hx + hr * 1.5, hy + hr * 0.5], [hx - hr * 1.0, hy + hr * 0.7]], a.c1, OUT);
      teeth(ctx, hx + hr * 0.4, hy + hr * 0.38, hx + hr * 1.9, hy + hr * 0.3, 4, hr * 0.5);
      if (rap) { for (let i = 0; i < 3; i++) stroke(ctx, [[hx - hr * 0.8, hy - hr * 0.7], [hx - hr * (1.5 + i * 0.4), hy - hr * (1.2 + i * 0.3)]], a.c2, 1.4); }
    } else {
      // T. rex / Allosaurus: a big deep skull
      const len = rex ? 2.3 : 2.5;
      blob(ctx, [[hx - hr * 1.3, hy - hr * 0.9], [hx + hr * 0.6, hy - hr * 1.1], [hx + hr * len, hy - hr * 0.5], [hx + hr * len, hy + hr * 0.2], [hx + hr * 0.5, hy + hr * 0.6], [hx - hr * 1.3, hy + hr * 0.4]], a.c1, OUT);
      blob(ctx, [[hx - hr * 0.8, jawY - hr * 0.15], [hx + hr * (len - 0.1), jawY - hr * 0.2], [hx + hr * (len - 0.2), jawY + hr * 0.25], [hx - hr * 0.9, jawY + hr * 0.45]], shade(a.c1, 0.85), OUT);
      if (open > 0.08) oval(ctx, hx + hr * 0.7, hy + hr * 0.45, hr * 1.2, hr * 0.28, '#7a2a2a', 0);
      teeth(ctx, hx + hr * 0.3, hy + hr * 0.42, hx + hr * (len - 0.2), hy + hr * 0.32, rex ? 6 : 5, hr * 0.58);
      teeth(ctx, hx + hr * 0.5, jawY - hr * 0.12, hx + hr * (len - 0.4), jawY - hr * 0.12, 4, hr * 0.42, false);
      oval(ctx, hx + hr * (len - 0.2), hy - hr * 0.3, hr * 0.14, hr * 0.1, '#2a1c14', 0);
      if (rex) { poly(ctx, [[hx - hr * 0.5, hy - hr * 1.0], [hx - hr * 0.2, hy - hr * 1.55], [hx + hr * 0.2, hy - hr * 1.0]], shade(a.c1, 0.8)); }
      if (allo) {
        poly(ctx, [[hx + hr * 0.2, hy - hr * 1.0], [hx + hr * 0.4, hy - hr * 1.7], [hx + hr * 0.85, hy - hr * 0.95]], a.c2);
        poly(ctx, [[hx - hr * 0.4, hy - hr * 1.0], [hx - hr * 0.2, hy - hr * 1.5], [hx + hr * 0.1, hy - hr * 1.0]], a.c2);
      }
    }
    dEye(a, hx + hr * (spino ? 0.2 : 0.35), hy - hr * 0.4, Math.max(1.1, hr * 0.26));
  } else {
    blob(ctx, [[hx - hr * 1.3, hy], [hx + hr * 1.8, hy - hr * 0.2], [hx + hr * 1.8, hy + hr * 0.6], [hx - hr * 1.2, hy + hr * 0.7]], a.c1, OUT);
    dEye(a, hx + hr * 0.3, hy + hr * 0.15, 1.2);
  }
  // arms
  const arm = (dx: number, col: string) => {
    const ax = bl * 0.7 + dx;
    const ay = by + bh * 0.3;
    const flap = a.walk ? Math.sin(ph * 2) * 0.03 * U : 0;
    if (rex) {
      taper(ctx, [ax, ay], [ax + U * 0.07, ay + U * 0.08 + flap], U * 0.06, U * 0.035, col);
      stroke(ctx, [[ax + U * 0.07, ay + U * 0.08 + flap], [ax + U * 0.1, ay + U * 0.12 + flap]], '#efe6cc', 1.2);
    } else if (slim) {
      taper(ctx, [ax, ay], [ax + U * 0.12, ay + U * 0.08 + flap], U * 0.05, U * 0.03, col);
      if (rap) for (let i = 0; i < 4; i++) stroke(ctx, [[ax + U * 0.01, ay + U * 0.01 + i * 1.2], [ax - U * 0.08 + i * 2, ay + U * 0.07 + i]], a.c2, 1.6);
      stroke(ctx, [[ax + U * 0.12, ay + U * 0.08 + flap], [ax + U * 0.17, ay + U * 0.12 + flap]], '#efe6cc', 1);
    } else {
      taper(ctx, [ax, ay], [ax + U * 0.1, ay + U * 0.1 + flap], U * 0.07, U * 0.04, col);
      stroke(ctx, [[ax + U * 0.1, ay + U * 0.1 + flap], [ax + U * 0.15, ay + U * 0.14 + flap]], '#efe6cc', 1.3);
    }
  };
  arm(U * 0.02, dark);
  // near leg
  if (!sleep) hindLeg(a, U * 0.05, by + bh * 0.4, U, ph, a.c1, 0.16, slim ? 0.8 : 1);
  else {
    oval(ctx, U * 0.12, -U * 0.04, U * 0.16, U * 0.05, shade(a.c1, 0.9));
    oval(ctx, -U * 0.05, -U * 0.04, U * 0.14, U * 0.05, a.c1);
  }
  arm(-U * 0.05, a.c1);
  if (rap) {
    // feathers on the arms and back: little strokes along the top
    for (let i = 0; i < 6; i++) stroke(ctx, [[-bl * 0.7 + i * bl * 0.3, by - bh * 0.9], [-bl * 0.85 + i * bl * 0.3, by - bh * 1.35]], a.c2, 1);
    for (let i = 0; i < 4; i++) stroke(ctx, [[bl * 0.7, by + bh * 0.2], [bl * 0.55 - i * 2, by + bh * 1.0 + i * 0.8]], a.c2, 1.2);
  }
  sleepZ(a, hx, hy - hr * 2);
}

// ---------------------------------------------------------------- sauropods

/** Brachiosaurus (tall, head high, front legs longer) and Diplodocus (long, low, whip tail). */
export function sauropod(a: A): void {
  const { ctx, L } = a;
  const brach = a.has('brachiosaurus');
  const U = L * (brach ? 1.0 : 1.05);
  const ph = stepPhase(a, 0.55);
  const lie = a.sleep ? U * 0.22 : 0;
  const bl = U * 0.4;
  const bh = U * 0.19;
  const hipH = U * (brach ? 0.34 : 0.3);
  const by = -hipH - bh * 0.7 + lie;
  const slope = brach ? -U * 0.07 : U * 0.02; // front higher for brachio
  groundShadow(a, U * 0.85, -U * 0.05);
  const legW = U * 0.14;
  if (!a.sleep) {
    pillar(a, bl * 0.55, by + bh * 0.5 + slope, legW, ph + Math.PI, shade(a.c1, 0.76), 0.07, 4);
    pillar(a, -bl * 0.6, by + bh * 0.5, legW * 1.1, ph, shade(a.c1, 0.76), 0.07, 4);
  }
  // tail
  const tl = U * (brach ? 0.75 : 1.15);
  const tp = tailLine(a, [-bl * 0.95, by - bh * 0.15], tl, brach ? U * 0.18 : U * 0.14, U * 0.07, bh * 1.2, a.c1, brach ? 0.12 : 0.04);
  void tp;
  // body
  blob(ctx, [[-bl * 1.1, by], [-bl * 0.7, by - bh * 1.0], [bl * 0.1, by - bh * 1.05 + slope * 0.4], [bl * 0.9, by - bh * 0.8 + slope], [bl * 1.15, by + slope * 0.6], [bl * 0.7, by + bh * 0.9], [-bl * 0.5, by + bh * 0.95]], a.c1, OUT);
  oval(ctx, 0, by + bh * 0.55, bl * 0.9, bh * 0.35, a.belly, 0);
  if (brach) spots(a, [[-bl * 0.3, by - bh * 0.4, bh * 0.2], [bl * 0.1, by - bh * 0.2, bh * 0.16], [bl * 0.5, by - bh * 0.4 + slope * 0.4, bh * 0.15], [-bl * 0.7, by - bh * 0.1, bh * 0.14]], shade(a.c1, 0.82));
  else for (let i = 0; i < 6; i++) stroke(ctx, [[-bl * 0.8 + i * bl * 0.3, by - bh * 0.95], [-bl * 0.75 + i * bl * 0.3, by - bh * 0.3]], shade(a.c1, 0.8), 1.4);
  // neck
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 1.8)) : 0;
  const n0: Pt = [bl * 0.85, by - bh * 0.4 + slope];
  const reach = a.sleep ? 0.3 : 1;
  const topY = brach ? -U * 1.05 : -U * 0.62;
  const hx = bl * 1.3 + U * (brach ? 0.2 : 0.55) * reach + eatD * U * 0.1;
  const hy = (a.sleep ? -U * 0.12 : topY + Math.sin(a.t * 1.1) * U * 0.015) + eatD * (-topY - U * 0.12);
  const mid: Pt = [bl * 1.15 + (hx - bl * 1.15) * 0.3, (n0[1] + hy) / 2 + (brach ? U * 0.05 : -U * 0.02)];
  curve(ctx, [n0, [n0[0] + U * 0.07, n0[1] - U * 0.02], mid, [hx - U * 0.03, hy + U * 0.04]], a.c1, bh * 1.05);
  curve(ctx, [mid, [hx - U * 0.03, hy + U * 0.04]], a.c1, bh * 0.75);
  // head
  const hr = U * (brach ? 0.07 : 0.05);
  blob(ctx, [[hx - hr * 1.0, hy - hr * 0.8], [hx + hr * 0.8, hy - hr * 0.9], [hx + hr * 1.6, hy - hr * 0.1], [hx + hr * 1.4, hy + hr * 0.6], [hx - hr * 0.7, hy + hr * 0.8]], a.c1, OUT);
  if (brach) { oval(ctx, hx + hr * 0.3, hy - hr * 1.1, hr * 0.7, hr * 0.35, shade(a.c1, 0.8), 0); }
  dEye(a, hx + hr * 0.3, hy - hr * 0.3, Math.max(1, hr * 0.28));
  stroke(ctx, [[hx + hr * 1.3, hy + hr * 0.3], [hx + hr * 0.4, hy + hr * 0.4]], 'rgba(0,0,0,0.35)', 0.8);
  if (!a.sleep) {
    pillar(a, bl * 0.8, by + bh * 0.55 + slope, legW, ph, a.c1, 0.07, 4);
    pillar(a, -bl * 0.35, by + bh * 0.55, legW * 1.1, ph + Math.PI, a.c1, 0.07, 4);
  } else {
    oval(ctx, bl * 0.6, -U * 0.03, U * 0.13, U * 0.04, a.c1);
    oval(ctx, -bl * 0.3, -U * 0.03, U * 0.14, U * 0.04, a.c1);
  }
  sleepZ(a, hx, hy - hr * 3);
}

// ---------------------------------------------------------------- horned and armoured

/** Triceratops: heavy body, a bony frill, a beak and three horns. */
export function ceratopsian(a: A): void {
  const { ctx, L } = a;
  const U = L;
  const ph = stepPhase(a, 0.6);
  const lie = a.sleep ? U * 0.2 : 0;
  const bl = U * 0.4;
  const bh = U * 0.22;
  const hipH = U * 0.25;
  const by = -hipH - bh * 0.7 + lie;
  groundShadow(a, U * 0.8, 0);
  const legW = U * 0.14;
  if (!a.sleep) {
    pillar(a, bl * 0.55, by + bh * 0.5, legW, ph + Math.PI, shade(a.c1, 0.74), 0.07);
    pillar(a, -bl * 0.55, by + bh * 0.5, legW * 1.1, ph, shade(a.c1, 0.74), 0.07);
  }
  tailLine(a, [-bl * 0.95, by - bh * 0.1], U * 0.5, U * 0.1, U * 0.05, bh * 1.1, a.c1, 0.1);
  blob(ctx, [[-bl * 1.15, by], [-bl * 0.7, by - bh * 1.05], [bl * 0.3, by - bh * 1.1], [bl * 1.0, by - bh * 0.7], [bl * 1.1, by + bh * 0.2], [bl * 0.6, by + bh * 0.95], [-bl * 0.6, by + bh * 0.95]], a.c1, OUT);
  oval(ctx, 0, by + bh * 0.6, bl * 0.9, bh * 0.33, a.belly, 0);
  for (let i = 0; i < 5; i++) ball(ctx, -bl * 0.7 + i * bl * 0.3, by - bh * 0.5 + (i % 2) * bh * 0.3, bh * 0.15, shade(a.c1, 0.82), 0);
  // head with frill
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const hx = bl * 1.3 + eatD * U * 0.05;
  const hy = by - bh * 0.1 + (a.sleep ? bh * 0.7 : 0) + eatD * (U * 0.28);
  const hr = U * 0.15;
  // frill (a big shield behind the head)
  blob(ctx, [[hx - hr * 0.6, hy + hr * 0.2], [hx - hr * 1.15, hy - hr * 0.5], [hx - hr * 0.7, hy - hr * 1.5], [hx - hr * 0.05, hy - hr * 1.7], [hx + hr * 0.3, hy - hr * 0.9]], a.c2, OUT);
  for (let i = 0; i < 7; i++) {
    const an = -2.6 + i * 0.4;
    ball(ctx, hx - hr * 0.45 + Math.cos(an) * hr * 0.9, hy - hr * 0.55 + Math.sin(an) * hr * 1.05, hr * 0.1, '#f4e6c0', 0);
  }
  oval(ctx, hx - hr * 0.45, hy - hr * 0.65, hr * 0.38, hr * 0.5, mix(a.c2, '#ffffff', 0.3), 0.2);
  // face
  blob(ctx, [[hx - hr * 0.6, hy - hr * 0.5], [hx + hr * 0.3, hy - hr * 0.7], [hx + hr * 1.0, hy - hr * 0.3], [hx + hr * 1.1, hy + hr * 0.4], [hx + hr * 0.3, hy + hr * 0.7], [hx - hr * 0.6, hy + hr * 0.5]], a.c1, OUT);
  // beak
  poly(ctx, [[hx + hr * 0.8, hy - hr * 0.2], [hx + hr * 1.45, hy + hr * 0.25], [hx + hr * 0.9, hy + hr * 0.7], [hx + hr * 0.6, hy + hr * 0.4]], '#d8c27a', OUT);
  // three horns: two long brow horns and one short nose horn
  poly(ctx, [[hx - hr * 0.05, hy - hr * 0.5], [hx + hr * 0.85, hy - hr * 1.75], [hx + hr * 0.3, hy - hr * 0.55]], '#f4ecd0', OUT);
  poly(ctx, [[hx + hr * 0.12, hy - hr * 0.45], [hx + hr * 1.05, hy - hr * 1.5], [hx + hr * 0.45, hy - hr * 0.5]], shade('#f4ecd0', 0.85));
  poly(ctx, [[hx + hr * 0.8, hy - hr * 0.3], [hx + hr * 1.1, hy - hr * 0.85], [hx + hr * 1.1, hy - hr * 0.2]], '#f4ecd0', OUT);
  dEye(a, hx + hr * 0.4, hy - hr * 0.2, Math.max(1.1, hr * 0.14));
  stroke(ctx, [[hx + hr * 1.0, hy + hr * 0.5], [hx + hr * 0.3, hy + hr * 0.5]], 'rgba(0,0,0,0.35)', 0.8);
  if (!a.sleep) {
    pillar(a, bl * 0.8, by + bh * 0.55, legW, ph, a.c1, 0.07);
    pillar(a, -bl * 0.35, by + bh * 0.55, legW * 1.1, ph + Math.PI, a.c1, 0.07);
  } else {
    oval(ctx, bl * 0.6, -U * 0.03, U * 0.13, U * 0.04, a.c1);
  }
  sleepZ(a, hx, hy - hr * 2);
}

/** Stegosaurus (back plates, tail spikes) and Ankylosaurus (armour, tail club). */
export function armored(a: A): void {
  const { ctx, L } = a;
  const steg = a.has('stegosaurus');
  const U = L;
  const ph = stepPhase(a, 0.6);
  const lie = a.sleep ? U * 0.18 : 0;
  const bl = U * (steg ? 0.38 : 0.4);
  const bh = U * (steg ? 0.2 : 0.2);
  const frontH = U * (steg ? 0.17 : 0.17);
  const backH = U * (steg ? 0.3 : 0.2);
  const by = -backH - bh * 0.6 + lie;
  const fy = by + (backH - frontH) * (steg ? 1 : 0);
  groundShadow(a, U * 0.8, 0);
  const legW = U * (steg ? 0.11 : 0.12);
  if (!a.sleep) {
    pillar(a, bl * 0.55, fy + bh * 0.5, legW, ph + Math.PI, shade(a.c1, 0.74), 0.06);
    pillar(a, -bl * 0.55, by + bh * 0.5, legW * 1.2, ph, shade(a.c1, 0.74), 0.06);
  }
  const tail = tailLine(a, [-bl * 0.95, by - bh * 0.1], U * (steg ? 0.55 : 0.6), U * 0.04, U * 0.05, bh * 1.0, a.c1, steg ? 0.12 : 0.2);
  const end = tail[tail.length - 1];
  const mid = tail[tail.length - 2];
  if (steg) {
    // four spikes on the tail, pointing out and up
    for (const [p, d] of [[end, -1], [tail[tail.length - 3], -1]] as const) {
      poly(ctx, [[p[0] + 1, p[1] - 1], [p[0] - U * 0.13, p[1] - U * 0.12 * (d === -1 ? 1 : 0)], [p[0] - 2, p[1] + 1]], '#efe6cc', OUT);
      poly(ctx, [[p[0] + 1, p[1] + 1], [p[0] - U * 0.15, p[1] + U * 0.02], [p[0] - 2, p[1] - 1]], '#efe6cc', OUT);
    }
  } else {
    // a heavy club at the end of the tail
    blob(ctx, [[end[0] + 2, end[1] - U * 0.06], [end[0] - U * 0.1, end[1] - U * 0.08], [end[0] - U * 0.17, end[1]], [end[0] - U * 0.1, end[1] + U * 0.08], [end[0] + 2, end[1] + U * 0.06]], shade(a.c1, 0.85), OUT);
    for (const k of [0, 1, 2]) ball(ctx, mid[0] - U * (0.02 + k * 0.05), mid[1] - U * 0.05, U * 0.025, a.c2, 0);
  }
  // plates behind the body (far side) for Stegosaurus
  const plates = (far: boolean) => {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const x = -bl * 0.85 + t * bl * 1.6;
      const top = by - bh * (0.85 + 0.25 * Math.sin(t * Math.PI * 0.9 + 0.1)) - (far ? 0 : 0);
      const h = U * (0.14 + 0.15 * Math.sin(t * Math.PI * 0.95 + 0.1));
      const w = U * 0.075;
      const off = far ? U * 0.015 : 0;
      poly(ctx, [[x - w, top + 3], [x - w * 0.3 + off, top - h], [x + w * 0.5 + off, top - h * 0.9], [x + w, top + 3]], far ? shade(a.c2, 0.8) : a.c2, OUT);
      if (!far) stroke(ctx, [[x, top + 2], [x + off, top - h * 0.65]], mix(a.c2, '#ffffff', 0.4), 1.2);
    }
  };
  if (steg) plates(true);
  // body
  const bpts: Pt[] = [[-bl * 1.15, by], [-bl * 0.7, by - bh * 1.05], [0, by - bh * 1.15], [bl * 0.8, by - bh * 0.7 + (fy - by) * 0.3], [bl * 1.1, fy + bh * 0.05], [bl * 0.7, fy + bh * 0.9], [-bl * 0.5, by + bh * 0.95]];
  blob(ctx, bpts, a.c1, OUT);
  oval(ctx, 0, by + bh * 0.6, bl * 0.9, bh * 0.3, a.belly, 0);
  if (steg) plates(false);
  else {
    // armour: rows of bony studs and a spiky edge
    for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) {
      const x = -bl * 0.85 + i * bl * 0.27 + (r % 2) * bl * 0.12;
      const y = by - bh * (0.85 - r * 0.42) + (i % 2) * 0.4;
      oval(ctx, x, y, bl * 0.1, bh * 0.18, r === 1 ? a.c2 : shade(a.c2, 0.88), 0, OUT);
    }
    for (let i = 0; i < 8; i++) poly(ctx, [[-bl * 0.9 + i * bl * 0.24, by - bh * 0.9], [-bl * 0.86 + i * bl * 0.24, by - bh * 1.35], [-bl * 0.78 + i * bl * 0.24, by - bh * 0.95]], '#efe6cc');
    for (const k of [0, 1, 2]) poly(ctx, [[bl * 0.95, by + (fy - by) * 0.7 - bh * 0.2 + k * bh * 0.4], [bl * 1.2, by + (fy - by) * 0.7 - bh * 0.35 + k * bh * 0.4], [bl * 1.0, by + (fy - by) * 0.7 + k * bh * 0.4]], '#efe6cc');
  }
  // head
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const hr = U * (steg ? 0.075 : 0.13);
  const hx = bl * 1.2 + hr * (steg ? 1.2 : 0.9);
  const hy = fy - bh * (steg ? 0.15 : 0.1) + (a.sleep ? bh * 0.6 : 0) + eatD * (backH * 0.9 + U * 0.0) + (steg ? U * 0.1 - eatD * U * 0.04 : 0);
  if (steg) {
    // tiny head held low with a pointed beak
    curve(ctx, [[bl * 0.9, fy - bh * 0.3], [bl * 1.15, fy], [hx - hr * 0.4, hy]], a.c1, bh * 0.8);
    blob(ctx, [[hx - hr * 1.0, hy - hr * 0.7], [hx + hr * 0.6, hy - hr * 0.7], [hx + hr * 2.0, hy + hr * 0.05], [hx + hr * 0.5, hy + hr * 0.8], [hx - hr * 0.9, hy + hr * 0.6]], a.c1, OUT);
    poly(ctx, [[hx + hr * 1.3, hy - hr * 0.3], [hx + hr * 2.1, hy + hr * 0.2], [hx + hr * 1.2, hy + hr * 0.7]], '#d8c27a');
    dEye(a, hx + hr * 0.4, hy - hr * 0.15, Math.max(1, hr * 0.3));
  } else {
    // wide armoured head with horns at the back
    blob(ctx, [[hx - hr * 1.0, hy - hr * 0.6], [hx + hr * 0.5, hy - hr * 0.8], [hx + hr * 1.3, hy - hr * 0.1], [hx + hr * 1.1, hy + hr * 0.6], [hx - hr * 0.9, hy + hr * 0.7]], a.c1, OUT);
    poly(ctx, [[hx - hr * 0.8, hy - hr * 0.5], [hx - hr * 1.5, hy - hr * 1.2], [hx - hr * 0.3, hy - hr * 0.7]], '#efe6cc', OUT);
    poly(ctx, [[hx - hr * 0.5, hy + hr * 0.4], [hx - hr * 1.2, hy + hr * 0.9], [hx - hr * 0.1, hy + hr * 0.7]], '#efe6cc');
    poly(ctx, [[hx + hr * 0.8, hy - hr * 0.1], [hx + hr * 1.5, hy + hr * 0.3], [hx + hr * 0.8, hy + hr * 0.6]], '#d8c27a');
    dEye(a, hx + hr * 0.3, hy - hr * 0.2, Math.max(1.1, hr * 0.2));
  }
  stroke(ctx, [[hx + hr * (steg ? 1.4 : 1.0), hy + hr * 0.45], [hx + hr * 0.1, hy + hr * 0.45]], 'rgba(0,0,0,0.35)', 0.8);
  if (!a.sleep) {
    pillar(a, bl * 0.8, fy + bh * 0.55, legW, ph, a.c1, 0.06);
    pillar(a, -bl * 0.3, by + bh * 0.55, legW * 1.2, ph + Math.PI, a.c1, 0.06);
  } else {
    oval(ctx, bl * 0.6, -U * 0.03, U * 0.12, U * 0.04, a.c1);
  }
  sleepZ(a, hx, hy - hr * 2.5);
}

// ---------------------------------------------------------------- duck-bills and thick-heads

/** Parasaurolophus (long hollow crest), Iguanodon (thumb spike) and Pachycephalosaurus (domed head). */
export function hadrosaur(a: A): void {
  const { ctx, L } = a;
  const para = a.has('parasaurolophus'), iguan = a.has('iguanodon'), pachy = a.has('pachycephalosaurus');
  const U = L * (pachy ? 1.2 : 1.05);
  const ph = stepPhase(a, 0.75);
  const lie = a.sleep ? U * 0.28 : 0;
  const bl = U * 0.3;
  const bh = U * 0.17;
  const by = -U * 0.5 + lie - (a.walk ? Math.abs(Math.sin(ph)) * U * 0.02 : 0);
  groundShadow(a, U * 0.75, -U * 0.1);
  if (!a.sleep) hindLeg(a, -U * 0.02, by + bh * 0.4, U * 0.95, ph + Math.PI, shade(a.c1, 0.74), 0.16, 1.1);
  // stiff tail held out behind
  tailLine(a, [-bl * 0.9, by - bh * 0.15], U * 0.85, U * 0.1 + lie * 0.4, U * 0.04, bh * 1.2, a.c1, 0.08);
  blob(ctx, [[-bl * 1.1, by + bh * 0.1], [-bl * 0.6, by - bh * 0.9], [bl * 0.4, by - bh * 1.0], [bl * 1.05, by - bh * 0.5], [bl * 1.1, by + bh * 0.3], [bl * 0.5, by + bh * 0.95], [-bl * 0.5, by + bh * 0.85]], a.c1, OUT);
  oval(ctx, bl * 0.1, by + bh * 0.55, bl * 0.85, bh * 0.35, a.belly, 0);
  if (para) for (let i = 0; i < 5; i++) stroke(ctx, [[-bl * 0.6 + i * bl * 0.3, by - bh * 0.9], [-bl * 0.5 + i * bl * 0.3, by - bh * 0.2]], a.c2, 1.8);
  if (iguan) spots(a, [[-bl * 0.4, by - bh * 0.3, bh * 0.16], [0, by - bh * 0.5, bh * 0.14], [bl * 0.4, by - bh * 0.2, bh * 0.15]], a.c2);
  if (pachy) for (let i = 0; i < 4; i++) ball(ctx, -bl * 0.5 + i * bl * 0.35, by - bh * 0.55 + (i % 2) * bh * 0.4, bh * 0.15, a.c2, 0);
  // neck + head
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const hr = U * (pachy ? 0.075 : 0.09);
  const hx = bl * 1.3 + U * 0.1 + eatD * U * 0.1;
  const hy = by - bh * 1.25 + (a.sleep ? bh * 1.0 : 0) + eatD * (U * 0.5);
  curve(ctx, [[bl * 0.8, by - bh * 0.4], [bl * 1.1, by - bh * 0.9], [hx - hr * 0.4, hy + hr * 0.2]], a.c1, bh * 1.1);
  if (para) {
    // the long crest sweeps back from the nose
    blob(ctx, [[hx + hr * 1.0, hy - hr * 0.5], [hx - hr * 0.2, hy - hr * 1.3], [hx - hr * 2.4, hy - hr * 1.1], [hx - hr * 3.2, hy - hr * 0.5], [hx - hr * 2.2, hy - hr * 0.7], [hx - hr * 0.5, hy - hr * 0.2]], a.c2, OUT);
    stroke(ctx, [[hx + hr * 0.4, hy - hr * 0.8], [hx - hr * 2.6, hy - hr * 0.8]], shade(a.c2, 0.75), 0.9);
  }
  // flat duck-bill snout (or domed head for Pachycephalosaurus)
  if (pachy) {
    blob(ctx, [[hx - hr * 1.0, hy - hr * 0.2], [hx - hr * 0.3, hy - hr * 1.4], [hx + hr * 0.6, hy - hr * 1.2], [hx + hr * 1.4, hy - hr * 0.1], [hx + hr * 1.1, hy + hr * 0.7], [hx - hr * 0.8, hy + hr * 0.8]], a.c1, OUT);
    oval(ctx, hx - hr * 0.1, hy - hr * 0.95, hr * 0.7, hr * 0.5, a.c2, 0.1);
    for (let i = 0; i < 5; i++) ball(ctx, hx - hr * 0.9 + i * hr * 0.35, hy - hr * 0.2 + (i % 2) * hr * 0.1, hr * 0.16, a.c2, 0);
    poly(ctx, [[hx + hr * 1.1, hy - hr * 0.05], [hx + hr * 1.7, hy + hr * 0.3], [hx + hr * 1.0, hy + hr * 0.6]], '#d8c27a');
  } else {
    blob(ctx, [[hx - hr * 1.0, hy - hr * 0.7], [hx + hr * 0.6, hy - hr * 0.75], [hx + hr * 1.8, hy - hr * 0.2], [hx + hr * 1.9, hy + hr * 0.3], [hx + hr * 0.3, hy + hr * 0.8], [hx - hr * 0.9, hy + hr * 0.5]], a.c1, OUT);
    oval(ctx, hx + hr * 1.7, hy + hr * 0.05, hr * 0.5, hr * 0.38, shade(a.c1, 0.9), 0);
    ball(ctx, hx + hr * 1.75, hy - hr * 0.1, hr * 0.1, '#2a1c14', 0);
  }
  dEye(a, hx + hr * 0.2, hy - hr * 0.2, Math.max(1.1, hr * 0.28));
  stroke(ctx, [[hx + hr * 1.5, hy + hr * 0.4], [hx + hr * 0.1, hy + hr * 0.35]], 'rgba(0,0,0,0.35)', 0.8);
  // arms (iguanodon has a thumb spike)
  const ax = bl * 0.75;
  const ay = by + bh * 0.35;
  const sw = a.walk ? Math.sin(ph) * 2 : 0;
  taper(ctx, [ax, ay], [ax + U * 0.08 + sw, ay + U * 0.14], U * 0.05, U * 0.035, a.c1);
  if (iguan) poly(ctx, [[ax + U * 0.08 + sw, ay + U * 0.11], [ax + U * 0.15 + sw, ay + U * 0.08], [ax + U * 0.09 + sw, ay + U * 0.15]], '#efe6cc', OUT);
  if (!a.sleep) hindLeg(a, U * 0.06, by + bh * 0.4, U * 0.95, ph, a.c1, 0.16, 1.1);
  else {
    oval(ctx, U * 0.1, -U * 0.04, U * 0.15, U * 0.05, a.c1);
    oval(ctx, -U * 0.05, -U * 0.04, U * 0.14, U * 0.05, shade(a.c1, 0.9));
  }
  sleepZ(a, hx, hy - hr * 3);
}

// ---------------------------------------------------------------- pterosaurs

/** Pteranodon (head crest, wings folded or raised) and Quetzalcoatlus (giant, very long neck and beak). */
export function pterosaur(a: A): void {
  const { ctx, L } = a;
  const q = a.has('quetzalcoatlus');
  const U = L * (q ? 1.05 : 1.0);
  const ph = stepPhase(a, 0.8);
  const lie = a.sleep ? U * 0.1 : 0;
  const bh = U * 0.1;
  const legH = U * (q ? 0.42 : 0.3);
  const by = -legH - bh * 0.5 + lie - (a.walk ? Math.abs(Math.sin(ph)) * 1.2 : 0);
  groundShadow(a, U * 0.6, -U * 0.05);
  // legs (thin, the wing arm is the front "leg" when walking)
  const leg = (x: number, p: number, col: string) => {
    if (a.sleep) { oval(ctx, x, -1.5, U * 0.08, 2, col); return; }
    const s = a.walk ? Math.sin(ph + p) * U * 0.07 : 0;
    const lift = a.walk ? Math.max(0, Math.cos(ph + p)) * 2.2 : 0;
    stroke(ctx, [[x, by + bh * 0.5], [x + s * 0.5 + U * 0.04, by + legH * 0.6], [x + s, -lift]], col, Math.max(1.3, U * 0.035));
    stroke(ctx, [[x + s - 1, -lift], [x + s + U * 0.1, -lift]], col, 1.2);
  };
  leg(-U * 0.02, Math.PI, shade(a.c1, 0.72));
  // wings: folded back when standing; held up a little when walking
  const flap = a.walk ? Math.sin(ph * 2) * 0.08 : 0;
  const wingCol = mix(a.c1, '#2a1a14', 0.25);
  const wrist: Pt = [U * 0.1, by - bh * 0.9 - U * (q ? 0.28 : 0.2)];
  const wing = (far: boolean) => {
    const c = far ? shade(wingCol, 0.8) : wingCol;
    const sh: Pt = [U * (far ? 0.12 : 0.07), by - bh * 0.35];
    const w2: Pt = [wrist[0] + (far ? U * 0.05 : 0), wrist[1] - flap * U];
    // arm goes up to the wrist, the long finger runs back, the skin hangs between
    taper(ctx, sh, w2, bh * 0.6, bh * 0.4, shade(a.c1, far ? 0.75 : 0.9));
    const tip: Pt = [w2[0] - U * (q ? 0.95 : 0.8), by + bh * 0.2 + (far ? 3 : 0)];
    poly(ctx, [w2, tip, [-U * 0.28, by + bh * 0.7], [sh[0] - U * 0.05, sh[1] + bh * 0.3]], c, OUT);
    stroke(ctx, [w2, tip], shade(a.c1, 0.65), 1.4);
    stroke(ctx, [w2, [-U * 0.1, by + bh * 0.5]], shade(a.c1, 0.65), 0.8);
    stroke(ctx, [w2, [tip[0] * 0.6 + w2[0] * 0.4, (tip[1] + w2[1]) / 2 + 3]], shade(a.c1, 0.65), 0.8);
  };
  if (!a.sleep) wing(true);
  // tail stub, body
  poly(ctx, [[-bh * 1.4, by], [-U * 0.28, by + bh * 0.3], [-bh * 1.4, by + bh * 0.5]], a.c1);
  blob(ctx, [[-U * 0.17, by + bh * 0.1], [-U * 0.07, by - bh * 0.9], [U * 0.12, by - bh * 1.0], [U * 0.22, by - bh * 0.3], [U * 0.15, by + bh * 0.8], [-U * 0.05, by + bh * 0.85]], a.c1, OUT);
  oval(ctx, 0, by + bh * 0.4, U * 0.11, bh * 0.35, a.belly, 0);
  leg(U * 0.06, 0, a.c1);
  // neck and head
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const nb: Pt = [U * 0.18, by - bh * 0.5];
  const hr = U * (q ? 0.045 : 0.06);
  const nl = U * (q ? 0.62 : 0.3);
  const hx = nb[0] + (q ? U * 0.35 : U * 0.12) + eatD * U * 0.1;
  const hy = by - nl * (q ? 1.0 : 0.85) + (a.sleep ? nl * 0.6 : 0) + eatD * (nl * 1.05 + legH * 0.6);
  curve(ctx, [nb, [nb[0] + U * 0.08, (nb[1] + hy) / 2], [hx - hr * 0.5, hy + hr * 0.6]], q ? a.c1 : a.c1, bh * (q ? 0.62 : 0.8));
  // head: a long toothless beak, a crest sweeping back
  const bk = hr * (q ? 7 : 5);
  blob(ctx, [[hx - hr * 0.8, hy - hr * 0.6], [hx + hr * 0.6, hy - hr * 0.55], [hx + bk, hy - hr * 0.1], [hx + bk, hy + hr * 0.15], [hx + hr * 0.4, hy + hr * 0.6], [hx - hr * 0.7, hy + hr * 0.6]], a.c1, OUT);
  if (q) {
    poly(ctx, [[hx - hr * 0.2, hy - hr * 0.55], [hx - hr * 0.5, hy - hr * 1.3], [hx + hr * 0.7, hy - hr * 0.5]], a.c2);
  } else {
    poly(ctx, [[hx - hr * 0.3, hy - hr * 0.5], [hx - hr * 3.2, hy - hr * 1.5], [hx - hr * 0.2, hy - hr * 0.1], [hx + hr * 0.6, hy - hr * 0.55]], a.c2, OUT);
    stroke(ctx, [[hx - hr * 2.6, hy - hr * 1.3], [hx - hr * 0.1, hy - hr * 0.35]], shade(a.c2, 0.72), 0.8);
  }
  stroke(ctx, [[hx + bk, hy + hr * 0.1], [hx + hr * 0.2, hy + hr * 0.2]], 'rgba(0,0,0,0.3)', 0.7);
  dEye(a, hx + hr * 0.1, hy - hr * 0.1, Math.max(1, hr * 0.3), '#e8c040');
  if (!a.sleep) wing(false);
  else {
    // asleep: the wings are wrapped round like a cloak
    blob(ctx, [[U * 0.1, by - bh * 0.7], [-U * 0.2, by - bh * 0.3], [-U * 0.28, by + bh * 0.8], [U * 0.05, by + bh * 0.9]], wingCol, OUT);
  }
  sleepZ(a, hx, hy - hr * 3);
}

// ---------------------------------------------------------------- sea reptiles

/** Plesiosaurus, Elasmosaurus (very long neck), Ichthyosaurus (dolphin shape) and Mosasaurus (a huge sea lizard). */
export function marineReptile(a: A): void {
  const { ctx, L } = a;
  const elas = a.has('elasmosaurus'), ichth = a.has('ichthyosaurus'), mosa = a.has('mosasaurus');
  const U = L;
  const bob = Math.sin(a.t * 1.4) * 0.9;
  const cy = -U * 0.16 + bob;
  const bl = U * (ichth ? 0.4 : mosa ? 0.3 : 0.28);
  const bh = U * (ichth ? 0.14 : mosa ? 0.17 : 0.15);
  ripples(a, U * 0.7);
  const stroke2 = Math.sin(a.t * (a.walk ? 4 : 1.8));
  ctx.save();
  ctx.translate(0, cy);
  const dark = shade(a.c1, 0.78);
  const flipper = (x: number, y: number, ang: number, len: number, w: number, col: string) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    blob(ctx, [[0, -w * 0.3], [len * 0.6, -w * 0.5], [len, 0], [len * 0.6, w * 0.5], [0, w * 0.3]], col, OUT);
    ctx.restore();
  };
  if (ichth) {
    // tail fin: crescent shape, drawn behind
    ctx.save();
    ctx.translate(-bl * 1.5, 0);
    ctx.rotate(stroke2 * 0.12);
    blob(ctx, [[bl * 0.55, 0], [bl * 0.1, -bh * 1.9], [-bl * 0.15, -bh * 2.5], [-bl * 0.05, -bh * 0.3], [-bl * 0.1, bh * 1.1], [bl * 0.1, bh * 1.0]], dark, OUT);
    ctx.restore();
    curve(ctx, [[-bl * 0.9, 0], [-bl * 1.2, bh * 0.1], [-bl * 1.5, 0]], a.c1, bh * 0.9);
  } else if (mosa) {
    // a long, strong tail that wags side to side with a small fin at the end
    const pts: Pt[] = [];
    for (let i = 0; i <= 8; i++) pts.push([-bl * 0.8 - i * bl * 0.33, Math.sin(a.t * 3 - i * 0.7) * bh * 0.35 * (i / 8)]);
    for (let i = 0; i < 8; i++) taper(ctx, pts[i], pts[i + 1], bh * 1.6 * (1 - i / 11), bh * 1.6 * (1 - (i + 1) / 11), a.c1);
    const e = pts[8];
    poly(ctx, [[e[0] + 2, e[1]], [e[0] - bh * 1.5, e[1] - bh * 1.7], [e[0] - bh * 0.4, e[1]], [e[0] - bh * 1.4, e[1] + bh * 1.4]], dark, OUT);
  } else {
    taper(ctx, [-bl * 0.8, 0], [-bl * 1.5, bh * 0.2], bh * 1.5, bh * 0.4, a.c1);
    poly(ctx, [[-bl * 1.4, bh * 0.2], [-bl * 1.9, -bh * 0.5], [-bl * 1.75, bh * 0.5]], dark);
  }
  // far flippers
  if (!ichth && !mosa) {
    flipper(bl * 0.5, bh * 0.6, 0.8 + stroke2 * 0.35, U * 0.3, bh * 0.9, dark);
    flipper(-bl * 0.5, bh * 0.6, 0.9 - stroke2 * 0.35, U * 0.3, bh * 0.9, dark);
  } else if (mosa) {
    flipper(bl * 0.35, bh * 0.7, 0.7 + stroke2 * 0.3, U * 0.2, bh * 0.7, dark);
  }
  // body
  blob(ctx, [[-bl * 1.0, bh * 0.1], [-bl * 0.5, -bh * 1.05], [bl * 0.4, -bh * 1.1], [bl * 1.0, -bh * 0.5], [bl * 1.1, bh * 0.3], [bl * 0.4, bh * 1.0], [-bl * 0.5, bh * 0.95]], a.c1, OUT);
  oval(ctx, 0, bh * 0.55, bl * 0.95, bh * 0.38, a.belly, 0);
  if (elas || a.has('plesiosaurus')) spots(a, [[-bl * 0.2, -bh * 0.3, bh * 0.2], [bl * 0.2, -bh * 0.5, bh * 0.17], [bl * 0.5, -bh * 0.2, bh * 0.15], [-bl * 0.55, -bh * 0.1, bh * 0.14]], shade(a.c1, 0.82));
  if (mosa) for (let i = 0; i < 7; i++) poly(ctx, [[-bl * 0.7 + i * bl * 0.25, -bh * 0.95], [-bl * 0.65 + i * bl * 0.25, -bh * 1.3], [-bl * 0.55 + i * bl * 0.25, -bh * 1.0]], a.c2);
  if (ichth) { poly(ctx, [[-bl * 0.1, -bh * 1.0], [-bl * 0.25, -bh * 2.1], [bl * 0.25, -bh * 1.0]], dark, OUT); for (let i = 0; i < 4; i++) stroke(ctx, [[-bl * 0.5 + i * bl * 0.25, -bh * 0.9], [-bl * 0.4 + i * bl * 0.25, -bh * 0.2]], a.c2, 1.2); }
  // neck and head
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  let hx: number, hy: number, hr: number;
  if (elas || a.has('plesiosaurus')) {
    const nl = U * (elas ? 0.95 : 0.5);
    const lift = a.sleep ? 0.25 : 1;
    hx = bl * 1.1 + nl * (elas ? 0.55 : 0.5) + Math.sin(a.t * 1.3) * 1.5 + eatD * U * 0.15;
    hy = -bh * 0.5 - nl * (elas ? 0.55 : 0.7) * lift + eatD * (nl * 0.6);
    hr = U * 0.055;
    const mx = bl * 1.0 + (hx - bl * 1.0) * 0.15;
    curve(ctx, [[bl * 0.75, -bh * 0.3], [mx + U * 0.1, -bh * 0.5 - nl * 0.1], [mx + (hx - mx) * 0.2, hy + nl * (elas ? 0.55 : 0.4)], [hx - hr * 0.5, hy + hr * 0.3]], a.c1, bh * (elas ? 0.55 : 0.8));
    blob(ctx, [[hx - hr * 1.0, hy - hr * 0.6], [hx + hr * 0.7, hy - hr * 0.7], [hx + hr * 1.9, hy - hr * 0.1], [hx + hr * 1.6, hy + hr * 0.5], [hx - hr * 0.8, hy + hr * 0.7]], a.c1, OUT);
    teeth(ctx, hx + hr * 0.6, hy + hr * 0.4, hx + hr * 1.6, hy + hr * 0.4, 3, hr * 0.35);
  } else if (ichth) {
    hr = U * 0.07;
    hx = bl * 1.1 + hr * 0.8;
    hy = -bh * 0.1 + eatD * bh;
    blob(ctx, [[hx - hr * 1.2, hy - hr * 1.0], [hx + hr * 0.6, hy - hr * 0.9], [hx + hr * 3.2, hy - hr * 0.05], [hx + hr * 3.2, hy + hr * 0.2], [hx + hr * 0.4, hy + hr * 0.9], [hx - hr * 1.2, hy + hr * 0.8]], a.c1, OUT);
    teeth(ctx, hx + hr * 0.8, hy + hr * 0.15, hx + hr * 3.0, hy + hr * 0.2, 5, hr * 0.3);
  } else {
    hr = U * 0.085;
    hx = bl * 1.1 + hr * 0.8;
    hy = -bh * 0.2 + eatD * bh * 0.6;
    blob(ctx, [[hx - hr * 1.2, hy - hr * 0.9], [hx + hr * 0.6, hy - hr * 1.0], [hx + hr * 2.6, hy - hr * 0.2], [hx + hr * 2.6, hy + hr * 0.3], [hx + hr * 0.4, hy + hr * 0.9], [hx - hr * 1.2, hy + hr * 0.8]], a.c1, OUT);
    blob(ctx, [[hx - hr * 0.6, hy + hr * 0.5], [hx + hr * 2.4, hy + hr * 0.3 + eatD * hr * 0.3], [hx + hr * 2.3, hy + hr * 0.8 + eatD * hr * 0.3], [hx - hr * 0.7, hy + hr * 0.95]], dark, OUT);
    teeth(ctx, hx + hr * 0.5, hy + hr * 0.38, hx + hr * 2.3, hy + hr * 0.25, 6, hr * 0.42);
  }
  dEye(a, hx + hr * 0.45, hy - hr * 0.2, Math.max(1.1, hr * 0.28));
  // near flippers
  if (!ichth && !mosa) {
    flipper(bl * 0.6, bh * 0.7, 0.7 - stroke2 * 0.35, U * 0.34, bh * 1.0, a.c1);
    flipper(-bl * 0.45, bh * 0.7, 0.8 + stroke2 * 0.35, U * 0.34, bh * 1.0, a.c1);
  } else if (mosa) {
    flipper(bl * 0.6, bh * 0.8, 0.6 - stroke2 * 0.3, U * 0.22, bh * 0.8, a.c1);
  } else {
    flipper(bl * 0.4, bh * 0.7, 0.9 - stroke2 * 0.2, U * 0.24, bh * 0.8, a.c1);
  }
  ctx.restore();
  sleepZ(a, hx, cy + hy - hr * 2);
}

// ---------------------------------------------------------------- the reptiles of before the dinosaurs

/** Dimetrodon: a sprawling body with a tall sail on its back. */
export function dimetrodon(a: A): void {
  const { ctx, L } = a;
  const U = L * 1.1;
  const ph = stepPhase(a, 0.8);
  const bl = U * 0.3;
  const bh = U * 0.13;
  const by = -U * 0.18 + (a.sleep ? U * 0.1 : 0);
  groundShadow(a, U * 0.7, -U * 0.05);
  const leg = (x: number, p: number, col: string) => {
    if (a.sleep) { oval(ctx, x, -2, U * 0.1, 2.5, col); return; }
    const s = a.walk ? Math.sin(ph + p) * U * 0.08 : 0;
    const lift = a.walk ? Math.max(0, Math.cos(ph + p)) * 2 : 0;
    stroke(ctx, [[x, by + bh * 0.5], [x + U * 0.09 + s * 0.4, -U * 0.07 - lift * 0.5], [x + s + U * 0.04, -lift - 0.5]], col, U * 0.07);
    oval(ctx, x + s + U * 0.08, -lift - 1, U * 0.07, 1.8, col);
  };
  leg(U * 0.18, Math.PI, shade(a.c1, 0.72));
  leg(-U * 0.2, 0, shade(a.c1, 0.72));
  tailLine(a, [-bl * 0.9, by - bh * 0.1], U * 0.9, U * 0.08, U * 0.07, bh * 1.1, a.c1, 0.08);
  // the sail
  const base: Pt[] = [];
  const tops: Pt[] = [];
  for (let i = 0; i <= 9; i++) {
    const x = -bl * 0.75 + (i / 9) * bl * 1.4;
    base.push([x, by - bh * 0.85]);
    tops.push([x, by - bh * 0.85 - U * 0.3 * Math.sin((i / 9) * Math.PI * 0.9 + 0.15) - 2]);
  }
  poly(ctx, [...tops, ...[...base].reverse()], a.c2, OUT);
  for (let i = 0; i < tops.length; i++) stroke(ctx, [base[i], tops[i]], shade(a.c2, 0.68), 0.9);
  for (let i = 1; i < tops.length - 1; i += 2) stroke(ctx, [[tops[i][0], tops[i][1] + 3], [tops[i][0], base[i][1] - 1]], mix(a.c2, '#fff0c0', 0.45), 1.3);
  blob(ctx, [[-bl * 1.1, by], [-bl * 0.5, by - bh * 1.0], [bl * 0.5, by - bh * 1.0], [bl * 1.15, by - bh * 0.3], [bl * 1.0, by + bh * 0.7], [-bl * 0.5, by + bh * 0.9]], a.c1, OUT);
  oval(ctx, 0, by + bh * 0.5, bl * 0.9, bh * 0.3, a.belly, 0);
  for (let i = 0; i < 6; i++) stroke(ctx, [[-bl * 0.7 + i * bl * 0.26, by - bh * 0.9], [-bl * 0.65 + i * bl * 0.26, by - bh * 0.1]], shade(a.c1, 0.78), 1.4);
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 2.4)) : 0;
  const hr = U * 0.085;
  const hx = bl * 1.15 + hr * 0.7;
  const hy = by - bh * 0.1 + eatD * bh * 1.2 + (a.sleep ? bh * 0.4 : 0);
  blob(ctx, [[hx - hr * 1.0, hy - hr * 0.7], [hx + hr * 0.7, hy - hr * 0.75], [hx + hr * 1.9, hy - hr * 0.1], [hx + hr * 1.8, hy + hr * 0.35], [hx - hr * 0.8, hy + hr * 0.75]], a.c1, OUT);
  teeth(ctx, hx + hr * 0.3, hy + hr * 0.3, hx + hr * 1.7, hy + hr * 0.3, 5, hr * 0.38);
  dEye(a, hx + hr * 0.45, hy - hr * 0.25, Math.max(1, hr * 0.26));
  leg(U * 0.28, 0, a.c1);
  leg(-U * 0.1, Math.PI, a.c1);
  sleepZ(a, hx, hy - hr * 3);
}

/** Archelon: a giant sea turtle with a leathery, ridged shell and a big hooked beak. */
export function archelon(a: A): void {
  const { ctx, L } = a;
  const w = L * 0.55;
  const h = L * 0.2;
  const cy = -L * 0.15 + Math.sin(a.t * 1.3) * 0.8;
  ripples(a, w * 1.4);
  const f = Math.sin(a.t * (a.walk ? 4.5 : 2));
  ctx.save();
  ctx.translate(0, cy);
  const flip = (x: number, y: number, ang: number, len: number, col: string) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    blob(ctx, [[0, -h * 0.25], [len * 0.6, -h * 0.5], [len, -h * 0.1], [len * 0.6, h * 0.4], [0, h * 0.3]], col, OUT);
    ctx.restore();
  };
  flip(-w * 0.5, h * 0.4, 2.6 - f * 0.3, w * 0.5, shade(a.c1, 0.75));
  flip(w * 0.35, h * 0.3, 0.9 + f * 0.4, w * 0.8, shade(a.c1, 0.75));
  poly(ctx, [[-w * 0.9, h * 0.1], [-w * 1.3, h * 0.3], [-w * 0.85, h * 0.4]], shade(a.c1, 0.8));
  // shell: long teardrop with seven ridges running back
  blob(ctx, [[-w * 1.0, h * 0.2], [-w * 0.7, -h * 0.85], [w * 0.1, -h * 1.15], [w * 0.8, -h * 0.7], [w * 0.95, h * 0.2], [w * 0.3, h * 0.85], [-w * 0.6, h * 0.8]], a.c1, OUT);
  oval(ctx, 0, h * 0.62, w * 0.7, h * 0.22, a.belly, 0);
  for (let i = 0; i < 5; i++) stroke(ctx, [[w * 0.7, -h * 0.5 + i * h * 0.22 - h * 0.2], [-w * 0.75, -h * 0.55 + i * h * 0.26 - h * 0.1]], shade(a.c1, 0.78), 1.2);
  stroke(ctx, [[w * 0.8, -h * 0.1], [-w * 0.9, 0]], a.c2, 1.4);
  spots(a, [[w * 0.2, -h * 0.4, h * 0.14], [-w * 0.3, -h * 0.5, h * 0.12], [-w * 0.6, -h * 0.2, h * 0.1]], a.c2);
  flip(w * 0.5, h * 0.5, 0.7 - f * 0.4, w * 0.9, a.c1);
  flip(-w * 0.35, h * 0.5, 2.5 + f * 0.3, w * 0.55, a.c1);
  // head with a hooked beak
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const hr = w * 0.24;
  const hx = w * 1.1 + hr * 0.4;
  const hy = -h * 0.05 + eatD * h * 0.5;
  ctx.restore();
  const Hy = cy + hy;
  blob(ctx, [[hx - hr * 1.0, Hy - hr * 0.7], [hx + hr * 0.5, Hy - hr * 0.9], [hx + hr * 1.3, Hy - hr * 0.2], [hx + hr * 0.9, Hy + hr * 0.6], [hx - hr * 0.8, Hy + hr * 0.7]], a.c2, OUT);
  poly(ctx, [[hx + hr * 0.8, Hy - hr * 0.5], [hx + hr * 1.5, Hy + hr * 0.1], [hx + hr * 1.2, Hy + hr * 0.7], [hx + hr * 0.7, Hy + hr * 0.3]], '#d8c27a', OUT);
  dEye(a, hx + hr * 0.3, Hy - hr * 0.2, Math.max(1, hr * 0.2), '#f2d24a');
  stroke(ctx, [[hx + hr * 1.2, Hy + hr * 0.4], [hx + hr * 0.2, Hy + hr * 0.4]], 'rgba(0,0,0,0.35)', 0.8);
  sleepZ(a, hx, Hy - hr * 2);
}

// ---------------------------------------------------------------- ice-age giants of their own kind

/** The giant ground sloth: a huge shaggy body, a thick tail, a small head and long claws. */
export function groundSloth(a: A): void {
  const { ctx, L } = a;
  const U = L;
  const ph = stepPhase(a, 0.5);
  const lie = a.sleep ? U * 0.2 : 0;
  const bl = U * 0.36;
  const bh = U * 0.3;
  const by = -U * 0.3 - bh * 0.6 + lie - (a.walk ? Math.abs(Math.sin(ph)) * 1.2 : 0);
  groundShadow(a, U * 0.7, -U * 0.05);
  const fur = shade(a.c1, 0.84);
  // far legs
  if (!a.sleep) {
    pillar(a, -bl * 0.3, by + bh * 0.4, U * 0.17, ph + Math.PI, shade(a.c1, 0.7), 0.05, 0);
    const s = a.walk ? Math.sin(ph) * U * 0.05 : 0;
    taper(ctx, [bl * 0.5, by + bh * 0.2], [bl * 0.9 + s, -U * 0.07], U * 0.12, U * 0.09, shade(a.c1, 0.7));
  }
  // thick tail
  tailLine(a, [-bl * 0.9, by + bh * 0.25], U * 0.4, U * 0.18, U * 0.03, bh * 0.9, a.c1, 0.35);
  // the shaggy body: a big blob with a fringe of hair
  const pts: Pt[] = [[-bl * 1.05, by + bh * 0.1], [-bl * 0.6, by - bh * 0.95], [bl * 0.2, by - bh * 1.1], [bl * 0.9, by - bh * 0.6], [bl * 1.0, by + bh * 0.4], [bl * 0.4, by + bh * 1.0], [-bl * 0.5, by + bh * 0.95]];
  blob(ctx, pts, a.c1, OUT);
  for (let i = 0; i < 9; i++) stroke(ctx, [[-bl * 0.9 + i * bl * 0.2, by - bh * 0.7 + (i % 3) * bh * 0.1], [-bl * 0.95 + i * bl * 0.2, by + bh * 0.5]], fur, 1.3);
  for (let i = 0; i < 8; i++) poly(ctx, [[-bl * 0.7 + i * bl * 0.2, by + bh * 0.9], [-bl * 0.66 + i * bl * 0.2, by + bh * 1.35 + (i % 2) * 2], [-bl * 0.56 + i * bl * 0.2, by + bh * 0.9]], fur);
  oval(ctx, bl * 0.05, by + bh * 0.3, bl * 0.55, bh * 0.35, mix(a.c1, '#f4e4c4', 0.4), 0);
  // head: small, low, with a long snout; may reach up to eat leaves
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 1.6)) : 0;
  const hr = U * 0.1;
  const hx = bl * 1.15 + hr * 0.9;
  const hy = by - bh * 0.35 + (a.sleep ? bh * 0.6 : 0) - eatD * U * 0.12;
  taper(ctx, [bl * 0.8, by - bh * 0.2], [hx - hr * 0.4, hy], bh * 0.75, bh * 0.5, a.c1);
  blob(ctx, [[hx - hr * 0.9, hy - hr * 0.7], [hx + hr * 0.5, hy - hr * 0.8], [hx + hr * 1.5, hy - hr * 0.2], [hx + hr * 1.4, hy + hr * 0.5], [hx - hr * 0.6, hy + hr * 0.8]], mix(a.c1, '#f4e4c4', 0.35), OUT);
  ball(ctx, hx + hr * 1.45, hy + hr * 0.05, hr * 0.2, '#2a1c14', 0);
  ball(ctx, hx - hr * 0.5, hy - hr * 0.5, hr * 0.3, fur, 0);
  dEye(a, hx + hr * 0.4, hy - hr * 0.15, Math.max(1, hr * 0.2), '#e8c870');
  stroke(ctx, [[hx + hr * 1.3, hy + hr * 0.45], [hx + hr * 0.3, hy + hr * 0.5]], 'rgba(60,30,20,0.5)', 0.8);
  // near legs: front arm hangs with big claws (or reaches up when eating)
  if (!a.sleep) {
    pillar(a, bl * 0.05, by + bh * 0.4, U * 0.18, ph, a.c1, 0.05, 0);
    const s = a.walk ? Math.sin(ph + Math.PI) * U * 0.05 : 0;
    const hand: Pt = [bl * 1.0 + s + eatD * U * 0.1, -U * 0.09 - eatD * U * 0.35];
    taper(ctx, [bl * 0.55, by + bh * 0.1], hand, U * 0.13, U * 0.09, a.c1);
    for (let i = 0; i < 3; i++) stroke(ctx, [[hand[0] + i * 1.6 - 1.5, hand[1]], [hand[0] + i * 2.4 - 1, hand[1] + U * 0.09]], '#efe6cc', 1.5);
  } else {
    oval(ctx, bl * 0.5, -U * 0.03, U * 0.14, U * 0.04, a.c1);
  }
  sleepZ(a, hx, hy - hr * 2.5);
}

/** Glyptodon: a huge domed shell made of hexagon plates, a tiny head and a tail tube with a spiked tip. */
export function glyptodon(a: A): void {
  const { ctx, L } = a;
  const U = L * 1.05;
  const ph = stepPhase(a, 0.5);
  const lie = a.sleep ? U * 0.05 : 0;
  const w = U * 0.42;
  const h = U * 0.34;
  const by = -U * 0.1 - lie;
  groundShadow(a, U * 0.7, -U * 0.05);
  if (!a.sleep) {
    pillar(a, w * 0.55, by - 2, U * 0.12, ph + Math.PI, shade(a.c1, 0.7), 0.05, 3);
    pillar(a, -w * 0.5, by - 2, U * 0.12, ph, shade(a.c1, 0.7), 0.05, 3);
  }
  // tail tube with a spiked club
  const tp = tailLine(a, [-w * 0.95, by - h * 0.15], U * 0.45, U * 0.0, U * 0.025, h * 0.4, shade(a.c2, 0.85), 0.8);
  const e = tp[tp.length - 1];
  ball(ctx, e[0] - 2, e[1], h * 0.34, a.c2, 0.1);
  for (let i = 0; i < 6; i++) { const an = i * 1.05; poly(ctx, [[e[0] - 2 + Math.cos(an) * h * 0.3, e[1] + Math.sin(an) * h * 0.3], [e[0] - 2 + Math.cos(an) * h * 0.55, e[1] + Math.sin(an) * h * 0.55], [e[0] - 2 + Math.cos(an + 0.4) * h * 0.3, e[1] + Math.sin(an + 0.4) * h * 0.3]], '#efe6cc'); }
  // the dome
  blob(ctx, [[-w * 1.05, by], [-w * 0.8, by - h * 0.9], [0, by - h * 1.25], [w * 0.8, by - h * 0.85], [w * 1.05, by - h * 0.05], [w * 0.5, by + h * 0.35], [-w * 0.6, by + h * 0.35]], a.c1, OUT);
  // hexagon plates: rows of little rounded tiles that follow the dome
  const tile = shade(a.c1, 0.82);
  for (let r = 0; r < 4; r++) {
    const n = 7 - r;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5 + (r % 2) * 0.3) / (n + 0.3);
      const x = -w * 0.85 + u * w * 1.7;
      const ang = Math.PI * (u * 0.9 + 0.05);
      const y = by - h * (1.1 * Math.sin(ang)) * (1 - r * 0.22) + r * h * 0.13;
      oval(ctx, x, y + h * 0.35, w * 0.1, h * 0.09, r % 2 ? tile : mix(a.c1, a.c2, 0.4), 0, 'rgba(40,24,10,0.28)');
    }
  }
  stroke(ctx, [[-w * 1.0, by + h * 0.2], [w * 0.95, by + h * 0.2]], a.c2, 1.8);
  // head: tiny, poking out of the front
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const hr = U * 0.07;
  const hx = w * 1.05 + hr * 0.7 - (a.sleep ? hr * 0.8 : 0);
  const hy = by - h * 0.05 + eatD * (h * 0.45) + (a.sleep ? h * 0.15 : 0);
  blob(ctx, [[hx - hr * 1.0, hy - hr * 0.7], [hx + hr * 0.5, hy - hr * 0.8], [hx + hr * 1.5, hy - hr * 0.1], [hx + hr * 1.2, hy + hr * 0.6], [hx - hr * 0.8, hy + hr * 0.7]], mix(a.c1, '#f0e0c0', 0.3), OUT);
  ball(ctx, hx - hr * 0.2, hy - hr * 0.6, hr * 0.35, shade(a.c1, 0.8), 0);
  ball(ctx, hx + hr * 1.4, hy, hr * 0.2, '#2a1c14', 0);
  dEye(a, hx + hr * 0.4, hy - hr * 0.15, Math.max(1, hr * 0.25), '#e8c870');
  if (!a.sleep) {
    pillar(a, w * 0.75, by - 2, U * 0.12, ph, a.c1, 0.05, 3);
    pillar(a, -w * 0.3, by - 2, U * 0.12, ph + Math.PI, a.c1, 0.05, 3);
  }
  sleepZ(a, hx, hy - hr * 3);
}

/** Terror bird, Gastornis, Moa and Dodo: the big flightless birds of the past. */
export function flightless(a: A): void {
  const { ctx, L } = a;
  const terror = a.has('terror'), gast = a.has('gastornis'), moa = a.has('moa'), dodo = a.has('dodo');
  const ph = stepPhase(a, 0.8);
  const U = L;
  const legH = U * (terror ? 0.58 : gast ? 0.42 : moa ? 0.5 : 0.2);
  const bw = U * (dodo ? 0.4 : moa ? 0.3 : gast ? 0.3 : 0.27);
  const bhh = bw * (dodo ? 0.95 : 0.72);
  const lie = a.sleep ? legH * 0.8 : 0;
  const bob = a.walk ? Math.abs(Math.sin(ph)) * 1.2 : 0;
  const cy = -legH - bhh * 0.7 + lie - bob;
  groundShadow(a, bw * 1.3);
  const legCol = dodo ? '#e0b84a' : moa ? shade(a.c1, 0.85) : terror ? '#8a6a52' : '#b08a6a';
  const leg = (dx: number, p: number, col: string) => {
    if (a.sleep) { oval(ctx, dx, -2, bw * 0.7, 3, col); return; }
    const s = a.walk ? Math.sin(ph + p) * bw * (dodo ? 0.35 : 0.6) : 0;
    const lift = a.walk ? Math.max(0, Math.cos(ph + p)) * 4 : 0;
    const knee: Pt = [dx + s * 0.3 + bw * 0.15, cy + legH * 0.5 + bhh * 0.4 - lift * 0.4];
    const w0 = Math.max(2, bw * (moa ? 0.62 : gast ? 0.5 : dodo ? 0.38 : 0.34));
    taper(ctx, [dx, cy + bhh * 0.4], knee, w0, w0 * 0.75, moa ? mix(a.c1, '#e8d0a0', 0.2) : col);
    taper(ctx, knee, [dx + s, -lift - 0.5], w0 * 0.7, w0 * 0.5, col);
    poly(ctx, [[dx + s - 1, -lift - 0.5], [dx + s + bw * 0.55, -lift], [dx + s + bw * 0.15, -lift - bw * 0.16]], shade(col, 0.9));
    if (terror || gast) poly(ctx, [[dx + s + bw * 0.4, -lift - 0.3], [dx + s + bw * 0.7, -lift + 0.2], [dx + s + bw * 0.35, -lift - 1.4]], '#2a1c14');
  };
  leg(-bw * 0.05, Math.PI, shade(legCol, 0.78));
  // tail feathers
  if (dodo) {
    for (let i = 0; i < 3; i++) blob(ctx, [[-bw * 0.8, cy - bhh * 0.3], [-bw * (1.2 + i * 0.12), cy - bhh * (0.85 + i * 0.25)], [-bw * (1.3 + i * 0.1), cy - bhh * (0.35 + i * 0.1)]], '#ece6d6', OUT);
  } else if (terror || gast) {
    poly(ctx, [[-bw * 0.8, cy - bhh * 0.3], [-bw * 1.7, cy + bhh * 0.15], [-bw * 0.8, cy + bhh * 0.5]], shade(a.c1, 0.8));
  }
  // body
  if (moa) {
    blob(ctx, [[-bw * 1.2, cy], [-bw * 0.6, cy - bhh * 1.1], [bw * 0.4, cy - bhh * 1.05], [bw * 1.0, cy - bhh * 0.3], [bw * 0.8, cy + bhh * 0.7], [-bw * 0.4, cy + bhh * 0.95], [-bw * 1.2, cy + bhh * 0.5]], a.c1, OUT);
    for (let i = 0; i < 9; i++) stroke(ctx, [[-bw * 1.0 + i * bw * 0.22, cy - bhh * 0.8], [-bw * 1.1 + i * bw * 0.22, cy + bhh * 0.7]], shade(a.c1, 0.78), 1.3);
    for (let i = 0; i < 6; i++) poly(ctx, [[-bw * 0.7 + i * bw * 0.28, cy + bhh * 0.9], [-bw * 0.62 + i * bw * 0.28, cy + bhh * 1.3], [-bw * 0.5 + i * bw * 0.28, cy + bhh * 0.9]], shade(a.c1, 0.85));
  } else {
    blob(ctx, [[-bw * 1.1, cy], [-bw * 0.6, cy - bhh * 1.0], [bw * 0.5, cy - bhh * 1.0], [bw * 1.0, cy - bhh * 0.2], [bw * 0.6, cy + bhh * 0.8], [-bw * 0.5, cy + bhh * 0.9], [-bw * 1.15, cy + bhh * 0.45]], a.c1, OUT);
    oval(ctx, bw * 0.1, cy + bhh * 0.35, bw * 0.65, bhh * 0.45, a.belly, 0);
    if (dodo) for (let i = 0; i < 6; i++) stroke(ctx, [[-bw * 0.6 + i * bw * 0.22, cy - bhh * 0.7], [-bw * 0.55 + i * bw * 0.22, cy - bhh * 0.2]], shade(a.c1, 0.82), 1.2);
  }
  // a small wing (the terror bird has a tiny clawed one; the dodo a stubby one)
  const wing = (shadeV: number) => {
    const wy = cy - bhh * (dodo ? 0.3 : 0.1);
    if (moa) return;
    const k = dodo ? 0.7 : 1;
    blob(ctx, [[-bw * (dodo ? 0.7 : 0.2) * k, wy - bhh * 0.4 * k], [bw * 0.4 * k, wy - bhh * 0.25 * k], [bw * 0.2 * k, wy + bhh * 0.45 * k], [-bw * 0.4 * k, wy + bhh * 0.2 * k]], shade(a.c1, shadeV), OUT);
  };
  wing(dodo ? 0.8 : 0.85);
  // neck and head
  const eatD = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const nb: Pt = [bw * 0.6, cy - bhh * 0.45];
  const nh = U * (terror ? 0.26 : gast ? 0.2 : moa ? 0.55 : 0.1);
  const hx = bw * (moa ? 1.9 : dodo ? 1.1 : 1.15) + eatD * bw * 0.9 + Math.sin(a.t * 1.2) * 0.8;
  const hy = cy - nh - bhh * (moa ? 0.2 : 0.35) + (a.sleep ? nh * 0.9 : 0) + eatD * (legH + nh + bhh * 0.6);
  const nw = Math.max(2.4, bw * (gast ? 0.62 : moa ? 0.3 : dodo ? 0.5 : 0.42));
  curve(ctx, [nb, [nb[0] + bw * (moa ? 0.5 : 0.25), (nb[1] + hy) / 2], [hx - bw * 0.2, hy + bw * 0.15]], moa ? mix(a.c1, '#e8d0a0', 0.15) : a.c1, nw);
  if (terror) {
    const hr = U * 0.13;
    // a big head with a deep axe-shaped beak and a hooked tip
    blob(ctx, [[hx - hr * 0.9, hy - hr * 0.6], [hx + hr * 0.3, hy - hr * 0.8], [hx + hr * 1.0, hy - hr * 0.5], [hx + hr * 0.9, hy + hr * 0.4], [hx - hr * 0.7, hy + hr * 0.5]], a.c1, OUT);
    blob(ctx, [[hx + hr * 0.3, hy - hr * 0.65], [hx + hr * 1.7, hy - hr * 0.35], [hx + hr * 2.0, hy + hr * 0.1], [hx + hr * 1.75, hy + hr * 0.6], [hx + hr * 0.4, hy + hr * 0.55]], a.c2, OUT);
    poly(ctx, [[hx + hr * 1.7, hy - hr * 0.3], [hx + hr * 2.15, hy + hr * 0.05], [hx + hr * 1.9, hy + hr * 0.9], [hx + hr * 1.55, hy + hr * 0.3]], shade(a.c2, 0.8), OUT);
    stroke(ctx, [[hx + hr * 1.8, hy + hr * 0.3], [hx + hr * 0.5, hy + hr * 0.3]], 'rgba(60,30,10,0.6)', 0.9);
    for (let i = 0; i < 3; i++) poly(ctx, [[hx - hr * 0.7 - i * 1.5, hy - hr * 0.4 + i * 2], [hx - hr * 1.7 - i * 1.5, hy - hr * 0.7 + i * 3], [hx - hr * 0.6, hy - hr * 0.2 + i * 2]], shade(a.c1, 0.8));
    dEye(a, hx + hr * 0.25, hy - hr * 0.3, Math.max(1.1, hr * 0.2), '#f2d24a');
  } else if (gast) {
    const hr = U * 0.11;
    blob(ctx, [[hx - hr * 0.9, hy - hr * 0.7], [hx + hr * 0.4, hy - hr * 0.9], [hx + hr * 1.0, hy - hr * 0.4], [hx + hr * 0.9, hy + hr * 0.5], [hx - hr * 0.7, hy + hr * 0.6]], a.c1, OUT);
    // a huge heavy beak, tall and curved
    blob(ctx, [[hx + hr * 0.4, hy - hr * 0.8], [hx + hr * 1.5, hy - hr * 0.55], [hx + hr * 2.05, hy + hr * 0.15], [hx + hr * 1.6, hy + hr * 0.9], [hx + hr * 0.5, hy + hr * 0.7]], a.c2, OUT);
    stroke(ctx, [[hx + hr * 1.9, hy + hr * 0.3], [hx + hr * 0.5, hy + hr * 0.3]], 'rgba(60,30,10,0.55)', 0.9);
    poly(ctx, [[hx - hr * 0.2, hy - hr * 0.85], [hx - hr * 0.5, hy - hr * 1.45], [hx + hr * 0.3, hy - hr * 0.9]], shade(a.c1, 0.8));
    dEye(a, hx + hr * 0.25, hy - hr * 0.2, Math.max(1.1, hr * 0.2), '#f2d24a');
  } else if (moa) {
    const hr = U * 0.07;
    blob(ctx, [[hx - hr * 0.9, hy - hr * 0.6], [hx + hr * 0.5, hy - hr * 0.7], [hx + hr * 1.5, hy - hr * 0.1], [hx + hr * 0.7, hy + hr * 0.5], [hx - hr * 0.7, hy + hr * 0.6]], a.c1, OUT);
    poly(ctx, [[hx + hr * 1.0, hy - hr * 0.2], [hx + hr * 1.9, hy + hr * 0.2], [hx + hr * 0.9, hy + hr * 0.45]], '#c8a060', OUT);
    dEye(a, hx + hr * 0.2, hy - hr * 0.2, Math.max(1, hr * 0.3), '#f2d24a');
  } else {
    // the dodo: a big, hooked bill
    const hr = U * 0.15;
    blob(ctx, [[hx - hr * 0.9, hy - hr * 0.7], [hx + hr * 0.3, hy - hr * 0.9], [hx + hr * 0.9, hy - hr * 0.3], [hx + hr * 0.8, hy + hr * 0.5], [hx - hr * 0.7, hy + hr * 0.6]], mix(a.c1, '#ffffff', 0.12), OUT);
    blob(ctx, [[hx + hr * 0.5, hy - hr * 0.55], [hx + hr * 1.5, hy - hr * 0.35], [hx + hr * 1.9, hy + hr * 0.2], [hx + hr * 1.4, hy + hr * 0.75], [hx + hr * 0.5, hy + hr * 0.5]], '#c8c0a0', OUT);
    poly(ctx, [[hx + hr * 1.6, hy - hr * 0.25], [hx + hr * 2.1, hy + hr * 0.45], [hx + hr * 1.5, hy + hr * 0.7]], a.c2, OUT);
    stroke(ctx, [[hx + hr * 1.8, hy + hr * 0.3], [hx + hr * 0.5, hy + hr * 0.35]], 'rgba(60,40,20,0.5)', 0.8);
    dEye(a, hx + hr * 0.25, hy - hr * 0.2, Math.max(1.1, hr * 0.22), '#f4ecd0');
  }
  leg(bw * 0.25, 0, legCol);
  if (!dodo) wing(1);
  sleepZ(a, hx, hy - 6);
}
