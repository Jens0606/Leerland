// Small animals with their own look: spiders and scorpions, armadillos and pangolins, spiny hedgehogs, porcupines, echidnas.
import { type A, eye, groundShadow, zzz } from './animal-kit';
import { ball, blob, curve, mix, oval, poly, shade, stroke, taper } from './kit';

/** Tarantulas and other spiders, scorpions. */
export function spider(a: A): void {
  const { ctx, L } = a;
  const scorp = a.has('scorpion');
  const r = L * (scorp ? 0.5 : 0.52);
  const t = a.t;
  const crawl = a.walk;
  groundShadow(a, r * 1.6, 0, 0.18);
  const dark = shade(a.c1, 0.7);
  const lw = Math.max(1.2, L * 0.07);
  if (scorp) {
    const base = -r * 0.4;
    // eight legs
    for (let i = 0; i < 4; i++) for (const far of [true, false]) {
      const x = -r * 0.5 + i * r * 0.42 + (far ? r * 0.1 : 0);
      const sw = crawl ? Math.sin(t * 12 + i * 1.6 + (far ? 1 : 0)) * 1.8 : 0;
      stroke(ctx, [[x, base], [x + r * 0.18 + sw * 0.5, base + r * 0.15 - r * 0.45], [x + r * 0.1 + sw, 0]], far ? dark : shade(a.c1, 0.82), lw);
    }
    // the tail curls up over the back
    const seg: Array<[number, number]> = [[-r * 0.9, base - r * 0.1], [-r * 1.4, base - r * 0.5], [-r * 1.5, base - r * 1.1], [-r * 1.1, base - r * 1.6], [-r * 0.55, base - r * 1.75], [-r * 0.2, base - r * 1.45]];
    for (let i = 0; i < seg.length - 1; i++) ball(ctx, seg[i][0], seg[i][1], r * (0.26 - i * 0.015), i % 2 ? a.c1 : shade(a.c1, 0.9), 0.1);
    poly(ctx, [[seg[5][0] - r * 0.12, seg[5][1] - r * 0.1], [seg[5][0] + r * 0.12, seg[5][1] + r * 0.2], [seg[5][0] + r * 0.45, seg[5][1] + r * 0.3]], '#7a2a20');
    ball(ctx, seg[5][0], seg[5][1], r * 0.28, a.c1, 0.12);
    // body
    blob(ctx, [[-r * 1.0, base], [-r * 0.5, base - r * 0.45], [r * 0.3, base - r * 0.45], [r * 0.75, base - r * 0.15], [r * 0.6, base + r * 0.3], [-r * 0.4, base + r * 0.38]], a.c1, 'rgba(0,0,0,0.3)');
    for (let i = 0; i < 4; i++) stroke(ctx, [[-r * (0.8 - i * 0.28), base - r * 0.4], [-r * (0.78 - i * 0.28), base + r * 0.3]], 'rgba(255,255,255,0.12)', 0.9);
    // big pincers
    for (const [dy, far] of [[-0.22, true], [0.18, false]] as const) {
      const px = r * 1.2;
      const py = base + dy * r - (a.eat ? Math.sin(t * 3) * 2 : 0);
      stroke(ctx, [[r * 0.6, base + dy * r * 0.5], [px, py - r * 0.1]], far ? dark : a.c1, r * 0.2);
      blob(ctx, [[px - r * 0.1, py - r * 0.25], [px + r * 0.6, py - r * 0.35], [px + r * 0.8, py - r * 0.05], [px + r * 0.4, py + r * 0.05], [px + r * 0.7, py + r * 0.3], [px, py + r * 0.3]], far ? dark : mix(a.c1, a.c2, 0.4), 'rgba(0,0,0,0.3)');
    }
    eye(a, r * 0.5, base - r * 0.32, 0.9);
    if (a.sleep) zzz(a, r, base - r * 2, 2);
    return;
  }
  // spider
  const base = -r * 0.95;
  for (let i = 0; i < 4; i++) for (const far of [true, false]) {
    const sw = crawl ? Math.sin(t * 12 + i * 1.5 + (far ? 2 : 0)) * 1.6 : 0;
    const x0 = r * (0.15 - i * 0.12) + (far ? -r * 0.1 : 0);
    const dir = 1.4 + i * 0.35;
    const sgn = i < 2 ? 1 : -1;
    const kx = x0 + sgn * r * dir * 0.55;
    const fx = x0 + sgn * r * (dir * 0.9 + 0.2) + sw;
    stroke(ctx, [[x0, base], [kx, base - r * 0.7 + (far ? 3 : 0)], [fx, 0]], far ? shade(a.c1, 0.6) : shade(a.c1, 0.78), lw);
  }
  // fuzzy abdomen and body
  oval(ctx, -r * 0.6, base - r * 0.1, r * 0.85, r * 0.7, a.c1, 0, 'rgba(0,0,0,0.3)');
  for (let i = 0; i < 14; i++) { const an = (i / 14) * 6.28; stroke(ctx, [[-r * 0.6 + Math.cos(an) * r * 0.8, base - r * 0.1 + Math.sin(an) * r * 0.62], [-r * 0.6 + Math.cos(an) * r * 0.98, base - r * 0.1 + Math.sin(an) * r * 0.78]], shade(a.c1, 0.85), 0.8); }
  oval(ctx, -r * 0.55, base - r * 0.3, r * 0.4, r * 0.18, a.c2, 0.1);
  ball(ctx, r * 0.45, base - r * 0.05, r * 0.5, shade(a.c1, 0.88), 0.1);
  // fangs, palps and eyes
  stroke(ctx, [[r * 0.8, base + r * 0.15], [r * 0.95, base + r * 0.5]], '#2a1c14', r * 0.14);
  stroke(ctx, [[r * 0.75, base - r * 0.1], [r * 1.1, base + r * 0.15]], dark, r * 0.12);
  for (const [x, y] of [[0.68, -0.28], [0.8, -0.2], [0.6, -0.34]] as const) ball(ctx, r * x, base + r * y, Math.max(0.7, r * 0.07), a.blink ? shade(a.c1, 0.6) : '#fff', 0);
  if (a.sleep) zzz(a, r, base - r * 1.2, 2);
}

