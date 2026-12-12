// Animals of the water and the shore: waterbirds, penguins, fish, sharks,
// dolphins and whales, seals, turtles.
import { type A, eye, groundShadow, zzz } from './animal-kit';
import { ball, blob, curve, mix, oval, poly, shade, stroke, taper } from './kit';

/** A ring of ripples on the water at the origin. */
function ripples(a: A, rx: number, y = 0): void {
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

export function waterbird(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const flam = has('flamingo');
  const peli = has('pelican');
  const swimmer = has('swan', 'duck', 'goose', 'mallard', 'coot', 'moorhen', 'teal');
  const bw = L * 0.3;
  if (swimmer) {
    const cy = -bw * 0.45 + Math.sin(a.t * 1.6) * 0.5;
    ripples(a, bw * 1.8);
    const nL = has('swan') ? bw * 2.4 : has('goose') ? bw * 1.3 : bw * 0.7;
    // body + tail
    poly(ctx, [[-bw * 1.1, cy - bw * 0.2], [-bw * 1.7, cy - bw * 0.7], [-bw * 0.6, cy + bw * 0.1]], a.c1);
    ctx.save();
    ctx.beginPath(); ctx.rect(-bw * 3, -bw * 3, bw * 6, bw * 3 + 1); ctx.clip();
    oval(ctx, 0, cy, bw * 1.3, bw * 0.75, a.c1);
    oval(ctx, -bw * 0.1, cy + bw * 0.1, bw * 0.9, bw * 0.45, shade(a.c1, 0.9), -0.1);
    ctx.restore();
    const dip = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
    const hx = bw * 1.2 + nL * 0.25 + dip * bw;
    const hy = cy - nL * 1.0 * (1 - dip * 0.9) - bw * 0.2;
    if (!has('duck', 'mallard', 'teal', 'coot')) curve(ctx, [[bw * 0.8, cy - bw * 0.2], [bw * 1.5, cy - nL * 0.4], [bw * 0.9, cy - nL * 0.8], [hx, hy]], a.c1, bw * 0.42);
    else stroke(ctx, [[bw * 0.8, cy - bw * 0.2], [hx, hy]], a.c2, bw * 0.55);
    ball(ctx, hx, hy, bw * 0.38, has('mallard') ? '#2a8a4a' : a.c2 === a.c1 ? a.c1 : (has('duck', 'goose') ? a.c1 : a.c1), 0.08);
    const bc = has('swan') ? '#f28a1e' : has('goose') ? '#f2a52a' : '#f2b01e';
    poly(ctx, [[hx + bw * 0.25, hy - bw * 0.1], [hx + bw * (has('goose') ? 0.8 : 1.0), hy + bw * 0.15], [hx + bw * 0.25, hy + bw * 0.25]], bc);
    if (has('swan')) ball(ctx, hx + bw * 0.28, hy - bw * 0.02, bw * 0.12, '#1a1410', 0);
    eye(a, hx + bw * 0.05, hy - bw * 0.1, Math.max(0.9, bw * 0.1));
    if (a.sleep) zzz(a, hx, hy - bw, 2);
    return;
  }
  // standing waders
  const legL = L * (peli ? 0.35 : flam ? 0.7 : 0.62);
  const bob = a.walk ? Math.abs(Math.sin(a.t * 5)) * 1 : 0;
  const cy = -legL - bw * 0.5 - bob;
  groundShadow(a, bw * 1.1, 0, 0.18);
  const oneLeg = flam && !a.walk && !a.eat;
  for (const [dx, ph, far] of [[-bw * 0.1, Math.PI, true], [bw * 0.25, 0, false]] as const) {
    const col = far ? shade(a.c2, 0.8) : a.c2;
    const fx = dx + (a.walk ? Math.sin(a.t * 5 + ph) * bw * 0.7 : 0);
    const fy = a.walk ? -Math.max(0, Math.cos(a.t * 5 + ph)) * 4 : 0;
    if (oneLeg && far) {
      // tucked leg
      stroke(ctx, [[dx, cy + bw * 0.4], [dx + bw * 0.5, cy + legL * 0.55], [dx, cy + legL * 0.5]], col, Math.max(1.2, L * 0.035));
      continue;
    }
    const kx = (dx + fx) / 2 + (flam ? bw * 0.25 : 0);
    stroke(ctx, [[dx, cy + bw * 0.4], [kx, cy + legL * 0.5], [fx, fy]], col, Math.max(1.2, L * 0.035));
    stroke(ctx, [[fx - bw * 0.2, fy], [fx + bw * 0.35, fy]], col, 1.2);
  }
  // tail + body
  poly(ctx, [[-bw * 1.0, cy - bw * 0.1], [-bw * 1.6, cy + bw * 0.2], [-bw * 0.6, cy + bw * 0.4]], shade(a.c1, 0.85));
  oval(ctx, 0, cy, bw * 1.15, bw * 0.62, a.c1, -0.12);
  blob(ctx, [[-bw * 0.6, cy - bw * 0.1], [bw * 0.3, cy - bw * 0.2], [bw * 0.7, cy + bw * 0.2], [-bw * 0.2, cy + bw * 0.55], [-bw * 0.9, cy + bw * 0.3]], shade(a.c1, 0.86), false);
  if (flam) blob(ctx, [[-bw * 0.4, cy], [bw * 0.3, cy - bw * 0.1], [bw * 0.2, cy + bw * 0.35], [-bw * 0.7, cy + bw * 0.3]], a.c2, false);
  // neck + head
  const dip = a.eat ? Math.max(0, Math.sin(a.t * 1.6)) : 0;
  const nbx = bw * 0.9;
  const nby = cy - bw * 0.2;
  const nlen = L * (flam ? 0.62 : peli ? 0.4 : 0.55);
  const tuck = a.sleep ? 1 : 0;
  const hx = nbx + (flam ? bw * 0.5 : bw * 0.8) * (1 - tuck) + dip * bw * 1.2;
  const hy = nby - nlen * (1 - dip) * (1 - tuck * 0.8) + (dip * (legL + bw)) * 0.9 + tuck * bw * 0.4;
  if (flam) curve(ctx, [[nbx, nby], [nbx + bw * 0.9, nby - nlen * 0.35], [nbx - bw * 0.3, nby - nlen * 0.7], [hx, hy]], a.c1, bw * 0.3);
  else curve(ctx, [[nbx, nby], [nbx + bw * 0.3, nby - nlen * 0.5], [hx - bw * 0.2, hy + nlen * 0.1], [hx, hy]], a.c1, bw * (peli ? 0.4 : 0.26));
  ball(ctx, hx, hy, bw * (peli ? 0.38 : 0.3), a.c1, 0.08);
  if (flam) { ball(ctx, hx + 0.5, hy, bw * 0.3, a.c1, 0.08); poly(ctx, [[hx + bw * 0.15, hy - bw * 0.15], [hx + bw * 0.9, hy + bw * 0.25], [hx + bw * 0.1, hy + bw * 0.3]], '#f6e6e0'); poly(ctx, [[hx + bw * 0.55, hy + bw * 0.1], [hx + bw * 0.9, hy + bw * 0.25], [hx + bw * 0.4, hy + bw * 0.3]], '#1a1410'); }
  else if (peli) {
    poly(ctx, [[hx + bw * 0.2, hy - bw * 0.1], [hx + bw * 2.2, hy + bw * 0.15], [hx + bw * 0.2, hy + bw * 0.2]], '#e8a850');
    blob(ctx, [[hx + bw * 0.3, hy + bw * 0.2], [hx + bw * 1.6, hy + bw * 0.2], [hx + bw * 1.5, hy + bw * 0.8], [hx + bw * 0.5, hy + bw * 0.5]], '#e8b878', 'rgba(0,0,0,0.2)');
  } else {
    const bl = a.has('spoonbill') ? 1.4 : a.has('ibis') ? 1.6 : 2.0;
    poly(ctx, [[hx + bw * 0.2, hy - bw * 0.08], [hx + bw * bl, hy + bw * 0.1], [hx + bw * 0.2, hy + bw * 0.12]], '#e8a030');
    if (has('heron', 'egret', 'crane')) stroke(ctx, [[hx - bw * 0.3, hy - bw * 0.2], [hx - bw * 0.9, hy - bw * 0.5]], a.c1, 1.2);
  }
  eye(a, hx + bw * 0.12, hy - bw * 0.08, Math.max(0.9, bw * 0.09), '#111', '#f6e8a0');
  if (a.sleep) zzz(a, hx + bw, hy - bw, 2);
}

export function penguin(a: A): void {
  const { ctx, L } = a;
  const r = L * 0.3;
  const wad = a.walk ? Math.sin(a.t * 8) : 0;
  const lean = a.walk ? wad * 0.08 : Math.sin(a.t * 1) * 0.01;
  const dip = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  groundShadow(a, r * 1.1);
  ctx.save();
  ctx.translate(0, -r * 0.2);
  ctx.rotate(lean + (a.sleep ? 0.1 : 0) + dip * 0.35);
  ctx.translate(0, r * 0.2);
  // feet
  for (const s of [-1, 1]) oval(ctx, s * r * 0.35 + (a.walk ? wad * s * 1.5 : 0) + r * 0.2, -1, r * 0.4, r * 0.15, '#e8902a');
  const dark = a.has('emperor', 'king', 'adelie', 'chinstrap', 'macaroni', 'rockhopper', 'gentoo', 'african', 'magellanic') ? '#22262e' : mix(a.c1, '#222a30', 0.5);
  const body = [[0, -r * 3.0], [r * 0.9, -r * 2.5], [r * 1.15, -r * 1.3], [r * 0.8, -r * 0.2], [-r * 0.8, -r * 0.2], [-r * 1.15, -r * 1.3], [-r * 0.9, -r * 2.5]] as Array<[number, number]>;
  blob(ctx, body, dark, false);
  blob(ctx, [[r * 0.25, -r * 2.6], [r * 0.85, -r * 1.8], [r * 0.7, -r * 0.3], [-r * 0.5, -r * 0.3], [-r * 0.6, -r * 1.7], [-r * 0.2, -r * 2.6]], '#f8f8f4', false);
  // back (dark) over the left side
  blob(ctx, [[-r * 0.3, -r * 2.8], [-r * 0.95, -r * 2.2], [-r * 1.15, -r * 1.2], [-r * 0.9, -r * 0.3], [-r * 0.6, -r * 0.35], [-r * 0.7, -r * 1.4]], dark, false);
  // coloured neck/ear patch
  if (a.has('emperor', 'king')) blob(ctx, [[r * 0.4, -r * 2.55], [r * 0.85, -r * 2.2], [r * 0.7, -r * 1.7], [r * 0.2, -r * 1.95]], a.c2, false);
  // flipper
  const fl = a.walk ? 0.5 + wad * 0.4 : a.eat ? 0.2 : 0.05;
  ctx.save();
  ctx.translate(-r * 0.2, -r * 1.9);
  ctx.rotate(0.35 + fl);
  blob(ctx, [[0, 0], [r * 0.5, r * 0.5], [r * 0.45, r * 1.5], [r * 0.05, r * 1.6], [-r * 0.3, r * 0.6]], shade(dark, 1.15), false);
  ctx.restore();
  // head
  const hx = r * 0.2;
  const hy = -r * 2.75;
  ball(ctx, hx, hy, r * 0.62, dark, 0.05);
  if (a.has('adelie', 'chinstrap')) oval(ctx, hx + r * 0.3, hy + r * 0.15, r * 0.3, r * 0.35, '#f8f8f4');
  if (a.has('emperor', 'king')) oval(ctx, hx + r * 0.35, hy + r * 0.45, r * 0.35, r * 0.25, a.c2);
  if (a.has('macaroni', 'rockhopper')) { stroke(ctx, [[hx - r * 0.1, hy - r * 0.35], [hx - r * 0.7, hy - r * 0.9]], a.c2, r * 0.18); stroke(ctx, [[hx + r * 0.3, hy - r * 0.3], [hx + r * 0.9, hy - r * 0.8]], a.c2, r * 0.18); }
  if (a.has('gentoo')) stroke(ctx, [[hx - r * 0.5, hy - r * 0.1], [hx + r * 0.6, hy - r * 0.45]], '#f4f4f0', r * 0.14);
  if (a.has('african', 'magellanic')) { oval(ctx, hx + r * 0.3, hy + r * 0.3, r * 0.3, r * 0.3, '#f8f8f4'); stroke(ctx, [[hx - r * 0.3, hy - r * 0.45], [hx + r * 0.7, hy + r * 0.4]], '#f8f8f4', r * 0.12); }
  poly(ctx, [[hx + r * 0.45, hy - r * 0.12], [hx + r * 1.3, hy + r * 0.12], [hx + r * 0.45, hy + r * 0.3]], a.has('king', 'emperor') ? '#2a2a30' : '#e8742a');
  if (a.has('king', 'emperor')) stroke(ctx, [[hx + r * 0.5, hy + r * 0.2], [hx + r * 1.2, hy + r * 0.15]], '#e8742a', 1.2);
  eye(a, hx + r * 0.15, hy - r * 0.1, Math.max(1, r * 0.1), '#fff');
  ctx.restore();
  if (a.sleep) zzz(a, r * 0.8, -r * 3.2, 2.5);
}

/** Swimming animals are drawn just under a ripple at the origin. */
export function fish(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const wag = Math.sin(a.t * (a.walk ? 10 : 4) + a.seed * 6) * (a.walk ? 0.22 : 0.12);
  const bob = Math.sin(a.t * 1.3 + a.seed * 4) * 1.2;
  const cy = -L * 0.4 + bob;
  const r = L * (a.size === 1 ? 0.62 : 0.42);
  ripples(a, r * 1.2);
  if (has('jelly')) {
    const pulse = Math.sin(a.t * 3);
    const bh = r * (0.9 + pulse * 0.1);
    for (let i = -3; i <= 3; i++) curve(ctx, [[i * r * 0.22, cy], [i * r * 0.28 + Math.sin(a.t * 3 + i) * 2, cy + r * 0.8], [i * r * 0.2 + Math.sin(a.t * 3 + i + 1) * 3, cy + r * 1.6]], mix(a.c1, '#ffffff', 0.4), 1.1);
    ctx.save(); ctx.globalAlpha = 0.85;
    blob(ctx, [[-r * 0.9, cy], [-r * 0.7, cy - bh * 0.7], [0, cy - bh * 1.05], [r * 0.7, cy - bh * 0.7], [r * 0.9, cy], [0, cy + r * 0.2]], a.c1, 'rgba(255,255,255,0.5)');
    oval(ctx, -r * 0.25, cy - bh * 0.55, r * 0.3, r * 0.15, 'rgba(255,255,255,0.5)', -0.4);
    ctx.restore();
    return;
  }
  if (has('octopus', 'squid')) {
    for (let i = 0; i < 6; i++) curve(ctx, [[-r * 0.6 + i * r * 0.25, cy + r * 0.3], [-r * 0.9 + i * r * 0.3 + Math.sin(a.t * 3 + i) * 3, cy + r * 0.9], [-r * 1.1 + i * r * 0.35 + Math.sin(a.t * 3 + i * 2) * 3, cy + r * 1.3]], shade(a.c1, 0.9), r * 0.2);
    blob(ctx, [[-r * 0.8, cy + r * 0.3], [-r * 0.85, cy - r * 0.6], [-r * 0.2, cy - r * 1.3], [r * 0.5, cy - r * 0.8], [r * 0.7, cy + r * 0.2], [0, cy + r * 0.5]], a.c1, 'rgba(0,0,0,0.25)');
    for (const x of [-0.1, 0.35]) { ball(ctx, r * x, cy - r * 0.1, r * 0.2, '#fff', 0); ball(ctx, r * x + 1, cy - r * 0.1, r * 0.1, '#111', 0); }
    return;
  }
  if (has('starfish')) {
    ctx.save(); ctx.translate(0, cy); ctx.rotate(a.t * 0.1);
    for (let i = 0; i < 5; i++) { const an = (i * 2 * Math.PI) / 5; taper(ctx, [0, 0], [Math.cos(an) * r * 1.1, Math.sin(an) * r * 1.1 * 0.7], r * 0.4, r * 0.1, a.c1); }
    ball(ctx, 0, 0, r * 0.3, a.c2, 0); ctx.restore();
    return;
  }
  if (has('seahorse')) {
    curve(ctx, [[0, cy + r * 1.0], [r * 0.5, cy + r * 0.7], [r * 0.3, cy + r * 0.3], [-r * 0.1, cy]], a.c1, r * 0.3);
    blob(ctx, [[-r * 0.3, cy - r * 0.3], [r * 0.3, cy - r * 0.4], [r * 0.4, cy + r * 0.3], [-r * 0.2, cy + r * 0.5]], a.c1, false);
    ball(ctx, -r * 0.05, cy - r * 0.6, r * 0.32, a.c1, 0.1);
    stroke(ctx, [[r * 0.15, cy - r * 0.65], [r * 0.9, cy - r * 0.5]], a.c1, r * 0.16);
    poly(ctx, [[-r * 0.25, cy - r * 0.9], [-r * 0.1, cy - r * 1.2], [r * 0.1, cy - r * 0.85]], a.c2);
    eye(a, 0, cy - r * 0.65, 1);
    return;
  }
  if (has('ray', 'manta')) {
    const fl = Math.sin(a.t * 2.4) * r * 0.35;
    const dark = shade(a.c1, 0.75);
    // the far wing (up), the tail, the near wing (down), the head with its two horns
    blob(ctx, [[r * 0.9, cy - r * 0.1], [-r * 0.1, cy - r * 1.5 - fl], [-r * 1.1, cy - r * 0.9 - fl * 0.5], [-r * 0.9, cy]], dark, 'rgba(0,0,0,0.25)');
    stroke(ctx, [[-r * 0.9, cy + r * 0.05], [-r * 2.2, cy + r * 0.35 + Math.sin(a.t * 3) * 3]], dark, 1.6);
    blob(ctx, [[r * 1.15, cy + r * 0.05], [r * 0.2, cy - r * 0.35], [-r * 0.9, cy + r * 0.05], [-r * 0.2, cy + r * 1.0 + fl * 0.6], [r * 0.5, cy + r * 0.45]], a.c1, 'rgba(0,0,0,0.25)');
    oval(ctx, r * 0.1, cy + r * 0.2, r * 0.5, r * 0.18, a.light, -0.2);
    stroke(ctx, [[r * 1.1, cy - r * 0.05], [r * 1.45, cy - r * 0.2]], dark, 2);
    stroke(ctx, [[r * 1.0, cy + r * 0.15], [r * 1.4, cy + r * 0.25]], dark, 2);
    eye(a, r * 0.75, cy - r * 0.1, 1);
    return;
  }
  const puffer = has('puffer', 'blowfish');
  const tall = has('angel', 'discus');
  const bl = r * (puffer ? 0.95 : 1.2);
  const bh = r * (puffer ? 0.95 : tall ? 1.15 : 0.62);
  // tail
  ctx.save();
  ctx.translate(-bl * 0.85, cy);
  ctx.rotate(wag);
  poly(ctx, [[bl * 0.2, 0], [-bl * 0.55, -bh * 0.7], [-bl * 0.4, 0], [-bl * 0.55, bh * 0.7]], has('tang') ? '#f6d23a' : shade(a.c1, 0.9));
  ctx.restore();
  // fins
  poly(ctx, [[-bl * 0.3, cy - bh * 0.7], [bl * 0.1, cy - bh * (tall ? 1.6 : 1.25)], [bl * 0.5, cy - bh * 0.7]], shade(a.c1, 0.85));
  if (tall) poly(ctx, [[-bl * 0.3, cy + bh * 0.7], [bl * 0.1, cy + bh * 1.6], [bl * 0.5, cy + bh * 0.7]], shade(a.c1, 0.85));
  oval(ctx, 0, cy, bl, bh, a.c1, 0, 'rgba(0,0,0,0.22)');
  oval(ctx, 0, cy + bh * 0.35, bl * 0.85, bh * 0.35, a.light, 0);
  if (has('clown')) {
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, cy, bl, bh, 0, 0, 6.3); ctx.clip();
    for (const x of [-0.45, 0.2, 0.75]) { stroke(ctx, [[bl * x, cy - bh], [bl * x, cy + bh]], '#fff', bl * 0.22); stroke(ctx, [[bl * (x - 0.12), cy - bh], [bl * (x - 0.12), cy + bh]], '#1a1410', 1); stroke(ctx, [[bl * (x + 0.12), cy - bh], [bl * (x + 0.12), cy + bh]], '#1a1410', 1); }
    ctx.restore();
  } else if (has('tang')) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, cy, bl, bh, 0, 0, 6.3); ctx.clip(); curve(ctx, [[-bl * 0.6, cy - bh * 0.3], [0, cy - bh * 0.2], [bl * 0.2, cy + bh * 0.2], [bl * 0.5, cy + bh * 0.5]], '#1a1410', bh * 0.45); ctx.restore(); }
  else if (has('angel', 'zebra', 'piranha', 'lion')) { for (const x of [-0.5, -0.15, 0.2, 0.55]) stroke(ctx, [[bl * x, cy - bh * 0.9], [bl * (x - 0.05), cy + bh * 0.9]], a.c2, bl * 0.1); }
  else if (puffer) { for (let i = 0; i < 9; i++) { const an = (i / 9) * Math.PI * 2; stroke(ctx, [[Math.cos(an) * bl * 0.95, cy + Math.sin(an) * bh * 0.95], [Math.cos(an) * bl * 1.25, cy + Math.sin(an) * bh * 1.25]], a.c2, 1); } }
  else for (let i = 0; i < 4; i++) ball(ctx, -bl * 0.3 + i * bl * 0.3, cy - bh * 0.1 + (i % 2) * bh * 0.2, bl * 0.06, a.c2, 0);
  if (has('lionfish')) for (let i = 0; i < 6; i++) stroke(ctx, [[-bl * 0.2 + i * bl * 0.12, cy - bh * 0.8], [-bl * 0.5 + i * bl * 0.2, cy - bh * 1.6]], a.c2, 1);
  oval(ctx, bl * 0.1, cy + bh * 0.2, bl * 0.28, bh * 0.2, shade(a.c1, 0.8), 0.5 + wag);
  eye(a, bl * 0.58, cy - bh * 0.15, Math.max(1.2, bh * 0.2), '#111', '#fff');
  stroke(ctx, [[bl * 0.95, cy + bh * 0.15], [bl * 0.78, cy + bh * 0.22]], 'rgba(0,0,0,0.5)', 0.9);
}

