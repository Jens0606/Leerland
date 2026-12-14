// The "showcase" animals: the zoo's best-known species rebuilt from real proportions (a skeleton of joints, muscle masses over
// it, properly shaped heads) instead of from the generic family kit. Same conventions as hero.ts: x forward, y up, z towards
// the viewer's side, one unit a picture pixel; every builder is pure and deterministic. Lengths are written in metres of the
// real animal and multiplied by the animal's own scale `u` (units a metre), so that the proportions can be checked against
// photographs.
import { B, type Pose } from './build';
import { Mat, type V3 } from './model';
import { add, clamp, ik2, lerp, lerp3, mul, norm, omega, smooth, sub } from './vec';
import { catHead, frame, neckTube, taper } from './hero';

// ---------- shared pieces ----------

/** One station of a body: centre height and the half height and half width of the cross-section at x. */
export interface Stn { x: number; y: number; ry: number; rz: number; dz?: number }

/** A body from a list of cross-sections: one ellipsoid a station, each reaching from the middle of the gap before it to the middle of the gap after. */
export function body(b: B, st: Stn[], u: number, mat: number, k = 0.25, over = 0.15): void {
  for (let i = 0; i < st.length; i++) {
    const s = st[i], p = st[Math.max(0, i - 1)], n = st[Math.min(st.length - 1, i + 1)];
    const x0 = i === 0 ? s.x - Math.abs(n.x - s.x) * 0.5 : (p.x + s.x) / 2;
    const x1 = i === st.length - 1 ? s.x + Math.abs(s.x - p.x) * 0.5 : (s.x + n.x) / 2;
    const o = (x1 - x0) * over;
    const y0 = i === 0 ? s.y : (p.y + s.y) / 2, y1 = i === st.length - 1 ? s.y : (s.y + n.y) / 2;
    b.ell([(x0 - o) * u, y0 * u, (s.dz ?? 0) * u], [(x1 + o) * u, y1 * u, (s.dz ?? 0) * u], s.rz * u, s.ry * u, mat, k * u);
  }
}

/** where a foot is in a walk cycle: how far behind its mean place (as a share of the stride, -0.5 .. 0.5) and how high (0 .. 1) */
export function step(ph: number, off: number, duty: number): { dx: number; lift: number } {
  const f = (((ph / (Math.PI * 2) + off) % 1) + 1) % 1;
  if (f < duty) return { dx: 0.5 - f / duty, lift: 0 };
  const sw = (f - duty) / (1 - duty);
  return { dx: -0.5 + smooth(sw), lift: Math.sin(sw * Math.PI) };
}

const rad = (d: number): number => (d * Math.PI) / 180;
const turnOf = (p: Pose): number => (p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0);

/** A cat's paw: a broad pad with four toes in front and the claws sheathed. */
function catPaw(b: B, x: number, y: number, z: number, r: number, mat: number): void {
  b.ell([x - r * 0.9, y + r * 0.62, z], [x + r * 1.5, y + r * 0.5, z], r * 0.95, r * 0.62, mat, r * 0.4);
  for (let i = 0; i < 4; i++) {
    const dz = (i - 1.5) * r * 0.5;
    const f = 1 - Math.abs(i - 1.5) * 0.12;
    b.ball([x + r * 1.35 * f, y + r * 0.34, z + dz], r * 0.3, mat, r * 0.1);
  }
}

// ---------- the lion ----------

/** A lock of hair: two tapering cones from the root, the second half drooping with its own weight. */
function lock(b: B, s0: V3, dir: V3, len: number, w: number, mat: number, droop = 0.35): void {
  const d = norm(dir);
  const m = add(s0, mul(d, len * 0.5));
  const e = add(m, mul(norm(add(d, [0, -droop, 0])), len * 0.5));
  b.cap(s0, m, w, w * 0.62, mat, w * 0.5);
  b.cap(m, e, w * 0.62, w * 0.12, mat, w * 0.3);
}

/** The lion's mane in the head's own axes (hr units): a thick disc behind the face, the paler frill round the face, locks laid back round the rim, the bib and the cape over the shoulders. `hang` (0..1) lets the locks fall straight down when the head is lowered. */
function lionMane(c: { b: B; fr: ReturnType<typeof frame>; hr: number; back: V3; hang: number }): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const hsh = (i: number): number => { const t = Math.sin(i * 127.1 + 311.7) * 43758.5453; return t - Math.floor(t); };
  const flow = (x: number, y: number, z: number): V3 => norm(add(mul(fr.dv(x, y, z), 1 - c.hang), mul([-0.55, -0.85, 0], c.hang)));
  b.ell(hp(-3.0 * hr, -0.3 * hr, 0), hp(-0.9 * hr, -0.2 * hr, 0), 2.5 * hr, 2.8 * hr, Mat.Accent, 0.35 * hr);
  b.ell(hp(-1.0 * hr, -2.2 * hr, 0), hp(-2.8 * hr, -4.0 * hr, 0), 1.9 * hr, 1.3 * hr, Mat.Accent, 0.3 * hr);
  b.ell(hp(-2.4 * hr, 1.8 * hr, 0), c.back, 2.0 * hr, 1.2 * hr, Mat.Accent, 0.3 * hr);
  // the paler frill framing the face
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.2;
    const ca = Math.cos(a), sa = Math.sin(a);
    const s0 = hp(-0.5 * hr, sa * 0.95 * hr, ca * 1.05 * hr);
    lock(b, s0, flow(-1.0, sa * 0.3 - (sa < 0 ? 0.2 : 0), ca * 0.4), (1.7 + hsh(i) * 0.6) * hr, 0.4 * hr, Mat.Body, 0.25);
  }
  // long locks round the rim, dark at the tips
  const n = 48;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + hsh(i) * 0.3;
    const ca = Math.cos(a), sa = Math.sin(a);
    const rho = 1.7 + hsh(i * 3.1) * 0.8;
    const s0 = hp((-1.4 - hsh(i * 1.7) * 1.5) * hr, -0.3 * hr + sa * rho * hr, ca * rho * 0.95 * hr);
    const ln = (2.8 + hsh(i * 2.3) * 1.0 + (sa < -0.2 ? 1.2 : sa > 0.5 ? -0.8 : 0)) * hr;
    lock(b, s0, flow(-1.0, sa * 0.22 - 0.12, ca * 0.3), ln, (0.4 + hsh(i * 5.3) * 0.15) * hr, i % 6 === 0 && sa < 0.2 ? Mat.Dark : Mat.Accent, 0.55);
  }
  // hair that hangs from the chest
  for (let i = 0; i < 9; i++) {
    const z = (i - 4) * 0.4;
    const s0 = hp(-1.6 * hr, -2.6 * hr, z * 1.3 * hr);
    lock(b, s0, [-0.15, -1, 0.05 * z], 2.6 * hr * (1 - Math.abs(z) * 0.18), 0.5 * hr, i % 2 ? Mat.Accent : Mat.Dark, 0.1);
  }
}

