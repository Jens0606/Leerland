// The soft animals of the sea: the moon jellyfish, the octopus, the seahorse and the sea star.
import { type B, type Pose } from './build';
import { SHOW, spline } from './showcase';
import { Mat, type V3 } from './model';
import { add, lerp, omega } from './vec';

type Build = (b: B, p: Pose, L: number) => void;

/** a tube along a spline with a radius profile r(t) */
function tubeR(b: B, pts: V3[], r: (t: number) => number, mat: number, k: number): void {
  for (let i = 0; i < pts.length - 1; i++) b.cap(pts[i], pts[i + 1], r(i / (pts.length - 1)), r((i + 1) / (pts.length - 1)), mat, k);
}

const jelly: Build = (b, p, L) => {
  const ph = p.t * omega(L);
  const W0 = L * 0.34;
  const pulse = Math.sin(ph * 1.2) * (p.name === 'walk' ? 0.12 : 0.05);
  const W = W0 * (1 - pulse * 0.6), H = L * 0.2 * (1 + pulse);
  const cy = L * 0.58;
  // the bell: a shallow dome with a flared rim
  b.ell([-W, cy, 0], [W, cy, 0], W * 0.98, H, Mat.Body, 3);
  b.ell([-W * 1.0, cy - H * 0.55, 0], [W * 1.0, cy - H * 0.55, 0], W * 1.0, H * 0.35, Mat.Body, 2);
  // the rim: a ring of small lappets, and a fringe of short fine tentacles
  const nL = 18;
  for (let i = 0; i < nL; i++) {
    const a = (i / nL) * Math.PI * 2;
    const x = Math.cos(a) * W * 0.96, z = Math.sin(a) * W * 0.96;
    b.ball([x, cy - H * 0.78, z], L * 0.026, Mat.Alt, 0.6);
    // a long, fine tentacle that sways in its own time; every third one is longer
    const len = L * (i % 3 === 0 ? 0.46 : 0.3);
    const pts: V3[] = [];
    for (let j = 0; j <= 4; j++) {
      const t = j / 4;
      const sw = Math.sin(ph * 0.9 + i * 1.3 + t * 3.2) * L * 0.035 * t;
      pts.push([x * (1 + t * 0.06) + sw * Math.cos(a), cy - H * 0.8 - t * len, z * (1 + t * 0.06) + sw * Math.sin(a)]);
    }
    tubeR(b, spline(pts, 2), (t) => 0.55 * (1 - t * 0.75) + 0.12, Mat.Alt, 0.15);
  }
  // the four horseshoe-shaped gonads showing through the dome
  for (let k = 0; k < 4; k++) {
    const a0 = (k / 4) * Math.PI * 2 + Math.PI / 4;
    for (let j = 0; j < 6; j++) {
      const a = a0 + (j - 2.5) * 0.34;
      const r = W * (0.33 + (j === 0 || j === 5 ? 0.04 : 0.1));
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const yy = cy + H * Math.sqrt(Math.max(0, 1 - (r / W) * (r / W)));
      b.ball([x, yy - L * 0.004, z], L * 0.034, Mat.Flesh, 0.8);
    }
  }
  // four frilly oral arms hang from the middle
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + 0.4;
    const pts: V3[] = [];
    for (let i = 0; i <= 5; i++) { const t = i / 5; pts.push([Math.cos(a) * L * (0.04 + t * 0.03) + Math.sin(ph + k + t * 3) * L * 0.03 * t, cy - H * 0.5 - t * L * 0.3, Math.sin(a) * L * (0.04 + t * 0.03) + Math.cos(ph + k * 2 + t * 3) * L * 0.03 * t]); }
    tubeR(b, spline(pts, 2), (t) => L * 0.032 * (1 - t * 0.7), Mat.Flesh, 0.5);
  }
};