export function shark(a: A): void {
  const { ctx, L } = a;
  const cy = -L * 0.24 + Math.sin(a.t * 1.2) * 0.8;
  const w = L * 0.78;
  const wag = Math.sin(a.t * (a.walk ? 6 : 3)) * 0.14;
  ripples(a, w * 0.9);
  const hammer = a.has('hammer');
  const whale = a.has('whale');
  const h = L * (whale ? 0.26 : 0.2);
  // dorsal fin breaks the surface
  ctx.save();
  ctx.translate(-w * 0.9, cy);
  ctx.rotate(wag * 1.5);
  poly(ctx, [[w * 0.25, 0], [-w * 0.5, -h * 1.9], [-w * 0.3, 0], [-w * 0.45, h * 1.2], [w * 0.1, h * 0.2]], shade(a.c1, 0.85));
  ctx.restore();
  blob(ctx, [[-w * 0.95, cy], [-w * 0.4, cy - h * 0.95], [w * 0.3, cy - h * 1.0], [w * 0.95, cy - h * 0.15], [w * 1.05, cy + h * 0.15], [w * 0.4, cy + h * 0.8], [-w * 0.4, cy + h * 0.5]], a.c1, 'rgba(0,0,0,0.25)');
  blob(ctx, [[-w * 0.5, cy + h * 0.45], [w * 0.5, cy + h * 0.45], [w * 1.0, cy + h * 0.15], [w * 0.4, cy + h * 0.85], [-w * 0.3, cy + h * 0.6]], a.has('whale') ? a.light : '#f4f2ea', false);
  poly(ctx, [[-w * 0.1, cy - h * 0.85], [w * 0.25, cy - h * 2.6], [w * 0.4, cy - h * 0.8]], shade(a.c1, 0.82));
  poly(ctx, [[w * 0.1, cy + h * 0.4], [w * 0.4, cy + h * 1.5], [w * 0.5, cy + h * 0.45]], shade(a.c1, 0.8));
  if (hammer) {
    blob(ctx, [[w * 0.8, cy - h * 0.2], [w * 0.95, cy - h * 1.1], [w * 1.1, cy - h * 1.1], [w * 1.1, cy + h * 0.7], [w * 0.95, cy + h * 0.7]], a.c1, 'rgba(0,0,0,0.3)');
    eye(a, w * 1.05, cy - h * 0.95, 1.2); eye(a, w * 1.05, cy + h * 0.55, 1.2);
  } else {
    eye(a, w * 0.78, cy - h * 0.2, Math.max(1.1, h * 0.09));
    if (whale) { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) ball(ctx, -w * 0.4 + i * w * 0.3, cy - h * 0.6 + j * h * 0.45, 1.1, '#fffbe8', 0); stroke(ctx, [[w * 1.0, cy + h * 0.12], [w * 0.7, cy + h * 0.2]], '#2a2a30', 1.2); }
    else {
      stroke(ctx, [[w * 1.0, cy + h * 0.35], [w * 0.62, cy + h * 0.42], [w * 0.55, cy + h * 0.5]], '#4a2a2a', 1);
      for (let i = 0; i < 4; i++) poly(ctx, [[w * (0.95 - i * 0.08), cy + h * 0.38], [w * (0.91 - i * 0.08), cy + h * 0.38], [w * (0.93 - i * 0.08), cy + h * 0.58]], '#fff');
    }
    for (let i = 0; i < 3; i++) stroke(ctx, [[w * (0.4 - i * 0.07), cy - h * 0.1], [w * (0.38 - i * 0.07), cy + h * 0.3]], 'rgba(0,0,0,0.3)', 0.8);
  }
}

