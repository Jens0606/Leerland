// Monkeys, apes, sloths and the hopping / climbing marsupials.
import { type A, eye, groundShadow, zzz } from './animal-kit';
import { ball, blob, curve, mix, oval, poly, shade, stroke, taper } from './kit';
import { quad } from './animals-quad';

function branch(a: A, y: number, w: number): void {
  stroke(a.ctx, [[-w, y], [w, y - 1.5]], '#6b4524', Math.max(2.4, a.L * 0.07));
  for (const x of [-0.6, 0.5]) stroke(a.ctx, [[w * x, y - 1], [w * x + 3, y - 6]], '#4f9f46', 1.6);
}

/** A monkey sits upright (idle, eating, sleeping) and runs on all fours (walk). */
export function primate(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const lemur = has('lemur');
  const r = L * 0.38;
  const loris = has('loris', 'tarsier');
  const stubTail = has('macaque', 'mandrill', 'baboon', 'loris', 'rhesus');
  const longTail = has('langur', 'spider', 'squirrel', 'tarsier', 'howler');
  const face = has('mandrill') ? '#4a78c8' : has('lemur') ? '#f6f2ea' : has('capuchin') ? '#f0d8b8' : has('langur', 'vervet') ? '#2a2422' : has('japanese') ? '#d8706a' : has('golden') ? '#6aa8d8' : has('squirrel') ? '#f6efe0' : has('proboscis') ? '#d8946a' : has('howler', 'spider') ? '#3a2e28' : mix(a.c1, '#f0d0b0', 0.55);
  const tailCol = lemur ? undefined : shade(a.c1, 0.85);
  groundShadow(a, r * 1.4);
  const ph = a.t * 8;
  if (a.walk) {
    const sw = Math.sin(ph);
    const cy = -r * 1.3 - Math.abs(sw) * 1.2;
    // tail up in an arc
    curve(ctx, [[-r * 1.2, cy], [-r * 2.2, cy - r * 0.2], [-r * 2.4, cy - r * 1.4 + sw * 2], [-r * 1.6, cy - r * 2.0]], tailCol ?? a.c1, r * 0.28);
    if (lemur) for (let i = 0; i < 5; i++) stroke(ctx, [[-r * (1.7 + i * 0.15), cy - r * (0.1 + i * 0.3)], [-r * (1.9 + i * 0.15), cy - r * (0.1 + i * 0.3)]], '#1a1410', r * 0.24);
    for (const [x, p, far] of [[r * 0.9, 0, true], [-r * 0.9, Math.PI, true]] as const) { const f = Math.sin(ph + p) * r * 0.6; stroke(ctx, [[x, cy + r * 0.2], [x + f, -1]], shade(a.c1, 0.75), r * 0.34); void far; }
    blob(ctx, [[-r * 1.4, cy], [-r * 0.5, cy - r * 0.9], [r * 0.7, cy - r * 0.8], [r * 1.4, cy - r * 0.2], [r * 0.7, cy + r * 0.6], [-r * 0.8, cy + r * 0.6]], a.c1, false);
    oval(ctx, 0, cy + r * 0.35, r * 0.9, r * 0.22, a.belly, 0);
    for (const [x, p] of [[r * 0.5, Math.PI], [-r * 1.0, 0]] as const) { const f = Math.sin(ph + p) * r * 0.6; stroke(ctx, [[x, cy + r * 0.2], [x + f, -1]], a.c1, r * 0.34); }
    ball(ctx, r * 1.55, cy - r * 0.45, r * 0.62, a.c1, 0.06);
    oval(ctx, r * 1.9, cy - r * 0.3, r * 0.4, r * 0.35, face, 0);
    ball(ctx, r * 1.2, cy - r * 0.75, r * 0.22, a.c1, 0);
    eye(a, r * 1.75, cy - r * 0.55, Math.max(1, r * 0.1));
    return;
  }
  // sitting
  const nod = a.sleep ? 0.5 : 0;
  // tail curling out to the back
  const tw = Math.sin(a.t * 1.5 + a.seed * 4) * r * 0.2;
  if (stubTail) curve(ctx, [[-r * 0.8, -r * 0.4], [-r * 1.3, -r * 0.3]], tailCol ?? a.c1, r * 0.22);
  else if (longTail) curve(ctx, [[-r * 0.7, -r * 0.5], [-r * 1.9, -r * 0.1], [-r * 2.8, -r * 0.6 + tw], [-r * 3.0, -r * 1.8 + tw], [-r * 2.4, -r * 2.8 + tw]], tailCol ?? a.c1, r * (has('tarsier') ? 0.12 : 0.26));
  else curve(ctx, [[-r * 0.7, -r * 0.5], [-r * 1.8, -r * 0.2], [-r * 2.3, -r * 1.0 + tw], [-r * 2.0, -r * 1.8 + tw]], tailCol ?? a.c1, r * 0.3);
  if (lemur) for (let i = 0; i < 6; i++) { const u = i / 6; stroke(ctx, [[-r * (0.9 + u * 1.4), -r * (0.4 + u * 0.1) + (i > 2 ? -r * (i - 2) * 0.3 : 0)], [-r * (1.0 + u * 1.4), -r * (0.2 + u * 0.1) + (i > 2 ? -r * (i - 2) * 0.3 : 0)]], i % 2 ? '#1a1410' : '#e8e8e8', r * 0.26); }
  // legs
  oval(ctx, -r * 0.1, -r * 0.35, r * 0.9, r * 0.38, shade(a.c1, 0.85));
  oval(ctx, r * 0.7, -r * 0.2, r * 0.45, r * 0.22, shade(a.c1, 0.8));
  // body
  blob(ctx, [[-r * 0.9, -r * 0.5], [-r * 0.7, -r * 1.5], [-r * 0.1, -r * 2.0], [r * 0.6, -r * 1.7], [r * 0.9, -r * 0.9], [r * 0.7, -r * 0.3], [-r * 0.5, -r * 0.2]], a.c1, false);
  oval(ctx, r * 0.35, -r * 1.0, r * 0.45, r * 0.7, a.belly, -0.1);
  // arm
  const hold = a.eat;
  const arm: Array<[number, number]> = hold ? [[r * 0.1, -r * 1.6], [r * 0.9, -r * 1.2], [r * 1.0, -r * (2.2 + Math.sin(a.t * 4) * 0.15)]] : [[r * 0.1, -r * 1.6], [r * 0.7, -r * 0.9], [r * 0.9, -r * 0.4]];
  curve(ctx, arm, a.c1, r * 0.32);
  ball(ctx, arm[2][0], arm[2][1], r * 0.2, shade(a.c1, 0.85), 0);
  if (hold) { ball(ctx, arm[2][0] + 1, arm[2][1] - 2, r * 0.28, '#f2d23a', 0.15); }
  // head
  const hx = r * 0.45 + (a.sleep ? r * 0.2 : 0);
  const hy = -r * 2.35 + nod * r * 0.6;
  ball(ctx, hx - r * 0.25, hy - r * 0.05, r * 0.3, face, 0);
  ball(ctx, hx, hy, r * 0.75, a.c1, 0.06);
  if (has('capuchin')) blob(ctx, [[hx - r * 0.7, hy - r * 0.2], [hx - r * 0.2, hy - r * 0.9], [hx + r * 0.5, hy - r * 0.6], [hx, hy - r * 0.2]], shade(a.c1, 0.5), false);
  oval(ctx, hx + r * 0.35, hy + r * 0.1, r * 0.5, r * 0.45, face, 0);
  if (has('mandrill')) { stroke(ctx, [[hx + r * 0.7, hy - r * 0.2], [hx + r * 0.7, hy + r * 0.4]], '#d83a40', r * 0.22); ball(ctx, hx + r * 0.85, hy + r * 0.15, r * 0.14, '#d83a40', 0); }
  if (lemur) { oval(ctx, hx + r * 0.15, hy - r * 0.05, r * 0.32, r * 0.22, '#1a1410', 0.2); ball(ctx, hx + r * 0.9, hy + r * 0.15, r * 0.14, '#1a1410', 0); poly(ctx, [[hx - r * 0.3, hy - r * 0.6], [hx - r * 0.2, hy - r * 1.1], [hx + r * 0.1, hy - r * 0.7]], '#f0ece4'); }
  else ball(ctx, hx - r * 0.55, hy, r * 0.28, face, 0);
  if (has('proboscis')) { blob(ctx, [[hx + r * 0.6, hy - r * 0.1], [hx + r * 1.3, hy + r * 0.0], [hx + r * 1.5, hy + r * 0.45], [hx + r * 0.9, hy + r * 0.55]], '#d8946a', 'rgba(0,0,0,0.2)'); oval(ctx, -r * 0.2, -r * 0.9, r * 0.3, r * 0.5, 'rgba(255,255,255,0.12)', 0); }
  if (has('squirrel')) { oval(ctx, hx + r * 0.55, hy + r * 0.3, r * 0.28, r * 0.22, '#3a3030', 0); oval(ctx, hx + r * 0.15, hy - r * 0.05, r * 0.5, r * 0.4, '#f8f4ea', 0); }
  if (has('langur')) { ball(ctx, hx + r * 0.1, hy - r * 0.55, r * 0.5, '#e8d8a0', 0); oval(ctx, hx + r * 0.3, hy + r * 0.05, r * 0.45, r * 0.42, '#2a2422', 0); }
  if (has('vervet')) stroke(ctx, [[hx - r * 0.2, hy - r * 0.55], [hx + r * 0.6, hy - r * 0.5]], '#f4f0e6', r * 0.18);
  if (has('golden')) { poly(ctx, [[hx + r * 0.5, hy - r * 0.2], [hx + r * 0.7, hy - r * 0.4], [hx + r * 0.75, hy - r * 0.1]], '#4a88c0'); }
  if (loris) {
    // huge round eyes with dark rings
    ball(ctx, hx + r * 0.3, hy - r * 0.05, r * 0.42, '#3a2a20', 0);
    if (!a.blink) { ball(ctx, hx + r * 0.3, hy - r * 0.05, r * 0.32, '#e8c860', 0); ball(ctx, hx + r * 0.33, hy - r * 0.05, r * 0.19, '#16100c', 0); ball(ctx, hx + r * 0.26, hy - r * 0.15, r * 0.07, '#fff', 0); }
    if (has('tarsier')) { poly(ctx, [[hx - r * 0.5, hy - r * 0.5], [hx - r * 0.7, hy - r * 1.4], [hx - r * 0.1, hy - r * 0.8]], shade(a.c1, 0.85)); }
  } else eye(a, hx + r * 0.3, hy - r * 0.05, Math.max(1, r * 0.11));
  stroke(ctx, [[hx + r * 0.75, hy + r * 0.3], [hx + r * 0.4, hy + r * 0.32]], 'rgba(60,30,20,0.6)', 0.8);
  if (a.sleep) zzz(a, hx + r * 0.8, hy - r, 2.2);
}

