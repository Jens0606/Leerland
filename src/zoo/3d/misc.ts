// The odd shapes: jellyfish, octopus, starfish, seahorse, insects, spiders and scorpions, bats and pterosaurs.
import { B, type Pose, tube } from './build';
import { Mat, type V3 } from './model';
import { omega } from './vec';

export type MiscKind = 'jelly' | 'octopus' | 'starfish' | 'seahorse' | 'insect' | 'spider' | 'bat' | 'pterosaur';
export interface MiscSpec {
  kind: MiscKind;
  size: number;
  /** insect: 'beetle' | 'butterfly' | 'bee' | 'dragonfly' | 'ant' | 'mantis' | 'stick' | 'moth' | 'millipede' | 'cicada'; spider: 'spider' | 'scorpion' */
  variant?: string;
  wings?: number;
  legs?: number;
  crest?: number;
}

export function buildMisc(b: B, s: MiscSpec, p: Pose, Lpx: number): void {
  const L = Lpx * s.size;
  const ph = p.t * omega(L);
  const closed = p.name === 'sleep' || (p.name === 'idle' && p.t < 0);
  const walk = p.name === 'walk';
  switch (s.kind) {
    case 'jelly': {
      const pulse = Math.sin(ph) * 0.1;
      const cy = L * 0.55;
      b.ell([-L * 0.3, cy, 0], [L * 0.3, cy, 0], L * 0.3 * (1 - pulse), L * 0.22 * (1 + pulse), Mat.Body, 3);
      b.ball([0, cy + L * 0.03, 0], L * 0.2, Mat.Alt, 3);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const bx = Math.cos(a) * L * 0.2, bz = Math.sin(a) * L * 0.2;
        const pts: V3[] = [];
        for (let k = 0; k <= 5; k++) pts.push([bx * (1 + k * 0.05) + Math.sin(ph + k * 0.8 + i) * L * 0.04 * k, cy - L * 0.1 - k * L * 0.1, bz * (1 + k * 0.05) + Math.cos(ph + k + i) * L * 0.03 * k]);
        tube(b, pts, L * 0.018, L * 0.006, Mat.Alt, 0.5);
      }
      for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.4; tube(b, [[Math.cos(a) * L * 0.05, cy - L * 0.1, Math.sin(a) * L * 0.05], [Math.cos(a) * L * 0.07, cy - L * 0.35 + Math.sin(ph + i) * 2, Math.sin(a) * L * 0.07], [Math.cos(a) * L * 0.1, cy - L * 0.55, Math.sin(a) * L * 0.1]], L * 0.04, L * 0.015, Mat.Alt, 0.5); }
      return;
    }
    case 'octopus': {
      const cy = L * 0.5;
      b.ell([-L * 0.28, cy + L * 0.18, 0], [L * 0.02, cy + L * 0.02, 0], L * 0.19, L * 0.22, Mat.Body, 4);
      b.ball([L * 0.1, cy, 0], L * 0.17, Mat.Body, 4);
      for (let i = 0; i < 8; i++) {
        const a = ((i + 0.5) / 8) * Math.PI * 2;
        const pts: V3[] = [];
        for (let k = 0; k <= 6; k++) {
          const t = k / 6;
          const r = L * 0.12 + t * L * 0.5;
          const wob = Math.sin(ph + k * 0.9 + i * 1.3) * L * 0.05 * t;
          pts.push([Math.cos(a) * r * 1.1 + wob + L * 0.05, Math.max(cy - t * cy * 0.75 + (walk ? 0 : 0) + Math.sin(ph + i) * 1.2 * t, 1.2), Math.sin(a) * r * 0.9 + wob]);
        }
        tube(b, pts, L * 0.065, L * 0.012, Mat.Body, 3);
      }
      for (const z of [1, -1]) b.eye([L * 0.17, cy + L * 0.06, z * L * 0.12], L * 0.055, [0.4, 0.1, z * 0.9], closed);
      return;
    }
    case 'starfish': {
      const cy = L * 0.08;
      b.ell([-L * 0.1, cy, 0], [L * 0.1, cy, 0], L * 0.12, L * 0.06, Mat.Body, 3);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.3 + (walk ? Math.sin(ph) * 0.05 : 0);
        b.cap([0, cy, 0], [Math.cos(a) * L * 0.42, cy - 0.3, Math.sin(a) * L * 0.42], L * 0.07, L * 0.018, i % 2 ? Mat.Body : Mat.Body, 2);
        b.ball([Math.cos(a) * L * 0.18, cy + L * 0.05, Math.sin(a) * L * 0.18], L * 0.018, Mat.Accent, 0.3);
      }
      return;
    }
    case 'seahorse': {
      const cy = L * 0.55;
      const sw = Math.sin(ph) * L * 0.02;
      tube(b, [[0, cy + L * 0.28, 0], [-L * 0.02, cy + L * 0.12, 0], [-L * 0.04, cy - L * 0.05, 0], [-L * 0.02 + sw, cy - L * 0.2, 0]], L * 0.11, L * 0.07, Mat.Body, 3);
      tube(b, [[-L * 0.02 + sw, cy - L * 0.2, 0], [L * 0.04 + sw, cy - L * 0.33, 0], [L * 0.1 + sw, cy - L * 0.28, 0], [L * 0.08 + sw, cy - L * 0.2, 0]], L * 0.06, L * 0.02, Mat.Body, 2);
      b.ball([L * 0.1, cy + L * 0.37, 0], L * 0.085, Mat.Body, 2);
      b.cap([L * 0.14, cy + L * 0.36, 0], [L * 0.32, cy + L * 0.33, 0], L * 0.035, L * 0.025, Mat.Body, 1);
      b.ell([-L * 0.05, cy + L * 0.08, 0], [-L * 0.1, cy - L * 0.04, 0], L * 0.01 + 0.3, L * 0.07, Mat.Accent, 1);
      for (const z of [1, -1]) b.eye([L * 0.13, cy + L * 0.4, z * L * 0.06], L * 0.03 + 0.5, [0.5, 0.1, z * 0.8], closed);
      return;
    }
    case 'insect': return insect(b, s, L, ph, walk, closed);
    case 'spider': return spider(b, s, L, ph, walk, closed);
    case 'bat': {
      const fl = p.name === 'sleep' ? 0.0 : p.name === 'walk' ? Math.sin(ph * 2) : 0.15;
      const cy = L * 0.55;
      b.ell([-L * 0.18, cy, 0], [L * 0.12, cy + L * 0.04, 0], L * 0.11, L * 0.12, Mat.Body, 3);
      b.ball([L * 0.17, cy + L * 0.08, 0], L * 0.08, Mat.Body, 2);
      for (const z of [1, -1]) {
        b.cap([L * 0.19, cy + L * 0.15, z * L * 0.04], [L * 0.17, cy + L * 0.25, z * L * 0.06], L * 0.025, L * 0.008, Mat.Body, 0.3);
        b.eye([L * 0.22, cy + L * 0.1, z * L * 0.045], L * 0.02 + 0.5, [0.5, 0.1, z * 0.8], closed);
        const wy = fl * L * 0.25;
        const span = p.name === 'sleep' ? L * 0.12 : L * 0.55;
        b.ell([L * 0.05, cy + L * 0.06, z * L * 0.08], [-L * 0.2, cy - L * 0.05 + wy, z * span], L * 0.2, L * 0.012 + 0.2, Mat.Accent, 1.5);
      }
      b.cap([L * 0.2, cy + L * 0.06, 0], [L * 0.27, cy + L * 0.04, 0], L * 0.04, L * 0.03, Mat.Alt, 0.5);
      return;
    }
    case 'pterosaur': {
      const fl = p.name === 'walk' ? Math.sin(ph * 1.2) : p.name === 'sleep' ? 0 : 0.2;
      const cy = L * 0.5;
      b.ell([-L * 0.22, cy, 0], [L * 0.1, cy + L * 0.03, 0], L * 0.09, L * 0.1, Mat.Body, 3);
      tube(b, [[L * 0.08, cy + L * 0.06, 0], [L * 0.17, cy + L * 0.2, 0], [L * 0.24, cy + L * 0.25, 0]], L * 0.045, L * 0.035, Mat.Body, 2);
      b.ball([L * 0.27, cy + L * 0.26, 0], L * 0.05, Mat.Body, 2);
      b.cap([L * 0.3, cy + L * 0.26, 0], [L * 0.55, cy + L * 0.22, 0], L * 0.025, L * 0.008, Mat.Alt, 1);
      b.cap([L * 0.25, cy + L * 0.3, 0], [L * 0.07, cy + L * 0.42 + (s.crest ?? 0) * L, 0], L * 0.025, L * 0.006, Mat.Accent, 0.5);
      for (const z of [1, -1]) {
        b.eye([L * 0.29, cy + L * 0.29, z * L * 0.035], L * 0.016 + 0.5, [0.5, 0.1, z * 0.8], closed);
        const span = p.name === 'sleep' ? L * 0.2 : L * 0.85;
        b.ell([L * 0.04, cy + L * 0.07, z * L * 0.07], [-L * 0.2, cy + L * 0.0 + fl * L * 0.3, z * span], L * 0.2, L * 0.012 + 0.2, Mat.Body, 1.5);
        b.cap([-L * 0.15, cy - L * 0.05, z * L * 0.04], [-L * 0.12, Math.max(cy - L * 0.45, 1), z * L * 0.04], L * 0.014 + 0.3, L * 0.01 + 0.3, Mat.Body, 0.5);
      }
      b.cap([-L * 0.2, cy, 0], [-L * 0.4, cy - L * 0.05, 0], L * 0.04, L * 0.01, Mat.Body, 0.5);
    }
  }
}

