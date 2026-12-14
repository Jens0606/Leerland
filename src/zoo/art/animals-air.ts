// Birds that stand (perched, flightless) and bats.
import { type A, eye, groundShadow, zzz } from './animal-kit';
import { ball, blob, curve, mix, oval, poly, shade, stroke, taper } from './kit';

/** Ostrich, emu, cassowary, rhea: big flightless runners. */
export function bigbird(a: A): void {
  const { ctx, L } = a;
  const ph = a.t * 6;
  const legH = L * 0.55;
  const bw = L * 0.4;
  const bob = a.walk ? Math.abs(Math.sin(ph)) * 1.2 : 0;
  const cy = -legH - bw * 0.7 - bob + (a.sleep ? legH * 0.8 : 0);
  groundShadow(a, bw * 1.3);
  const legCol = a.has('ostrich') ? '#e8b8a8' : a.has('cassowary') ? '#c8c0a0' : '#8a7a68';
  if (!a.sleep) {
    for (const [dx, ph2, c] of [[-bw * 0.1, Math.PI, shade(legCol, 0.8)], [bw * 0.15, 0, legCol]] as const) {
      const fx = dx + (a.walk ? Math.sin(ph + ph2) * bw * 0.6 : 0);
      const fy = a.walk ? -Math.max(0, Math.cos(ph + ph2)) * 5 : 0;
      const kx = (dx + fx) / 2 - bw * 0.25;
      taper(ctx, [dx, cy + bw * 0.4], [kx, cy + legH * 0.55], bw * 0.34, bw * 0.2, c);
      taper(ctx, [kx, cy + legH * 0.55], [fx, fy - 1], bw * 0.2, bw * 0.15, c);
      poly(ctx, [[fx - 1, fy - 1], [fx + bw * 0.5, fy], [fx + bw * 0.1, fy - bw * 0.14]], shade(c, 0.9));
    }
  } else {
    oval(ctx, 0, -2, bw * 0.8, 3, shade(legCol, 0.8));
  }
  // plumes
  const emu = a.has('emu', 'cassowary', 'rhea');
  blob(ctx, [[-bw * 1.1, cy - bw * 0.3], [-bw * 0.6, cy - bw * 0.95], [bw * 0.5, cy - bw * 0.85], [bw * 0.9, cy - bw * 0.1], [bw * 0.5, cy + bw * 0.65], [-bw * 0.5, cy + bw * 0.7], [-bw * 1.2, cy + bw * 0.1]], a.c1, false);
  if (a.has('ostrich')) {
    blob(ctx, [[-bw * 1.3, cy - bw * 0.1], [-bw * 0.9, cy - bw * 0.7], [-bw * 0.3, cy - bw * 0.2], [-bw * 0.7, cy + bw * 0.5]], a.c2, false);
    blob(ctx, [[-bw * 0.4, cy + bw * 0.1], [bw * 0.2, cy - bw * 0.3], [bw * 0.5, cy + bw * 0.3], [0, cy + bw * 0.6]], a.c2, false);
  } else if (emu) {
    for (let i = 0; i < 8; i++) stroke(ctx, [[-bw * 0.9 + i * bw * 0.22, cy - bw * 0.6], [-bw * 0.8 + i * bw * 0.22, cy + bw * 0.3]], shade(a.c1, 0.75), 1);
  }
  // neck + head
  const dip = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const nb: [number, number] = [bw * 0.65, cy - bw * 0.2];
  const hx = bw * 1.05 + (a.eat ? bw * 0.8 * dip : 0);
  const hy = cy - bw * (a.has('cassowary') ? 1.45 : a.has('secretary', 'hornbill') ? 1.35 : 1.8) + (a.eat ? (legH + bw * 1.3) * dip : 0) + (a.sleep ? bw * 1.2 : 0);
  const neckCol = a.has('ostrich') ? '#e8b8a8' : a.has('cassowary') ? '#2a78c8' : a.c1;
  curve(ctx, [nb, [bw * 0.8, (nb[1] + hy) / 2], [hx - 1, hy + 2]], neckCol, bw * 0.32);
  ball(ctx, hx, hy, bw * 0.28, neckCol, 0.05);
  const secr = a.has('secretary');
  const hornb = a.has('hornbill');
  if (secr) {
    // black trousers, a crest of quills, an orange face and long tail streamers
    oval(ctx, bw * 0.1, cy + bw * 0.5, bw * 0.3, bw * 0.5, '#26262a', 0.12);
    for (const k of [0, 1]) stroke(ctx, [[-bw * 0.9, cy - bw * 0.1 + k * 3], [-bw * 1.7, cy + bw * 0.55 + k * 4]], '#26262a', Math.max(1.2, bw * 0.16));
    oval(ctx, hx + bw * 0.1, hy + bw * 0.02, bw * 0.24, bw * 0.2, '#f08a2a', 0);
    for (let i = 0; i < 3; i++) stroke(ctx, [[hx - bw * 0.1, hy - bw * 0.15], [hx - bw * (0.5 + i * 0.12), hy - bw * (0.25 - i * 0.2)]], '#26262a', Math.max(1, bw * 0.1));
    poly(ctx, [[hx + bw * 0.15, hy - bw * 0.1], [hx + bw * 0.5, hy + bw * 0.02], [hx + bw * 0.38, hy + bw * 0.2], [hx + bw * 0.12, hy + bw * 0.14]], '#c8c4b8');
  } else if (hornb) {
    ball(ctx, hx + bw * 0.1, hy + bw * 0.4, bw * 0.2, '#d8302a', 0);
    oval(ctx, hx + bw * 0.1, hy - bw * 0.02, bw * 0.3, bw * 0.22, '#d8302a', 0);
    poly(ctx, [[hx + bw * 0.15, hy - bw * 0.2], [hx + bw * 0.9, hy + bw * 0.1], [hx + bw * 0.7, hy + bw * 0.3], [hx + bw * 0.1, hy + bw * 0.2]], '#1a1a1e');
    poly(ctx, [[hx + bw * 0.2, hy - bw * 0.2], [hx + bw * 0.5, hy - bw * 0.35], [hx + bw * 0.6, hy - bw * 0.02]], '#2a2a30');
    for (let i = 0; i < 4; i++) stroke(ctx, [[bw * 0.3 + i * 0, cy - bw * 0.1 + i * 2], [bw * 0.6, cy - bw * 0.05 + i * 2]], '#f6f6f6', 0.8);
  } else poly(ctx, [[hx + bw * 0.1, hy - bw * 0.1], [hx + bw * 0.62, hy + bw * 0.02], [hx + bw * 0.1, hy + bw * 0.16]], a.has('cassowary') ? '#c8b070' : '#e0b090');
  if (a.has('cassowary')) { poly(ctx, [[hx - bw * 0.2, hy - bw * 0.2], [hx + bw * 0.1, hy - bw * 0.55], [hx + bw * 0.2, hy - bw * 0.1]], '#c8b070'); ball(ctx, hx + bw * 0.1, hy + bw * 0.4, bw * 0.12, '#d83a30', 0); }
  eye(a, hx + bw * 0.08, hy - bw * 0.05, Math.max(1, bw * 0.08), '#111', '#f6f2e8');
  if (a.sleep) zzz(a, hx, hy - bw * 0.4, 2.5);
}