/** Gorilla, chimp, orangutan, gibbon: broad apes on their knuckles (walk) or sitting. */
export function ape(a: A): void {
  if (a.has('gibbon', 'siamang')) return gibbon(a);
  const { ctx, L } = a;
  const has = a.has;
  const gib = false;
  const ora = has('orang');
  const r = L * (gib ? 0.27 : has('gorilla') ? 0.34 : 0.3);
  const face = has('gorilla') ? '#4a3e36' : ora ? '#8a6a4c' : '#c8a080';
  groundShadow(a, r * 1.6);
  const ph = a.t * 5;
  const sw = a.walk ? Math.sin(ph) : 0;
  const stand = !a.sleep;
  const cy = -r * (stand ? 2.0 : 1.0) - Math.abs(sw) * 1.2;
  const sit = a.eat || (!a.walk && !a.sleep && a.seed > 0.5);
  const lean = gib ? 0.1 : a.walk ? 0.5 : sit ? 0.15 : 0.35;
  ctx.save();
  ctx.translate(0, 0);
  // legs
  if (!a.sleep) {
    for (const [dx, p, far] of [[-r * 0.2, Math.PI, true], [r * 0.2, 0, false]] as const) {
      const f = a.walk ? Math.sin(ph + p) * r * 0.5 : 0;
      const col = far ? shade(a.c1, 0.75) : a.c1;
      if (sit) { oval(ctx, dx + r * 0.3, -r * 0.35, r * 0.9, r * 0.38, col); continue; }
      taper(ctx, [dx - r * 0.1, cy + r * 0.8], [dx + f, -2], r * 0.85, r * 0.5, col);
      oval(ctx, dx + f + r * 0.3, -2, r * 0.6, r * 0.25, shade(col, 0.8));
    }
  }
  // body, hunched
  const topY = cy - r * 1.3;
  ctx.save();
  ctx.translate(0, cy);
  ctx.rotate(lean);
  blob(ctx, [[-r * 1.0, r * 0.3], [-r * 0.9, -r * 0.9], [-r * 0.1, -r * 1.5], [r * 0.9, -r * 1.2], [r * 1.2, -r * 0.1], [r * 0.7, r * 1.0], [-r * 0.4, r * 1.1]], a.c1, false);
  oval(ctx, r * 0.35, r * 0.1, r * 0.6, r * 0.8, a.belly === a.c1 ? a.c1 : mix(a.c1, face, 0.25), 0);
  if (has('gorilla') && has('silver')) blob(ctx, [[-r * 0.9, -r * 0.2], [-r * 0.4, -r * 1.3], [r * 0.6, -r * 1.1], [r * 0.2, r * 0.3]], a.c2, false);
  if (ora) for (let i = 0; i < 7; i++) { const sx = -r * 0.9 + i * r * 0.28; stroke(ctx, [[sx, -r * 1.0 + (i % 2) * r * 0.2], [sx - r * 0.2, r * 0.8 + (i % 3) * r * 0.15]], mix(a.c1, '#ffb070', 0.35), Math.max(1, r * 0.16)); }
  ctx.restore();
  // arms reaching the ground
  const shoulder: [number, number] = [r * 0.5, cy - r * 0.6];
  const reach = a.walk ? Math.sin(ph) * r * 0.7 : 0;
  const hand: [number, number] = a.eat ? [r * 1.7, cy - r * 1.6 + Math.sin(a.t * 3) * 2] : [r * 1.0 + reach, -2];
  const gx = gib ? r * 0.2 : 0;
  if (gib) {
    const sw2 = a.walk ? Math.sin(ph) : 0;
    const hnd: [number, number] = a.eat ? [r * 1.6, cy - r * 1.7] : [r * 0.9 + sw2 * r * 0.8, -2];
    const mid: [number, number] = [(shoulder[0] + hnd[0]) / 2 + r * 0.5, (shoulder[1] + hnd[1]) / 2];
    taper(ctx, shoulder, mid, r * 0.42, r * 0.34, a.c1);
    taper(ctx, mid, hnd, r * 0.34, r * 0.26, a.c1);
    ball(ctx, hnd[0], hnd[1], r * 0.26, has('white-handed') ? '#f2eee4' : shade(a.c1, 0.7), 0);
    if (a.eat) ball(ctx, hnd[0] + 2, hnd[1] - 1, r * 0.25, '#f2d23a', 0.15);
  } else {
  taper(ctx, shoulder, [(shoulder[0] + hand[0]) / 2 + r * 0.2, (shoulder[1] + hand[1]) / 2], r * 0.7, r * 0.55, a.c1);
  taper(ctx, [(shoulder[0] + hand[0]) / 2 + r * 0.2, (shoulder[1] + hand[1]) / 2], [hand[0] + gx, hand[1]], r * 0.55, r * 0.42, a.c1);
  ball(ctx, hand[0] + gx, hand[1], r * 0.3, shade(a.c1, 0.8), 0);
  if (a.eat) ball(ctx, hand[0] + 2, hand[1] - 1, r * 0.25, '#f2d23a', 0.15);
  }
  // head
  const hx = r * 1.15 + (a.sleep ? r * 0.3 : 0);
  const hy = topY + r * 0.35 + (a.sleep ? r * 0.7 : 0);
  if (ora) { blob(ctx, [[hx - r * 0.9, hy - r * 0.5], [hx - r * 0.2, hy - r * 1.0], [hx + r * 0.6, hy - r * 0.6], [hx + r * 0.8, hy + r * 0.2], [hx, hy + r * 0.9], [hx - r * 0.9, hy + r * 0.3]], a.c1, false); }
  ball(ctx, hx, hy, r * 0.7, a.c1, 0.05);
  if (has('gorilla')) { ball(ctx, hx - r * 0.1, hy - r * 0.55, r * 0.5, shade(a.c1, 0.92), 0); }
  oval(ctx, hx + r * 0.3, hy + r * 0.1, r * 0.5, r * 0.5, face, 0);
  if (ora) { oval(ctx, hx + r * 0.1, hy + r * 0.15, r * 0.3, r * 0.5, shade(face, 0.9), 0); }
  if (!has('gorilla', 'orang', 'gibbon')) ball(ctx, hx - r * 0.5, hy, r * 0.3, face, 0);
  // a soft arched brow and a muzzle that gives a friendly face
  curve(ctx, [[hx + r * 0.12, hy - r * 0.4], [hx + r * 0.4, hy - r * 0.62], [hx + r * 0.66, hy - r * 0.42]], shade(a.c1, 0.6), Math.max(0.9, r * 0.1));
  oval(ctx, hx + r * 0.55, hy + r * 0.3, r * 0.3, r * 0.2, has('gorilla') ? '#6a5848' : mix(face, '#ffffff', 0.25), 0);
  if (has('white-handed')) stroke(ctx, [[hx - r * 0.5, hy - r * 0.5], [hx + r * 0.3, hy - r * 0.65], [hx + r * 0.7, hy - r * 0.2]], '#f2eee4', r * 0.2);
  eye(a, hx + r * 0.35, hy - r * 0.12, Math.max(1.3, r * 0.14), '#1a1008', has('gorilla') ? '#8a7866' : undefined);
  curve(ctx, [[hx + r * 0.82, hy + r * 0.28], [hx + r * 0.6, hy + r * 0.48], [hx + r * 0.3, hy + r * 0.36]], 'rgba(20,10,5,0.75)', 0.9);
  ctx.restore();
  if (a.sleep) zzz(a, hx + r, hy - r, 2.5);
}

