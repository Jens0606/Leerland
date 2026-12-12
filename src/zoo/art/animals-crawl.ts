// Reptiles, snakes, crocodiles and frogs.
import { type A, eye, groundShadow, zzz } from './animal-kit';
import { ball, blob, curve, mix, oval, poly, shade, stroke, taper } from './kit';

/** Lizards: chameleon, iguana, komodo dragon, gecko, bearded dragon ... */
export function reptile(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const cham = has('chameleon');
  const w = L * (has('komodo') ? 0.42 : 0.46);
  const gecko = has('gecko');
  const devil = has('thorny');
  const beard = has('bearded');
  const h = L * (cham ? 0.24 : gecko ? 0.22 : beard || devil ? 0.2 : 0.17);
  const legH = L * (has('komodo') ? 0.14 : 0.09);
  const ph = a.t * 7;
  const cy = -legH - h * 0.6 + (a.sleep ? legH * 0.8 : 0);
  groundShadow(a, w * 1.4, -w * 0.4);
  const wave = a.walk ? Math.sin(ph) * 2 : Math.sin(a.t * 1.2) * 0.6;
  // tail
  if (cham) {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= 12; i++) { const an = 2.6 + i * 0.5; const r = w * 0.7 * (1 - i / 14); pts.push([-w * 0.9 + Math.cos(an) * r - w * 0.6 + i * 0.2, cy + h * 0.2 + Math.sin(an) * r - w * 0.5]); }
    curve(ctx, [[-w * 0.8, cy], ...pts.slice(0, 11)], a.c1, Math.max(1.6, h * 0.35));
  } else {
    curve(ctx, [[-w * 0.7, cy], [-w * 1.2, cy + h * 0.2 + wave], [-w * 1.7, cy + h * 0.5 - wave], [-w * 2.1, cy + h * 0.2 + wave]], a.c1, h * (gecko ? 1.0 : 0.75));
    curve(ctx, [[-w * 1.7, cy + h * 0.5 - wave], [-w * 2.1, cy + h * 0.2 + wave], [-w * 2.4, cy + h * 0.4]], a.c1, h * 0.35);
  }
  // legs
  const leg = (x: number, p: number, far: boolean) => {
    const s = a.walk ? Math.sin(ph + p) * w * 0.28 : 0;
    const lift = a.walk ? Math.max(0, Math.cos(ph + p)) * 2 : 0;
    const col = far ? shade(a.c1, 0.72) : a.c1;
    if (a.sleep) { oval(ctx, x, -1.5, w * 0.2, 2, col); return; }
    const ky = cy + h * 0.5 + legH * 0.3;
    stroke(ctx, [[x, cy + h * 0.3], [x + s * 0.5 + (far ? -1 : 1) * w * 0.15, ky], [x + s, -lift - 0.5]], col, Math.max(1.4, h * 0.3));
    stroke(ctx, [[x + s - 1, -lift - 0.5], [x + s + w * 0.25, -lift - 0.5]], col, Math.max(1.1, h * 0.2));
  };
  leg(w * 0.55, 0, true); leg(-w * 0.45, Math.PI, true);
  // body
  blob(ctx, [[-w * 0.95, cy], [-w * 0.5, cy - h * 0.55 - wave * 0.2], [w * 0.3, cy - h * 0.6], [w * 0.8, cy - h * 0.35], [w * 0.8, cy + h * 0.3], [w * 0.2, cy + h * 0.55], [-w * 0.6, cy + h * 0.45]], a.c1, 'rgba(0,0,0,0.2)');
  oval(ctx, 0, cy + h * 0.3, w * 0.65, h * 0.2, a.light, 0);
  if (cham) { oval(ctx, -w * 0.1, cy - h * 0.05, w * 0.5, h * 0.35, a.c2, 0.0); for (const x of [-0.3, 0.1, 0.4]) ball(ctx, w * x, cy - h * 0.05, h * 0.12, a.light, 0); }
  else if (has('iguana', 'dragon') && !beard) for (let i = 0; i < 9; i++) poly(ctx, [[-w * 0.8 + i * w * 0.2, cy - h * 0.5], [-w * 0.75 + i * w * 0.2, cy - h * (has('iguana') ? 1.35 : 1.0)], [-w * 0.65 + i * w * 0.2, cy - h * 0.5]], a.c2);
  else if (beard) { for (let i = 0; i < 10; i++) poly(ctx, [[-w * 0.85 + i * w * 0.18, cy - h * 0.5], [-w * 0.8 + i * w * 0.18, cy - h * 0.8], [-w * 0.7 + i * w * 0.18, cy - h * 0.5]], a.c2); for (let i = 0; i < 5; i++) ball(ctx, -w * 0.6 + i * w * 0.3, cy - h * 0.1, h * 0.14, shade(a.c1, 0.75), 0); }
  else if (devil) { for (let i = 0; i < 9; i++) poly(ctx, [[-w * 0.85 + i * w * 0.2, cy - h * 0.5], [-w * 0.8 + i * w * 0.2, cy - h * 1.15], [-w * 0.7 + i * w * 0.2, cy - h * 0.5]], a.c2); for (let i = 0; i < 4; i++) poly(ctx, [[-w * 0.5 + i * w * 0.3, cy + h * 0.1], [-w * 0.45 + i * w * 0.3, cy + h * 0.6], [-w * 0.3 + i * w * 0.3, cy + h * 0.15]], a.c2); }
  else if (has('gila')) for (let i = 0; i < 12; i++) ball(ctx, -w * 0.7 + (i % 6) * w * 0.27, cy - h * 0.2 + Math.floor(i / 6) * h * 0.4, h * 0.14, a.c2, 0);
  else if (gecko) for (let i = 0; i < 8; i++) ball(ctx, -w * 0.6 + (i % 4) * w * 0.35, cy - h * 0.2 + Math.floor(i / 4) * h * 0.45, h * 0.13, a.c2, 0);
  else for (let i = 0; i < 5; i++) stroke(ctx, [[-w * 0.6 + i * w * 0.28, cy - h * 0.5], [-w * 0.55 + i * w * 0.28, cy]], a.c2, Math.max(1, h * 0.18));
  leg(w * 0.4, Math.PI, false); leg(-w * 0.6, 0, false);
  // head
  const dip = a.eat ? Math.max(0, Math.sin(a.t * 2.5)) : 0;
  const hx = w * 1.05;
  const hy = cy - h * (cham ? 0.2 : 0.1) + dip * h * 0.9 + (a.sleep ? h * 0.3 : 0);
  if (cham) {
    blob(ctx, [[hx - w * 0.3, hy - h * 0.3], [hx - w * 0.1, hy - h * 1.0], [hx + w * 0.2, hy - h * 0.5], [hx + w * 0.45, hy], [hx + w * 0.2, hy + h * 0.35], [hx - w * 0.25, hy + h * 0.3]], a.c1, 'rgba(0,0,0,0.25)');
    ball(ctx, hx + w * 0.05, hy - h * 0.15, h * 0.28, a.c2, 0.1);
    ball(ctx, hx + w * 0.07, hy - h * 0.15, h * 0.12, '#111', 0);
  } else {
    blob(ctx, [[hx - w * 0.3, hy - h * 0.4], [hx + w * 0.2, hy - h * 0.45], [hx + w * 0.75, hy - h * 0.15], [hx + w * 0.75, hy + h * 0.2], [hx + w * 0.1, hy + h * 0.4], [hx - w * 0.3, hy + h * 0.3]], a.c1, 'rgba(0,0,0,0.2)');
    if (has('iguana', 'dragon')) { poly(ctx, [[hx - w * 0.2, hy + h * 0.3], [hx + w * 0.1, hy + h * 1.0], [hx + w * 0.2, hy + h * 0.35]], a.c2); }
    if (has('frill')) {
      // a big fan of skin round the neck, ribbed
      const fx = hx - w * 0.15;
      const fan: Array<[number, number]> = [[fx, hy + h * 0.2]];
      for (let i = 0; i <= 8; i++) { const an = -Math.PI * 0.05 - i * (Math.PI * 1.25 / 8) + Math.PI * 0.1; const rad = w * (0.95 + (i % 2) * 0.12); fan.push([fx + Math.cos(an) * rad * 0.8 - w * 0.1, hy - h * 0.1 + Math.sin(an) * rad * 1.05]); }
      poly(ctx, fan, a.c2, 'rgba(0,0,0,0.25)');
      for (let i = 1; i < fan.length; i += 2) stroke(ctx, [[fx, hy], fan[i]], shade(a.c2, 0.7), 0.9);
      oval(ctx, fx, hy, w * 0.25, h * 0.45, a.c1, 0);
    }
    if (beard) {
      // wide head with a spiky beard under the chin
      oval(ctx, hx - w * 0.1, hy + h * 0.05, w * 0.4, h * 0.6, a.c1, 0);
      for (let i = 0; i < 5; i++) poly(ctx, [[hx - w * 0.3 + i * w * 0.17, hy + h * 0.3], [hx - w * 0.28 + i * w * 0.17, hy + h * 0.95], [hx - w * 0.18 + i * w * 0.17, hy + h * 0.32]], shade(a.c1, 0.65));
      for (let i = 0; i < 4; i++) poly(ctx, [[hx - w * 0.35, hy - h * 0.3 + i * h * 0.15], [hx - w * 0.6, hy - h * 0.2 + i * h * 0.18], [hx - w * 0.3, hy - h * 0.15 + i * h * 0.15]], a.c2);
    }
    if (has('iguana')) {
      // a big round jowl scale and a loose dewlap
      ball(ctx, hx - w * 0.1, hy + h * 0.05, h * 0.3, shade(a.c1, 1.1), 0.1);
      blob(ctx, [[hx - w * 0.25, hy + h * 0.3], [hx + w * 0.3, hy + h * 0.45], [hx + w * 0.1, hy + h * 1.5], [hx - w * 0.3, hy + h * 1.1]], mix(a.c1, a.c2, 0.4), 'rgba(0,0,0,0.2)');
    }
    if (devil) {
      poly(ctx, [[hx - w * 0.1, hy - h * 0.35], [hx - w * 0.2, hy - h * 1.2], [hx + w * 0.15, hy - h * 0.4]], a.c2);
      poly(ctx, [[hx + w * 0.15, hy - h * 0.4], [hx + w * 0.35, hy - h * 1.0], [hx + w * 0.4, hy - h * 0.3]], a.c2);
    }
    eye(a, hx + w * 0.25, hy - h * 0.2, Math.max(1, h * (gecko ? 0.28 : 0.17)), '#111', '#e8c040');
    if (gecko) for (const fx of [w * 0.4, w * 0.85]) ball(ctx, fx, -0.8, h * 0.18, shade(a.c1, 0.7), 0);
    if (has('komodo', 'monitor', 'gecko', 'lizard') && !a.sleep) { const f = Math.sin(a.t * 6) > 0.3 ? 1 : 0; if (f) { stroke(ctx, [[hx + w * 0.75, hy + h * 0.05], [hx + w * 1.05, hy + h * 0.05]], '#d83a50', 1); poly(ctx, [[hx + w * 1.05, hy + h * 0.05], [hx + w * 1.2, hy - h * 0.05], [hx + w * 1.2, hy + h * 0.15]], '#d83a50'); } }
    stroke(ctx, [[hx + w * 0.7, hy + h * 0.15], [hx + w * 0.2, hy + h * 0.2]], 'rgba(0,0,0,0.4)', 0.8);
  }
  if (a.sleep) zzz(a, hx + w * 0.3, cy - h * 1.2, 2.2);
}