export function dolphin(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const orca = has('orca', 'killer');
  const bigW = has('blue', 'humpback', 'whale') && !orca && !has('beluga', 'narwhal');
  const w = L * (bigW ? 0.9 : 0.62);
  const h = L * (bigW ? 0.25 : 0.17);
  const arc = a.walk ? Math.sin(a.t * 2.2) : 0;
  const cy = -L * 0.3 - arc * L * 0.18 - (a.walk ? L * 0.1 : 0) + Math.sin(a.t * 1.3) * 0.8;
  const tilt = -arc * 0.3;
  ripples(a, w * 0.9);
  if (bigW && !a.walk) {
    const k = (a.t * 0.5) % 1;
    ctx.globalAlpha = Math.sin(k * Math.PI) * 0.8;
    for (const s of [-1, 1]) curve(ctx, [[w * 0.3, cy - h], [w * 0.3 + s * 3, cy - h - 10 * k - 4], [w * 0.3 + s * 8, cy - h - 4 * k]], '#e8f6ff', 1.5);
    ctx.globalAlpha = 1;
  }
  ctx.save();
  ctx.translate(0, cy);
  ctx.rotate(tilt);
  const wag = Math.sin(a.t * (a.walk ? 7 : 3)) * 0.25;
  // tail flukes
  ctx.save();
  ctx.translate(-w * 0.95, 0);
  ctx.rotate(wag - 0.1);
  poly(ctx, [[w * 0.1, 0], [-w * 0.2, -h * 1.1], [-w * 0.35, -h * 1.3], [-w * 0.2, 0], [-w * 0.35, h * 1.3], [-w * 0.2, h * 1.1]], shade(a.c1, 0.85));
  ctx.restore();
  blob(ctx, [[-w * 1.0, 0], [-w * 0.5, -h * 0.9], [w * 0.2, -h * 1.1], [w * 0.8, -h * 0.5], [w * 1.0, -h * 0.1], [w * 1.0, h * 0.2], [w * 0.7, h * 0.5], [-w * 0.2, h * 0.9], [-w * 0.7, h * 0.4]], a.c1, 'rgba(0,0,0,0.22)');
  blob(ctx, [[-w * 0.6, h * 0.35], [w * 0.5, h * 0.4], [w * 0.95, h * 0.2], [w * 0.7, h * 0.55], [-w * 0.2, h * 0.9]], has('beluga') ? '#f8f8f4' : orca ? '#f8f8f4' : a.light, false);
  if (orca) { oval(ctx, w * 0.45, -h * 0.35, w * 0.2, h * 0.2, '#fff', -0.2); oval(ctx, -w * 0.2, -h * 0.6, w * 0.2, h * 0.14, '#cfd4da', -0.1); }
  // dorsal fin
  poly(ctx, [[-w * 0.2, -h * 1.0], [-w * 0.05, -h * (orca ? 2.8 : 1.9)], [w * 0.2, -h * 1.0]], shade(a.c1, 0.8));
  // flipper
  poly(ctx, [[w * 0.3, h * 0.5], [w * 0.15, h * 1.4], [w * 0.5, h * 0.7]], shade(a.c1, 0.8));
  // beak
  if (has('narwhal')) stroke(ctx, [[w * 1.0, -h * 0.05], [w * 1.9, -h * 0.5]], '#f4eedc', 2);
  else if (!has('beluga') && !bigW && !orca) blob(ctx, [[w * 0.8, -h * 0.35], [w * 1.35, -h * 0.05], [w * 1.35, h * 0.12], [w * 0.8, h * 0.3]], a.c1, false);
  eye(a, w * 0.75, -h * 0.2, Math.max(1.1, h * 0.12));
  stroke(ctx, [[w * (orca || bigW ? 0.95 : 1.3), h * 0.15], [w * 0.7, h * 0.3]], 'rgba(0,0,0,0.45)', 0.9);
  ctx.restore();
}

