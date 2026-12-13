// Animals that stand or sit upright: kangaroos and wallabies (long feet, a thick tail they lean on), meerkats and prairie dogs
// (sentinels), the koala (sitting, hugging a branch). One builder; the head is the mammal head of family-mam.ts.
import { B, type Pose } from './build';
import { frame, type Ctx, type HeroSpec } from './hero';
import { HERO_BIRDS } from './hero-bird';
import { mamHead, type MamSpec } from './family-mam';
import { Mat, type V3 } from './model';
import { lerp3 } from './vec';

interface Upright {
  /** torso length, radii (chest, hips), lean of the torso forward (share of L) */
  torso: number; cr: number; rr: number; lean: number;
  /** hind leg: thigh, shin and foot lengths; arm length */
  thigh: number; shin: number; foot: number; arm: number; legR: number;
  tail: { len: number; r0: number; r1: number; rest: boolean };
  head: MamSpec;
  /** hops when walking, sits (legs folded) */
  hop?: boolean; sit?: boolean;
  /** hands to the chest like a meerkat */
  beg?: boolean;
}

function build(b: B, p: Pose, Lpx: number, U: Upright): void {
  const L = Lpx;
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const ph = p.t * 5.5;
  const hop = U.hop && walk ? Math.abs(Math.sin(ph)) : 0;
  const breath = Math.sin(p.t * 2.4 + p.seed * 6) * 0.5 + 0.5;
  const legH = (U.thigh * 0.55 + U.shin * 0.7) * L;
  const baseY = U.sit ? U.foot * L * 0.4 + U.rr * L * 0.4 : legH * 0.9 + U.foot * L * 0.1;
  const P: V3 = [-0.03 * L, baseY + hop * 0.12 * L + (sleep ? -0.03 * L : 0), 0];
  const lean = (walk && U.hop ? U.lean * 1.6 : eat ? U.lean * 1.4 : sleep ? U.lean * 2.0 : U.lean) * L;
  const S: V3 = [P[0] + lean, P[1] + U.torso * L * (sleep ? 0.8 : 1), 0];
  // body, hips and chest
  b.ell(P, lerp3(P, S, 0.55), U.rr * L * 0.9, U.rr * L, Mat.Body, 7);
  b.ell(lerp3(P, S, 0.4), S, U.cr * L * (1 + breath * 0.01), U.cr * L, Mat.Body, 7);
  b.ell([P[0] + 0.01 * L, P[1] - U.rr * L * 0.3, 0], lerp3(P, S, 0.9), U.rr * L * 0.55, U.cr * L * 0.7, Mat.Alt, 3);   // the pale belly
  // hind legs: thigh, shin, a long foot
  for (const z of [1, -1]) {
    const hz = z * U.rr * L * 0.75;
    const hip: V3 = [P[0] + 0.02 * L, P[1] - U.rr * L * 0.2, hz];
    const knee: V3 = [hip[0] + (U.sit ? 0.08 : 0.07) * L, hip[1] - U.thigh * L * (U.sit ? 0.3 : 0.6), hz * 1.1];
    const ankle: V3 = [knee[0] - (U.sit ? 0.0 : 0.07) * L, U.sit ? U.foot * L * 0.3 : Math.max(0.5, U.foot * L * 0.12 + (hop > 0.3 ? hop * 0.05 * L : 0)), hz * 1.05];
    b.ell(hip, knee, U.legR * L * 1.6, U.legR * L * 2.0, Mat.Body, 4);
    b.cap(knee, ankle, U.legR * L * 0.9, U.legR * L * 0.6, Mat.Body, 2);
    b.ball(knee, U.legR * L * 1.1, Mat.Body, 1.5);
    const toe: V3 = [ankle[0] + U.foot * L, Math.max(0.5, ankle[1] * 0.5), ankle[2]];
    b.cap(ankle, toe, U.legR * L * 0.7, U.legR * L * 0.45, Mat.Accent, 1.0);
    b.ball(toe, U.legR * L * 0.45 + 0.2, Mat.Dark, 0.3);
  }
  // arms
  for (const z of [1, -1]) {
    const sh: V3 = [S[0] + 0.02 * L, S[1] - U.cr * L * 0.4, z * U.cr * L * 0.8];
    const hand: V3 = U.sit ? [S[0] + 0.07 * L, S[1] - U.cr * L * 0.2, z * U.cr * L * 0.35]
      : eat || U.beg ? [S[0] + 0.07 * L, S[1] - U.cr * L * 0.2, z * U.cr * L * 0.5]
        : [S[0] + 0.05 * L + (walk ? 0.02 * L : 0), S[1] - U.arm * L, z * U.cr * L * 0.9];
    const el: V3 = lerp3(sh, hand, 0.5);
    el[2] += z * 0.01 * L;
    b.cap(sh, el, U.legR * L * 0.9, U.legR * L * 0.7, Mat.Body, 2);
    b.cap(el, hand, U.legR * L * 0.7, U.legR * L * 0.55, Mat.Body, 1.5);
    b.ball(hand, U.legR * L * 0.55 + 0.2, Mat.Accent, 0.6);
  }
  // the tail: thick, lies back and rests on the ground (or whips)
  if (U.tail.len > 0) {
    const pts: V3[] = [];
    const n = 6;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const sw = Math.sin(p.t * 1.5 + p.seed * 5) * 0.03 * L * t;
      pts.push([P[0] - 0.02 * L - t * U.tail.len * L, U.tail.rest ? Math.max(0.6, (P[1] - U.rr * L * 0.5) * (1 - t) ** 1.5 + 0.6) : P[1] - U.rr * L * 0.3 + Math.sin(t * 2.5) * 0.08 * L, sw]);
    }
    for (let i = 0; i < n; i++) b.cap(pts[i], pts[i + 1], U.tail.r0 * L * (1 - i / n * 0.8) + 0.2, U.tail.r0 * L * (1 - (i + 1) / n * 0.8) + 0.2, Mat.Body, 2);
  }
  // head
  const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
  const hr = U.head.head * L;
  const H: V3 = [S[0] + 0.03 * L + (eat ? 0.03 * L : 0), S[1] + U.cr * L * 0.6 + hr * 0.7 - (eat ? 0.04 * L : 0) - (sleep ? 0.04 * L : 0), 0];
  b.cap(lerp3(P, S, 0.85), H, U.cr * L * 0.85, hr * 0.8, Mat.Body, 4);
  const yaw = (U.head.yaw ?? 0.8) + turn * 0.4;
  const fr = frame(H, yaw, eat ? -0.35 : sleep ? -0.5 : 0.0);
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  const ctx = { b, p, S: {} as HeroSpec, L, fr, hr, jaw: eat ? (Math.sin(p.t * 7) * 0.5 + 0.5) * 0.6 : 0, closed, N0: S, Hc: H, nk: [], C: S, R: P, cr: U.cr * L, rr: U.rr * L, walk, eat, sleep, ph, turn } as unknown as Ctx;
  mamHead(ctx, U.head);
}