export function buildLion(b: B, p: Pose, L: number): void {
  const u = L * 0.44;           // units a metre: a male lion is about 2.4 m from nose to rump
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const lying = sleep;
  const ph = p.t * omega(L);
  const breath = Math.sin(p.t * 2.3 + p.seed * 6) * 0.5 + 0.5;
  const bob = walk ? Math.cos(ph * 2) * 0.012 : 0;
  const crouch = eat ? 0.14 : 0;
  const turn = turnOf(p);
  const down = lying ? 0.4 : crouch;     // how far the body is lowered
  // ----- torso -----
  const T: Stn[] = [
    { x: -0.66, y: 0.8, ry: 0.18, rz: 0.16 },
    { x: -0.48, y: 0.82, ry: 0.27, rz: 0.23 },
    { x: -0.2, y: 0.78, ry: 0.26, rz: 0.21 },
    { x: 0.08, y: 0.76, ry: 0.25, rz: 0.2 },
    { x: 0.33, y: 0.77, ry: 0.32, rz: 0.245 },
    { x: 0.52, y: 0.8, ry: 0.35, rz: 0.25 },
    { x: 0.66, y: 0.83, ry: 0.27, rz: 0.21 },
  ]  .map((s, i) => ({ ...s, ry: s.ry * 0.93, y: s.y + 0.15 + bob - down * (lying ? 0.95 : 0.35 + (i > 3 ? 0.25 : 0)) + (i === 4 ? breath * 0.006 : 0) }));
  body(b, T, u, Mat.Body, 0.2);
  // pale belly and chest
  b.ell([-0.4 * u, (T[2].y - 0.2) * u, 0], [0.4 * u, (T[4].y - 0.27) * u, 0], 0.16 * u, 0.1 * u, Mat.Alt, 0.15 * u);
  // shoulder blades and haunches: the muscle that shows on a walking cat
  for (const z of [1, -1]) {
    b.ell([0.1 * u, (T[4].y + 0.18) * u, z * 0.2 * u], [0.5 * u, (T[5].y - 0.2) * u, z * 0.24 * u], 0.1 * u, 0.2 * u, Mat.Body, 0.12 * u);
    b.ell([-0.66 * u, (T[1].y + 0.0) * u, z * 0.2 * u], [-0.4 * u, (T[1].y - 0.28) * u, z * 0.22 * u], 0.1 * u, 0.24 * u, Mat.Body, 0.12 * u);
  }
  // ----- legs -----
  const duty = 0.66;
  const stride = 0.95 * u;
  // walk order: hind near, front near, hind far, front far
  const offs: Record<string, number> = { hn: 0, fn: 0.25, hf: 0.5, ff: 0.75 };
  const legR = 0.078 * u;
  for (const z of [1, -1]) {
    const near = z > 0;
    for (const front of [true, false]) {
      const key = (front ? 'f' : 'h') + (near ? 'n' : 'f');
      const hx = front ? 0.36 : -0.46;
      const zs = z * (front ? 0.2 : 0.2) * u;
      const hip: V3 = [hx * u, (front ? T[5].y - 0.12 : T[1].y - 0.05) * u, zs];
      let fx = (front ? 0.4 : -0.4) * u, fy = 0.0;
      if (walk) { const s = step(ph, offs[key], duty); fx += s.dx * stride; fy = s.lift * 0.14 * u; }
      if (lying) {
        // sphinx pose: the front paws stretched out ahead, the hind legs folded under the haunches
        if (front) {
          const sh2: V3 = [0.4 * u, (T[5].y - 0.1) * u, zs];
          const el2: V3 = [0.25 * u, 0.13 * u, z * 0.3 * u];
          const pw: V3 = [0.98 * u, 0, z * 0.24 * u];
          b.ell(sh2, el2, legR * 1.6, legR * 1.7, Mat.Body, 0.1 * u);
          b.cap(el2, [pw[0] - 0.1 * u, 0.1 * u, pw[2]], legR * 1.0, legR * 0.8, Mat.Body, 0.06 * u);
          catPaw(b, pw[0], 0, pw[2], 0.082 * u, Mat.Body);
        } else {
          const hip2: V3 = [-0.5 * u, (T[1].y - 0.05) * u, zs];
          const kn: V3 = [-0.05 * u, 0.15 * u, z * 0.36 * u];
          b.ell(hip2, kn, legR * 2.3, legR * 2.2, Mat.Body, 0.12 * u);
          b.cap(kn, [-0.62 * u, 0.1 * u, z * 0.42 * u], legR * 1.0, legR * 0.8, Mat.Body, 0.06 * u);
          catPaw(b, -0.35 * u, 0, z * 0.45 * u, 0.082 * u, Mat.Body);
        }
        continue;
      }
      if (eat && front) fx += 0.12 * u;
      const foot: V3 = [fx, fy, zs * (lying && !front ? 1.45 : 1)];
      if (front) {
        const W: V3 = [foot[0] - 0.02 * u, foot[1] + 0.17 * u, foot[2]];
        const d = Math.hypot(hip[0] - W[0], hip[1] - W[1]);
        const E = ik2(hip, W, d * 0.56, d * 0.5, [-1, 0.1, 0]);
        b.ell(add(hip, [0.05 * u, 0.03 * u, 0]), lerp3(hip, E, 1.0), legR * 1.5, legR * 1.65, Mat.Body, 0.12 * u);   // upper arm with the shoulder muscle
        b.cap(E, W, legR * 1.0, legR * 0.78, Mat.Body, 0.07 * u);
        b.ball(E, legR * 0.95, Mat.Body, 0.06 * u);
        b.ball(add(W, [-legR * 0.25, legR * 0.3, 0]), legR * 0.62, Mat.Body, 0.04 * u);   // dewclaw bump
        catPaw(b, foot[0], foot[1], foot[2], 0.082 * u, Mat.Body);
      } else {
        const A: V3 = [foot[0] - 0.1 * u, foot[1] + 0.3 * u, foot[2]];
        const d = Math.hypot(hip[0] - A[0], hip[1] - A[1]);
        const K = ik2(hip, A, d * 0.57, d * 0.52, [1, 0.0, 0]);
        b.ell(add(hip, [-0.1 * u, 0.0, 0]), K, legR * 1.95, legR * 2.15, Mat.Body, 0.15 * u);   // the big thigh
        b.cap(K, A, legR * 1.15, legR * 0.7, Mat.Body, 0.07 * u);
        b.ball(K, legR * 1.05, Mat.Body, 0.06 * u);
        b.ball(A, legR * 0.8, Mat.Body, 0.04 * u);
        b.cap(A, [foot[0] + 0.0, foot[1] + 0.09 * u, foot[2]], legR * 0.72, legR * 0.62, Mat.Body, 0.04 * u);
        catPaw(b, foot[0], foot[1], foot[2], 0.082 * u, Mat.Body);
      }
    }
  }
  // ----- head and neck -----
  const H0: V3 = eat ? [1.2 * u, (0.34) * u, 0.02 * u] : lying ? [1.0 * u, 0.5 * u, 0.03 * u] : [1.14 * u, (1.04 + bob) * u, 0.02 * u];
  const hr = 0.17 * u;
  const N0: V3 = [0.5 * u, T[5].y * u + 0.06 * u, 0];
  const mid: V3 = lerp3(N0, H0, 0.5);
  neckTube(b, N0, [mid[0] - 0.02 * u, Math.max(mid[1], N0[1] - 0.05 * u) + (eat ? 0.1 * u : 0.02 * u), 0], H0, 0.19 * u, 0.16 * u, Mat.Body, 6, 5);
  let yaw = 0.42 + turn * 0.3;
  let pitch = eat ? -1.0 : lying ? -0.15 : -0.06 + turn * 0.05;
  if (walk) { yaw = 0.35; pitch = -0.12 + Math.sin(ph * 2) * 0.03; }
  const fr = frame(H0, yaw, pitch);
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  const jaw = eat ? (Math.sin(p.t * 7) * 0.5 + 0.5) * 0.7 : 0;
  catHead({ b, p, S: undefined as never, L, fr, hr, jaw, closed, N0, Hc: H0, nk: [], C: N0, R: N0, cr: 0, rr: 0, walk, eat, sleep, ph, turn }, { mane: false, ruff: false, stripesBrow: false });
  lionMane({ b, fr, hr, back: [0.0, (T[3].y + 0.16) * u, 0], hang: eat ? 0.75 : sleep ? 0.3 : 0 });
  // ----- tail -----
  const sway = Math.sin(p.seed * 7) * 0.25 + (walk ? Math.sin(ph) * 0.25 : 0) + Math.sin(p.t * 1.1 + p.seed * 4) * 0.08;
  const t0: V3 = [-0.62 * u, (T[0].y + 0.06) * u, 0];
  const pts: V3[] = [t0];
  let a = rad(lying ? -40 : -20), yw = sway * 0.3;
  let q = t0;
  for (let i = 0; i < 7; i++) {
    a -= (lying ? 0.05 : 0.12) + (i > 3 ? 0.1 : 0);
    yw += sway * 0.15;
    const seg = 0.14 * u;
    q = [q[0] - Math.cos(a) * Math.cos(yw) * seg, Math.max(0.12 * u, q[1] + Math.sin(a) * seg), q[2] + Math.sin(yw) * seg + (lying ? 0.1 * u * (i / 6) : 0)];
    pts.push(q);
  }
  taper(b, pts, 0.042 * u, 0.028 * u, Mat.Body, 2, 0.8);
  const e = pts[7], d = norm(sub(e, pts[6]));
  const side: V3 = norm([-d[2], 0, d[0]]);
  for (let i = 0; i < 5; i++) {
    const o = (i - 2) / 2;
    const dir = norm(add(d, add(mul(side, o * 0.45), [0, -Math.abs(o) * 0.12 - 0.2, 0])));
    const st = add(e, mul(d, -0.04 * u));
    b.ell(st, add(st, mul(dir, 0.2 * u * (1.2 - Math.abs(o) * 0.25))), 0.032 * u, 0.028 * u, i % 2 ? Mat.Dark : Mat.Accent, 0.8);
  }
  b.ell(add(e, mul(d, -0.06 * u)), add(e, mul(d, 0.08 * u)), 0.045 * u, 0.04 * u, Mat.Accent, 1.0);
  void clamp; void lerp;
}

