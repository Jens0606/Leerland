// Birds that stand (perched, flightless), bats and insects.
import { type A, eye, groundShadow, zzz } from './animal-kit';
import { ball, blob, curve, mix, oval, poly, shade, stroke, taper } from './kit';

/** Parrots, toucans, owls, eagles, hornbills and small birds, perched upright. */
export function bird(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const owl = has('owl');
  const parrot = has('parrot', 'macaw', 'cockatoo', 'budgie', 'lorikeet', 'cockatiel', 'lovebird');
  const toucan = has('toucan', 'hornbill');
  const eagle = has('eagle', 'hawk', 'falcon', 'vulture', 'kite', 'condor', 'osprey', 'buzzard');
  const kook = has('kookaburra', 'kingfisher');
  const humming = has('humming');
  const sleep = a.sleep;
  const hop = a.walk ? Math.abs(Math.sin(a.t * 9)) * L * 0.1 : 0;
  const peck = a.eat ? Math.max(0, Math.sin(a.t * 3)) : 0;
  const breath = Math.sin(a.t * 2 + a.seed * 5) * 0.4;
  const R = L * (humming ? 0.28 : 0.4);
  const tilt = humming ? -0.5 : owl ? -1.35 : eagle ? -1.0 : -1.15; // body angle (up)
  const legH = L * (owl ? 0.18 : 0.2);
  groundShadow(a, R * 1.1);
  const cx = 0;
  const cy = -legH - R * 0.95 - hop + breath * 0.3;
  const long = has('macaw') ? 1.5 : has('cockatoo', 'budgie', 'lorikeet') ? 0.9 : 0.6;
  // legs
  const legCol = parrot || owl ? '#8a8078' : '#e8a030';
  for (const dx of [-R * 0.15, R * 0.2]) {
    stroke(ctx, [[cx + dx, cy + R * 0.6], [cx + dx + (a.walk ? Math.sin(a.t * 9 + dx) * 2 : 0), -hop]], legCol, Math.max(1.2, L * 0.04));
    ctx.save();
    ctx.translate(cx + dx, 0);
    oval(ctx, L * 0.03, -0.5, L * 0.07, L * 0.03, legCol);
    ctx.restore();
  }
  // tail
  ctx.save();
  ctx.translate(cx - R * 0.35, cy + R * 0.55);
  ctx.rotate(-tilt - Math.PI / 2 + 0.2);
  const tcol = has('macaw') ? '#d83a30' : shade(a.c1, 0.85);
  taper(ctx, [0, 0], [R * (0.9 + long * 0.9), 0], R * 0.55, R * 0.25, tcol);
  if (has('macaw')) taper(ctx, [R * 0.9, 0], [R * 2.1, 0], R * 0.35, R * 0.15, a.c2);
  if (eagle) poly(ctx, [[R * 0.6, -R * 0.2], [R * 1.3, -R * 0.3], [R * 1.3, R * 0.3], [R * 0.6, R * 0.2]], has('bald') ? '#f6f6f6' : shade(a.c1, 0.8));
  ctx.restore();
  // body
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt + Math.PI / 2 - 0.1);
  oval(ctx, 0, 0, R * 0.82, R * 1.02, a.c1);
  oval(ctx, R * 0.18, R * 0.15, R * 0.55, R * 0.8, a.belly === a.c1 ? a.light : (owl || eagle ? mix(a.c1, '#f4ead0', 0.6) : parrot ? a.c1 : a.light));
  if (has('owl')) for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) ball(ctx, R * (0.1 + j * 0.3), R * (-0.1 + i * 0.28), R * 0.07, shade(a.c1, 0.7), 0);
  ctx.restore();
  // wing
  const flap = a.walk ? Math.sin(a.t * 14) * 0.25 : sleep ? 0 : Math.sin(a.t * 0.7 + a.seed * 8) > 0.96 ? 0.4 : 0;
  ctx.save();
  ctx.translate(cx - R * 0.15, cy - R * 0.2);
  ctx.rotate(0.3 + flap);
  blob(ctx, [[0, -R * 0.2], [R * 0.5, -R * 0.1], [R * 0.4, R * 0.8], [-R * 0.1, R * 1.25], [-R * 0.55, R * 0.8], [-R * 0.5, R * 0.1]], parrot ? a.c2 : shade(a.c1, 0.78), 'rgba(40,24,10,0.25)');
  if (has('macaw')) blob(ctx, [[-R * 0.3, R * 0.3], [R * 0.3, R * 0.2], [R * 0.2, R * 0.9], [-R * 0.3, R * 0.7]], '#f2d23a', false);
  ctx.restore();
  // head
  const hr = R * (owl ? 0.95 : toucan ? 0.62 : 0.6);
  const hx = cx + R * (owl ? 0.15 : 0.5) + (peck ? R * 0.5 : 0);
  const hy = cy - R * (owl ? 0.95 : 1.0) + (peck ? R * 0.9 : 0) + (sleep ? R * 0.35 : 0);
  const headCol = has('bald') ? '#f6f6f6' : eagle && has('golden') ? '#c8a050' : a.c1;
  ball(ctx, hx, hy, hr, headCol, 0.08);
  if (owl) {
    oval(ctx, hx + hr * 0.35, hy + hr * 0.05, hr * 0.75, hr * 0.7, a.light);
    poly(ctx, [[hx - hr * 0.6, hy - hr * 0.6], [hx - hr * 0.45, hy - hr * 1.3], [hx - hr * 0.1, hy - hr * 0.85]], a.c1);
    poly(ctx, [[hx + hr * 0.1, hy - hr * 0.85], [hx + hr * 0.4, hy - hr * 1.3], [hx + hr * 0.55, hy - hr * 0.6]], a.c1);
    if (!sleep) { ball(ctx, hx + hr * 0.2, hy, hr * 0.28, '#f6d23a', 0); ball(ctx, hx + hr * 0.2, hy, hr * 0.12, '#111', 0); ball(ctx, hx + hr * 0.75, hy, hr * 0.26, '#f6d23a', 0); ball(ctx, hx + hr * 0.75, hy, hr * 0.11, '#111', 0); } else stroke(ctx, [[hx, hy], [hx + hr * 0.9, hy]], '#222', 1);
    poly(ctx, [[hx + hr * 0.4, hy + hr * 0.2], [hx + hr * 0.6, hy + hr * 0.2], [hx + hr * 0.5, hy + hr * 0.6]], '#d8a030');
    return;
  }
  if (parrot && has('cockatoo')) for (let i = 0; i < 3; i++) poly(ctx, [[hx - hr * 0.4 - i * 2, hy - hr * 0.6], [hx - hr * 1.2 - i * 3, hy - hr * 1.5], [hx - hr * 0.1, hy - hr * 0.9]], a.c2);
  if (parrot) oval(ctx, hx + hr * 0.3, hy + hr * 0.1, hr * 0.5, hr * 0.45, has('macaw') ? '#f6f2e8' : a.light, 0);
  if (toucan) {
    const bl = hr * 3.0;
    blob(ctx, [[hx + hr * 0.4, hy - hr * 0.4], [hx + bl * 0.6, hy - hr * 0.5], [hx + bl, hy + hr * 0.1], [hx + bl * 0.6, hy + hr * 0.7], [hx + hr * 0.4, hy + hr * 0.5]], has('hornbill') ? '#e8b030' : a.c2, 'rgba(40,24,10,0.3)');
    stroke(ctx, [[hx + hr * 0.5, hy + hr * 0.1], [hx + bl * 0.95, hy + hr * 0.1]], 'rgba(0,0,0,0.3)', 0.8);
    ball(ctx, hx + bl * 0.95, hy - hr * 0.1, hr * 0.15, a.has('toucan') ? '#2a2a2a' : '#c03a30', 0);
    if (has('toucan')) oval(ctx, hx + hr * 0.6, hy + hr * 0.1, hr * 0.55, hr * 0.5, '#f6d23a', 0);
  } else if (eagle) {
    poly(ctx, [[hx + hr * 0.6, hy - hr * 0.3], [hx + hr * 1.6, hy + hr * 0.2], [hx + hr * 1.3, hy + hr * 0.7], [hx + hr * 0.7, hy + hr * 0.4]], '#f0b830');
    poly(ctx, [[hx + hr * 1.35, hy + hr * 0.25], [hx + hr * 1.6, hy + hr * 0.2], [hx + hr * 1.3, hy + hr * 0.75]], '#3a3228');
    stroke(ctx, [[hx + hr * 0.1, hy - hr * 0.45], [hx + hr * 0.8, hy - hr * 0.2]], '#2a2018', Math.max(1, hr * 0.2));
  } else if (parrot) {
    poly(ctx, [[hx + hr * 0.7, hy - hr * 0.5], [hx + hr * 1.5, hy - hr * 0.1], [hx + hr * 1.4, hy + hr * 0.6], [hx + hr * 1.0, hy + hr * 0.2], [hx + hr * 0.6, hy + hr * 0.5]], has('macaw') ? '#f6f2e8' : '#e8e0d0');
    poly(ctx, [[hx + hr * 0.6, hy + hr * 0.3], [hx + hr * 1.35, hy + hr * 0.45], [hx + hr * 1.0, hy + hr * 0.9]], '#2a2a2a');
  } else if (kook) {
    poly(ctx, [[hx + hr * 0.6, hy - hr * 0.3], [hx + hr * 2.0, hy + hr * 0.1], [hx + hr * 0.6, hy + hr * 0.6]], '#3a3a3a');
    stroke(ctx, [[hx - hr * 0.3, hy - hr * 0.55], [hx + hr * 0.7, hy - hr * 0.1]], '#3a2818', Math.max(1, hr * 0.3));
  } else {
    poly(ctx, [[hx + hr * 0.7, hy - hr * 0.25], [hx + hr * 1.7, hy + hr * 0.1], [hx + hr * 0.7, hy + hr * 0.4]], humming ? '#2a2a2a' : '#f2a52a');
    if (humming) { stroke(ctx, [[hx + hr * 1.6, hy + hr * 0.1], [hx + hr * 3.0, hy + hr * 0.25]], '#2a2a2a', 1); }
  }
  eye(a, hx + hr * 0.35, hy - hr * 0.15, Math.max(1, hr * 0.2), '#111', parrot && has('macaw') ? '#f6f2e8' : undefined);
  if (sleep) zzz(a, hx + hr, hy - hr, 2.5);
}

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
  const hy = cy - bw * (a.has('cassowary') ? 1.45 : 1.8) + (a.eat ? (legH + bw * 1.3) * dip : 0) + (a.sleep ? bw * 1.2 : 0);
  const neckCol = a.has('ostrich') ? '#e8b8a8' : a.has('cassowary') ? '#2a78c8' : a.c1;
  curve(ctx, [nb, [bw * 0.8, (nb[1] + hy) / 2], [hx - 1, hy + 2]], neckCol, bw * 0.32);
  ball(ctx, hx, hy, bw * 0.28, neckCol, 0.05);
  poly(ctx, [[hx + bw * 0.1, hy - bw * 0.1], [hx + bw * 0.62, hy + bw * 0.02], [hx + bw * 0.1, hy + bw * 0.16]], a.has('cassowary') ? '#c8b070' : '#e0b090');
  if (a.has('cassowary')) { poly(ctx, [[hx - bw * 0.2, hy - bw * 0.2], [hx + bw * 0.1, hy - bw * 0.55], [hx + bw * 0.2, hy - bw * 0.1]], '#c8b070'); ball(ctx, hx + bw * 0.1, hy + bw * 0.4, bw * 0.12, '#d83a30', 0); }
  eye(a, hx + bw * 0.08, hy - bw * 0.05, Math.max(1, bw * 0.08), '#111', '#f6f2e8');
  if (a.sleep) zzz(a, hx, hy - bw * 0.4, 2.5);
}