/** Gibbons and siamangs: slim, very long arms; they swing along a branch when they move. */
function gibbon(a: A): void {
  const { ctx, L } = a;
  const siamang = a.has('siamang');
  const r = L * 0.24;
  const pale = '#f2eee4';
  const faceCol = '#2a2220';
  const hand = a.has('white-handed') ? pale : shade(a.c1, 0.7);
  const ph = a.t * 3;
  const eatNow = a.eat;
  const head = (hx: number, hy: number): void => {
    ball(ctx, hx, hy, r * 0.64, a.c1, 0.05);
    if (a.has('white-handed')) {
      oval(ctx, hx + r * 0.12, hy + r * 0.02, r * 0.55, r * 0.5, pale, 0);
      oval(ctx, hx + r * 0.2, hy + r * 0.12, r * 0.42, r * 0.4, faceCol, 0);
    } else oval(ctx, hx + r * 0.25, hy + r * 0.12, r * 0.42, r * 0.42, '#3a302c', 0);
    eye(a, hx + r * 0.3, hy - r * 0.02, Math.max(1, r * 0.1), '#f4ecd8');
    stroke(ctx, [[hx + r * 0.55, hy + r * 0.38], [hx + r * 0.2, hy + r * 0.42]], 'rgba(255,255,255,0.35)', 0.8);
  };
  if (a.walk) {
    // hanging from a branch by the arms, swinging
    const top = -L * 1.25;
    const sw = Math.sin(ph);
    stroke(ctx, [[-L * 0.9, top], [L * 0.9, top]], '#6b4524', Math.max(2, L * 0.07));
    for (const x of [-0.6, 0.7]) ball(ctx, L * x, top - 2, 3, '#6fae5a', 0);
    const bx = sw * r * 1.1;
    const by = top + r * 3.2;
    groundShadow(a, r * 1.2, bx * 0.5, 0.1);
    // legs dangle, trailing behind
    for (const [dx, far] of [[-r * 0.2, true], [r * 0.15, false]] as const) taper(ctx, [bx + dx, by + r * 0.6], [bx + dx - r * 0.6 - sw * r * 0.5, by + r * 2.1], r * 0.4, r * 0.24, far ? shade(a.c1, 0.75) : a.c1);
    // arms up to the branch
    for (const [dx, far] of [[-r * 0.5, true], [r * 0.4, false]] as const) {
      const hx = bx + dx + (far ? -r * 0.9 : r * 1.0) + sw * r * 0.6;
      taper(ctx, [bx + r * 0.1, by - r * 0.7], [hx, top], r * 0.32, r * 0.22, far ? shade(a.c1, 0.75) : a.c1);
      ball(ctx, hx, top, r * 0.22, hand, 0);
    }
    oval(ctx, bx, by, r * 0.7, r * 1.05, a.c1, 0.1);
    oval(ctx, bx + r * 0.2, by + r * 0.1, r * 0.4, r * 0.7, a.belly === a.c1 ? shade(a.c1, 1.1) : mix(a.c1, '#cbb090', 0.25), 0.1);
    head(bx + r * 0.5, by - r * 1.5);
    return;
  }
  const sit = !a.sleep;
  const cy = -r * (sit ? 1.7 : 1.0);
  groundShadow(a, r * 1.4);
  // legs
  for (const [dx, far] of [[-r * 0.1, true], [r * 0.3, false]] as const) {
    oval(ctx, dx + r * 0.5, -r * 0.4, r * 0.85, r * 0.36, far ? shade(a.c1, 0.75) : a.c1);
    ball(ctx, dx + r * 1.2, -r * 0.2, r * 0.22, hand, 0);
  }
  // long arms hanging down in front, past the feet
  const sh: [number, number] = [r * 0.2, cy - r * 0.6];
  taper(ctx, [r * 0.0, cy - r * 0.6], [-r * 0.5, -r * 0.3], r * 0.3, r * 0.22, shade(a.c1, 0.75));
  ball(ctx, -r * 0.5, -r * 0.3, r * 0.22, hand, 0);
  oval(ctx, 0, cy, r * 0.85, r * 1.15, a.c1, 0.1);
  oval(ctx, r * 0.25, cy + r * 0.1, r * 0.45, r * 0.8, a.belly === a.c1 ? shade(a.c1, 1.1) : mix(a.c1, '#cbb090', 0.25), 0.1);
  const hy = cy - r * 1.5 + (a.sleep ? r * 0.9 : 0);
  const hx = r * 0.45 + (a.sleep ? r * 0.2 : 0);
  if (siamang && !a.sleep) {
    const puff = eatNow ? 0.5 : 0.35 + Math.sin(a.t * 1.3) * 0.12;
    ball(ctx, hx + r * 0.2, hy + r * 0.75, r * puff * 1.4, '#c89a90', 0.12);
  }
  const hand2: [number, number] = eatNow ? [hx + r * 0.75, hy + r * 0.5] : [r * 1.3, cy + r * 0.7];
  taper(ctx, sh, [(sh[0] + hand2[0]) / 2 + r * 0.4, (sh[1] + hand2[1]) / 2 + r * 0.2], r * 0.32, r * 0.26, a.c1);
  taper(ctx, [(sh[0] + hand2[0]) / 2 + r * 0.4, (sh[1] + hand2[1]) / 2 + r * 0.2], hand2, r * 0.26, r * 0.2, a.c1);
  ball(ctx, hand2[0], hand2[1], r * 0.22, hand, 0);
  if (eatNow) ball(ctx, hand2[0] + 2, hand2[1] - 1, r * 0.25, '#f2d23a', 0.15);
  head(hx, hy);
  if (a.sleep) zzz(a, hx + r, hy - r, 2.5);
}