// ---------- the African elephant ----------

export function buildElephant(b: B, p: Pose, L: number): void {
  const u = L * 0.4;            // units a metre (a bull is about 6 m from trunk tip to tail tip)
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const ph = p.t * omega(L);
  const breath = Math.sin(p.t * 1.8 + p.seed * 6) * 0.5 + 0.5;
  const bob = walk ? Math.cos(ph * 2) * 0.02 : 0;
  const turn = turnOf(p);
  const T: Stn[] = [
    { x: -1.75, y: 2.5, ry: 0.62, rz: 0.5 },
    { x: -1.4, y: 2.5, ry: 0.9, rz: 0.78 },
    { x: -0.7, y: 2.42, ry: 1.0, rz: 0.86 },
    { x: 0.0, y: 2.38, ry: 1.04, rz: 0.88 },
    { x: 0.75, y: 2.46, ry: 1.06, rz: 0.84 },
    { x: 1.3, y: 2.6, ry: 0.98, rz: 0.74 },
    { x: 1.7, y: 2.68, ry: 0.8, rz: 0.6 },
  ].map((s, i) => ({ ...s, y: s.y + bob + (i === 3 ? breath * 0.02 : 0) }));
  body(b, T, u, Mat.Body, 0.5);
  // the slope of the back, hip bones and shoulder blades under the skin
  for (const z of [1, -1]) {
    b.ell([-1.5 * u, (T[1].y + 0.5) * u, z * 0.42 * u], [-0.8 * u, (T[1].y + 0.62) * u, z * 0.6 * u], 0.16 * u, 0.12 * u, Mat.Body, 0.4 * u);
    b.ell([0.5 * u, (T[4].y + 0.5) * u, z * 0.45 * u], [1.3 * u, (T[5].y + 0.4) * u, z * 0.55 * u], 0.2 * u, 0.2 * u, Mat.Body, 0.4 * u);
  }
  // legs: four pillars
  const duty = 0.72, stride = 1.0 * u;
  const offs: Record<string, number> = { hn: 0, fn: 0.25, hf: 0.5, ff: 0.75 };
  for (const z of [1, -1]) {
    const near = z > 0;
    for (const front of [true, false]) {
      const key = (front ? 'f' : 'h') + (near ? 'n' : 'f');
      const zs = z * (front ? 0.55 : 0.6) * u;
      const hip: V3 = [(front ? 0.95 : -1.2) * u, (front ? 2.3 : 2.3 + bob) * u, zs];
      let fx = (front ? 1.0 : -1.2) * u, fy = 0.0;
      if (walk) { const s = step(ph, offs[key], duty); fx += s.dx * stride; fy = s.lift * 0.22 * u; }
      const foot: V3 = [fx, fy, zs];
      const A: V3 = [foot[0] - (front ? 0.0 : 0.05 * u), foot[1] + 0.36 * u, zs];
      const d = Math.hypot(hip[0] - A[0], hip[1] - A[1]);
      const K = front ? lerp3(hip, A, 0.5) : ik2(hip, A, d * 0.55, d * 0.52, [1, 0, 0]);
      const r = 0.35 * u;
      b.cap(hip, K, r * 1.15, r * 0.82, Mat.Body, 0.25 * u);
      b.cap(K, A, r * 0.82, r * 0.66, Mat.Body, 0.12 * u);
      b.ball(K, r * (front ? 0.82 : 0.9), Mat.Body, 0.1 * u);
      // the foot: a broad round pad with four toe nails
      b.cap([A[0], A[1] + 0.05 * u, zs], [foot[0] + 0.02 * u, foot[1] + 0.05 * u, zs], r * 0.72, r * 0.82, Mat.Body, 0.08 * u);
      b.ell([foot[0] - 0.2 * u, foot[1] + 0.07 * u, zs], [foot[0] + 0.22 * u, foot[1] + 0.07 * u, zs], r * 0.85, 0.09 * u, Mat.Alt, 0.05 * u);
      for (let i = 0; i < 4; i++) b.ell([foot[0] + 0.2 * u, foot[1] + 0.12 * u, zs + (i - 1.5) * 0.15 * u], [foot[0] + 0.3 * u, foot[1] + 0.06 * u, zs + (i - 1.5) * 0.17 * u], 0.05 * u, 0.05 * u, Mat.Bone, 0.02 * u);
    }
  }
  // ----- head, trunk, ears, tusks -----
  const hm = 0.6 * u;
  const lowered = eat ? 0.25 : sleep ? 0.2 : 0;
  const H: V3 = [2.2 * u, (2.85 - lowered + bob) * u, 0.02 * u];
  const yaw = 0.38 + turn * 0.3 - (walk ? 0.2 : 0);
  const pitch = -0.1 - lowered * 0.3;
  const fr = frame(H, yaw, pitch);
  const hp = fr.hp;
  // neck: a thick wedge from the shoulders to the back of the head
  b.ell([1.35 * u, (T[5].y + 0.05) * u, 0], hp(-0.3 * hm, 0.0, 0), 0.7 * u, 0.85 * u, Mat.Body, 0.4 * u);
  // skull: a high domed forehead, big temples and cheeks
  b.ell(hp(-1.0 * hm, 0.1 * hm, 0), hp(0.6 * hm, -0.1 * hm, 0), 1.05 * hm, 1.2 * hm, Mat.Body, 0.35 * hm);
  for (const z of [1, -1]) {
    b.ball(hp(-0.1 * hm, 1.0 * hm, z * 0.42 * hm), 0.7 * hm, Mat.Body, 0.3 * hm);   // the twin domes of the forehead
    b.ball(hp(0.4 * hm, -0.35 * hm, z * 0.75 * hm), 0.55 * hm, Mat.Body, 0.25 * hm);   // the cheek
    b.ball(hp(0.3 * hm, 0.25 * hm, z * 0.85 * hm), 0.32 * hm, Mat.Body, 0.2 * hm);   // the brow over the eye
  }
  const trunkRoot = hp(1.0 * hm, -0.6 * hm, 0);
  b.cap(hp(0.3 * hm, -0.1 * hm, 0), trunkRoot, 0.85 * hm, 0.7 * hm, Mat.Body, 0.3 * hm);
  b.ell(hp(0.5 * hm, -1.2 * hm, 0), hp(1.3 * hm, -1.35 * hm, 0), 0.55 * hm, 0.4 * hm, Mat.Alt, 0.2 * hm);   // the lips under the trunk root
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  for (const z of [1, -1]) {
    b.eye(hp(0.45 * hm, 0.0 * hm, z * 0.98 * hm), Math.max(0.085 * hm, 1.2), fr.dv(0.3, 0.0, z * 1.0), closed);
    // lashes / the dark skin round the eye
    b.ball(hp(0.4 * hm, 0.0, z * 0.92 * hm), 0.17 * hm, Mat.Dark, 0.05 * hm);
  }
  // ears: big thin sheets that hang from the top of the head, rim a little thicker, flapping slowly
  const flap = Math.sin(p.t * 1.6 + p.seed * 5) * (walk ? 0.35 : 0.1) + (eat ? 0.2 : 0);
  for (const z of [1, -1]) {
    // the sheet runs back from the temple and is held out from the shoulder (in the body's axes: the head may be turned)
    const y0 = H[1] / u;
    const a1: V3 = [(H[0] / u - 0.3) * u, (y0 + 0.78) * u, z * 0.5 * u];
    const a0: V3 = [(H[0] / u - 1.95) * u, (y0 - 0.5) * u, z * (1.4 + flap * 0.4) * u];
    b.ell(a0, a1, 0.06 * u, 0.95 * u, Mat.Accent, 0.08 * u);
    b.ell(add(a0, [0.03 * u, 0.0, z * 0.06 * u]), add(a1, [0, 0, z * 0.07 * u]), 0.07 * u, 0.85 * u, Mat.Body, 0.07 * u);
  }
  // tusks
  for (const z of [1, -1]) {
    const a = hp(0.75 * hm, -0.85 * hm, z * 0.55 * hm), m = hp(1.5 * hm, -2.0 * hm, z * 0.85 * hm), e = hp(2.9 * hm, -2.2 * hm, z * 0.75 * hm);
    taper(b, [a, lerp3(a, m, 0.5), m, lerp3(m, e, 0.5), e], 0.2 * hm, 0.05 * hm, Mat.Bone, 0.04 * u);
  }
  // trunk: from the face down and curling forward at the tip, wrinkled, with a finger at the end
  const n = 14;
  const total = 2.6 * u;
  const seg = total / n;
  const swing = Math.sin(p.t * 1.3 + p.seed * 5) * (walk ? 1.4 : 0.6);
  let ang = eat ? -0.5 : sleep ? -1.45 : -1.25;
  let tx = 0.9 * hm, ty = -0.7 * hm;
  const tp: V3[] = [hp(tx, ty, 0)];
  for (let i = 0; i < n; i++) {
    const tt = (i + 1) / n;
    ang += eat ? 0.18 : tt < 0.5 ? 0.02 : 0.15;
    ang += swing * 0.012;
    tx += Math.cos(ang) * seg * 0.9;
    ty += Math.sin(ang) * seg;
    tp.push(hp(tx, Math.max(ty, -(H[1] - 0.15 * u) ), swing * 0.04 * u * tt));
  }
  taper(b, tp, 0.36 * u, 0.09 * u, Mat.Body, 0.1 * u, 0.9);
  for (let i = 1; i < n - 1; i += 2) b.ball(tp[i], 0.36 * u * (1 - i / n) * 0.62 + 0.09 * u * 0.9, Mat.Alt, 0.04 * u);   // the ridges
  const te = tp[n];
  b.ell(te, add(te, mul(norm(sub(te, tp[n - 1])), 0.2 * u)), 0.085 * u, 0.06 * u, Mat.Alt, 0.03 * u);
  // tail: a thin rope ending in a brush
  const t0: V3 = [-1.8 * u, (T[0].y + 0.1) * u, 0];
  const tsw = Math.sin(p.t * 1.1 + p.seed * 4) * 0.12 + (walk ? Math.sin(ph) * 0.2 : 0);
  const tail: V3[] = [t0, [t0[0] - 0.1 * u, t0[1] - 0.4 * u, tsw * 0.1 * u], [t0[0] - 0.15 * u, t0[1] - 0.9 * u, tsw * 0.3 * u], [t0[0] - 0.12 * u, t0[1] - 1.35 * u, tsw * 0.5 * u]];
  taper(b, tail, 0.07 * u, 0.04 * u, Mat.Body, 0.03 * u);
  const te2 = tail[3];
  for (let i = 0; i < 4; i++) b.cap(te2, [te2[0] - 0.05 * u + (i - 1.5) * 0.04 * u, te2[1] - 0.3 * u, te2[2] + (i - 1.5) * 0.04 * u], 0.04 * u, 0.012 * u, Mat.Dark, 0.02 * u);
  void clamp;
}

