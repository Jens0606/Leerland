import { describe, expect, it } from 'vitest';
import { parseGlb } from '../src/zoo/3d/glb';
import { MESH_MODELS, NEUTRAL, hasMesh, meshPose, poseMatrix, walkRate } from '../src/zoo/3d/meshmodels';
import { SPECIES } from '../src/zoo/species/index';
import { existsSync, readFileSync } from 'node:fs';

/** A tiny GLB by hand: one triangle with positions, normals, uvs (strided) and 16 bit indices, and a 4 byte "picture". */
function tinyGlb(opts: { indices?: 'u16' | 'u32'; noNormals?: boolean } = {}): ArrayBuffer {
  const pos = [0, 0, 0, 1, 0, 0, 0, 2, 0];
  const nor = [0, 0, 1, 0, 0, 1, 0, 0, 1];
  const uv = [0, 0, 1, 0, 0, 1];
  const bin: number[] = [];
  const f32 = (a: number[]): Uint8Array => new Uint8Array(new Float32Array(a).buffer);
  const push = (b: Uint8Array): { off: number; len: number } => { while (bin.length % 4) bin.push(0); const off = bin.length; bin.push(...b); return { off, len: b.length }; };
  const vp = push(f32(pos));
  const vn = push(f32(nor));
  const vu = push(f32(uv));
  const vi = push(opts.indices === 'u32' ? new Uint8Array(new Uint32Array([0, 1, 2]).buffer) : new Uint8Array(new Uint16Array([0, 1, 2]).buffer));
  const vm = push(new Uint8Array([1, 2, 3, 4]));
  const attributes: Record<string, number> = { POSITION: 0, TEXCOORD_0: 2 };
  if (!opts.noNormals) attributes.NORMAL = 1;
  const json = {
    asset: { version: '2.0' },
    accessors: [
      { bufferView: 0, componentType: 5126, count: 3, type: 'VEC3' },
      { bufferView: 1, componentType: 5126, count: 3, type: 'VEC3' },
      { bufferView: 2, componentType: 5126, count: 3, type: 'VEC2' },
      { bufferView: 3, componentType: opts.indices === 'u32' ? 5125 : 5123, count: 3, type: 'SCALAR' },
    ],
    bufferViews: [vp, vn, vu, vi, vm].map((v) => ({ buffer: 0, byteOffset: v.off, byteLength: v.len })),
    meshes: [{ primitives: [{ attributes, indices: 3, mode: 4, material: 0 }] }],
    materials: [{ pbrMetallicRoughness: { baseColorTexture: { index: 0 }, baseColorFactor: [0.5, 0.25, 1, 1] } }],
    textures: [{ source: 0 }],
    images: [{ mimeType: 'image/png', bufferView: 4 }],
  };
  let js = new TextEncoder().encode(JSON.stringify(json));
  if (js.length % 4) { const p = new Uint8Array(js.length + (4 - (js.length % 4))).fill(32); p.set(js); js = p; }
  while (bin.length % 4) bin.push(0);
  const total = 12 + 8 + js.length + 8 + bin.length;
  const out = new Uint8Array(total);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546c67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true);
  dv.setUint32(12, js.length, true); dv.setUint32(16, 0x4e4f534a, true); out.set(js, 20);
  const o = 20 + js.length;
  dv.setUint32(o, bin.length, true); dv.setUint32(o + 4, 0x004e4942, true); out.set(bin, o + 8);
  return out.buffer;
}