/** Fruit bats: hanging by day, flying when they "walk". */
export function bat(a: A): void {
  const { ctx, L } = a;
  const r = L * 0.34;
  if (a.walk) {
    const f = Math.sin(a.t * 12);
    const cy = -L * 0.7 + Math.sin(a.t * 3) * 3;
    ctx.fillStyle = 'rgba(20,30,10,0.18)';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.2, r * 0.4, 0, 0, 6.3); ctx.fill();
    for (const s of [-1, 1]) {
      blob(ctx, [[0, cy], [s * r * 1.2, cy - r * (0.9 + f * 0.6)], [s * r * 2.2, cy - r * (0.3 + f * 0.9)], [s * r * 1.8, cy + r * 0.2], [s * r * 1.2, cy + r * 0.1], [s * r * 0.8, cy + r * 0.5]], shade(a.c1, 0.85), 'rgba(0,0,0,0.3)');
    }
    oval(ctx, 0, cy, r * 0.6, r * 0.45, a.c1);
    ball(ctx, r * 0.55, cy - r * 0.1, r * 0.38, a.c1, 0.05);
    poly(ctx, [[r * 0.4, cy - r * 0.35], [r * 0.45, cy - r * 0.9], [r * 0.7, cy - r * 0.4]], a.c1);
    eye(a, r * 0.7, cy - r * 0.15, 1.1);
    return;
  }
  // hanging upside down from a branch
  const top = -L * 0.95;
  stroke(ctx, [[-L * 0.5, top], [L * 0.5, top - 1]], '#6b4524', Math.max(2, L * 0.07));
  groundShadow(a, L * 0.3, 0, 0.12);
  const sway = Math.sin(a.t * 1.2) * 1.2;
  ctx.save();
  ctx.translate(sway, 0);
  stroke(ctx, [[-1, top], [-1, top + r * 0.5]], '#3a2a20', 1.4);
  stroke(ctx, [[2, top], [2, top + r * 0.5]], '#3a2a20', 1.4);
  const by = top + r * 1.5;
  // folded wings wrap the body
  blob(ctx, [[0, top + r * 0.3], [r * 0.9, by - r * 0.4], [r * 0.8, by + r * 0.8], [0, by + r * 1.3], [-r * 0.8, by + r * 0.8], [-r * 0.9, by - r * 0.4]], shade(a.c1, 0.85), 'rgba(0,0,0,0.3)');
  oval(ctx, 0, by + r * 0.1, r * 0.55, r * 0.9, a.light, 0);
  const hy = by + r * 1.55;
  ball(ctx, r * 0.2, hy, r * 0.55, a.c1, 0.05);
  oval(ctx, r * 0.55, hy + r * 0.15, r * 0.4, r * 0.3, mix(a.c1, '#e8c8a0', 0.4));
  poly(ctx, [[-r * 0.1, hy - r * 0.35], [-r * 0.15, hy - r * 0.95], [r * 0.2, hy - r * 0.5]], a.c1);
  ball(ctx, r * 0.9, hy + r * 0.05, r * 0.1, '#1a1410', 0);
  eye(a, r * 0.4, hy - r * 0.05, Math.max(1, r * 0.13));
  ctx.restore();
  if (a.sleep) zzz(a, r * 1.2, hy - r, 2);
}