/** A sloth hangs upside down from a branch. */
export function sloth(a: A): void {
  const { ctx, L } = a;
  const r = L * 0.3;
  const top = -L * 0.9;
  branch(a, top, L * 0.7);
  groundShadow(a, r * 1.2, 0, 0.12);
  const slow = Math.sin(a.t * (a.walk ? 1.6 : 0.5));
  const sx = a.walk ? slow * r * 0.5 : 0;
  ctx.save();
  ctx.translate(sx, 0);
  // arms up to the branch
  for (const [dx, ph] of [[r * 0.8, 0], [r * 0.2, 1]] as const) {
    const reach = a.walk ? Math.sin(a.t * 1.6 + ph * 2) * 3 : 0;
    taper(ctx, [dx * 0.6, top + r * 2.0], [dx + reach, top + 1], r * 0.5, r * 0.34, shade(a.c1, ph ? 0.75 : 1));
    for (const k of [-1, 0, 1]) stroke(ctx, [[dx + reach + k * 1.4, top + 1], [dx + reach + k * 1.8 + 1, top + 4]], '#e8dcc0', 1);
  }
  taper(ctx, [-r * 0.7, top + r * 2.0], [-r * 0.9, top + 1], r * 0.5, r * 0.34, shade(a.c1, 0.8));
  // shaggy body hanging
  const by = top + r * 2.1;
  blob(ctx, [[-r * 1.4, by - r * 0.6], [-r * 0.4, by - r * 1.1], [r * 0.9, by - r * 0.9], [r * 1.3, by + r * 0.1], [r * 0.5, by + r * 0.8], [-r * 0.9, by + r * 0.6]], a.c1, 'rgba(40,24,10,0.3)');
  for (let i = 0; i < 6; i++) stroke(ctx, [[-r * 1.1 + i * r * 0.4, by + r * 0.2], [-r * 1.2 + i * r * 0.4, by + r * (0.8 + (i % 2) * 0.3)]], shade(a.c1, 0.8), 1.2);
  oval(ctx, -r * 0.1, by, r * 0.7, r * 0.35, a.light, 0.1);
  // head
  const hx = r * 1.2;
  const hy = by + r * (a.sleep ? 0.2 : 0.6) + (a.eat ? Math.sin(a.t * 2) * 2 : 0);
  ball(ctx, hx, hy, r * 0.62, mix(a.c1, '#f2e8d0', 0.4), 0.06);
  oval(ctx, hx + r * 0.1, hy - r * 0.05, r * 0.4, r * 0.18, a.c2, 0.35);
  oval(ctx, hx + r * 0.1, hy - r * 0.05, r * 0.4, r * 0.18, a.c2, -0.35);
  ball(ctx, hx + r * 0.5, hy + r * 0.15, r * 0.12, '#2a1c14', 0);
  eye(a, hx + r * 0.15, hy - r * 0.05, Math.max(1, r * 0.1), '#f4ecd0');
  stroke(ctx, [[hx + r * 0.5, hy + r * 0.38], [hx + r * 0.1, hy + r * 0.32]], 'rgba(60,30,20,0.6)', 0.8);
  ctx.restore();
  if (a.sleep) zzz(a, r * 2, by - r, 2.5);
}