const octopus: Build = (b, p, L0) => {
  const L = L0 * 1.1;
  const ph = p.t * omega(L);
  const walk = p.name === 'walk';
  const closed = p.name === 'sleep' || (p.name === 'idle' && p.t < 0);
  const cy = L * 0.3;
  // the mantle: a bulbous sac leaning back from the head
  b.ell([-L * 0.36, cy + L * 0.2, 0], [L * 0.0, cy + L * 0.06, 0], L * 0.19, L * 0.22, Mat.Body, L * 0.08);
  b.ball([L * 0.08, cy + L * 0.02, 0], L * 0.17, Mat.Body, L * 0.07);
  for (let i = 0; i < 7; i++) b.ball([-L * (0.05 + i * 0.05), cy + L * (0.3 - i * 0.012), ((i * 37) % 5 - 2) * L * 0.025], L * 0.016, Mat.Alt, 0.3);   // pale papillae
  // eyes on raised turrets with the lid ridge
  for (const z of [1, -1]) {
    b.ball([L * 0.1, cy + L * 0.1, z * L * 0.12], L * 0.065, Mat.Body, L * 0.03);
    b.eye([L * 0.14, cy + L * 0.12, z * L * 0.15], Math.max(L * 0.046, 1.1), [0.4, 0.2, z * 0.9], closed);
  }
  b.cap([L * 0.17, cy - L * 0.03, 0], [L * 0.26, cy - L * 0.07, 0], L * 0.03, L * 0.018, Mat.Body, 0.5);   // the siphon
  // eight arms, webbed at the base; each leaves the head, runs along the floor in an S and curls up at the tip
  const base: V3[][] = [];
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI * 2;
    const len = L * (0.5 + 0.12 * Math.sin(i * 2.3 + p.seed * 5));
    const pts: V3[] = [];
    for (let k = 0; k <= 7; k++) {
      const t = k / 7;
      const r = L * 0.09 + t * len;
      const sidew = Math.sin(ph * (walk ? 1 : 0.4) + i * 1.3 + t * 4.5) * L * 0.07 * t + Math.sin(i * 2.7) * L * 0.05 * t;
      const dx = Math.cos(a), dz = Math.sin(a);
      pts.push([L * 0.06 + dx * r - dz * sidew, Math.max(1.4, lerp(cy - L * 0.05, 1.4, Math.min(1, t * 2.2)) + (t > 0.62 ? Math.pow((t - 0.62) / 0.38, 1.6) * L * 0.2 : 0)), dz * r * 0.9 + dx * sidew]);
    }
    const sm = spline(pts, 2);
    base.push([sm[2], sm[4], sm[6]]);
    tubeR(b, sm, (t) => lerp(L * 0.062, L * 0.01, Math.pow(t, 0.85)) + 0.2, Mat.Body, L * 0.025);
    // suckers: a row of pale discs along the inner side
    for (let k = 3; k < sm.length - 3; k += 2) {
      const q = sm[k];
      b.ball([q[0], Math.max(0.9, q[1] - L * 0.03 * (1 - k / sm.length)), q[2]], L * 0.014 + 0.2, Mat.Alt, 0.1);
    }
  }
  for (let i = 0; i < 8; i++) { const a = base[i][0], c = base[(i + 1) % 8][0]; b.cap(a, c, L * 0.04, L * 0.04, Mat.Body, L * 0.03); }
};