// ---------- the giraffe ----------

export function buildGiraffe(b: B, p: Pose, L: number): void {
  const u = L * 0.225;           // units a metre: a bull stands about 5 m to the top of the head
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const ph = p.t * omega(L);
  const breath = Math.sin(p.t * 2.0 + p.seed * 6) * 0.5 + 0.5;
  const bob = walk ? Math.cos(ph * 2) * 0.02 : 0;
  const turn = turnOf(p);
  // ----- torso: short and deep, the back sloping down from the high withers to the rump -----
  const T: Stn[] = [
    { x: -0.95, y: 2.38, ry: 0.3, rz: 0.2 },
    { x: -0.65, y: 2.34, ry: 0.4, rz: 0.27 },
    { x: -0.2, y: 2.42, ry: 0.42, rz: 0.28 },
    { x: 0.25, y: 2.55, ry: 0.5, rz: 0.3 },
    { x: 0.62, y: 2.66, ry: 0.54, rz: 0.3 },
    { x: 0.9, y: 2.78, ry: 0.4, rz: 0.24 },
  ].map((s, i) => ({ ...s, y: s.y + bob + (i === 3 ? breath * 0.01 : 0) }));
  body(b, T, u, Mat.Body, 0.16);
  b.ell([-0.2 * u, (T[2].y - 0.3) * u, 0], [0.55 * u, (T[4].y - 0.4) * u, 0], 0.14 * u, 0.1 * u, Mat.Alt, 0.08 * u);   // paler belly
  // the shoulder hump
  b.ell([0.3 * u, (T[3].y + 0.35) * u, 0], [0.95 * u, (T[4].y + 0.35) * u, 0], 0.17 * u, 0.2 * u, Mat.Body, 0.15 * u);
  // ----- legs -----
  const duty = 0.68, stride = 1.15 * u;
  const offs: Record<string, number> = { hn: 0, fn: 0.25, hf: 0.5, ff: 0.75 };
  for (const z of [1, -1]) {
    const near = z > 0;
    for (const front of [true, false]) {
      const key = (front ? 'f' : 'h') + (near ? 'n' : 'f');
      const zs = z * (front ? 0.2 : 0.22) * u;
      const hip: V3 = [(front ? 0.62 : -0.7) * u, (front ? T[4].y - 0.15 : T[1].y - 0.05) * u, zs];
      let fx = (front ? 0.66 : -0.62) * u, fy = 0.0;
      if (walk) { const s = step(ph, offs[key], duty); fx += s.dx * stride; fy = s.lift * 0.3 * u; }
      if (eat && front) fx += 0.0;
      const foot: V3 = [fx, fy, zs];
      const fet: V3 = [foot[0] - 0.03 * u, foot[1] + 0.26 * u, zs];            // the fetlock
      const wr: V3 = [foot[0] - (front ? 0.0 : 0.1 * u), foot[1] + (front ? 1.15 : 1.0) * u, zs];   // the knee (front) or the hock (hind)
      if (front) {
        const el: V3 = lerp3(hip, wr, 0.38);
        b.ell(add(hip, [0.02 * u, 0.05 * u, 0]), lerp3(hip, wr, 0.45), 0.11 * u, 0.15 * u, Mat.Body, 0.1 * u);
        b.cap(el, wr, 0.1 * u, 0.075 * u, Mat.Body, 0.05 * u);
        b.ball(wr, 0.085 * u, Mat.Body, 0.04 * u);
      } else {
        const d = Math.hypot(hip[0] - wr[0], hip[1] - wr[1]);
        const K = ik2(hip, wr, d * 0.58, d * 0.52, [1, 0, 0]);
        b.ell(add(hip, [-0.05 * u, 0.0, 0]), K, 0.15 * u, 0.17 * u, Mat.Body, 0.1 * u);
        b.cap(K, wr, 0.1 * u, 0.065 * u, Mat.Body, 0.05 * u);
        b.ball(wr, 0.075 * u, Mat.Body, 0.04 * u);
      }
      b.cap(wr, fet, 0.065 * u, 0.052 * u, Mat.Body, 0.03 * u);                // the long, thin cannon bone
      b.ball(fet, 0.065 * u, Mat.Body, 0.03 * u);
      // the hoof: two dark toes
      for (const dz of [-1, 1]) b.cap([fet[0] + 0.0, fet[1] - 0.05 * u, zs + dz * 0.035 * u], [foot[0] + 0.08 * u, foot[1] + 0.02 * u, zs + dz * 0.04 * u], 0.05 * u, 0.062 * u, Mat.Dark, 0.02 * u);
    }
  }
  // ----- neck and head -----
  const nBase: V3 = [0.78 * u, (T[4].y + 0.18) * u, 0];
  let H: V3 = [2.15 * u, (4.95 + bob) * u, 0];
  let ctrl: V3 = [1.0 * u, 4.1 * u, 0];
  let pitch = -0.45, yaw = 0.5 + turn * 0.35;
  if (walk) { H = [2.2 * u + Math.sin(ph) * 0.1 * u, (4.9 + bob) * u, 0]; yaw = 0.35; }
  if (eat) { H = [2.45 * u, 3.7 * u, 0]; ctrl = [1.25 * u, 3.9 * u, 0]; pitch = -0.7; yaw = 0.35; }
  if (sleep) { H = [0.7 * u, 4.05 * u, 0.25 * u]; ctrl = [1.45 * u, 4.9 * u, 0.1 * u]; pitch = -0.2; yaw = 2.6; }
  const nk = neckTube(b, nBase, ctrl, H, 0.3 * u, 0.115 * u, Mat.Body, 10, 0.16 * u);
  // mane: a short dark ridge down the back of the neck
  for (let i = 1; i < nk.length - 1; i++) {
    const q = nk[i], t = sub(nk[i + 1], nk[i - 1]);
    const up: V3 = norm([-t[1], t[0], 0]);
    const r = lerp(0.3, 0.115, i / (nk.length - 1)) * u;
    const o: V3 = add(q, mul(up, r * 0.85 * (sleep ? -1 : 1)));
    b.ell(add(o, mul(up, -r * 0.2)), add(o, mul(norm(add(up, [-0.3, 0, 0])), r * 0.5)), 0.04 * u + 0.15, r * 0.3, Mat.Accent, 0.04 * u);
  }
  const fr = frame(H, yaw, pitch);
  const hp = fr.hp;
  const hm = 0.16 * u;
  const jo = eat ? (Math.sin(p.t * 7) * 0.5 + 0.5) * 0.45 * hm : 0;
  b.ell(hp(-1.1 * hm, 0.1 * hm, 0), hp(0.9 * hm, 0.0, 0), 0.92 * hm, 1.0 * hm, Mat.Body, 0.12 * hm);                       // the skull
  b.ball(hp(0.7 * hm, 0.62 * hm, 0), 0.5 * hm, Mat.Body, 0.1 * hm);                                                        // the convex forehead
  b.cap(hp(0.5 * hm, 0.05 * hm, 0), hp(3.1 * hm, -0.55 * hm, 0), 0.7 * hm, 0.5 * hm, Mat.Body, 0.1 * hm);                // the long face
  b.ell(hp(2.5 * hm, -0.45 * hm, 0), hp(3.6 * hm, -0.8 * hm, 0), 0.52 * hm, 0.44 * hm, Mat.Accent, 0.08 * hm);               // the dark muzzle
  b.ell(hp(0.3 * hm, -0.62 * hm - jo * 0.3, 0), hp(3.2 * hm, -1.0 * hm - jo, 0), 0.4 * hm, 0.3 * hm, Mat.Accent, 0.08 * hm);  // the lower jaw
  if (eat && jo > 0.05) b.ell(hp(1.2 * hm, -0.7 * hm - jo * 0.4, 0), hp(3.1 * hm, -0.9 * hm - jo * 0.5, 0), 0.3 * hm, 0.06 * hm + jo * 0.25, Mat.Flesh, 0.03 * hm);
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  for (const z of [1, -1]) {
    b.ball(hp(3.4 * hm, -0.35 * hm, z * 0.28 * hm), 0.13 * hm, Mat.Dark, 0.03 * hm);                                     // nostril
    b.ball(hp(0.8 * hm, 0.3 * hm, z * 0.78 * hm), 0.36 * hm, Mat.Body, 0.06 * hm);                                       // the eye socket bulge
    b.eye(hp(0.78 * hm, 0.32 * hm, z * 0.98 * hm), Math.max(0.3 * hm, 1.1), fr.dv(0.3, 0.1, z * 1.0), closed);
    b.cap(hp(0.5 * hm, 0.62 * hm, z * 0.85 * hm), hp(0.9 * hm, 0.5 * hm, z * 0.95 * hm), 0.1 * hm, 0.08 * hm, Mat.Dark, 0.02 * hm);   // the lashes: a dark lid line
    // ossicones: skin-covered horns with a dark tuft
    b.cap(hp(0.0, 0.8 * hm, z * 0.4 * hm), hp(-0.25 * hm, 2.35 * hm, z * 0.42 * hm), 0.28 * hm, 0.2 * hm, Mat.Body, 0.06 * hm);
    b.ball(hp(-0.28 * hm, 2.45 * hm, z * 0.42 * hm), 0.36 * hm, Mat.Dark, 0.06 * hm);
    // ears: leaf-shaped, held out to the sides
    b.ell(hp(-0.7 * hm, 0.5 * hm, z * 0.75 * hm), hp(-1.1 * hm, 0.7 * hm, z * 2.5 * hm), 0.1 * hm, 0.5 * hm, Mat.Body, 0.05 * hm);
    b.ell(hp(-0.8 * hm, 0.5 * hm, z * 0.95 * hm), hp(-1.1 * hm, 0.65 * hm, z * 2.3 * hm), 0.11 * hm, 0.34 * hm, Mat.Alt, 0.03 * hm);
  }
  b.ball(hp(0.3 * hm, 0.95 * hm, 0), 0.22 * hm, Mat.Body, 0.05 * hm);   // the middle bump of the forehead
  // tail: thin, with a long dark brush
  const t0: V3 = [-1.0 * u, (T[0].y + 0.1) * u, 0];
  const tsw = Math.sin(p.t * 1.3 + p.seed * 4) * 0.15 + (walk ? Math.sin(ph) * 0.25 : 0);
  const tail: V3[] = [t0, [t0[0] - 0.15 * u, t0[1] - 0.25 * u, tsw * 0.1 * u], [t0[0] - 0.25 * u, t0[1] - 0.7 * u, tsw * 0.2 * u], [t0[0] - 0.22 * u, t0[1] - 1.15 * u, tsw * 0.3 * u]];
  taper(b, tail, 0.05 * u, 0.03 * u, Mat.Body, 0.03 * u);
  const te = tail[3];
  for (let i = 0; i < 5; i++) b.cap(te, [te[0] - 0.06 * u + (i - 2) * 0.03 * u, te[1] - 0.4 * u, te[2] + (i - 2) * 0.03 * u + tsw * 0.05 * u], 0.045 * u, 0.012 * u, Mat.Dark, 0.02 * u);
  void clamp;
}

