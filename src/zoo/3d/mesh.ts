// The mesh side of the 3D animals: loads a GLB (glb.ts), keeps it on the GPU and draws it into a picture the same way the shape
// renderer does (renderer.ts): the same camera (model.ts), the same picture units and anchor (the point on the ground below the
// animal is 0,0), the same sun and the same soft look (warm key with a wrap, cool fill, a bounce from the grass, a bright rim,
// coloured shadows, tone curve). The pictures go into the same cache as every other animal's (provider.ts); nothing here runs per frame.
import { type Cam, camera } from './model';
import { type GlbMesh, parseGlb } from './glb';
import { type MeshModel, type MeshPose, poseMatrix } from './meshmodels';
import type { Rendered } from './renderer';

/** A model as the zoo uses it: the mesh, its pictures (decoded) and where the middle of its feet is. */
export interface MeshAsset {
  mesh: GlbMesh;
  base: ImageBitmap | null;
  normal: ImageBitmap | null;
  /** the middle of the feet (x, z) and the lowest point (y), in the file's units */
  cx: number; cy: number; cz: number;
  /** the height of the model in the file's units */
  height: number;
}

const loads = new Map<string, Promise<MeshAsset>>();
export const loadState = new Map<string, 'loading' | 'ready' | 'failed'>();
const assets = new Map<string, MeshAsset>();

/** The decoded model for an id once it is loaded, else null. */
export const assetOf = (id: string): MeshAsset | null => assets.get(id) ?? null;

export function describe(mesh: GlbMesh, base: ImageBitmap | null, normal: ImageBitmap | null): MeshAsset {
  // the middle of the body (the tail and the head would pull a bounding box off to one side): the average of the vertices that are low (the legs)
  const n = mesh.pos.length / 3;
  const lo = mesh.min[1], h = mesh.max[1] - mesh.min[1];
  let sx = 0, sz = 0, c = 0;
  for (let i = 0; i < n; i++) {
    if (mesh.pos[i * 3 + 1] < lo + h * 0.5) { sx += mesh.pos[i * 3]; sz += mesh.pos[i * 3 + 2]; c++; }
  }
  return { mesh, base, normal, cx: c ? sx / c : (mesh.min[0] + mesh.max[0]) / 2, cy: lo, cz: c ? sz / c : (mesh.min[2] + mesh.max[2]) / 2, height: h };
}

const decode = async (im: { mime: string; bytes: Uint8Array } | null): Promise<ImageBitmap | null> => {
  if (!im) return null;
  const blob = new Blob([im.bytes as BlobPart], { type: im.mime });
  return createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
};