function insect(b: B, s: MiscSpec, L: number, ph: number, walk: boolean, closed: boolean): void {
  const v = s.variant ?? 'beetle';
  const cy = L * (v === 'butterfly' || v === 'moth' || v === 'dragonfly' ? 0.55 : 0.22);
  const long = v === 'dragonfly' || v === 'stick' || v === 'millipede' || v === 'mantis';
  const bl = L * (long ? 0.6 : 0.36);
  if (v === 'millipede') {
    for (let i = 0; i < 12; i++) { const x = L * 0.35 - i * L * 0.07; b.ball([x, L * 0.1 + Math.sin(i * 0.6 + ph) * L * 0.015, Math.sin(i * 0.4) * L * 0.03], L * 0.075, Mat.Body, 1.2); for (const z of [1, -1]) b.cap([x, L * 0.06, z * L * 0.05], [x + Math.sin(ph + i) * 1.5, 0.6, z * L * 0.13], L * 0.012, L * 0.008, Mat.Alt, 0.3); }
    b.ball([L * 0.4, L * 0.11, 0], L * 0.08, Mat.Accent, 1.5);
    return;
  }
  const thick = v === 'stick' ? L * 0.03 : L * 0.1;
  b.ell([-bl * 0.5, cy, 0], [bl * 0.05, cy + (long ? 0 : L * 0.02), 0], thick * 1.05, thick, Mat.Body, 2);
  b.ell([bl * 0.0, cy + L * 0.01, 0], [bl * 0.28, cy + L * 0.02, 0], thick * 0.8, thick * 0.8, v === 'ant' ? Mat.Body : Mat.Accent, 2);
  b.ball([bl * 0.38, cy + L * 0.02, 0], thick * 0.75, Mat.Accent, 1.5);
  for (const z of [1, -1]) {
    b.eye([bl * 0.43, cy + thick * 0.35, z * thick * 0.55], thick * 0.3 + 0.4, [0.5, 0.2, z * 0.8], closed);
    b.cap([bl * 0.44, cy + thick * 0.5, z * thick * 0.3], [bl * 0.7, cy + thick * 1.8, z * thick * 1.1], thick * 0.06 + 0.2, thick * 0.03 + 0.15, Mat.Accent, 0.2);
  }
  if (v === 'beetle' || v === 'ladybird' || v === 'firefly') b.ell([-bl * 0.4, cy + thick * 0.4, 0], [bl * 0.22, cy + thick * 0.4, 0], thick * 1.15, thick * 0.95, Mat.Alt, 2);
  // legs
  const nl = v === 'dragonfly' || v === 'butterfly' || v === 'moth' ? 0 : 3;
  for (let i = 0; i < nl; i++) for (const z of [1, -1]) {
    const x = bl * (0.2 - i * 0.2);
    const st = walk ? Math.sin(ph + i * 2.1 + (z > 0 ? 0 : 3.1)) * L * 0.05 : 0;
    const k: V3 = [x + st * 0.4, cy + thick * 0.3, z * (thick + L * 0.1)];
    b.cap([x, cy - thick * 0.4, z * thick * 0.7], k, L * 0.016 + 0.2, L * 0.012 + 0.2, Mat.Accent, 0.3);
    b.cap(k, [x + st, 0.5, z * (thick + L * 0.16)], L * 0.012 + 0.2, L * 0.008 + 0.2, Mat.Accent, 0.3);
  }
  // wings
  const wn = s.wings ?? 0;
  if (wn > 0) {
    const flap = walk ? Math.sin(ph * 4) * 0.5 : v === 'butterfly' || v === 'moth' ? Math.sin(ph) * 0.15 : 0.05;
    for (const z of [1, -1]) {
      const w = L * wn;
      b.ell([bl * 0.12, cy + thick * 0.6, z * thick * 0.3], [-bl * 0.15, cy + thick * 0.8 + flap * w * 0.5, z * w * 0.95], w * 0.4, w * 0.03 + 0.2, v === 'dragonfly' ? Mat.Alt : Mat.Accent, 1.5);
      if (v === 'butterfly' || v === 'moth') b.ell([-bl * 0.1, cy + thick * 0.5, z * thick * 0.3], [-bl * 0.45, cy + thick * 0.6 + flap * w * 0.3, z * w * 0.7], w * 0.3, w * 0.03 + 0.2, Mat.Accent, 1.5);
    }
  }
}