/** Armadillos and pangolins. */
export function armadillo(a: A): void {
  const { ctx, L } = a;
  const pang = a.has('pangolin');
  const w = L * (pang ? 0.5 : 0.44);
  const h = L * (pang ? 0.27 : 0.3);
  const ph = a.t * 8;
  const legH = L * 0.1;
  const cy = -legH - h * 0.55 + (a.sleep ? legH * 0.6 : 0);
  groundShadow(a, w * 1.2, 0, 0.2);
  const dark = shade(a.c1, 0.72);
  // tail
  if (pang) taper(ctx, [-w * 0.7, cy], [-w * 1.8, cy + h * 0.35 + Math.sin(a.t * 2) * 1.5], h * 0.8, h * 0.18, a.c1);
  else curve(ctx, [[-w * 0.8, cy], [-w * 1.3, cy + h * 0.2], [-w * 1.7, cy + h * 0.5 + Math.sin(a.t * 2)]], a.c1, h * 0.3);
  const leg = (x: number, p: number, far: boolean): void => {
    const s = a.walk ? Math.sin(ph + p) * w * 0.25 : 0;
    const lift = a.walk ? Math.max(0, Math.cos(ph + p)) * 1.5 : 0;
    stroke(ctx, [[x, cy + h * 0.3], [x + s, -lift - 0.5]], far ? dark : shade(a.c1, 0.85), Math.max(2, h * 0.3));
    oval(ctx, x + s + 1, -lift - 0.8, w * 0.14, 1.1, '#3a2c20');
  };
  if (!a.sleep) { leg(w * 0.45, 0, true); leg(-w * 0.4, Math.PI, true); }
  // body shell
  const body = [[-w * 0.9, cy + h * 0.1], [-w * 0.6, cy - h * 0.7], [0, cy - h * 0.95], [w * 0.6, cy - h * 0.7], [w * 0.85, cy], [w * 0.5, cy + h * 0.55], [-w * 0.5, cy + h * 0.55]] as Array<[number, number]>;
  blob(ctx, body, a.c1, 'rgba(0,0,0,0.3)');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo((body[6][0] + body[0][0]) / 2, (body[6][1] + body[0][1]) / 2);
  for (let i = 0; i < 7; i++) { const p = body[i]; const q = body[(i + 1) % 7]; ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); }
  ctx.closePath();
  ctx.clip();
  if (pang) {
    // overlapping scales
    for (let row = 0; row < 4; row++) for (let i = -4; i <= 4; i++) { const x = i * w * 0.2 + (row % 2) * w * 0.1; const y = cy - h * 0.7 + row * h * 0.34; oval(ctx, x, y, w * 0.14, h * 0.2, row % 2 ? shade(a.c1, 0.9) : mix(a.c1, a.c2, 0.25), 0, 'rgba(60,40,20,0.5)'); }
  } else {
    // armour bands
    stroke(ctx, [[-w * 0.4, cy - h * 1.0], [-w * 0.55, cy + h * 0.6]], dark, 1);
    for (let i = -3; i <= 3; i++) stroke(ctx, [[i * w * 0.2 + w * 0.15, cy - h], [i * w * 0.2 + w * 0.05, cy + h * 0.6]], dark, Math.max(1, h * 0.06));
    oval(ctx, -w * 0.1, cy - h * 0.6, w * 0.5, h * 0.12, 'rgba(255,255,255,0.28)', -0.05);
  }
  ctx.restore();
  oval(ctx, w * 0.2, cy + h * 0.45, w * 0.7, h * 0.15, mix(a.c1, '#f4d8c8', 0.6));
  if (!a.sleep) { leg(w * 0.55, Math.PI, false); leg(-w * 0.5, 0, false); }
  // head
  const dip = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const hx = w * 0.95;
  const hy = cy - h * 0.05 + dip * h * 0.8 + (a.sleep ? h * 0.4 : 0);
  if (pang) {
    blob(ctx, [[hx - w * 0.3, hy - h * 0.4], [hx + w * 0.1, hy - h * 0.5], [hx + w * 0.6, hy - h * 0.15], [hx + w * 0.62, hy + h * 0.1], [hx + w * 0.1, hy + h * 0.35], [hx - w * 0.3, hy + h * 0.3]], mix(a.c1, '#e8d0b0', 0.5), 'rgba(0,0,0,0.25)');
    ball(ctx, hx + w * 0.62, hy, h * 0.1, '#2a1c14', 0);
  } else {
    blob(ctx, [[hx - w * 0.25, hy - h * 0.5], [hx + w * 0.1, hy - h * 0.55], [hx + w * 0.5, hy - h * 0.1], [hx + w * 0.8, hy + h * 0.1], [hx + w * 0.5, hy + h * 0.3], [hx - w * 0.2, hy + h * 0.35]], mix(a.c1, '#f0d4c0', 0.4), 'rgba(0,0,0,0.25)');
    poly(ctx, [[hx - w * 0.15, hy - h * 0.45], [hx - w * 0.3, hy - h * 0.95], [hx + w * 0.05, hy - h * 0.55]], a.c1);
    ball(ctx, hx + w * 0.8, hy + h * 0.08, h * 0.09, '#2a1c14', 0);
  }
  eye(a, hx + w * 0.22, hy - h * 0.18, Math.max(1, h * 0.09));
  if (a.sleep) zzz(a, hx, hy - h * 1.2, 2);
}