/** Pythons, anacondas, vipers and rattlesnakes rest in a coil with the head raised on top. */
function coiledSnake(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const rattle = has('rattle', 'diamondback');
  const fat = has('python', 'anaconda');
  const wid = L * (fat ? 0.27 : 0.23);
  const w = L * (fat ? 0.5 : 0.42);
  const sleep = a.sleep;
  groundShadow(a, w * 1.1, 0, 0.2);
  const rings = fat ? 3 : 2;
  const base = a.c1;
  for (let k = 0; k < rings; k++) {
    const cy = -wid * 0.75 - k * wid * 0.78;
    const rx = w * (1 - k * 0.14);
    const ry = rx * 0.3;
    ctx.beginPath();
    ctx.ellipse(0, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = shade(base, 0.8);
    ctx.lineWidth = wid * 1.12;
    ctx.stroke();
    ctx.strokeStyle = k % 2 ? mix(base, a.c2, 0.2) : base;
    ctx.lineWidth = wid * 0.95;
    ctx.stroke();
    // pattern on the front of the loop
    const n = fat ? 8 : 7;
    for (let i = 0; i <= n; i++) {
      const an = (i / n) * Math.PI;
      const x = Math.cos(an) * rx;
      const y = cy + Math.sin(an) * ry;
      if (rattle) {
        poly(ctx, [[x, y - wid * 0.3], [x + wid * 0.25, y], [x, y + wid * 0.3], [x - wid * 0.25, y]], a.c2);
      } else ball(ctx, x, y - wid * 0.05, wid * 0.24, a.c2, 0);
    }
    // sheen along the top of the loop
    ctx.beginPath();
    ctx.ellipse(0, cy - wid * 0.22, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = wid * 0.2;
    ctx.stroke();
  }
  const topY = -wid * 0.75 - (rings - 1) * wid * 0.78;
  const sway = Math.sin(a.t * 1.4) * 1.2;
  // the neck rises from the front of the top loop
  const dip = a.eat ? Math.max(0, Math.sin(a.t * 1.6)) : 0;
  const up = sleep ? L * 0.0 : L * (rattle ? 0.5 : 0.42) * (1 - dip * 0.6);
  const p0: [number, number] = [w * 0.55, topY + wid * 0.15];
  const hx = w * (sleep ? 0.8 : 0.95) + sway;
  const hy = sleep ? topY - wid * 0.2 : topY - up;
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    const x = p0[0] + (hx - p0[0]) * u + Math.sin(u * Math.PI) * w * 0.35;
    const y = p0[1] + (hy - p0[1]) * u;
    pts.push([x, y]);
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const wd = wid * (0.95 - (i / 8) * 0.25);
    stroke(ctx, [pts[i], pts[i + 1]], shade(base, 0.8), wd * 1.1);
    stroke(ctx, [pts[i], pts[i + 1]], i % 2 ? mix(base, a.c2, 0.15) : base, wd);
  }
  // head
  const hp = pts[pts.length - 1];
  const hw = wid * (rattle || has('viper', 'adder') ? 0.7 : 0.62);
  blob(ctx, [[hp[0] - hw * 0.7, hp[1] - hw * 0.5], [hp[0] + hw * 0.8, hp[1] - hw * 0.7], [hp[0] + hw * 1.8, hp[1] - hw * 0.05], [hp[0] + hw * 0.9, hp[1] + hw * 0.6], [hp[0] - hw * 0.7, hp[1] + hw * 0.6]], base, 'rgba(0,0,0,0.25)');
  if (rattle) stroke(ctx, [[hp[0] - hw * 0.2, hp[1] - hw * 0.4], [hp[0] + hw * 1.2, hp[1] + hw * 0.1]], shade(base, 0.5), Math.max(0.8, hw * 0.2));
  eye(a, hp[0] + hw * 0.7, hp[1] - hw * 0.15, Math.max(1, hw * 0.24), '#111', '#e8c040');
  if (!sleep && Math.sin(a.t * 4) > 0.1) {
    const tx = hp[0] + hw * 1.8;
    stroke(ctx, [[tx, hp[1] + hw * 0.1], [tx + hw * 0.9, hp[1] + hw * 0.1]], '#d8304a', 0.9);
    stroke(ctx, [[tx + hw * 0.9, hp[1] + hw * 0.1], [tx + hw * 1.3, hp[1] - hw * 0.2]], '#d8304a', 0.9);
    stroke(ctx, [[tx + hw * 0.9, hp[1] + hw * 0.1], [tx + hw * 1.3, hp[1] + hw * 0.4]], '#d8304a', 0.9);
  }
  if (rattle) {
    // the tail comes up on the other side with a rattle that shakes
    const tx = -w * 0.85;
    const ty = -wid * 0.9;
    stroke(ctx, [[tx, ty], [tx - wid * 0.2, ty - wid * 0.9]], base, wid * 0.4);
    for (let i = 0; i < 4; i++) oval(ctx, tx - wid * 0.2 - i * 0.6 + Math.sin(a.t * 45 + i) * 0.5, ty - wid * (1.0 + i * 0.5), wid * 0.26, wid * 0.3, i % 2 ? '#e8dcc0' : '#d4c8a8', 0);
  }
  if (sleep) zzz(a, hp[0] + hw, hp[1] - hw * 2, 2);
}

export function snake(a: A): void {
  if (!a.walk && a.has('python', 'anaconda', 'rattle', 'diamondback', 'adder', 'puff')) return coiledSnake(a);
  const { ctx, L } = a;
  const has = a.has;
  const cobra = has('cobra');
  const n = 22;
  const w = L * 0.36;
  const sp = a.walk ? 7 : a.sleep ? 0.4 : 1.4;
  const wid = L * (has('mamba', 'boomslang', 'grass', 'vine') ? 0.16 : has('python', 'anaconda', 'boa', 'viper', 'adder', 'rattle', 'diamondback', 'puff') ? 0.25 : 0.2);
  groundShadow(a, w * 1.5, 0, 0.16);
  const pts: Array<[number, number]> = [];
  if (a.sleep) {
    // a coil
    for (let i = 0; i < n; i++) { const an = i * 0.55; const r = w * (0.8 - i * 0.028); pts.push([Math.cos(an) * r * 1.1, -wid * 0.7 + Math.sin(an) * r * 0.32 - (i / n) * wid * 1.3]); }
    pts.reverse();
  } else {
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const x = -w * 1.6 + u * w * 2.7;
      const lift = cobra && !a.walk && u > 0.72 ? Math.pow((u - 0.72) / 0.28, 1.4) * L * 0.55 : 0;
      const y = -wid * 0.6 + Math.sin(u * 9 - a.t * sp) * wid * 0.9 * (a.walk ? 1.2 : 0.7) * (1 - u * 0.2) - lift;
      pts.push([x - (lift ? lift * 0.15 : 0), y]);
    }
    if (a.eat) { const d = Math.max(0, Math.sin(a.t * 1.6)); pts[n - 1][1] += d * wid * 2; }
  }
  // body segments, widest in the middle
  for (let i = 0; i < n - 1; i++) {
    const u = i / (n - 1);
    const wd = wid * (0.35 + Math.sin(Math.min(1, u * 1.15 + 0.05) * Math.PI) * 0.75) * (u > 0.88 ? 0.9 : 1);
    stroke(ctx, [pts[i], pts[i + 1]], i % 2 && !has('python', 'cobra', 'mamba', 'viper') ? mix(a.c1, a.c2, 0.45) : a.c1, wd);
  }
  // belly sheen
  for (let i = 1; i < n - 2; i++) stroke(ctx, [[pts[i][0], pts[i][1] - wid * 0.22], [pts[i + 1][0], pts[i + 1][1] - wid * 0.22]], 'rgba(255,255,255,0.22)', wid * 0.3);
  // pattern
  if (has('adder', 'diamondback')) for (let i = 2; i < n - 3; i++) { const sg = i % 2 ? -1 : 1; ball(ctx, pts[i][0], pts[i][1] - sg * wid * 0.12, wid * 0.2, a.c2, 0); }
  if (has('grass-snake')) { ball(ctx, pts[n - 3][0], pts[n - 3][1], wid * 0.4, '#f0d848', 0); }
  if (has('python', 'viper', 'rattle', 'boa', 'anaconda')) for (let i = 2; i < n - 3; i += 2) ball(ctx, pts[i][0], pts[i][1] - 0.5, wid * 0.26, a.c2, 0);
  else if (has('coral', 'king')) for (let i = 1; i < n - 3; i += 3) stroke(ctx, [[pts[i][0], pts[i][1] - wid * 0.5], [pts[i][0], pts[i][1] + wid * 0.5]], a.c2, wid * 0.3);
  else for (let i = 1; i < n - 3; i += 3) ball(ctx, pts[i][0], pts[i][1] - wid * 0.2, wid * 0.22, a.c2, 0);
  // rattle
  if (has('rattle')) for (let i = 0; i < 3; i++) oval(ctx, pts[0][0] - 2 - i * 2.2, pts[0][1] + Math.sin(a.t * 40) * 0.4, 1.6, 1.4, '#e8dcc0');
  // head
  const hw = wid * (has('python', 'anaconda', 'boa', 'viper', 'adder', 'rattle', 'diamondback') ? 0.62 : 0.8);
  const hp = pts[n - 1];
  const hd = hp[0] - pts[n - 2][0];
  void hd;
  if (cobra && !a.sleep && !a.walk) {
    blob(ctx, [[hp[0] - hw * 0.6, hp[1] + hw * 2.8], [hp[0] - hw * 1.8, hp[1] + hw * 1.2], [hp[0] - hw * 1.4, hp[1] - hw * 0.6], [hp[0], hp[1] - hw * 0.3], [hp[0] + hw * 0.8, hp[1] + hw * 1.2]], a.c1, 'rgba(0,0,0,0.25)');
    oval(ctx, hp[0] - hw * 0.8, hp[1] + hw * 1.0, hw * 0.3, hw * 0.6, a.c2, 0.1);
  }
  blob(ctx, [[hp[0] - hw * 0.5, hp[1] - hw * 0.7], [hp[0] + hw * 1.2, hp[1] - hw * 0.6], [hp[0] + hw * 1.6, hp[1] + hw * 0.1], [hp[0] + hw * 0.6, hp[1] + hw * 0.7], [hp[0] - hw * 0.5, hp[1] + hw * 0.5]], a.c1, 'rgba(0,0,0,0.25)');
  eye(a, hp[0] + hw * 0.7, hp[1] - hw * 0.2, Math.max(1, hw * 0.22), '#111', '#e8c040');
  if (!a.sleep && Math.sin(a.t * 5) > 0.2) {
    stroke(ctx, [[hp[0] + hw * 1.6, hp[1] + hw * 0.2], [hp[0] + hw * 2.6, hp[1] + hw * 0.2]], '#d8304a', 0.9);
    stroke(ctx, [[hp[0] + hw * 2.6, hp[1] + hw * 0.2], [hp[0] + hw * 3.0, hp[1] - hw * 0.1]], '#d8304a', 0.9);
    stroke(ctx, [[hp[0] + hw * 2.6, hp[1] + hw * 0.2], [hp[0] + hw * 3.0, hp[1] + hw * 0.5]], '#d8304a', 0.9);
  }
  if (a.sleep) zzz(a, hp[0] + hw, hp[1] - hw * 2, 2);
}