function spider(b: B, s: MiscSpec, L: number, ph: number, walk: boolean, closed: boolean): void {
  const scorp = s.variant === 'scorpion';
  const cy = L * 0.18;
  b.ell([-L * 0.02, cy, 0], [L * 0.2, cy + L * 0.01, 0], L * 0.13, L * 0.1, Mat.Body, 3);
  if (!scorp) b.ell([-L * 0.38, cy + L * 0.02, 0], [-L * 0.05, cy + L * 0.04, 0], L * 0.17, L * 0.16, Mat.Accent, 3);
  else {
    b.ell([-L * 0.3, cy, 0], [-L * 0.02, cy, 0], L * 0.1, L * 0.07, Mat.Body, 2);
    const pts: V3[] = [];
    for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push([-L * 0.3 - Math.sin(t * 1.8) * L * 0.18, cy + t * L * 0.4 - t * t * L * 0.05, 0]); }
    tube(b, pts, L * 0.055, L * 0.03, Mat.Body, 2);
    b.cap(pts[6], [pts[6][0] + L * 0.1, pts[6][1] - L * 0.08, 0], L * 0.03, L * 0.005, Mat.Dark, 0.3);
    for (const z of [1, -1]) {
      b.cap([L * 0.18, cy, z * L * 0.08], [L * 0.32, cy, z * L * 0.17], L * 0.035, L * 0.03, Mat.Body, 1);
      b.ell([L * 0.3, cy, z * L * 0.17], [L * 0.42, cy, z * L * 0.1], L * 0.05, L * 0.03, Mat.Body, 1);
    }
  }
  for (const z of [1, -1]) b.eye([L * 0.19, cy + L * 0.07, z * L * 0.05], L * 0.025 + 0.4, [0.5, 0.2, z * 0.8], closed);
  for (let i = 0; i < 4; i++) for (const z of [1, -1]) {
    const x = L * (0.15 - i * 0.07);
    const st = walk ? Math.sin(ph * 1.5 + i * 1.6 + (z > 0 ? 0 : 3.1)) * L * 0.05 : 0;
    const k: V3 = [x + L * 0.02 + st * 0.3, cy + L * 0.22, z * L * 0.22];
    b.cap([x, cy, z * L * 0.08], k, L * 0.022 + 0.2, L * 0.016 + 0.2, Mat.Accent, 0.3);
    b.cap(k, [x + L * (0.1 - i * 0.045) + st, 0.5, z * L * 0.4], L * 0.016 + 0.2, L * 0.01 + 0.2, Mat.Accent, 0.3);
  }
}