/** Kangaroos and wallabies, koalas; other marsupials are four-legged. */
export function marsupial(a: A): void {
  const has = a.has;
  if (has('kangaroo', 'wallaby', 'wallaroo', 'quokka', 'pademelon')) return kangaroo(a);
  if (has('koala')) return koala(a);
  quad(a, 'marsupial');
}

function kangaroo(a: A): void {
  const { ctx, L } = a;
  const r = L * 0.28 * (a.has('quokka') ? 0.7 : 1);
  const ph = (a.t * 2.4) % 1;
  const hop = a.walk ? Math.sin(ph * Math.PI) : 0;
  const jump = hop * L * 0.4;
  groundShadow(a, r * 1.6, 0, 0.22 - hop * 0.1);
  const lie = a.sleep;
  ctx.save();
  ctx.translate(0, -jump);
  ctx.rotate(a.walk ? 0.2 - hop * 0.3 : 0);
  // tail
  curve(ctx, [[-r * 0.7, -r * 0.9], [-r * 2.0, -r * 0.5], [-r * 3.2, jump ? -r * 0.4 : 0]], a.c1, r * 0.7);
  curve(ctx, [[-r * 2.2, -r * 0.5], [-r * 3.2, jump ? -r * 0.4 : 0]], shade(a.c1, 0.85), r * 0.4);
  // hind legs: big thigh, long foot
  const foot = (col: string, dx: number) => {
    oval(ctx, -r * 0.3 + dx, -r * 1.0, r * 0.9, r * 1.0, col, -0.4);
    const fx = r * 0.4 + dx + (a.walk ? hop * r * 0.7 : 0);
    const fy = a.walk ? -hop * r * 0.4 : 0;
    stroke(ctx, [[-r * 0.1 + dx, -r * 0.3], [r * 0.2 + dx, fy - r * 0.15], [fx + r * 0.4, fy - 1]], col, r * 0.4);
    stroke(ctx, [[fx + r * 0.3, fy - 1], [fx + r * 1.1, fy - 1]], shade(col, 0.85), r * 0.3);
  };
  foot(shade(a.c1, 0.78), r * 0.15);
  // body
  const lean = lie ? 1.2 : 0;
  blob(ctx, [[-r * 1.0, -r * 0.8], [-r * 0.6, -r * 2.0 + lean * r * 0.8], [r * 0.2, -r * 3.0 + lean * r], [r * 0.8, -r * 2.8 + lean * r], [r * 1.0, -r * 1.6], [r * 0.7, -r * 0.7], [-r * 0.2, -r * 0.4]], a.c1, false);
  oval(ctx, r * 0.45, -r * 1.4, r * 0.55, r * 0.9, a.belly, -0.1);
  if (a.c2 && !a.has('quokka')) oval(ctx, r * 0.35, -r * 0.95, r * 0.35, r * 0.18, shade(a.belly, 0.9), 0);
  foot(a.c1, 0);
  // arm
  const arm = a.eat ? [[r * 0.6, -r * 2.2], [r * 1.2, -r * 1.9], [r * 1.5, -r * 2.5]] : [[r * 0.6, -r * 2.2], [r * 1.1, -r * 1.7], [r * 1.5, -r * 1.7]];
  curve(ctx, arm as Array<[number, number]>, shade(a.c1, 0.9), r * 0.28);
  // head
  const hx = r * 0.85;
  const hy = -r * 3.4 + lean * r * 1.2 + (a.eat ? r * 0.5 : 0);
  ball(ctx, hx, hy, r * 0.5, a.c1, 0.06);
  blob(ctx, [[hx + r * 0.1, hy - r * 0.3], [hx + r * 1.0, hy + r * 0.05], [hx + r * 0.95, hy + r * 0.4], [hx + r * 0.1, hy + r * 0.45]], mix(a.c1, '#f2e2c8', 0.5), false);
  ball(ctx, hx + r * 1.0, hy + r * 0.12, r * 0.12, '#1a1410', 0);
  for (const [dx, k] of [[-0.3, 0.8], [0.0, 1]] as const) taper(ctx, [hx + r * dx, hy - r * 0.3], [hx + r * (dx - 0.4), hy - r * (1.1 + k * 0.3)], r * 0.32, r * 0.18, k === 1 ? a.c1 : shade(a.c1, 0.8));
  eye(a, hx + r * 0.35, hy - r * 0.08, Math.max(1, r * 0.12));
  ctx.restore();
  if (lie) zzz(a, r * 1.5, -r * 3, 2.5);
}