export function seal(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const walrus = has('walrus');
  const lion = has('sea-lion', 'sealion', 'fur-seal');
  const w = L * 0.55;
  const h = L * (walrus ? 0.3 : 0.2);
  const up = a.sleep ? 0 : 1;
  const hump = a.walk ? Math.sin(a.t * 6) * 0.5 : 0;
  groundShadow(a, w * 1.0);
  // tail flippers
  const fl = a.walk ? Math.sin(a.t * 6) * 0.2 : 0;
  ctx.save();
  ctx.translate(-w * 0.95, -h * 0.4);
  ctx.rotate(fl);
  poly(ctx, [[w * 0.2, 0], [-w * 0.25, -h * 0.7], [-w * 0.2, -h * 0.05], [-w * 0.25, h * 0.45]], shade(a.c1, 0.85));
  ctx.restore();
  // body: sloping from big chest to thin tail
  const rise = up * L * (lion ? 0.22 : walrus ? 0.1 : 0.12);
  blob(ctx, [[-w * 1.0, -h * 0.3], [-w * 0.5, -h * 1.0 - hump], [w * 0.3, -h * 1.5 - rise * 0.5], [w * 0.85, -h * 1.2 - rise], [w * 0.95, -h * 0.4], [w * 0.5, h * 0.05], [-w * 0.4, h * 0.05]], a.c1, 'rgba(0,0,0,0.22)');
  blob(ctx, [[-w * 0.3, -h * 0.1], [w * 0.5, -h * 0.2], [w * 0.8, -h * 0.5], [w * 0.5, 0], [-w * 0.2, 0]], a.light, false);
  if (has('leopard', 'spotted', 'harbor', 'harbour', 'common')) for (let i = 0; i < 10; i++) ball(ctx, -w * 0.6 + (i % 5) * w * 0.28, -h * (0.5 + (i % 3) * 0.3), 1, a.c2, 0);
  // head
  const hx = w * 0.85;
  const hy = -h * 1.1 - rise * 1.05 + (a.sleep ? h * 0.6 : 0) + (a.eat ? h * 0.8 * Math.max(0, Math.sin(a.t * 2)) : 0);
  ball(ctx, hx, hy, h * (walrus ? 0.85 : 0.65), a.c1, 0.08);
  oval(ctx, hx + h * 0.5, hy + h * 0.2, h * (walrus ? 0.7 : 0.45), h * (walrus ? 0.6 : 0.35), walrus ? mix(a.c1, '#e8c8a8', 0.4) : a.light);
  ball(ctx, hx + h * (walrus ? 1.05 : 0.85), hy + h * 0.05, Math.max(1, h * 0.14), '#16100c', 0);
  if (walrus) { for (const s of [0, 1]) stroke(ctx, [[hx + h * (0.6 + s * 0.3), hy + h * 0.55], [hx + h * (0.55 + s * 0.3), hy + h * 1.6]], '#f6f0dc', Math.max(1.4, h * 0.2)); for (let i = 0; i < 6; i++) stroke(ctx, [[hx + h * 0.7, hy + h * 0.3 + (i % 3) * 2], [hx + h * 1.1, hy + h * 0.3 + (i % 3) * 2]], 'rgba(255,255,255,0.7)', 0.6); }
  if (lion) poly(ctx, [[hx - h * 0.3, hy - h * 0.4], [hx - h * 0.5, hy - h * 0.9], [hx - h * 0.1, hy - h * 0.55]], a.c1);
  for (const dy of [0, 0.15]) stroke(ctx, [[hx + h * 0.7, hy + h * 0.25], [hx + h * 1.3, hy + h * (0.1 + dy)]], 'rgba(255,255,255,0.8)', 0.6);
  eye(a, hx + h * 0.25, hy - h * 0.1, Math.max(1.1, h * 0.14));
  // front flipper
  poly(ctx, [[w * 0.4, -h * 0.5], [w * 0.55, h * 0.05], [w * 0.25, h * 0.05]], shade(a.c1, 0.8));
  if (a.sleep) zzz(a, hx + h, hy - h, 2.5);
}