export function croc(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const w = L * 0.4;
  const h = L * 0.14;
  const gharial = has('gharial');
  const ph = a.t * 5;
  const open = a.eat ? 0.5 + 0.5 * Math.sin(a.t * 3) : a.sleep ? 0 : Math.max(0, Math.sin(a.t * 0.7 + a.seed * 9) - 0.85) * 4;
  groundShadow(a, w * 1.6, -w * 0.2);
  const legH = a.sleep ? L * 0.02 : L * 0.07;
  const cy = -legH - h * 0.55;
  const sway = a.walk ? Math.sin(ph) * 2 : Math.sin(a.t) * 0.6;
  // tail
  blob(ctx, [[-w * 0.6, cy - h * 0.5], [-w * 1.4, cy - h * 0.2 + sway], [-w * 2.2, cy + h * 0.3 - sway], [-w * 2.3, cy + h * 0.45 - sway], [-w * 1.4, cy + h * 0.5], [-w * 0.6, cy + h * 0.5]], a.c1, 'rgba(0,0,0,0.2)');
  const leg = (x: number, p: number, far: boolean) => {
    const s = a.walk ? Math.sin(ph + p) * w * 0.25 : 0;
    const col = far ? shade(a.c1, 0.7) : shade(a.c1, 0.92);
    stroke(ctx, [[x, cy + h * 0.3], [x + s * 0.5 + w * 0.12, cy + h * 0.6 + legH * 0.3], [x + s, -0.5]], col, Math.max(2, h * 0.45));
    oval(ctx, x + s + w * 0.1, -1, w * 0.18, 1.6, col);
  };
  leg(w * 0.6, 0, true); leg(-w * 0.5, Math.PI, true);
  blob(ctx, [[-w * 0.9, cy - h * 0.1], [-w * 0.5, cy - h * 0.7], [w * 0.5, cy - h * 0.7], [w * 0.9, cy - h * 0.3], [w * 0.8, cy + h * 0.5], [-w * 0.2, cy + h * 0.7], [-w * 0.8, cy + h * 0.4]], a.c1, 'rgba(0,0,0,0.2)');
  oval(ctx, 0, cy + h * 0.45, w * 0.8, h * 0.2, a.belly, 0);
  // scutes
  for (let i = 0; i < 12; i++) poly(ctx, [[-w * 2.0 + i * w * 0.22 - 1.4, cy - h * 0.5], [-w * 2.0 + i * w * 0.22, cy - h * 0.85], [-w * 2.0 + i * w * 0.22 + 1.4, cy - h * 0.5]], a.c2);
  leg(w * 0.45, Math.PI, false); leg(-w * 0.65, 0, false);
  // head with long jaws
  const hx = w * 0.85;
  const hy = cy - h * 0.1 + (a.sleep ? h * 0.2 : 0);
  const jl = w * (gharial ? 1.9 : has('alligator', 'caiman') ? 1.15 : 1.05);
  const jw = h * (gharial ? 0.18 : has('alligator', 'caiman') ? 0.5 : 0.4);
  const o = open * h * 0.9;
  // lower jaw
  blob(ctx, [[hx, hy + h * 0.1], [hx + jl, hy + h * 0.08 + o], [hx + jl, hy + jw * 0.5 + o], [hx, hy + h * 0.5 + o * 0.4]], shade(a.c1, 0.82), 'rgba(0,0,0,0.25)');
  if (open > 0.15) { poly(ctx, [[hx + 2, hy + h * 0.15], [hx + jl, hy + h * 0.1 + o * 0.1], [hx + jl, hy + h * 0.1 + o], [hx + 2, hy + h * 0.4 + o * 0.4]], '#c8505a'); for (let i = 0; i < 6; i++) poly(ctx, [[hx + jl * (0.3 + i * 0.12), hy + h * 0.12 + o], [hx + jl * (0.3 + i * 0.12) + 1.5, hy + h * 0.12 + o], [hx + jl * (0.3 + i * 0.12) + 0.7, hy + h * 0.12 + o - 2.5]], '#fff'); }
  // upper jaw and skull
  blob(ctx, [[hx - w * 0.3, hy - h * 0.55], [hx + w * 0.2, hy - h * 0.7], [hx + jl * 0.5, hy - h * 0.45], [hx + jl, hy - jw * 0.35], [hx + jl, hy + h * 0.05], [hx, hy + h * 0.15], [hx - w * 0.3, hy + h * 0.1]], a.c1, 'rgba(0,0,0,0.25)');
  for (let i = 0; i < 6; i++) poly(ctx, [[hx + jl * (0.3 + i * 0.12), hy + h * 0.08], [hx + jl * (0.3 + i * 0.12) + 1.5, hy + h * 0.08], [hx + jl * (0.3 + i * 0.12) + 0.7, hy + h * 0.08 + 2.2]], '#f8f4e8');
  ball(ctx, hx + jl, hy - jw * 0.2, Math.max(1.2, h * 0.14), '#2a2a1a', 0);
  if (gharial) ball(ctx, hx + jl, hy - jw * 0.5, h * 0.28, shade(a.c1, 0.85), 0);
  // eye bump on top
  ball(ctx, hx + w * 0.15, hy - h * 0.65, h * 0.28, a.c1, 0.1);
  eye(a, hx + w * 0.18, hy - h * 0.68, Math.max(1, h * 0.14), '#111', '#e8c040');
  if (a.sleep) zzz(a, hx + w * 0.3, hy - h * 1.2, 2.5);
}

