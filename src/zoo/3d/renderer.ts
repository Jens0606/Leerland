// The WebGL2 side: one offscreen canvas that draws a Scene (see shader.ts) and hands the picture back as a 2D canvas.
import { MAX_PRIMS, PRIM_ROW, type Cam, type Scene, bounds, camera, screenRect } from './model';
import { FRAG, VERT } from './shader';

export interface Rendered {
  c: HTMLCanvasElement;
  /** the anchor (the point on the ground below the animal) in picture units from the top left of the picture */
  ox: number;
  oy: number;
  /** size in picture units */
  w: number;
  h: number;
}

const hex = (s: string): [number, number, number] => {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s.trim());
  if (!m) return [0.5, 0.5, 0.5];
  let h = m[1];
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255];
};

export class Renderer {
  private gl: WebGL2RenderingContext;
  private prog: WebGLProgram;
  private loc = new Map<string, WebGLUniformLocation | null>();
  readonly canvas: HTMLCanvasElement;
  lost = false;
  private tex: WebGLTexture | null = null;

  private constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, prog: WebGLProgram) {
    this.canvas = canvas;
    this.gl = gl;
    this.prog = prog;
    this.tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, PRIM_ROW * 4, MAX_PRIMS / PRIM_ROW, 0, gl.RGBA, gl.FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
  }

  /** null when there is no WebGL2 or the shader does not build. */
  static create(): Renderer | null {
    try {
      if (typeof document === 'undefined') return null;
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
      if (!gl) return null;
      const sh = (type: number, src: string): WebGLShader | null => {
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          if (typeof console !== 'undefined') console.warn('3d shader:', gl.getShaderInfoLog(s));
          return null;
        }
        return s;
      };
      const vs = sh(gl.VERTEX_SHADER, VERT);
      const fs = sh(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return null;
      const prog = gl.createProgram();
      if (!prog) return null;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(prog, 'aPos');
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      return new Renderer(canvas, gl, prog);
    } catch {
      return null;
    }
  }

  private u(name: string): WebGLUniformLocation | null {
    let l = this.loc.get(name);
    if (l === undefined) {
      l = this.gl.getUniformLocation(this.prog, name);
      this.loc.set(name, l);
    }
    return l;
  }

  /** Draws the scene at `res` pixels per picture unit; `cam` is the viewing angle. */
  render(scene: Scene, res: number, cam: Cam = camera(), into?: HTMLCanvasElement): Rendered | null {
    if (this.lost) return null;
    const { gl } = this;
    const prims = scene.prims.slice(0, MAX_PRIMS);
    const bb = bounds(prims);
    const rc = screenRect(bb, cam);
    const x0 = Math.floor(rc.x0) - 1;
    const y0 = Math.floor(rc.y0) - 1;
    const w = Math.ceil(rc.x1) + 1 - x0;
    const h = Math.ceil(rc.y1) + 1 - y0;
    const pw = Math.max(2, Math.ceil(w * res));
    const ph = Math.max(2, Math.ceil(h * res));
    // small pictures are drawn at twice the size and shrunk, which gives clean edges
    const ss = pw * ph * 4 <= 420000 ? 2 : 1;
    const rw = pw * ss, rh = ph * ss;
    this.canvas.width = rw;
    this.canvas.height = rh;
    gl.viewport(0, 0, rw, rh);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.prog);
    gl.uniform2f(this.u('uSize'), rw, rh);
    gl.uniform4f(this.u('uView'), -x0 * res * ss, -y0 * res * ss, res * ss, 0);
    gl.uniform3f(this.u('uR'), ...cam.r);
    gl.uniform3f(this.u('uU'), ...cam.u);
    gl.uniform3f(this.u('uC'), ...cam.c);
    gl.uniform3f(this.u('uBmin'), ...bb.min);
    gl.uniform3f(this.u('uBmax'), ...bb.max);
    gl.uniform1i(this.u('uN'), prims.length);
    const data = new Float32Array(MAX_PRIMS * 16);
    prims.forEach((p, i) => {
      const e = p.t === 2 || p.t === 4 ? p.ra : Math.max(p.ra, p.rb);
      const two = p.t === 2 || p.t === 4;
      const cx = two ? p.a[0] : (p.a[0] + p.b[0]) / 2, cy = two ? p.a[1] : (p.a[1] + p.b[1]) / 2, cz = two ? p.a[2] : (p.a[2] + p.b[2]) / 2;
      const rad = two ? e : Math.hypot(p.a[0] - p.b[0], p.a[1] - p.b[1], p.a[2] - p.b[2]) / 2 + e;
      data.set([p.a[0], p.a[1], p.a[2], p.ra, p.b[0], p.b[1], p.b[2], p.rb, p.t, p.mat, p.k, 0, cx, cy, cz, rad], i * 16);
    });
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, PRIM_ROW * 4, MAX_PRIMS / PRIM_ROW, gl.RGBA, gl.FLOAT, data);
    gl.uniform1i(this.u('uPrim'), 0);
    const mc = new Float32Array(8 * 4);
    const ms = new Float32Array(8 * 4);
    for (let i = 0; i < 8; i++) {
      const m = scene.mats[i] ?? scene.mats[0];
      mc.set([...hex(m.col), m.patterned ? 1 : 0], i * 4);
      ms.set([m.surf, m.bump, m.gloss, m.fuzz], i * 4);
    }
    gl.uniform4fv(this.u('uMatCol[0]'), mc);
    gl.uniform4fv(this.u('uMatSurf[0]'), ms);
    gl.uniform4f(this.u('uPat'), scene.pattern.kind, scene.pattern.scale, scene.pattern.contrast, scene.pattern.seed);
    gl.uniform3f(this.u('uPatCol'), ...hex(scene.pattern.col));
    gl.uniform3f(this.u('uEyeCol'), ...hex(scene.eyeCol));
    gl.uniform4f(this.u('uLook'), scene.belly, scene.gloss, scene.gain, 0);
    const sx = scene.flip ? 0.5 : -0.5;
    const L: [number, number, number] = [
      cam.r[0] * sx + cam.u[0] * 0.55 + cam.c[0] * 0.55,
      cam.r[1] * sx + cam.u[1] * 0.55 + cam.c[1] * 0.55,
      cam.r[2] * sx + cam.u[2] * 0.55 + cam.c[2] * 0.55,
    ];
    gl.uniform3f(this.u('uLightDir'), ...L);
    gl.uniform1f(this.u('uShadow'), 1);
    // big pictures are drawn in strips, so that no single draw runs long enough for a mobile GPU's watchdog to reset it
    const strips = Math.max(1, Math.min(16, Math.ceil((rw * rh) / 160000)));
    if (strips === 1) gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    else {
      gl.enable(gl.SCISSOR_TEST);
      const sh = Math.ceil(rh / strips);
      for (let i = 0; i < strips; i++) {
        gl.scissor(0, i * sh, rw, sh);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.flush();
      }
      gl.disable(gl.SCISSOR_TEST);
    }
    const out = into ?? document.createElement('canvas');
    out.width = pw;
    out.height = ph;
    const g = out.getContext('2d');
    if (!g) return null;
    g.clearRect(0, 0, pw, ph);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.drawImage(this.canvas, 0, 0, rw, rh, 0, 0, pw, ph);
    return { c: out, ox: -x0, oy: -y0, w, h };
  }

  dispose(): void {
    try { this.gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch { /* ignore */ }
    this.lost = true;
  }
}