// ---------- the giant panda ----------

/** turns the shapes added since `from` about the vertical axis through the origin (the animal is built facing +x, then turned towards the viewer) */
export function turnShapes(b: B, from: number, yaw: number): void {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const rot = (v: V3): V3 => [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
  for (let i = from; i < b.prims.length; i++) {
    const q = b.prims[i];
    q.a = rot(q.a);
    q.b = q.t === 4 ? rot(norm(q.b)) : rot(q.b);
  }
}

/** The panda's face: a broad white head with fat cheeks, a short blunt muzzle with a black nose, black ears and the tilted black patches round the small dark eyes. */
function pandaHead(b: B, fr: ReturnType<typeof frame>, hr: number, jaw: number, closed: boolean): void {
  const hp = fr.hp;
  const jo = jaw * hr * 0.5;
  b.ell(hp(-0.55 * hr, 0.05 * hr, 0), hp(0.45 * hr, 0.0, 0), 1.12 * hr, 1.0 * hr, Mat.Body, 0.3 * hr);
  b.ball(hp(0.15 * hr, 0.45 * hr, 0), 0.75 * hr, Mat.Body, 0.25 * hr);
  for (const z of [1, -1]) b.ball(hp(0.15 * hr, -0.38 * hr, z * 0.8 * hr), 0.6 * hr, Mat.Body, 0.3 * hr);          // fat cheeks
  b.ell(hp(0.55 * hr, -0.3 * hr, 0), hp(1.2 * hr, -0.42 * hr, 0), 0.5 * hr, 0.4 * hr, Mat.Alt, 0.25 * hr);           // the muzzle
  b.ell(hp(1.3 * hr, -0.2 * hr, -0.22 * hr), hp(1.3 * hr, -0.2 * hr, 0.22 * hr), 0.14 * hr, 0.17 * hr, Mat.Dark, 0.1 * hr);   // the nose
  b.cap(hp(1.28 * hr, -0.3 * hr, 0), hp(1.2 * hr, -0.55 * hr, 0), 0.04 * hr + 0.1, 0.04 * hr + 0.1, Mat.Dark, 0.02 * hr);
  b.ell(hp(0.45 * hr, -0.6 * hr - jo * 0.3, 0), hp(1.05 * hr, -0.7 * hr - jo, 0), 0.4 * hr, 0.24 * hr, Mat.Alt, 0.15 * hr);   // the chin
  if (jaw > 0.15) b.ell(hp(0.6 * hr, -0.5 * hr - jo * 0.3, 0), hp(1.05 * hr, -0.55 * hr - jo * 0.5, 0), 0.28 * hr, 0.07 * hr + jo * 0.25, Mat.Flesh, 0.05 * hr);
  for (const z of [1, -1]) {
    b.ball(hp(-0.3 * hr, 0.98 * hr, z * 0.9 * hr), 0.45 * hr, Mat.Accent, 0.15 * hr);                                // the ears
    b.ell(hp(0.5 * hr, 0.5 * hr, z * 0.5 * hr), hp(0.52 * hr, -0.18 * hr, z * 0.88 * hr), 0.2 * hr, 0.42 * hr, Mat.Accent, 0.08 * hr);   // the eye patch
    b.eye(hp(0.62 * hr, 0.14 * hr, z * 0.7 * hr), Math.max(0.12 * hr, 1.25), fr.dv(0.5, 0.1, z * 0.85), closed);
  }
}

/** a bamboo stem: green, with a ring at every node and a few leaves at the cut end */
function bamboo(b: B, a: V3, e: V3, r: number, leaves: boolean): void {
  const n = 4;
  b.cap(a, e, r, r * 0.9, Mat.Body2, r * 0.3);
  for (let i = 1; i < n; i++) b.ball(lerp3(a, e, i / n), r * 1.25, Mat.Body2, r * 0.2);
  if (leaves) for (let i = 0; i < 4; i++) {
    const d = norm(sub(a, e));
    const side: V3 = norm([-d[2], 0, d[0]]);
    const s0 = lerp3(a, e, 0.1 + i * 0.07);
    const t = add(add(s0, mul(d, r * 6)), mul(side, (i % 2 ? 1 : -1) * r * 5));
    b.ell(s0, [t[0], t[1] - r * 3, t[2]], r * 1.3, r * 0.5, Mat.Body2, r * 0.3);
  }
}

export function buildPanda(b: B, p: Pose, L: number): void {
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const turn = turnOf(p);
  const ph = p.t * omega(L);
  const breath = Math.sin(p.t * 2.0 + p.seed * 6) * 0.5 + 0.5;
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  if (walk) {
    const u = L * 0.45;
    const bob = Math.cos(ph * 2) * 0.012;
    const T: Stn[] = [
      { x: -0.62, y: 0.5, ry: 0.24, rz: 0.22 },
      { x: -0.4, y: 0.54, ry: 0.34, rz: 0.3 },
      { x: -0.05, y: 0.56, ry: 0.33, rz: 0.3 },
      { x: 0.32, y: 0.6, ry: 0.36, rz: 0.31 },
      { x: 0.6, y: 0.62, ry: 0.3, rz: 0.26 },
    ].map((s) => ({ ...s, y: s.y + bob }));
    body(b, T, u, Mat.Body, 0.2);
    // the black band over the shoulders
    b.ell([0.3 * u, (T[3].y + 0.05) * u, -0.34 * u], [0.3 * u, (T[3].y + 0.05) * u, 0.34 * u], 0.17 * u, 0.36 * u, Mat.Accent, 0.12 * u);
    const duty = 0.66, stride = 0.5 * u;
    const offs: Record<string, number> = { hn: 0, fn: 0.25, hf: 0.5, ff: 0.75 };
    for (const z of [1, -1]) {
      for (const front of [true, false]) {
        const key = (front ? 'f' : 'h') + (z > 0 ? 'n' : 'f');
        const zs = z * (front ? 0.24 : 0.24) * u;
        const hip: V3 = [(front ? 0.35 : -0.42) * u, (front ? T[3].y - 0.05 : T[1].y - 0.05) * u, zs];
        let fx = (front ? 0.38 : -0.4) * u, fy = 0;
        const s = step(ph, offs[key], duty); fx += s.dx * stride; fy = s.lift * 0.1 * u;
        const foot: V3 = [fx, fy, zs];
        const A: V3 = [foot[0] - 0.02 * u, foot[1] + 0.12 * u, zs];
        const d = Math.hypot(hip[0] - A[0], hip[1] - A[1]);
        const K = ik2(hip, A, d * 0.55, d * 0.52, front ? [-1, 0.1, 0] : [1, 0, 0]);
        b.ell(add(hip, [0, 0.0, 0]), K, 0.15 * u, 0.17 * u, Mat.Accent, 0.1 * u);
        b.cap(K, A, 0.12 * u, 0.1 * u, Mat.Accent, 0.06 * u);
        b.ball(K, 0.12 * u, Mat.Accent, 0.05 * u);
        b.ell([foot[0] - 0.08 * u, foot[1] + 0.06 * u, zs], [foot[0] + 0.12 * u, foot[1] + 0.05 * u, zs], 0.095 * u, 0.065 * u, Mat.Accent, 0.04 * u);
      }
    }
    const H: V3 = [0.98 * u, (0.64 + bob) * u, 0.0];
    b.ball([0.66 * u, 0.62 * u, 0], 0.22 * u, Mat.Body, 0.1 * u);
    const fr = frame(H, 0.3, -0.25);
    pandaHead(b, fr, 0.24 * u, 0, false);
    b.ball([-0.66 * u, 0.5 * u, 0], 0.07 * u, Mat.Body, 0.03 * u);
    return;
  }
  // ----- sitting upright, like in the zoo: haunches on the ground, the arms holding a bamboo stem -----
  const u = L * 0.5;
  const from = b.prims.length;
  const lean = sleep ? 0.1 : 0;
  const bx = (x: number): number => x * u;
  // pelvis and the big round belly, the body leaning back a little
  b.ell([bx(-0.26), bx(0.3), 0], [bx(0.1), bx(0.3), 0], bx(0.38), bx(0.3), Mat.Body, 0.2 * u);
  b.ell([bx(-0.2 - lean), bx(0.3), 0], [bx(0.12 + lean), bx(0.86 - lean * 0.4), 0], bx(0.4 + breath * 0.006), bx(0.36), Mat.Body, 0.25 * u);
  b.ball([bx(0.12 + lean), bx(0.86), 0], bx(0.32), Mat.Body, 0.15 * u);
  // black shoulder band wrapping the upper body, joining the black arms
  b.ell([bx(0.04 + lean), bx(0.8), -bx(0.4)], [bx(0.04 + lean), bx(0.8), bx(0.4)], bx(0.16), bx(0.28), Mat.Accent, 0.1 * u);
  // hind legs: stretched out in front on the ground, soles up
  for (const z of [1, -1]) {
    const hip: V3 = [bx(-0.02), bx(0.22), z * bx(0.28)];
    const foot: V3 = [bx(0.64), bx(0.14), z * bx(0.3)];
    b.cap(hip, foot, bx(0.2), bx(0.12), Mat.Accent, 0.1 * u);
    b.ell([foot[0] - bx(0.02), bx(0.17), foot[2]], [foot[0] + bx(0.16), bx(0.18), foot[2]], bx(0.1), bx(0.1), Mat.Accent, 0.05 * u);
    b.ell([foot[0] + bx(0.12), bx(0.2), foot[2]], [foot[0] + bx(0.2), bx(0.2), foot[2]], bx(0.065), bx(0.06), Mat.Alt, 0.03 * u);   // the pale sole pad
  }
  // arms: the paws hold the bamboo, near the belly (idle), at the mouth (eating)
  const chew = Math.sin(p.t * 7) * 0.5 + 0.5;
  const holdL: V3 = eat ? [bx(0.46), bx(0.9 + chew * 0.02), bx(0.1)] : [bx(0.48), bx(0.58), bx(0.1)];
  const holdR: V3 = eat ? [bx(0.4), bx(0.8), -bx(0.08)] : [bx(0.42), bx(0.5), -bx(0.12)];
  if (!sleep) bamboo(b, [holdL[0] + bx(0.3), holdL[1] - bx(0.42), holdL[2] + bx(0.08)], [holdL[0] - bx(0.06), holdL[1] + bx(0.3), holdL[2] - bx(0.03)], bx(0.04), true);
  for (const z of [1, -1]) {
    const sh: V3 = [bx(0.1 + lean), bx(0.8), z * bx(0.34)];
    const paw: V3 = sleep ? [bx(0.34), bx(0.5), z * bx(0.2)] : z > 0 ? holdL : holdR;
    const el: V3 = [bx(0.26), bx(0.5), z * bx(0.44)];
    b.cap(sh, el, bx(0.16), bx(0.13), Mat.Accent, 0.1 * u);
    b.cap(el, paw, bx(0.13), bx(0.1), Mat.Accent, 0.06 * u);
    b.ball(el, bx(0.14), Mat.Accent, 0.05 * u);
    b.ball(paw, bx(0.115), Mat.Accent, 0.05 * u);
    for (let i = 0; i < 3; i++) b.ball([paw[0] + bx(0.07), paw[1] + bx(0.02), paw[2] + (i - 1) * bx(0.045)], bx(0.04), Mat.Accent, 0.02 * u);
  }
  // the head: big and round, turned a little to the viewer; it dips when eating and drops when asleep
  const H: V3 = [bx(0.24 + lean * 1.5), bx(1.12 - (sleep ? 0.12 : 0)), 0];
  const fr = frame(H, 0.45 + turn * 0.4, eat ? -0.25 : sleep ? -0.5 : -0.1);
  pandaHead(b, fr, 0.26 * u, eat ? chew * 0.7 : 0, closed);
  turnShapes(b, from, 0.5);
}

// ---------- the greater flamingo ----------

/** points along a smooth curve through `pts` (Catmull-Rom), `n` between each pair */
export function spline(pts: V3[], n: number): V3[] {
  const out: V3[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      const q: V3 = [0, 0, 0];
      for (let k = 0; k < 3; k++) q[k] = 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      out.push(q);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

export function buildFlamingo(b: B, p: Pose, L: number): void {
  const u = L * 0.9;
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const ph = p.t * omega(L);
  const breath = Math.sin(p.t * 2.4 + p.seed * 6) * 0.5 + 0.5;
  const turn = turnOf(p);
  const bob = walk ? Math.abs(Math.sin(ph)) * 0.02 : 0;
  const by = 0.82 + bob;
  const from = b.prims.length;
  const lowered = eat ? 0.08 : 0;
  // ----- body: an egg with the tail end low; the folded wings lie over it in layers, the black flight feathers crossing at the back -----
  b.ell([-0.3 * u, (by - 0.04) * u, 0], [0.22 * u, (by + 0.04) * u, 0], 0.145 * u * (1 + breath * 0.012), 0.18 * u, Mat.Body, 0.1 * u);
  b.ball([0.2 * u, (by + 0.02) * u, 0], 0.15 * u, Mat.Body, 0.08 * u);
  b.ell([-0.5 * u, (by - 0.12) * u, 0], [-0.15 * u, (by - 0.02) * u, 0], 0.07 * u, 0.09 * u, Mat.Body, 0.05 * u);   // the tail end
  for (const z of [1, -1]) {
    // the wing: rows of coverts (pink, a deeper red-pink on top), tertials and the black primaries
    for (let i = 0; i < 4; i++) {
      const o = i / 3;
      b.ell([(0.16 - o * 0.03) * u, (by + 0.1 - o * 0.11) * u, z * (0.15 + o * 0.015) * u], [(-0.28 - o * 0.06) * u, (by + 0.01 - o * 0.12) * u, z * (0.15 + o * 0.015) * u], 0.035 * u, 0.1 * u, i % 2 ? Mat.Alt : Mat.Accent, 0.03 * u);
    }
    b.ell([(-0.1) * u, (by - 0.03) * u, z * 0.16 * u], [-0.5 * u, (by - 0.1) * u, z * 0.13 * u], 0.03 * u, 0.055 * u, Mat.Dark, 0.02 * u);
  }
  // ----- legs: long and thin; the backward bend is the ankle -----
  const leg = (z: number, tucked: boolean, off: number): void => {
    const zs = z * 0.07 * u;
    const hip: V3 = [0.0, (by - 0.08) * u, zs];
    let foot: V3 = [0.02 * u, 0.0, zs];
    if (walk && !tucked) {
      const s = step(ph, off, 0.6);
      foot = [0.02 * u + s.dx * 0.35 * u, s.lift * 0.14 * u, zs];
    }
    if (tucked) foot = [0.12 * u, (by - 0.2) * u, zs * 0.6];
    const ank: V3 = tucked ? [-0.1 * u, (by - 0.3) * u, zs * 0.8] : [foot[0] - 0.07 * u, foot[1] + 0.4 * u, zs];
    const d = Math.hypot(hip[0] - ank[0], hip[1] - ank[1]);
    const knee = ik2(hip, ank, d * 0.52, d * 0.52, [1, 0, 0]);
    const lr = Math.max(0.022 * u, 0.6);
    b.cap(hip, knee, lr * 1.5, lr * 1.1, Mat.Accent, 0.02 * u);
    b.cap(knee, ank, lr * 1.1, lr, Mat.Accent, 0.02 * u);
    b.ball(ank, lr * 1.45, Mat.Accent, 0.02 * u);
    b.cap(ank, foot, lr, lr * 0.85, Mat.Accent, 0.02 * u);
    // the webbed foot: three toes and a web
    if (!tucked) {
      for (const dz of [-1, 0, 1]) b.cap([foot[0], foot[1] + 0.3, foot[2]], [foot[0] + 0.13 * u, foot[1] + 0.2, foot[2] + dz * 0.07 * u], lr * 0.8, lr * 0.55, Mat.Accent, 0.01 * u);
      b.ell([foot[0] + 0.02 * u, foot[1] + 0.2, foot[2]], [foot[0] + 0.1 * u, foot[1] + 0.2, foot[2]], 0.07 * u, 0.1, Mat.Alt, 0.01 * u);
    } else {
      b.ell(foot, [foot[0] + 0.1 * u, foot[1] - 0.02 * u, foot[2]], lr * 1.3, lr * 0.9, Mat.Accent, 0.01 * u);
    }
  };
  const oneLeg = !walk && p.seed >= 0;
  leg(1, false, 0);
  leg(-1, oneLeg, 0.5);
  // ----- neck: a long S -----
  const base: V3 = [0.28 * u, (by + 0.1 - lowered) * u, 0];
  let ctrl: V3[];
  if (eat) ctrl = [base, [0.46 * u, (by + 0.02) * u, 0], [0.56 * u, (by - 0.3) * u, 0], [0.6 * u, 0.3 * u, 0], [0.62 * u, 0.12 * u, 0], [0.7 * u, 0.04 * u, 0]];
  else if (sleep) ctrl = [base, [0.4 * u, (by + 0.3) * u, 0.02 * u], [0.28 * u, (by + 0.52) * u, 0.06 * u], [0.1 * u, (by + 0.44) * u, 0.13 * u], [-0.08 * u, (by + 0.32) * u, 0.17 * u], [-0.12 * u, (by + 0.24) * u, 0.18 * u]];
  else ctrl = [base, [0.48 * u, (by + 0.22) * u, 0], [0.54 * u, (by + 0.45) * u, 0], [0.4 * u, (by + 0.68) * u, 0], [0.24 * u + turn * 0.03 * u, (by + 0.82) * u, 0], [0.3 * u + turn * 0.04 * u, (by + 0.96) * u, 0]];
  const pts = spline(ctrl, 5);
  for (let i = 0; i < pts.length - 1; i++) {
    const t0 = i / (pts.length - 1), t1 = (i + 1) / (pts.length - 1);
    b.cap(pts[i], pts[i + 1], lerp(0.075, 0.03, Math.sqrt(t0)) * u, lerp(0.075, 0.03, Math.sqrt(t1)) * u, Mat.Body, 0.05 * u);
  }
  const H = pts[pts.length - 1];
  const dirN = sub(H, pts[pts.length - 3]);
  const pitch = eat ? -1.3 : sleep ? -0.8 : clamp(Math.atan2(dirN[1], dirN[0]) * 0.3 - 0.25, -0.6, 0.1);
  const fr = frame(H, 0.35 + turn * 0.5 + (sleep ? 1.2 : 0), pitch);
  const hp = fr.hp;
  const hr = 0.05 * u;
  b.ell(hp(-0.6 * hr, 0.0, 0), hp(0.7 * hr, 0.0, 0), 0.95 * hr, 0.95 * hr, Mat.Body, 0.04 * u);
  // the bill: thick and pale at the base, bent down, black at the tip
  const bl = 3.6 * hr;
  const m1 = hp(0.9 * hr + bl * 0.4, -0.05 * hr, 0), m2 = hp(0.9 * hr + bl * 0.75, -0.55 * hr, 0), tip = hp(0.8 * hr + bl, -1.5 * hr, 0);
  b.cap(hp(0.4 * hr, -0.1 * hr, 0), m1, 0.78 * hr, 0.72 * hr, Mat.Alt, 0.02 * u);
  b.cap(m1, m2, 0.72 * hr, 0.55 * hr, Mat.Alt, 0.02 * u);
  b.cap(lerp3(m2, tip, 0.25), tip, 0.5 * hr, 0.16 * hr, Mat.Dark, 0.015 * u);
  b.cap(hp(0.5 * hr, -0.55 * hr, 0), hp(0.9 * hr + bl * 0.7, -0.8 * hr, 0), 0.4 * hr, 0.3 * hr, Mat.Alt, 0.015 * u);
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  for (const z of [1, -1]) {
    b.ball(hp(0.25 * hr, 0.3 * hr, z * 0.7 * hr), 0.38 * hr, Mat.Bone, 0.02 * u);   // the pale ring round the eye
    b.eye(hp(0.28 * hr, 0.3 * hr, z * 0.8 * hr), Math.max(0.2 * hr, 0.75), fr.dv(0.3, 0.1, z * 0.9), closed);
  }
  turnShapes(b, from, 0.12);
}

/** Builds a model at its own scale, then resizes it to fill the picture the way the game's size class asks for (so that the animals keep the room they had in the pens). */
function sized(build: (b: B, p: Pose, L: number) => void, k: number): (b: B, p: Pose, L: number) => void {
  return (b, p, L) => {
    const from = b.prims.length;
    build(b, p, L);
    for (let i = from; i < b.prims.length; i++) {
      const q = b.prims[i];
      q.a = mul(q.a, k);
      q.b = q.t === 4 ? q.b : mul(q.b, k);
      q.ra *= k; q.rb *= k; q.k *= k;
    }
  };
}

export const SHOW: Record<string, (b: B, p: Pose, L: number) => void> = {
  'african-lion': sized(buildLion, 1.3),
  'african-elephant': sized(buildElephant, 0.58),
  'giraffe': sized(buildGiraffe, 1.3),
  'giant-panda': sized(buildPanda, 0.9),
  'greater-flamingo': sized(buildFlamingo, 0.7),
};
