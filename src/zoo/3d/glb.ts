// A small GLB (binary glTF 2.0) reader with no libraries: the JSON and BIN chunks, the first mesh's first triangle primitive
// (positions, normals, texture coordinates, indices) and the pictures it uses (base colour and normal map, as raw file bytes).
// Pure, so it runs in the unit tests too. Only what the zoo's Meshy models need: one mesh, one material, no skin, no animation.

export interface GlbImage { mime: string; bytes: Uint8Array }

export interface GlbMesh {
  pos: Float32Array;
  nor: Float32Array;
  uv: Float32Array;
  idx: Uint16Array | Uint32Array;
  /** the picture of the base colour (null: the material has none, its factor is used) */
  base: GlbImage | null;
  normal: GlbImage | null;
  baseFactor: [number, number, number];
  min: [number, number, number];
  max: [number, number, number];
}

interface Json {
  accessors?: Array<{ bufferView?: number; byteOffset?: number; componentType: number; count: number; type: string; normalized?: boolean }>;
  bufferViews?: Array<{ buffer?: number; byteOffset?: number; byteLength: number; byteStride?: number }>;
  meshes?: Array<{ primitives: Array<{ attributes: Record<string, number>; indices?: number; mode?: number; material?: number }> }>;
  materials?: Array<{ pbrMetallicRoughness?: { baseColorFactor?: number[]; baseColorTexture?: { index: number } }; normalTexture?: { index: number } }>;
  textures?: Array<{ source?: number }>;
  images?: Array<{ mimeType?: string; bufferView?: number }>;
}

const SIZE: Record<string, number> = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
const BYTES: Record<number, number> = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };

export function parseGlb(buf: ArrayBuffer): GlbMesh {
  const dv = new DataView(buf);
  if (buf.byteLength < 20 || dv.getUint32(0, true) !== 0x46546c67) throw new Error('glb: not a GLB file');
  if (dv.getUint32(4, true) !== 2) throw new Error('glb: not glTF 2.0');
  let json: Json | null = null;
  let bin: Uint8Array | null = null;
  const total = Math.min(buf.byteLength, dv.getUint32(8, true));
  for (let o = 12; o + 8 <= total;) {
    const len = dv.getUint32(o, true);
    const type = dv.getUint32(o + 4, true);
    const start = o + 8;
    if (start + len > buf.byteLength) throw new Error('glb: chunk runs past the end');
    if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, start, len))) as Json;
    else if (type === 0x004e4942 && !bin) bin = new Uint8Array(buf, start, len);
    o = start + len + ((4 - (len % 4)) % 4);
  }
  if (!json || !bin) throw new Error('glb: missing JSON or BIN chunk');
  const j = json;
  const data = bin;
  const prim = j.meshes?.[0]?.primitives?.find((p) => (p.mode ?? 4) === 4);
  if (!prim) throw new Error('glb: no triangle mesh');

  /** The numbers of an accessor, as a fresh typed array (honours byteStride). */
  const read = (ai: number | undefined, want: 'f' | 'i'): Float32Array | Uint16Array | Uint32Array => {
    const a = ai === undefined ? undefined : j.accessors?.[ai];
    if (!a || a.bufferView === undefined) throw new Error('glb: bad accessor');
    const v = j.bufferViews?.[a.bufferView];
    if (!v) throw new Error('glb: bad buffer view');
    const n = SIZE[a.type];
    const cb = BYTES[a.componentType];
    if (!n || !cb) throw new Error('glb: unsupported accessor');
    const stride = v.byteStride && v.byteStride > 0 ? v.byteStride : n * cb;
    const base = (v.byteOffset ?? 0) + (a.byteOffset ?? 0);
    if (base + (a.count - 1) * stride + n * cb > data.byteLength) throw new Error('glb: accessor runs past the data');
    const d = new DataView(data.buffer, data.byteOffset, data.byteLength);
    const get = (off: number): number => {
      switch (a.componentType) {
        case 5126: return d.getFloat32(off, true);
        case 5125: return d.getUint32(off, true);
        case 5123: return d.getUint16(off, true);
        case 5122: return d.getInt16(off, true);
        case 5121: return d.getUint8(off);
        default: return d.getInt8(off);
      }
    };
    const norm = a.normalized ? (a.componentType === 5121 ? 255 : a.componentType === 5123 ? 65535 : a.componentType === 5120 ? 127 : 32767) : 1;
    const out = want === 'f' ? new Float32Array(a.count * n) : a.count * n > 0 && a.componentType === 5125 ? new Uint32Array(a.count * n) : new Uint16Array(a.count * n);
    for (let i = 0; i < a.count; i++) for (let k = 0; k < n; k++) out[i * n + k] = get(base + i * stride + k * cb) / norm;
    return out;
  };

  const pos = read(prim.attributes.POSITION, 'f') as Float32Array;
  const count = pos.length / 3;
  const nor = prim.attributes.NORMAL !== undefined ? (read(prim.attributes.NORMAL, 'f') as Float32Array) : new Float32Array(count * 3).fill(0);
  const uv = prim.attributes.TEXCOORD_0 !== undefined ? (read(prim.attributes.TEXCOORD_0, 'f') as Float32Array) : new Float32Array(count * 2);
  let idx: Uint16Array | Uint32Array;
  if (prim.indices !== undefined) idx = read(prim.indices, 'i') as Uint16Array | Uint32Array;
  else { idx = new Uint32Array(count); for (let i = 0; i < count; i++) idx[i] = i; }
  if (idx.length % 3 !== 0) throw new Error('glb: index count is not a multiple of 3');
  for (let i = 0; i < idx.length; i++) if (idx[i] >= count) throw new Error('glb: index out of range');
  // no normals in the file: smooth ones from the faces
  if (prim.attributes.NORMAL === undefined) {
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
      const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
      const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      for (const q of [a, b, c]) { nor[q] += nx; nor[q + 1] += ny; nor[q + 2] += nz; }
    }
    for (let i = 0; i < count; i++) {
      const l = Math.hypot(nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]) || 1;
      nor[i * 3] /= l; nor[i * 3 + 1] /= l; nor[i * 3 + 2] /= l;
    }
  }

  const min: [number, number, number] = [Infinity, Infinity, Infinity];
  const max: [number, number, number] = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < count; i++) for (let k = 0; k < 3; k++) { const x = pos[i * 3 + k]; if (x < min[k]) min[k] = x; if (x > max[k]) max[k] = x; }

  const imageOf = (texIndex: number | undefined): GlbImage | null => {
    if (texIndex === undefined) return null;
    const im = j.images?.[j.textures?.[texIndex]?.source ?? -1];
    if (!im || im.bufferView === undefined) return null;
    const v = j.bufferViews?.[im.bufferView];
    if (!v) return null;
    const o = v.byteOffset ?? 0;
    if (o + v.byteLength > data.byteLength) throw new Error('glb: picture runs past the data');
    return { mime: im.mimeType ?? 'image/png', bytes: data.slice(o, o + v.byteLength) };
  };
  const mat = j.materials?.[prim.material ?? 0];
  const bf = mat?.pbrMetallicRoughness?.baseColorFactor ?? [1, 1, 1, 1];
  return {
    pos, nor, uv, idx,
    base: imageOf(mat?.pbrMetallicRoughness?.baseColorTexture?.index),
    normal: imageOf(mat?.normalTexture?.index),
    baseFactor: [bf[0], bf[1], bf[2]],
    min, max,
  };
}