function koala(a: A): void {
  const { ctx, L } = a;
  const r = L * 0.3;
  const trunkX = -r * 1.5;
  // a eucalyptus trunk to hug
  poly(ctx, [[trunkX - r * 0.5, 0], [trunkX + r * 0.5, 0], [trunkX + r * 0.4, -L * 1.2], [trunkX - r * 0.4, -L * 1.2]], '#8a7a6a');
  stroke(ctx, [[trunkX - r * 0.1, 0], [trunkX, -L * 1.0]], 'rgba(0,0,0,0.15)', 1);
  stroke(ctx, [[trunkX + r * 0.4, -L * 0.8], [trunkX + r * 1.6, -L * 1.1]], '#8a7a6a', 2);
  for (const [x, y] of [[0.6, -1.15], [1.2, -1.05], [1.7, -1.2]] as const) oval(ctx, trunkX + r * x * 1.2, L * y, r * 0.5, r * 0.18, '#6fae5a', 0.5);
  groundShadow(a, r * 1.4, -r * 0.4, 0.18);
  const by = -L * 0.35;
  const sway = Math.sin(a.t * 0.8) * 0.5;
  // body sitting against the trunk
  blob(ctx, [[-r * 0.9, by - r * 0.2], [-r * 0.7, by - r * 1.3], [r * 0.2, by - r * 1.7], [r * 0.9, by - r * 0.9], [r * 0.8, by + r * 0.5], [-r * 0.5, by + r * 0.9]], a.c1, false);
  oval(ctx, r * 0.1, by - r * 0.4, r * 0.55, r * 0.8, a.light, 0);
  oval(ctx, r * 0.7, by + r * 0.6, r * 0.5, r * 0.3, shade(a.c1, 0.85), 0);
  curve(ctx, [[-r * 0.7, by - r * 0.9], [-r * 1.3, by - r * 0.5], [-r * 1.2, by + r * 0.3]], shade(a.c1, 0.85), r * 0.45);
  curve(ctx, [[-r * 0.3, by - r * 1.2], [-r * 0.9, by - r * 1.0], [-r * 1.3, by - r * 1.2]], a.c1, r * 0.4);
  // head
  const hx = r * 0.35;
  const hy = by - r * 2.0 + (a.sleep ? r * 0.5 : 0) + sway;
  ball(ctx, hx - r * 0.8, hy - r * 0.4, r * 0.62, a.c1, 0.05);
  ball(ctx, hx - r * 0.8, hy - r * 0.4, r * 0.4, '#f2e8e0', 0);
  ball(ctx, hx + r * 0.7, hy - r * 0.4, r * 0.62, a.c1, 0.05);
  ball(ctx, hx + r * 0.7, hy - r * 0.4, r * 0.4, '#f2e8e0', 0);
  ball(ctx, hx, hy, r * 0.85, a.c1, 0.08);
  oval(ctx, hx + r * 0.1, hy + r * 0.25, r * 0.55, r * 0.5, a.light, 0);
  oval(ctx, hx + r * 0.1, hy + r * 0.0, r * 0.3, r * 0.4, '#241a18', 0);
  eye(a, hx - r * 0.4, hy - r * 0.1, Math.max(1, r * 0.11), '#1a1410');
  eye(a, hx + r * 0.5, hy - r * 0.1, Math.max(1, r * 0.11), '#1a1410');
  if (a.eat) ball(ctx, hx + r * 0.2, hy + r * 0.8, r * 0.25, '#6fae5a', 0);
  if (a.sleep) zzz(a, hx + r * 1.2, hy - r * 1.5, 2.5);
}