/** Hedgehogs, porcupines and echidnas. */
export function spiny(a: A): void {
  const { ctx, L } = a;
  const hedge = a.has('hedgehog');
  const ech = a.has('echidna');
  const cape = a.has('cape');
  const w = L * (hedge ? 0.4 : 0.46);
  const h = L * (hedge ? 0.3 : 0.33);
  const ph = a.t * 8;
  const legH = L * 0.08;
  const cy = -legH - h * 0.5 + (a.sleep ? legH * 0.6 : 0);
  groundShadow(a, w * 1.2, 0, 0.2);
  const leg = (x: number, p: number, far: boolean): void => {
    const s = a.walk ? Math.sin(ph + p) * w * 0.22 : 0;
    const lift = a.walk ? Math.max(0, Math.cos(ph + p)) * 1.3 : 0;
    stroke(ctx, [[x, cy + h * 0.3], [x + s, -lift - 0.5]], far ? shade(a.c2, 0.7) : shade(a.c2, 0.9), Math.max(2, h * 0.28));
  };
  if (!a.sleep) { leg(w * 0.5, 0, true); leg(-w * 0.4, Math.PI, true); }
  // the quills: many strokes fanning from the back
  const ql = hedge ? h * 0.3 : cape ? h * 0.75 : a.has('porcupine') ? h * 0.65 : h * 0.4;
  const n = hedge ? 26 : 22;
  oval(ctx, 0, cy, w * 0.95, h * 0.8, shade(a.c1, 0.6));
  for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const an = Math.PI * (1.0 + u * 0.95) + (k ? 0.05 : 0);
    const bx = Math.cos(an) * w * 0.9;
    const by = cy + Math.sin(an) * h * 0.78 + (k ? h * 0.1 : 0);
    const dx = Math.cos(an) * ql * (cape ? 1.5 : 1) - (a.has('porcupine') ? ql * 0.45 : 0);
    const dy = Math.sin(an) * ql * 0.9;
    const col = a.has('porcupine') && !cape ? (i % 3 === 0 ? '#f2ead0' : a.c1) : cape ? (i % 2 ? '#f6f2e6' : '#1e1a18') : i % 2 ? a.c2 : shade(a.c1, k ? 0.8 : 1.0);
    stroke(ctx, [[bx, by], [bx + dx, by + dy]], k ? shade(col, 0.82) : col, hedge ? 1.5 : 1.3);
  }
  oval(ctx, 0, cy - h * 0.15, w * 0.85, h * 0.6, a.c1, 0);
  for (let i = 0; i < 12; i++) { const u = i / 11; stroke(ctx, [[-w * 0.8 + u * w * 1.6, cy - h * 0.7 + Math.sin(u * 3) * 1], [-w * 0.8 + u * w * 1.6 + 1.5, cy - h * 0.3]], i % 2 ? a.c2 : shade(a.c1, 0.75), 1.4); }
  if (!a.sleep) { leg(w * 0.6, Math.PI, false); leg(-w * 0.5, 0, false); }
  // face
  const dip = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const hx = w * 0.95;
  const hy = cy + h * 0.2 + dip * h * 0.4 + (a.sleep ? h * 0.3 : 0);
  if (ech) {
    taper(ctx, [hx - w * 0.1, hy - h * 0.1], [hx + w * 0.95, hy + h * 0.15], h * 0.55, h * 0.16, mix(a.c1, '#c8a890', 0.5));
    ball(ctx, hx + w * 0.95, hy + h * 0.15, h * 0.09, '#1a1410', 0);
  } else {
    blob(ctx, [[hx - w * 0.3, hy - h * 0.4], [hx + w * 0.15, hy - h * 0.45], [hx + w * 0.7, hy + h * 0.05], [hx + w * 0.55, hy + h * 0.3], [hx - w * 0.2, hy + h * 0.35]], hedge ? '#e8cfa8' : mix(a.c1, '#8a6a4a', 0.5), 'rgba(0,0,0,0.25)');
    ball(ctx, hx + w * 0.68, hy + h * 0.02, h * (hedge ? 0.11 : 0.12), '#16100c', 0);
    ball(ctx, hx - w * 0.1, hy - h * 0.38, h * 0.14, mix(a.c1, '#e8cfa8', 0.5), 0);
  }
  eye(a, hx + w * 0.25, hy - h * 0.12, Math.max(1.1, h * 0.1));
  if (a.sleep) zzz(a, hx, hy - h * 1.3, 2);
}