/** Butterflies, bees, beetles, ants, dragonflies, spiders, scorpions, mantises. */
export function insect(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const r = L * 0.42;
  const t = a.t;
  const crawl = a.walk;
  const wob = crawl ? Math.sin(t * 12) : 0;
  const base = -L * 0.12;
  const kind = has('butterfly', 'moth') ? 'butterfly' : has('bee', 'wasp', 'hornet') ? 'bee' : has('ladybird', 'ladybug') ? 'lady' : has('dragonfly') ? 'dragon' : has('mantis') ? 'mantis' : has('scorpion') ? 'scorpion' : has('spider', 'tarantula') ? 'spider' : has('ant', 'termite') ? 'ant' : has('stick') ? 'stick' : has('caterpillar') ? 'cater' : has('cricket', 'grasshopper', 'locust') ? 'hopper' : 'beetle';
  groundShadow(a, r * 1.3, 0, 0.16);
  const legs6 = (y: number, len: number, col: string, n = 3) => {
    for (let i = 0; i < n; i++) {
      const x = -r * 0.5 + i * r * 0.5;
      const sw = crawl ? Math.sin(t * 14 + i * 2) * 2 : 0;
      stroke(ctx, [[x, y], [x + len * 0.6 + sw, y + len * 0.4], [x + len * 0.5 + sw * 1.5, 0]], col, Math.max(0.8, L * 0.04));
    }
  };
  switch (kind) {
    case 'butterfly': {
      const fl = a.sleep ? 0.9 : crawl ? Math.abs(Math.sin(t * 9)) : Math.abs(Math.sin(t * 5 + a.seed));
      const cy = -L * (a.sleep ? 0.2 : 0.7) - (a.sleep ? 0 : Math.sin(t * 2) * 3);
      if (!a.sleep) { ctx.fillStyle = 'rgba(20,30,10,0.18)'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.35, 0, 0, 6.3); ctx.fill(); }
      for (const [dy, k, col] of [[-1, 1, a.c1], [1, 0.8, a.c2]] as const) {
        const w = Math.max(0.15, fl);
        blob(ctx, [[0, cy], [-r * 0.8 * w, cy - r * 1.2 * k * (dy < 0 ? 1 : -0.7)], [-r * 1.6 * w, cy - r * 0.8 * k * (dy < 0 ? 1 : -0.9)], [-r * 1.3 * w, cy + r * 0.1], [-r * 0.5 * w, cy + r * 0.2]], col, 'rgba(0,0,0,0.3)');
        blob(ctx, [[0, cy], [r * 0.8 * w, cy - r * 1.2 * k * (dy < 0 ? 1 : -0.7)], [r * 1.6 * w, cy - r * 0.8 * k * (dy < 0 ? 1 : -0.9)], [r * 1.3 * w, cy + r * 0.1], [r * 0.5 * w, cy + r * 0.2]], shade(col, 0.95), 'rgba(0,0,0,0.3)');
        if (dy < 0) { ball(ctx, -r * 0.8 * w, cy - r * 0.6, r * 0.18, '#fff', 0); ball(ctx, r * 0.8 * w, cy - r * 0.6, r * 0.18, '#fff', 0); }
      }
      oval(ctx, 0, cy + r * 0.1, r * 0.14, r * 0.6, '#2a2018');
      ball(ctx, 0, cy - r * 0.55, r * 0.17, '#2a2018', 0);
      stroke(ctx, [[0, cy - r * 0.6], [-r * 0.4, cy - r * 1.1]], '#2a2018', 0.8);
      stroke(ctx, [[0, cy - r * 0.6], [r * 0.4, cy - r * 1.1]], '#2a2018', 0.8);
      return;
    }
    case 'bee': {
      const cy = -L * 0.55 - Math.sin(t * 3) * 2;
      for (const s of [-1, 1]) oval(ctx, s * r * 0.2 - r * 0.1, cy - r * 0.6, r * 0.7, r * 0.3 * (0.6 + Math.abs(Math.sin(t * 40)) * 0.6), 'rgba(220,240,255,0.75)', s * 0.5);
      oval(ctx, -r * 0.3, cy, r * 0.8, r * 0.55, a.c1);
      for (const x of [-0.5, -0.15]) stroke(ctx, [[x * r, cy - r * 0.5], [x * r, cy + r * 0.5]], a.c2, r * 0.22);
      poly(ctx, [[-r * 1.1, cy], [-r * 1.5, cy + r * 0.05], [-r * 1.1, cy + r * 0.2]], '#2a2018');
      ball(ctx, r * 0.55, cy, r * 0.4, a.c2, 0.1);
      eye(a, r * 0.7, cy - r * 0.08, 1);
      return;
    }
    case 'lady': {
      const rr = r * 0.9;
      oval(ctx, 0, base - rr * 0.2, rr, rr * 0.8, '#1a1410');
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, base - rr * 0.2, rr, rr * 0.8, 0, Math.PI, 0); ctx.clip();
      ctx.fillStyle = a.c1; ctx.fillRect(-rr, base - rr, rr * 2, rr * 1.0);
      for (const [x, y] of [[-0.5, -0.4], [0.3, -0.5], [-0.1, -0.2], [0.6, -0.15], [-0.7, -0.15]] as const) ball(ctx, x * rr, base - rr * 0.2 + y * rr, rr * 0.16, '#1a1410', 0);
      stroke(ctx, [[0, base - rr], [0, base]], '#1a1410', 1);
      ctx.restore();
      ball(ctx, rr * 0.9, base - rr * 0.1, rr * 0.4, '#1a1410', 0);
      legs6(base, r * 0.6, '#1a1410');
      return;
    }
    case 'dragon': {
      const cy = -L * 0.65 - Math.sin(t * 2) * 2;
      for (const [dx, dy] of [[-0.2, -0.2], [0.3, -0.15]] as const) for (const s of [0, 1]) oval(ctx, r * dx - s * r * 0.3, cy + dy * r - r * 0.3, r * 0.9, r * 0.18, 'rgba(200,230,255,0.7)', -0.1 + s * 0.2 + Math.sin(t * 30) * 0.05, 'rgba(0,0,0,0.2)');
      taper(ctx, [-r * 1.8, cy], [r * 0.6, cy], r * 0.12, r * 0.28, a.c1);
      for (const x of [-1.2, -0.8, -0.4]) stroke(ctx, [[x * r, cy - r * 0.1], [x * r, cy + r * 0.1]], a.c2, 1.2);
      ball(ctx, r * 0.75, cy, r * 0.32, a.c2, 0.1);
      return;
    }
    case 'mantis': {
      stroke(ctx, [[-r * 0.8, base - r * 0.6], [r * 0.1, base - r * 0.7], [r * 0.5, base - r * 1.7]], a.c1, r * 0.3);
      oval(ctx, -r * 0.5, base - r * 0.6, r * 0.9, r * 0.3, a.c1, 0.1);
      ball(ctx, r * 0.65, base - r * 1.85, r * 0.26, a.c1, 0.1);
      eye(a, r * 0.75, base - r * 1.9, 1.1);
      stroke(ctx, [[r * 0.4, base - r * 1.4], [r * 1.0, base - r * 1.5], [r * 0.8, base - r * 0.9]], shade(a.c1, 0.8), r * 0.15);
      for (const x of [-0.8, -0.3, 0.1]) stroke(ctx, [[x * r, base - r * 0.5], [x * r - r * 0.3, base]], a.c1, 1);
      return;
    }
    case 'scorpion': {
      for (let i = 0; i < 5; i++) { const p = i / 4; ball(ctx, -r * 0.6 - p * r * 0.5, base - r * 0.4 - Math.sin(p * 3) * r * 0.9 - p * r * 0.9, r * 0.2 * (1 - p * 0.3), a.c1, 0); }
      ball(ctx, -r * 1.0, base - r * 2.0, r * 0.22, a.c2, 0);
      poly(ctx, [[-r * 1.0, base - r * 2.2], [-r * 0.85, base - r * 1.8], [-r * 1.15, base - r * 1.95]], a.c2);
      oval(ctx, 0, base - r * 0.35, r * 0.8, r * 0.35, a.c1);
      for (const dy of [-0.15, 0.15]) { stroke(ctx, [[r * 0.6, base - r * 0.4], [r * 1.2, base - r * 0.6 + dy * r]], a.c1, r * 0.18); ball(ctx, r * 1.35, base - r * 0.6 + dy * r * 2, r * 0.28, a.c2, 0); }
      legs6(base - r * 0.3, r * 0.7, shade(a.c1, 0.8), 4);
      return;
    }
    case 'spider': {
      for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
        const sw = crawl ? Math.sin(t * 12 + i) * 1.5 : 0;
        stroke(ctx, [[s * r * 0.2, base - r * 0.7], [s * r * (0.8 + i * 0.25) + sw, base - r * 1.3], [s * r * (1.3 + i * 0.3) + sw, 0]], '#2a2018', Math.max(0.8, L * 0.04));
      }
      oval(ctx, -r * 0.5, base - r * 0.7, r * 0.7, r * 0.6, a.c1);
      oval(ctx, -r * 0.5, base - r * 0.7, r * 0.3, r * 0.2, a.c2);
      ball(ctx, r * 0.4, base - r * 0.7, r * 0.34, shade(a.c1, 0.85), 0);
      for (const dx of [0.5, 0.65]) ball(ctx, r * dx, base - r * 0.9, 0.9, '#fff', 0);
      return;
    }
    case 'ant': {
      legs6(base - r * 0.2, r * 0.8, '#2a2018');
      ball(ctx, -r * 0.9, base - r * 0.4 + wob * 0.4, r * 0.5, a.c1, 0.1);
      ball(ctx, -r * 0.1, base - r * 0.35, r * 0.26, a.c1, 0.1);
      ball(ctx, r * 0.5, base - r * 0.4, r * 0.34, a.c1, 0.1);
      stroke(ctx, [[r * 0.7, base - r * 0.6], [r * 1.1, base - r * 1.0]], '#2a2018', 0.9);
      eye(a, r * 0.62, base - r * 0.45, 0.9);
      return;
    }
    case 'stick': {
      const g = a.c1;
      stroke(ctx, [[-r * 1.5, base - r * 0.3], [r * 1.0, base - r * 0.9]], g, Math.max(1.5, L * 0.05));
      for (const x of [-0.8, -0.2, 0.4]) { stroke(ctx, [[x * r, base - r * 0.5 - x * 0.2 * r], [x * r - r * 0.4, base - r * 1.4], [x * r - r * 0.3, 0]], g, 1); }
      ball(ctx, r * 1.1, base - r * 0.95, r * 0.18, g, 0);
      return;
    }
    case 'cater': {
      for (let i = 0; i < 6; i++) ball(ctx, -r * 1.2 + i * r * 0.5, base - r * 0.35 - Math.max(0, Math.sin(t * 5 - i)) * (crawl ? 3 : 1), r * 0.32, i % 2 ? a.c1 : a.c2, 0.1);
      eye(a, r * 1.55, base - r * 0.4, 0.9);
      return;
    }
    case 'hopper': {
      oval(ctx, 0, base - r * 0.55, r * 1.0, r * 0.35, a.c1);
      taper(ctx, [-r * 0.3, base - r * 0.7], [-r * 1.2, base - r * 1.1], r * 0.35, r * 0.12, a.c1);
      stroke(ctx, [[-r * 1.2, base - r * 1.1], [-r * 1.5, 0]], a.c1, 1.2);
      ball(ctx, r * 0.95, base - r * 0.6, r * 0.3, a.c1, 0.1);
      stroke(ctx, [[r * 1.1, base - r * 0.85], [r * 2.0, base - r * 1.5]], '#3a2a1a', 0.8);
      eye(a, r * 1.05, base - r * 0.65, 1);
      for (const x of [0, 0.5]) stroke(ctx, [[x * r, base - r * 0.35], [x * r + 2, 0]], shade(a.c1, 0.8), 1);
      return;
    }
    default: {
      // beetle
      const hornB = has('rhino', 'hercules', 'stag', 'goliath');
      legs6(base - r * 0.3, r * 0.8, '#1a1410');
      oval(ctx, -r * 0.1, base - r * 0.55, r * 1.0, r * 0.65, a.c1, 0, 'rgba(0,0,0,0.3)');
      stroke(ctx, [[-r * 0.1, base - r * 1.2], [-r * 0.1, base - r * 0.1]], 'rgba(0,0,0,0.35)', 1);
      oval(ctx, -r * 0.4, base - r * 0.85, r * 0.45, r * 0.18, 'rgba(255,255,255,0.35)', -0.2);
      ball(ctx, r * 1.0, base - r * 0.45, r * 0.3, shade(a.c1, 0.7), 0);
      if (hornB) stroke(ctx, [[r * 1.1, base - r * 0.65], [r * 1.6, base - r * 1.3], [r * 1.4, base - r * 1.7]], a.c2, r * 0.15);
      else stroke(ctx, [[r * 1.2, base - r * 0.55], [r * 1.7, base - r * 0.95]], '#1a1410', 0.9);
      eye(a, r * 1.08, base - r * 0.52, 0.9, '#fff');
    }
  }
}