function seaTurtle(a: A): void {
  const { ctx, L } = a;
  const w = L * 0.5;
  const leather = a.has('leather');
  const f = Math.sin(a.t * (a.walk ? 5 : 1.8));
  ripples(a, w * 1.3);
  const cy = -L * 0.2 + f * L * 0.01;
  const skin = a.has('green') ? '#8aa05a' : leather ? '#2e3438' : a.c2;
  // far front flipper
  ctx.save(); ctx.translate(w * 0.35, cy + L * 0.04); ctx.rotate(-0.9 + f * 0.5);
  blob(ctx, [[0, 0], [w * 0.55, -L * 0.03], [w * 1.0, L * 0.03], [w * 0.55, L * 0.07]], shade(skin, 0.8), false); ctx.restore();
  // hind flipper and tail
  ctx.save(); ctx.translate(-w * 0.8, cy + L * 0.06); ctx.rotate(0.5 - f * 0.25);
  blob(ctx, [[0, 0], [-w * 0.35, L * 0.0], [-w * 0.45, L * 0.06], [-w * 0.05, L * 0.07]], skin, false); ctx.restore();
  // head: long neck, rounded skull, beak
  const hx = w * 1.05 + (a.eat ? Math.max(0, Math.sin(a.t * 2)) * 1.5 : 0);
  const hy = cy - L * 0.02;
  stroke(ctx, [[w * 0.6, cy - L * 0.02], [hx - w * 0.1, hy]], skin, L * 0.12);
  oval(ctx, hx + w * 0.08, hy, L * 0.12, L * 0.09, skin, 0.05);
  poly(ctx, [[hx + w * 0.15, hy - L * 0.03], [hx + w * 0.32, hy + L * 0.015], [hx + w * 0.12, hy + L * 0.06]], a.has('green', 'hawksbill') ? shade(skin, 0.9) : '#c9a85a');
  eye(a, hx + w * 0.1, hy - L * 0.02, Math.max(0.9, L * 0.025));
  // low flat shell
  const top = cy - L * 0.2;
  const shell = leather ? '#2a2f33' : a.c1;
  blob(ctx, [[-w * 0.95, cy + L * 0.02], [-w * 0.7, top + L * 0.04], [-w * 0.1, top], [w * 0.5, top + L * 0.03], [w * 0.85, cy - L * 0.04], [w * 0.7, cy + L * 0.07], [0, cy + L * 0.1], [-w * 0.8, cy + L * 0.08]], shell, 'rgba(0,0,0,0.3)');
  poly(ctx, [[-w * 0.8, cy + L * 0.06], [w * 0.6, cy + L * 0.06], [w * 0.5, cy + L * 0.095], [-w * 0.6, cy + L * 0.095]], leather ? '#4a5258' : '#e6d49a');
  ctx.save(); ctx.globalAlpha = 0.55;
  if (leather) for (let i = -3; i <= 3; i++) stroke(ctx, [[i * w * 0.22 - w * 0.05, top + L * 0.03], [i * w * 0.2 - w * 0.2, cy + L * 0.04]], '#14181a', Math.max(0.8, L * 0.018));
  else {
    for (let i = -2; i <= 2; i++) oval(ctx, i * w * 0.32 - w * 0.05, top + L * 0.07, w * 0.14, L * 0.05, a.has('green') ? '#d9c36a' : shade(shell, 0.6), 0);
    stroke(ctx, [[-w * 0.7, cy - L * 0.02], [w * 0.7, cy - L * 0.02]], shade(shell, 0.6), 1);
  }
  ctx.restore();
  oval(ctx, -w * 0.15, top + L * 0.03, w * 0.35, L * 0.025, 'rgba(255,255,255,0.25)', 0);
  // near front flipper: big paddle
  ctx.save(); ctx.translate(w * 0.3, cy + L * 0.07); ctx.rotate(0.55 + f * 0.55);
  blob(ctx, [[0, 0], [w * 0.5, -L * 0.04], [w * 1.15, L * 0.03], [w * 0.55, L * 0.1]], skin, 'rgba(0,0,0,0.25)'); ctx.restore();
  if (a.sleep) zzz(a, w * 0.6, top - 2, 2.5);
}