/** Fruit bats: hanging by day, flying (seen from the front, wings spread) when they "walk". */
export function bat(a: A): void {
  const { ctx, L } = a;
  const r = L * 0.3;
  const fox = a.has('fox');
  const mantle = fox ? '#d8903a' : '#e8d8b8';
  const wingCol = shade(a.c1, 0.8);
  if (a.walk) {
    const f = Math.sin(a.t * 11);
    const cy = -L * 0.8 + Math.sin(a.t * 3) * 2;
    ctx.fillStyle = 'rgba(20,30,10,0.18)';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.5, r * 0.5, 0, 0, 6.3); ctx.fill();
    for (const s of [-1, 1]) {
      const shx = s * r * 0.35;
      const shy = cy - r * 0.1;
      const th0 = -0.25 - 0.85 * f;
      const th1 = 1.45;
      const edge = (u: number): [number, number] => {
        const th = th0 + (th1 - th0) * u;
        const rad = r * (3.2 - 2.1 * u);
        return [shx + s * Math.cos(th) * rad, shy + Math.sin(th) * rad];
      };
      const e = [0, 1 / 3, 2 / 3, 1].map(edge);
      ctx.beginPath();
      ctx.moveTo(shx, shy);
      ctx.lineTo(e[0][0], e[0][1]);
      for (let k = 1; k < e.length; k++) {
        const m = edge((k - 0.5) / 3);
        ctx.quadraticCurveTo(shx + (m[0] - shx) * 0.78, shy + (m[1] - shy) * 0.78, e[k][0], e[k][1]);
      }
      ctx.closePath();
      ctx.fillStyle = wingCol;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      for (let k = 0; k < e.length; k++) stroke(ctx, [[shx, shy], e[k]], k === 0 ? shade(a.c1, 0.5) : 'rgba(0,0,0,0.3)', k === 0 ? Math.max(1, r * 0.16) : 0.8);
    }
    oval(ctx, 0, cy + r * 0.1, r * 0.55, r * 0.8, a.c1);
    oval(ctx, 0, cy + r * 0.25, r * 0.3, r * 0.5, a.light, 0);
    if (fox) oval(ctx, 0, cy - r * 0.35, r * 0.5, r * 0.25, mantle, 0);
    ball(ctx, 0, cy - r * 0.75, r * 0.46, a.c1, 0.06);
    for (const s of [-1, 1]) poly(ctx, [[s * r * 0.15, cy - r * 1.0], [s * r * 0.5, cy - r * 1.6], [s * r * 0.55, cy - r * 0.85]], a.c1);
    oval(ctx, 0, cy - r * 0.6, r * 0.28, r * 0.2, mix(a.c1, '#e8c8a0', 0.45), 0);
    ball(ctx, 0, cy - r * 0.58, r * 0.08, '#1a1410', 0);
    for (const s of [-1, 1]) eye(a, s * r * 0.22, cy - r * 0.82, Math.max(0.9, r * 0.1));
    return;
  }
  // hanging upside down from a branch, wrapped in its wings
  const top = -L * 1.05;
  stroke(ctx, [[-L * 0.55, top], [L * 0.55, top - 1]], '#6b4524', Math.max(2, L * 0.08));
  groundShadow(a, L * 0.3, 0, 0.12);
  const sway = Math.sin(a.t * 1.2) * 1.2;
  ctx.save();
  ctx.translate(sway, 0);
  stroke(ctx, [[-1.5, top], [-1.5, top + r * 0.6]], '#3a2a20', 1.5);
  stroke(ctx, [[2, top], [2, top + r * 0.6]], '#3a2a20', 1.5);
  const by = top + r * 1.3;
  // folded wings wrap the body
  blob(ctx, [[0, top + r * 0.4], [r * 1.0, by - r * 0.4], [r * 0.95, by + r * 0.7], [0, by + r * 1.3], [-r * 0.95, by + r * 0.7], [-r * 1.0, by - r * 0.4]], wingCol, 'rgba(0,0,0,0.3)');
  stroke(ctx, [[r * 0.2, top + r * 0.6], [r * 0.5, by + r * 1.1]], 'rgba(0,0,0,0.25)', 0.8);
  stroke(ctx, [[-r * 0.2, top + r * 0.6], [-r * 0.5, by + r * 1.1]], 'rgba(0,0,0,0.25)', 0.8);
  oval(ctx, 0, by + r * 0.1, r * 0.5, r * 0.85, a.light, 0);
  // the pale collar over the shoulders
  oval(ctx, 0, by - r * 0.55, r * 0.8, r * 0.38, mantle, 0);
  if (!fox) { ball(ctx, r * 0.85, by - r * 0.55, r * 0.2, '#fbf8f0', 0); ball(ctx, -r * 0.85, by - r * 0.55, r * 0.2, '#fbf8f0', 0); }
  // the head hangs at the bottom, face to the front, the ears pointing down
  const hy = by + r * 1.35;
  poly(ctx, [[-r * 0.45, hy + r * 0.05], [-r * 0.6, hy + r * 1.0], [-r * 0.05, hy + r * 0.45]], shade(a.c1, 0.85));
  poly(ctx, [[r * 0.2, hy + r * 0.3], [r * 0.5, hy + r * 1.05], [r * 0.55, hy + r * 0.35]], shade(a.c1, 0.85));
  ball(ctx, r * 0.1, hy, r * 0.6, a.c1, 0.06);
  oval(ctx, r * 0.55, hy + r * 0.2, r * 0.38, r * 0.3, mix(a.c1, '#e8c8a0', 0.45));
  ball(ctx, r * 0.85, hy + r * 0.12, r * 0.1, '#1a1410', 0);
  eye(a, r * 0.3, hy - r * 0.08, Math.max(1.2, r * 0.17));
  if (!a.blink && !a.sleep) curve(ctx, [[r * 0.05, hy - r * 0.3], [r * 0.3, hy - r * 0.34], [r * 0.5, hy - r * 0.22]], shade(a.c1, 0.6), 0.8);
  ctx.restore();
  if (a.sleep) zzz(a, r * 1.4, hy - r, 2);
}
