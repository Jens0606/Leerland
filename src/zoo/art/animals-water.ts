// Animals of the water and the shore: waterbirds, penguins, fish, sharks,
// dolphins and whales, seals, turtles.
import { type A, eye, groundShadow, zzz } from './animal-kit';
import { ball, blob, curve, mix, oval, poly, shade, stroke } from './kit';
import { ripples } from './animals-sea';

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