export function frog(a: A): void {
  const { ctx, L } = a;
  const has = a.has;
  const r = L * 0.4;
  const salam = has('salamander', 'axolotl', 'newt');
  const ph = (a.t * 2.2) % 1;
  const hop = a.walk ? Math.sin(ph * Math.PI) : 0;
  const jump = hop * L * 0.35;
  groundShadow(a, r * 1.3, 0, 0.2 - hop * 0.08);
  ctx.save();
  ctx.translate(0, -jump);
  ctx.rotate(a.walk ? -0.35 * Math.sin(ph * Math.PI * 2 - 0.5) : 0);
  const breath = Math.sin(a.t * 3) * 0.06;
  if (salam) {
    const w = r * 1.2;
    curve(ctx, [[-w, -r * 0.35], [-w * 1.8, -r * 0.2 + Math.sin(a.t * 2) * 1.5], [-w * 2.6, -r * 0.3]], a.c1, r * 0.5);
    for (const [x, d] of [[-0.5, 0], [0.55, 1]] as const) stroke(ctx, [[x * w, -r * 0.4], [x * w + 3 * (d ? 1 : -1), -r * 0.1], [x * w + 4 * (d ? 1 : -1), 0]], shade(a.c1, 0.85), r * 0.28);
    blob(ctx, [[-w * 1.0, -r * 0.4], [-w * 0.3, -r * 0.8], [w * 0.5, -r * 0.7], [w * 0.95, -r * 0.5], [w * 1.0, -r * 0.2], [w * 0.2, 0], [-w * 0.8, -r * 0.05]], a.c1, 'rgba(0,0,0,0.2)');
    if (has('axolotl')) for (const s of [-1, 0, 1]) { stroke(ctx, [[w * 0.55, -r * 0.7], [w * 0.4 + s * 3, -r * 1.6 - Math.abs(s)]], a.c2, 1.6); stroke(ctx, [[w * 0.55, -r * 0.5], [w * 0.3 + s * 3 - 3, -r * 1.2]], a.c2, 1.4); }
    else for (let i = 0; i < 5; i++) ball(ctx, -w * 0.7 + i * w * 0.4, -r * 0.55, r * 0.12, a.c2, 0);
    eye(a, w * 0.7, -r * 0.5, Math.max(1, r * 0.12));
    stroke(ctx, [[w * 1.0, -r * 0.2], [w * 0.5, -r * 0.18]], 'rgba(0,0,0,0.4)', 0.7);
    ctx.restore();
    return;
  }
  // far back leg
  const back = (col: string, dx: number) => {
    const ext = a.walk ? hop : 0;
    const hip: [number, number] = [-r * 0.45 + dx, -r * 0.5];
    const knee: [number, number] = [-r * 1.05 + dx + ext * r * 0.5, -r * (0.95 - ext * 0.4)];
    const foot: [number, number] = [-r * 0.2 + dx - ext * r * 1.3, -r * (0.05 - ext * 0.1)];
    taper(ctx, hip, knee, r * 0.6, r * 0.35, col);
    taper(ctx, knee, foot, r * 0.35, r * 0.22, col);
    stroke(ctx, [foot, [foot[0] + r * 0.6, foot[1]]], col, r * 0.2);
  };
  back(shade(a.c1, 0.78), r * 0.1);
  // body
  const poison = has('poison', 'dart');
  const toad = has('toad');
  blob(ctx, [[-r * 1.1, -r * 0.5], [-r * 0.7, -r * (1.25 + breath)], [r * 0.2, -r * (1.35 + breath)], [r * 0.9, -r * 1.0], [r * 1.1, -r * 0.5], [r * 0.7, -r * 0.05], [-r * 0.6, -r * 0.05]], a.c1, 'rgba(0,0,0,0.22)');
  oval(ctx, r * 0.1, -r * 0.2, r * 0.8, r * 0.22, a.light, 0);
  if (toad) for (let i = 0; i < 9; i++) ball(ctx, -r * 0.8 + (i % 5) * r * 0.4, -r * (0.9 + (i % 2) * 0.2), r * 0.1, shade(a.c1, 0.7), 0);
  else if (poison) for (let i = 0; i < 7; i++) ball(ctx, -r * 0.8 + (i % 4) * r * 0.5, -r * (0.6 + (i % 3) * 0.3), r * 0.15, a.c2, 0);
  else { stroke(ctx, [[-r * 0.6, -r * 1.1], [r * 0.5, -r * 1.2]], shade(a.c1, 0.8), r * 0.14); }
  back(a.c1, 0);
  // front leg
  stroke(ctx, [[r * 0.6, -r * 0.5], [r * 0.9, -r * 0.2], [r * 1.0, 0]], shade(a.c1, 0.9), r * 0.3);
  stroke(ctx, [[r * 0.95, 0], [r * 1.4, 0]], shade(a.c1, 0.9), r * 0.18);
  if (has('tree', 'red-eyed')) for (const dx of [0.95, 1.25, 1.5]) ball(ctx, r * dx, 0, r * 0.1, '#f08a30', 0);
  // head with bulging eyes
  const sac = Math.sin(a.t * 4) * 0.5 + 0.5;
  if (!a.sleep) oval(ctx, r * 1.05, -r * 0.35, r * 0.28, r * (0.2 + sac * 0.15), mix(a.c1, '#f4e8c0', 0.6));
  ball(ctx, r * 0.75, -r * 1.35, r * 0.42, a.c1, 0.1);
  ball(ctx, r * 0.78, -r * 1.35, r * 0.3, has('tree', 'red-eyed') ? '#e03030' : '#f2d23a', 0.1);
  if (a.blink) stroke(ctx, [[r * 0.55, -r * 1.35], [r * 1.0, -r * 1.35]], shade(a.c1, 0.6), 1.2);
  else { oval(ctx, r * 0.8, -r * 1.35, r * 0.1, r * 0.22, '#111', 0); ball(ctx, r * 0.74, -r * 1.45, 0.7, '#fff', 0); }
  stroke(ctx, [[r * 1.15, -r * 0.7], [r * 0.3, -r * 0.62 + (a.eat ? Math.max(0, Math.sin(a.t * 3)) * 2 : 0)]], 'rgba(40,20,10,0.55)', 0.9);
  if (a.eat && Math.sin(a.t * 3) > 0.6) stroke(ctx, [[r * 1.15, -r * 0.7], [r * 2.6, -r * 1.3]], '#e8707c', 1.6);
  ctx.restore();
  if (a.sleep) zzz(a, r, -r * 2.2, 2.2);
}