describe('GLB reader', () => {
  it('reads a tiny model: positions, normals, uvs, indices, picture, box', () => {
    const m = parseGlb(tinyGlb());
    expect(m.pos.length).toBe(9);
    expect(Array.from(m.idx)).toEqual([0, 1, 2]);
    expect(m.idx).toBeInstanceOf(Uint16Array);
    expect(Array.from(m.uv)).toEqual([0, 0, 1, 0, 0, 1]);
    expect(Array.from(m.nor.slice(0, 3))).toEqual([0, 0, 1]);
    expect(m.min).toEqual([0, 0, 0]);
    expect(m.max).toEqual([1, 2, 0]);
    expect(m.base?.mime).toBe('image/png');
    expect(Array.from(m.base?.bytes ?? [])).toEqual([1, 2, 3, 4]);
    expect(m.normal).toBeNull();
    expect(m.baseFactor).toEqual([0.5, 0.25, 1]);
  });
  it('reads 32 bit indices and makes normals when the file has none', () => {
    const m = parseGlb(tinyGlb({ indices: 'u32', noNormals: true }));
    expect(m.idx).toBeInstanceOf(Uint32Array);
    expect(Array.from(m.nor.slice(0, 3))).toEqual([0, 0, 1]);
  });
  it('refuses what is not a GLB', () => {
    expect(() => parseGlb(new ArrayBuffer(8))).toThrow();
    const bad = new Uint8Array(tinyGlb());
    bad[0] = 0;
    expect(() => parseGlb(bad.buffer)).toThrow(/not a GLB/);
    expect(() => parseGlb(tinyGlb().slice(0, 60))).toThrow();
  });
  it('reads the real lion file', () => {
    const f = 'public/zoo/models/lion.glb';
    if (!existsSync(f)) return;
    const b = readFileSync(f);
    const m = parseGlb(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
    expect(m.pos.length / 3).toBeGreaterThan(50000);
    expect(m.idx.length / 3).toBeGreaterThan(100000);
    expect(m.base).not.toBeNull();
    // the long axis is z, up is y
    expect(m.max[2] - m.min[2]).toBeGreaterThan(m.max[0] - m.min[0]);
  });
});

describe('mesh registry', () => {
  it('names species that exist, with sensible numbers and a file that is there', () => {
    const ids = new Set(SPECIES.map((s) => s.id));
    for (const [id, m] of Object.entries(MESH_MODELS)) {
      expect(ids.has(id), id).toBe(true);
      expect(m.url).toMatch(/\.glb$/);
      expect(m.scale).toBeGreaterThan(0.3);
      expect(m.scale).toBeLessThan(3);
      expect(existsSync(`public/${m.url}`), m.url).toBe(true);
    }
    expect(hasMesh('african-lion')).toBe(true);
    expect(hasMesh('giraffe')).toBe(false);
    expect(hasMesh('toString')).toBe(false);
  });
});

describe('mesh pose maths', () => {
  it('stands still when idle and for a blink', () => {
    expect(meshPose('idle', 0, 3)).toEqual(NEUTRAL);
    expect(meshPose('idle', -1, 3)).toEqual(NEUTRAL);
  });
  it('walks in a loop: the cycle comes back to where it started', () => {
    const a = meshPose('walk', 0, 3);
    const b = meshPose('walk', (Math.PI * 2) / walkRate(3), 3);
    for (const k of Object.keys(a) as Array<keyof typeof a>) expect(b[k]).toBeCloseTo(a[k], 9);
  });
  it('keeps every pose small enough that no frame can look broken', () => {
    for (const pose of ['idle', 'walk', 'eat', 'sleep']) {
      for (let tq = -1; tq <= 2; tq += 0.05) {
        const p = meshPose(pose, tq, 3);
        expect(Math.abs(p.dy)).toBeLessThan(0.03);
        expect(Math.abs(p.yaw)).toBeLessThan(0.1);
        expect(Math.abs(p.pitch)).toBeLessThan(0.16);
        expect(Math.abs(p.roll)).toBeLessThan(0.05);
        for (const s of [p.sx, p.sy, p.sz]) { expect(s).toBeGreaterThan(0.7); expect(s).toBeLessThan(1.2); }
      }
    }
  });
  it('lies lower and wider when asleep, and dips the nose to eat', () => {
    const s = meshPose('sleep', 0, 3, { sleepSquash: 0.8 });
    expect(s.sy).toBeCloseTo(0.8);
    expect(s.sx).toBeGreaterThan(1);
    expect(meshPose('eat', 0.9, 3).pitch).toBeLessThan(-0.1);
    expect(meshPose('eat', 0, 3).pitch).toBeCloseTo(0);
  });
  it('matrices: the neutral pose with a quarter turn takes +z to +x, and normals stay unit length', () => {
    const { m, n } = poseMatrix(NEUTRAL, Math.PI / 2);
    // M * (0,0,1)
    expect([m[2], m[5], m[8]].map((x) => Math.round(x * 1000) / 1000)).toEqual([1, 0, 0]);
    const p = poseMatrix({ ...NEUTRAL, sy: 0.8, sx: 1.1, pitch: -0.1 }, 1.2);
    for (let c = 0; c < 3; c++) {
      const v = [p.n[c], p.n[3 + c], p.n[6 + c]];
      expect(Math.hypot(...v)).toBeGreaterThan(0.8);
    }
    expect(n.length).toBe(9);
  });
});