/** Fetches and decodes a model once (later calls share the answer). `url` is relative to the app's base address. */
export function loadMesh(id: string, url: string): Promise<MeshAsset> {
  const hit = loads.get(id);
  if (hit) return hit;
  loadState.set(id, 'loading');
  const base = typeof import.meta !== 'undefined' && (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/';
  const p = (async () => {
    const res = await fetch(/^https?:|^blob:|^data:/.test(url) ? url : base + url);
    if (!res.ok) throw new Error(`mesh ${id}: ${res.status}`);
    const mesh = parseGlb(await res.arrayBuffer());
    const [b, nrm] = await Promise.all([decode(mesh.base), decode(mesh.normal)]);
    const a = describe(mesh, b, nrm);
    assets.set(id, a);
    loadState.set(id, 'ready');
    return a;
  })();
  p.catch(() => { loadState.set(id, 'failed'); });
  loads.set(id, p);
  return p;
}

const VERT = `#version 300 es
precision highp float;
in vec3 aPos; in vec3 aNor; in vec2 aUv;
uniform mat3 uM; uniform mat3 uN;
uniform vec3 uOff; uniform float uS; uniform vec3 uT;
uniform vec3 uR; uniform vec3 uU; uniform vec3 uC;
uniform vec4 uView; uniform vec2 uSize;
out vec3 vP; out vec3 vN; out vec2 vUv;
void main() {
  vec3 P = uM * ((aPos + uOff) * uS) + uT;
  vec3 N = normalize(uN * aNor);
  vP = P; vN = N; vUv = aUv;
  float sx = dot(P, uR);
  float sy = -dot(P, uU);
  float px = uView.x + sx * uView.z;
  float py = uView.y + sy * uView.z;
  gl_Position = vec4(px / uSize.x * 2.0 - 1.0, 1.0 - py / uSize.y * 2.0, -dot(P, uC) / 1000.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
in vec3 vP; in vec3 vN; in vec2 vUv;
uniform sampler2D uBase; uniform sampler2D uNrm;
uniform float uHasNrm; uniform vec3 uBaseF;
uniform vec3 uR; uniform vec3 uU; uniform vec3 uC; uniform vec3 uLightDir;
uniform float uGain; uniform float uH;
out vec4 outColor;
vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }
void main() {
  vec3 n = normalize(vN);
  // the model is double sided: a back face is turned to face the viewer
  if (dot(n, uC) < 0.0) n = -n;
  if (uHasNrm > 0.5) {
    vec3 dp1 = dFdx(vP), dp2 = dFdy(vP);
    vec2 du1 = dFdx(vUv), du2 = dFdy(vUv);
    vec3 dp2p = cross(dp2, n), dp1p = cross(n, dp1);
    vec3 T = dp2p * du1.x + dp1p * du2.x;
    vec3 B = dp2p * du1.y + dp1p * du2.y;
    float inv = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-12);
    vec3 tn = texture(uNrm, vUv).xyz * 2.0 - 1.0;
    tn.xy *= 0.55;
    vec3 nm = normalize(T * inv * tn.x + B * inv * tn.y + n * tn.z);
    if (dot(nm, n) > 0.2) n = nm;
  }
  vec4 tex = texture(uBase, vUv);
  vec3 alb = toLinear(tex.rgb * uBaseF) * uGain;
  float fuzz = 0.7;
  vec3 L = normalize(uLightDir);
  vec3 V = uC;
  float ndl = dot(n, L);
  float wrap = 0.42 + 0.35 * fuzz;
  float diff = clamp((ndl + wrap) / (1.0 + wrap), 0.0, 1.0);
  diff *= diff * (3.0 - 2.0 * diff) * 0.5 + 0.5 * diff;
  // the low parts (legs, belly) are in the shade of the body and the ground bounces dark: no shadow tracing, just a height ramp
  float gro = mix(0.74, 1.0, smoothstep(0.0, uH * 0.4, vP.y));
  float amb = gro;
  vec3 sky = vec3(0.50, 0.62, 0.92);
  vec3 grd = vec3(0.46, 0.40, 0.24);
  vec3 hemi = mix(grd, sky, n.y * 0.5 + 0.5);
  vec3 keyC = vec3(1.0, 0.8, 0.55) * 1.3;
  vec3 fillD = normalize(uR * 0.7 + uC * 0.5 + uU * 0.1);
  vec3 fillC = vec3(0.55, 0.65, 0.95) * 0.30;
  vec3 rimD = normalize(L * 0.6 - uC * 0.9 + uU * 0.3);
  vec3 col = alb * hemi * amb;
  col += alb * keyC * diff * (0.85 + 0.15 * amb);
  col += alb * fillC * clamp(dot(n, fillD) * 0.5 + 0.5, 0.0, 1.0) * amb;
  float bounce = clamp(-n.y * 0.7 + 0.3, 0.0, 1.0) * (1.0 - smoothstep(0.0, uH * 0.5, vP.y));
  col += alb * vec3(0.55, 0.62, 0.28) * bounce * 0.35;
  float term = smoothstep(-0.35, 0.05, ndl) * (1.0 - smoothstep(0.05, 0.55, ndl));
  col += alb * vec3(1.0, 0.45, 0.25) * term * 0.16 * (0.4 + fuzz) * amb;
  float ndv = clamp(dot(n, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 2.2);
  float rimLight = clamp(dot(n, rimD) * 0.5 + 0.5, 0.0, 1.0);
  col += (alb * 0.8 + 0.1) * fres * pow(rimLight, 2.0) * (0.7 + 1.6 * fuzz) * (0.5 + 0.5 * amb) * mix(vec3(1.0, 0.86, 0.62), alb * 2.4 + 0.25, 0.4) * 1.9;
  vec3 H = normalize(L + V);
  float ndh = clamp(dot(n, H), 0.0, 1.0);
  col += keyC * pow(ndh, 14.0) * 0.12 * smoothstep(-0.05, 0.25, ndl);
  float shd = 1.0 - clamp(diff, 0.0, 1.0);
  col += alb * (alb * 1.6 + vec3(0.05, 0.02, 0.08)) * vec3(0.9, 0.5, 0.75) * shd * 0.3 * (0.4 + 0.6 * amb);
  col = col / (1.0 + col * 0.18);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.0));
  float lum = dot(col, vec3(0.3, 0.59, 0.11));
  col = mix(vec3(lum), col, 1.2);
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.35);
  col *= mix(vec3(1.0), vec3(1.04, 1.0, 0.94), lum);
  outColor = vec4(col, 1.0);
}`;

interface Gpu { vao: WebGLVertexArrayObject; bufs: WebGLBuffer[]; base: WebGLTexture; nrm: WebGLTexture; n: number; type: number }

export interface MeshOpts {
  /** pixels a picture unit */
  res: number;
  /** picture units a unit of the file (set from the drawn animal's size, see provider.ts) */
  unit: number;
  flip?: boolean;
  gain?: number;
  cam?: Cam;
  yaw: number;
  groundY: number;
}

export class MeshRenderer {
  private gl: WebGL2RenderingContext;
  private prog: WebGLProgram;
  private loc = new Map<string, WebGLUniformLocation | null>();
  private gpu = new Map<MeshAsset, Gpu>();
  readonly canvas: HTMLCanvasElement;
  lost = false;

  private constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, prog: WebGLProgram) {
    this.canvas = canvas;
    this.gl = gl;
    this.prog = prog;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
  }

  /** null when there is no WebGL2 or the shaders do not build. */
  static create(): MeshRenderer | null {
    try {
      if (typeof document === 'undefined') return null;
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: true, stencil: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
      if (!gl) return null;
      const sh = (type: number, src: string): WebGLShader | null => {
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { if (typeof console !== 'undefined') console.warn('mesh shader:', gl.getShaderInfoLog(s)); return null; }
        return s;
      };
      const vs = sh(gl.VERTEX_SHADER, VERT);
      const fs = sh(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return null;
      const prog = gl.createProgram();
      if (!prog) return null;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.bindAttribLocation(prog, 0, 'aPos');
      gl.bindAttribLocation(prog, 1, 'aNor');
      gl.bindAttribLocation(prog, 2, 'aUv');
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
      return new MeshRenderer(canvas, gl, prog);
    } catch {
      return null;
    }
  }

  private u(name: string): WebGLUniformLocation | null {
    let l = this.loc.get(name);
    if (l === undefined) { l = this.gl.getUniformLocation(this.prog, name); this.loc.set(name, l); }
    return l;
  }

  private upload(a: MeshAsset): Gpu | null {
    const hit = this.gpu.get(a);
    if (hit) return hit;
    const { gl } = this;
    const vao = gl.createVertexArray();
    if (!vao) return null;
    gl.bindVertexArray(vao);
    const bufs: WebGLBuffer[] = [];
    const attr = (loc: number, data: Float32Array, size: number): void => {
      const b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      bufs.push(b);
    };
    attr(0, a.mesh.pos, 3);
    attr(1, a.mesh.nor, 3);
    attr(2, a.mesh.uv, 2);
    const ib = gl.createBuffer()!;
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, a.mesh.idx, gl.STATIC_DRAW);
    bufs.push(ib);
    const tex = (bmp: ImageBitmap | null, white: [number, number, number]): WebGLTexture => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      if (bmp) {
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
        gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      } else {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([white[0], white[1], white[2], 255]));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      }
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
      return t;
    };
    const g: Gpu = { vao, bufs, base: tex(a.base, [255, 255, 255]), nrm: tex(a.normal, [128, 128, 255]), n: a.mesh.idx.length, type: a.mesh.idx instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT };
    this.gpu.set(a, g);
    return g;
  }

  /** The matrix, shift and the rectangle (picture units, y down, anchor at 0,0) that the model takes up on the screen in a pose. */
  frame(a: MeshAsset, pose: MeshPose, o: MeshOpts): { m: number[]; n: number[]; t: [number, number, number]; off: [number, number, number]; rect: { x0: number; y0: number; x1: number; y1: number } } {
    const cam = o.cam ?? camera();
    const { m, n } = poseMatrix(pose, o.yaw);
    const off: [number, number, number] = [-a.cx, -a.cy + o.groundY, -a.cz];
    const t: [number, number, number] = [0, pose.dy * a.height * o.unit, 0];
    const p = a.mesh.pos;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    // (a shift of the whole model on the screen is a shift of every vertex: the middle row of M gives the height)
    const rx = cam.r, uy = cam.u;
    const ax = m[0] * rx[0] + m[3] * rx[1] + m[6] * rx[2], ay = m[1] * rx[0] + m[4] * rx[1] + m[7] * rx[2], az = m[2] * rx[0] + m[5] * rx[1] + m[8] * rx[2];
    const bx = m[0] * uy[0] + m[3] * uy[1] + m[6] * uy[2], by = m[1] * uy[0] + m[4] * uy[1] + m[7] * uy[2], bz = m[2] * uy[0] + m[5] * uy[1] + m[8] * uy[2];
    const tx = t[0] * rx[0] + t[1] * rx[1] + t[2] * rx[2], ty = t[0] * uy[0] + t[1] * uy[1] + t[2] * uy[2];
    for (let i = 0; i < p.length; i += 3) {
      const X = (p[i] + off[0]) * o.unit, Y = (p[i + 1] + off[1]) * o.unit, Z = (p[i + 2] + off[2]) * o.unit;
      const sx = ax * X + ay * Y + az * Z + tx;
      const sy = -(bx * X + by * Y + bz * Z + ty);
      if (sx < x0) x0 = sx; if (sx > x1) x1 = sx;
      if (sy < y0) y0 = sy; if (sy > y1) y1 = sy;
    }
    return { m, n, t, off, rect: { x0, y0, x1, y1 } };
  }

  /** Draws the model in a pose at `res` pixels a picture unit. */
  render(a: MeshAsset, pose: MeshPose, o: MeshOpts): Rendered | null {
    if (this.lost) return null;
    const { gl } = this;
    const g = this.upload(a);
    if (!g) return null;
    const cam = o.cam ?? camera();
    const f = this.frame(a, pose, o);
    const x0 = Math.floor(f.rect.x0) - 1;
    const y0 = Math.floor(f.rect.y0) - 1;
    const w = Math.ceil(f.rect.x1) + 1 - x0;
    const h = Math.ceil(f.rect.y1) + 1 - y0;
    const pw = Math.max(2, Math.ceil(w * o.res));
    const ph = Math.max(2, Math.ceil(h * o.res));
    // drawn at twice the size and shrunk (clean edges), like the shape renderer does for small pictures
    const ss = pw * ph * 4 <= 420000 ? 2 : 1;
    const rw = pw * ss, rh = ph * ss;
    this.canvas.width = rw;
    this.canvas.height = rh;
    gl.viewport(0, 0, rw, rh);
    gl.clearColor(0, 0, 0, 0);
    gl.clearDepth(1);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LESS);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(this.prog);
    gl.bindVertexArray(g.vao);
    // GL wants the 3x3 column by column
    const colMajor = (r: number[]): Float32Array => new Float32Array([r[0], r[3], r[6], r[1], r[4], r[7], r[2], r[5], r[8]]);
    gl.uniformMatrix3fv(this.u('uM'), false, colMajor(f.m));
    gl.uniformMatrix3fv(this.u('uN'), false, colMajor(f.n));
    gl.uniform3f(this.u('uOff'), ...f.off);
    gl.uniform1f(this.u('uS'), o.unit);
    gl.uniform3f(this.u('uT'), ...f.t);
    gl.uniform3f(this.u('uR'), ...cam.r);
    gl.uniform3f(this.u('uU'), ...cam.u);
    gl.uniform3f(this.u('uC'), ...cam.c);
    gl.uniform4f(this.u('uView'), -x0 * o.res * ss, -y0 * o.res * ss, o.res * ss, 0);
    gl.uniform2f(this.u('uSize'), rw, rh);
    const sx = o.flip ? 0.5 : -0.5;
    gl.uniform3f(this.u('uLightDir'), cam.r[0] * sx + cam.u[0] * 0.55 + cam.c[0] * 0.55, cam.r[1] * sx + cam.u[1] * 0.55 + cam.c[1] * 0.55, cam.r[2] * sx + cam.u[2] * 0.55 + cam.c[2] * 0.55);
    gl.uniform1f(this.u('uGain'), o.gain ?? 1);
    gl.uniform1f(this.u('uH'), a.height * o.unit);
    gl.uniform1f(this.u('uHasNrm'), a.normal ? 1 : 0);
    gl.uniform3f(this.u('uBaseF'), ...(a.base ? [1, 1, 1] as [number, number, number] : a.mesh.baseFactor));
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, g.base);
    gl.uniform1i(this.u('uBase'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, g.nrm);
    gl.uniform1i(this.u('uNrm'), 1);
    gl.drawElements(gl.TRIANGLES, g.n, g.type, 0);
    const out = document.createElement('canvas');
    out.width = pw;
    out.height = ph;
    const c2 = out.getContext('2d');
    if (!c2) return null;
    c2.imageSmoothingEnabled = true;
    c2.imageSmoothingQuality = 'high';
    c2.drawImage(this.canvas, 0, 0, rw, rh, 0, 0, pw, ph);
    return { c: out, ox: -x0, oy: -y0, w, h };
  }

  dispose(): void {
    try { this.gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch { /* ignore */ }
    this.lost = true;
  }
}

/** What to tell the renderer about a registry entry. */
export const optsOf = (m: MeshModel, unit: number, res: number, flip: boolean): MeshOpts => ({ res, unit, flip, gain: m.gain ?? 1, yaw: (m.yawOffset * Math.PI) / 180, groundY: m.groundY });