const mk = (u: Upright) => (b: B, p: Pose, L: number): void => build(b, p, L, u);

const roo = (big: number, tailLen: number): Upright => ({
  torso: 0.3 * big, cr: 0.075 * big, rr: 0.1 * big, lean: 0.05, thigh: 0.22 * big, shin: 0.22 * big, foot: 0.17 * big, arm: 0.1 * big, legR: 0.026 * big,
  tail: { len: tailLen, r0: 0.045 * big, r1: 0.01, rest: true }, hop: true,
  head: { head: 0.065 * big, snout: 1.1, snoutR: 0.4, ear: 'long', earS: 1.2, pale: true, nose: 0.2, yaw: 0.8 },
});

Object.assign(HERO_BIRDS, {
  'red-kangaroo': mk(roo(1.0, 0.5)),
  'red-necked-wallaby': mk(roo(0.85, 0.42)),
  'quokka': mk({ ...roo(0.6, 0.18), head: { head: 0.065 * 0.8, snout: 0.5, snoutR: 0.5, ear: 'round', earS: 0.8, yaw: 0.8 } }),
  'meerkat': mk({ torso: 0.32, cr: 0.07, rr: 0.075, lean: 0.0, thigh: 0.1, shin: 0.1, foot: 0.1, arm: 0.1, legR: 0.022, tail: { len: 0.35, r0: 0.02, r1: 0.008, rest: false }, beg: true, sit: true,
    head: { head: 0.075, snout: 0.7, snoutR: 0.45, ear: 'small', mask: true, yaw: 0.8 } }),
  'prairie-dog': mk({ torso: 0.3, cr: 0.09, rr: 0.1, lean: 0.0, thigh: 0.08, shin: 0.08, foot: 0.08, arm: 0.1, legR: 0.024, tail: { len: 0.12, r0: 0.02, r1: 0.008, rest: false }, beg: true, sit: true,
    head: { head: 0.085, snout: 0.35, snoutR: 0.6, ear: 'small', yaw: 0.8 } }),
  'koala': mk({ torso: 0.3, cr: 0.11, rr: 0.12, lean: 0.01, thigh: 0.1, shin: 0.1, foot: 0.08, arm: 0.12, legR: 0.03, tail: { len: 0, r0: 0, r1: 0, rest: true }, sit: true,
    head: { head: 0.1, snout: 0.25, snoutR: 0.85, ear: 'round', earS: 1.6, pale: false, nose: 0.3, cheek: 0.6, yaw: 0.8 } }),
});