const seahorse: Build = (b, p, L) => {
  const ph = p.t * omega(L);
  const closed = p.name === 'sleep' || (p.name === 'idle' && p.t < 0);
  const sw = Math.sin(ph) * L * 0.02;
  // the body: head bent forward on an S-curved neck, a plump pouch belly, a long tail curled in a spiral
  const ctl: V3[] = [[L * 0.1, L * 0.86, 0], [L * 0.04, L * 0.7, 0], [-L * 0.02, L * 0.55, 0], [-L * 0.04, L * 0.4, 0], [-L * 0.02, L * 0.24, 0], [L * 0.03 + sw, L * 0.1, 0], [L * 0.1 + sw, L * 0.07, 0], [L * 0.16 + sw, L * 0.13, 0], [L * 0.14 + sw, L * 0.2, 0], [L * 0.09 + sw, L * 0.19, 0]];
  const sp = spline(ctl, 3);
  const n = sp.length;
  const rad = (t: number): number => L * (t < 0.12 ? 0.055 + t * 0.1 : t < 0.5 ? 0.062 + 0.04 * Math.sin((t - 0.12) / 0.38 * Math.PI) : 0.062 * Math.pow(1 - (t - 0.5) / 0.5, 0.9) + 0.01);
  tubeR(b, sp, rad, Mat.Body, L * 0.03);
  // the segmented, ridged body: a bony ring at every few steps along the back
  for (let i = 2; i < n - 2; i += 2) {
    const t = i / n, c = sp[i], d: V3 = [sp[i + 1][0] - sp[i - 1][0], sp[i + 1][1] - sp[i - 1][1], 0];
    const dl = Math.hypot(d[0], d[1]) || 1;
    const nx = -d[1] / dl, ny = d[0] / dl;   // the normal in the picture's plane (pointing back)
    b.ball([c[0] - nx * rad(t) * 0.95, c[1] - ny * rad(t) * 0.95, 0], rad(t) * 0.34 + 0.2, Mat.Accent, 0.4);
    if (t < 0.55) for (const z of [1, -1]) b.ball([c[0], c[1], z * rad(t) * 0.95], rad(t) * 0.24 + 0.15, Mat.Accent, 0.3);
  }
  // the belly: a pale stripe down the front
  const bel: V3[] = sp.slice(Math.floor(n * 0.14), Math.floor(n * 0.5)).map((q, i, a) => { const t = (i + n * 0.14) / n; void a; return [q[0] + rad(t) * 0.6, q[1], 0] as V3; });
  tubeR(b, bel, () => L * 0.022, Mat.Alt, 0.3);
  // head: a horse-like head with a long tubular snout, a crown of spines and a big eye
  const H = sp[0];
  b.ball(add(H, [-L * 0.005, L * 0.01, 0]), L * 0.07, Mat.Body, L * 0.03);
  b.cap(add(H, [L * 0.04, -L * 0.006, 0]), add(H, [L * 0.2, -L * 0.035, 0]), L * 0.032, L * 0.02, Mat.Body, L * 0.015);
  b.ball(add(H, [L * 0.205, -L * 0.037, 0]), L * 0.021, Mat.Body, 0.3);
  b.ell(add(H, [-L * 0.03, L * 0.065, 0]), add(H, [-L * 0.09, L * 0.1, 0]), L * 0.012 + 0.2, L * 0.04, Mat.Accent, 0.3);   // the coronet
  b.ball(add(H, [-L * 0.01, L * 0.075, 0]), L * 0.016, Mat.Accent, 0.2);
  for (const z of [1, -1]) {
    b.ball(add(H, [L * 0.02, L * 0.02, z * L * 0.055]), L * 0.038, Mat.Alt, 0.2);
    b.eye(add(H, [L * 0.025, L * 0.022, z * L * 0.06]), Math.max(L * 0.03, 0.95), [0.4, 0.1, z * 0.9], closed);
    b.ell(add(H, [-L * 0.03, -L * 0.04, z * L * 0.07]), add(H, [-L * 0.075, -L * 0.07 + Math.sin(ph * 3) * L * 0.006, z * L * 0.09]), L * 0.02, L * 0.012, Mat.Accent, 0.2);   // the little pectoral fin
  }
  // the dorsal fin on the back, a soft fan that ripples
  const d0 = sp[Math.floor(n * 0.36)], d1 = sp[Math.floor(n * 0.5)];
  for (let i = 0; i < 4; i++) { const f = i / 3; const q: V3 = [lerp(d0[0], d1[0], f) - rad(0.4) * 0.9, lerp(d0[1], d1[1], f), 0]; b.ell(q, [q[0] - L * 0.07, q[1] + Math.sin(ph * 2 + i) * L * 0.01, 0], L * 0.005 + 0.2, L * 0.02, Mat.Accent, 0.2); }
};

const seastar: Build = (b, p, L) => {
  const ph = p.t * omega(L);
  const walk = p.name === 'walk';
  const cy = L * 0.07;
  b.ell([-L * 0.08, cy, 0], [L * 0.08, cy, 0], L * 0.1, L * 0.07, Mat.Body, L * 0.04);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3 + (walk ? Math.sin(ph + i) * 0.07 : 0);
    const ca = Math.cos(a), sa = Math.sin(a);
    const pts: V3[] = [];
    for (let k = 0; k <= 5; k++) { const t = k / 5; pts.push([ca * L * (0.05 + t * 0.4), cy + L * 0.02 * (1 - t) - t * L * 0.01 + (walk ? Math.sin(ph + i + t * 2) * L * 0.012 * t : 0), sa * L * (0.05 + t * 0.4)]); }
    tubeR(b, pts, (t) => L * 0.068 * Math.pow(1 - t, 0.7) + L * 0.008, Mat.Body, L * 0.03);
    // a ridge of pale studs down the top of every arm, and the tube feet along its sides
    for (let k = 0; k < 6; k++) { const t = k / 6; const q = pts[Math.min(5, k)]; b.ball([q[0], q[1] + L * 0.055 * (1 - t) + L * 0.008, q[2]], L * 0.02 * (1 - t * 0.5) + 0.15, Mat.Accent, 0.2); }
  }
  b.ball([L * 0.02, cy + L * 0.065, -L * 0.02], L * 0.018, Mat.Alt, 0.2);   // the madreporite
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 + 0.3; b.ball([Math.cos(a) * L * 0.07, cy + L * 0.06, Math.sin(a) * L * 0.07], L * 0.016, Mat.Accent, 0.2); }
};

Object.assign(SHOW, { 'moon-jellyfish': jelly, 'common-octopus': octopus, 'seahorse': seahorse, 'sea-star': seastar });
