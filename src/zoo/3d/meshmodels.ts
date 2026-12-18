// Real 3D models (GLB files made in Meshy AI) for species of the zoo, and the pose maths that moves them. To add an animal: put
// its .glb in public/zoo/models/ and add one line to MESH_MODELS below (docs/zoo-meshes.md says how). Pure data and maths.
import type { PoseName } from './build';

export interface MeshModel {
  /** the file, from the app's base address (public/zoo/models/...) */
  url: string;
  /** size against the drawn 3D animal of the species: 1 is the same, 1.1 a tenth bigger */
  scale: number;
  /** turns the model about the vertical axis (degrees) until it faces to the right of the picture; glTF models face +Z when this is 0 */
  yawOffset: number;
  /** lifts (+) or sinks (-) the model, in the file's own units (0: its lowest point is on the ground) */
  groundY: number;
  /** how much taller than long a squashed sleeping animal is (1 = no squash) */
  sleepSquash?: number;
  /** extra push of the colours (1 = as in the file) */
  gain?: number;
}

/** Keyed by the species id. */
export const MESH_MODELS: Record<string, MeshModel> = {
  'african-lion': { url: 'zoo/models/lion.glb', scale: 1, yawOffset: 90, groundY: 0, sleepSquash: 0.8 },
  'plains-zebra': { url: 'zoo/models/zebra.glb', scale: 1, yawOffset: 90, groundY: 0, sleepSquash: 0.8 },
};

export const hasMesh = (id: string): boolean => Object.prototype.hasOwnProperty.call(MESH_MODELS, id);

/** How the whole model is moved for one picture: offsets in fractions of its height, angles in radians, stretches round the middle of its feet. */
export interface MeshPose { dy: number; yaw: number; pitch: number; roll: number; sx: number; sy: number; sz: number }

export const NEUTRAL: MeshPose = { dy: 0, yaw: 0, pitch: 0, roll: 0, sx: 1, sy: 1, sz: 1 };

/** The walk's speed in radians a second for a size class of animal (the same as the frames of the other animals use, see hook.ts). */
export const walkRate = (size: number): number => {
  const L = [19, 28, 39, 54][Math.max(0, Math.min(3, Math.round(size) - 1))];
  return (9 + (5.5 - 9) * Math.max(0, Math.min(1, L / 54))) * 0.9;
};

/**
 * The pose of a still model at a moment of its cycle. Walk: two small bounces a cycle (a step of each diagonal pair), a sway from
 * side to side, a nod. Idle: still, with a slow turn of the body now and then (frames 1 to 6, tq 0 to 2). Eat: the front goes down and
 * comes up (tq 0 to 1.8). Sleep: lowered and spread, nose down a little. tq < 0 (a blink) is the standing picture. All gentle: nothing
 * moves further than a few percent, so no frame can look broken. The breath is added by the zoo itself when it stamps the picture.
 */
export function meshPose(pose: PoseName | string, tq: number, size: number, m?: Pick<MeshModel, 'sleepSquash'>): MeshPose {
  if (pose === 'walk') {
    const ph = tq * walkRate(size);
    return { dy: 0.018 * (1 - Math.cos(2 * ph)) / 2, yaw: 0.035 * Math.sin(ph), pitch: 0.012 * Math.sin(2 * ph + 1), roll: 0.03 * Math.sin(ph), sx: 1, sy: 1 - 0.008 * (1 + Math.cos(2 * ph)) / 2, sz: 1 };
  }
  if (pose === 'eat') {
    const k = (1 - Math.cos((Math.PI * 2 * Math.max(0, tq)) / 1.8)) / 2;
    return { dy: -0.01 * k, yaw: 0, pitch: -0.13 * k, roll: 0, sx: 1, sy: 1 - 0.03 * k, sz: 1 };
  }
  if (pose === 'sleep') {
    const sq = m?.sleepSquash ?? 0.8;
    return { dy: 0, yaw: 0, pitch: -0.03, roll: 0, sx: 1 + (1 - sq) * 0.45, sy: sq, sz: 1 + (1 - sq) * 0.45 };
  }
  if (tq > 0) return { ...NEUTRAL, yaw: 0.05 * Math.sin((Math.PI * tq) / 2), roll: 0.01 * Math.sin(Math.PI * tq) };
  return NEUTRAL;
}

export type M4 = Float32Array;

/** The 3x3 (row-major as 9 numbers) of yaw about up (y), then pitch about z (nose up when positive), then roll about x, then the stretches: R * S. */
export function poseMatrix(p: MeshPose, yawBase: number): { m: number[]; n: number[] } {
  const rot = (axis: 'x' | 'y' | 'z', a: number): number[] => {
    const c = Math.cos(a), s = Math.sin(a);
    return axis === 'y' ? [c, 0, s, 0, 1, 0, -s, 0, c] : axis === 'z' ? [c, -s, 0, s, c, 0, 0, 0, 1] : [1, 0, 0, 0, c, -s, 0, s, c];
  };
  const mul = (a: number[], b: number[]): number[] => {
    const o = new Array<number>(9).fill(0);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) o[i * 3 + j] += a[i * 3 + k] * b[k * 3 + j];
    return o;
  };
  const S = [p.sx, 0, 0, 0, p.sy, 0, 0, 0, p.sz];
  const Sinv = [1 / p.sx, 0, 0, 0, 1 / p.sy, 0, 0, 0, 1 / p.sz];
  // body = Rpose * S * Rbase: first the turn to face right, then the stretches, then the movement of the pose
  const Rb = rot('y', yawBase);
  const Rpose = mul(rot('y', p.yaw), mul(rot('z', p.pitch), rot('x', p.roll)));
  return { m: mul(Rpose, mul(S, Rb)), n: mul(Rpose, mul(Sinv, Rb)) };
}