export function turtle(a: A): void {
  const { ctx, L } = a;
  const sea = a.has('sea', 'green', 'leather', 'hawksbill', 'loggerhead');
  if (sea) { seaTurtle(a); return; }
  const w = L * 0.48;
  const h = L * (sea ? 0.3 : 0.3);
  const step = a.walk ? Math.sin(a.t * 4) : 0;
  if (sea) ripples(a, w * 1.4); else groundShadow(a, w * 1.1);
  const cy = -(sea ? L * 0.18 : L * 0.08);
  // legs / flippers
  if (!a.sleep || sea) {
    if (sea) {
      const f = Math.sin(a.t * (a.walk ? 5 : 2));
      ctx.save(); ctx.translate(w * 0.4, cy); ctx.rotate(0.5 + f * 0.5);
      blob(ctx, [[0, 0], [w * 0.8, h * 0.3], [w * 0.9, h * 0.6], [w * 0.1, h * 0.3]], a.c2, false); ctx.restore();
      ctx.save(); ctx.translate(-w * 0.6, cy); ctx.rotate(-0.2 - f * 0.3);
      blob(ctx, [[0, 0], [-w * 0.5, h * 0.3], [-w * 0.4, h * 0.5], [0, h * 0.2]], a.c2, false); ctx.restore();
    } else {
      for (const [x, ph] of [[-w * 0.55, 0], [w * 0.5, Math.PI], [-w * 0.3, Math.PI], [w * 0.7, 0]] as const) oval(ctx, x + step * Math.cos(ph) * 2, cy + h * 0.2 + (ph ? 0 : 0) - 1, w * 0.17, h * 0.45, a.c2);
    }
  }
  // head
  const out = a.sleep && !sea ? 0.3 : 1;
  const eat = a.eat ? Math.max(0, Math.sin(a.t * 2)) * h * 0.5 : 0;
  const hx = w * (sea ? 1.0 : 0.9) + w * 0.5 * out;
  const hy = cy - h * (sea ? 0.2 : 0.2) + eat;
  stroke(ctx, [[w * 0.7, cy - h * 0.1], [hx, hy]], a.c2, w * 0.32);
  ball(ctx, hx + w * 0.1, hy, w * 0.26, a.c2, 0.1);
  eye(a, hx + w * 0.2, hy - w * 0.08, Math.max(0.9, w * 0.05));
  stroke(ctx, [[hx + w * 0.3, hy + w * 0.1], [hx + w * 0.12, hy + w * 0.12]], 'rgba(0,0,0,0.4)', 0.8);
  // tail
  poly(ctx, [[-w * 0.95, cy], [-w * 1.3, cy + h * 0.3], [-w * 0.9, cy + h * 0.2]], a.c2);
  // shell
  const domed = !sea;
  const top = cy - h * (domed ? 1.5 : 1.25);
  blob(ctx, [[-w * 1.0, cy + h * 0.1], [-w * 0.9, cy - h * 0.8], [-w * 0.3, top], [w * 0.3, top], [w * 0.9, cy - h * 0.8], [w * 1.0, cy + h * 0.1], [0, cy + h * 0.4]], a.c1, 'rgba(0,0,0,0.3)');
  poly(ctx, [[-w * 0.95, cy + h * 0.05], [w * 0.95, cy + h * 0.05], [w * 0.8, cy + h * 0.3], [-w * 0.8, cy + h * 0.3]], shade(a.c1, 0.7));
  // scutes
  ctx.save();
  ctx.beginPath(); ctx.moveTo(-w * 1.0, cy + h * 0.1); ctx.quadraticCurveTo(-w * 0.9, top, 0, top); ctx.quadraticCurveTo(w * 0.9, top, w * 1.0, cy + h * 0.1); ctx.closePath(); ctx.clip();
  const sc = shade(a.c1, 0.68);
  for (let i = -2; i <= 2; i++) {
    const x = i * w * 0.4;
    poly(ctx, [[x - w * 0.18, top + h * 0.6], [x + w * 0.18, top + h * 0.6], [x + w * 0.26, cy - h * 0.2], [x - w * 0.26, cy - h * 0.2]], 'rgba(0,0,0,0)', sc);
  }
  stroke(ctx, [[-w, top + h * 0.6], [w, top + h * 0.6]], sc, 1);
  stroke(ctx, [[-w, cy - h * 0.2], [w, cy - h * 0.2]], sc, 1);
  oval(ctx, -w * 0.3, top + h * 0.25, w * 0.35, h * 0.12, 'rgba(255,255,255,0.22)', -0.1);
  ctx.restore();
  if (a.sleep) zzz(a, w * 0.6, top - 2, 2.5);
}
