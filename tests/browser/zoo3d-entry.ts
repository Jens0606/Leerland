// Entry of the 3D sheet page (bundled by zoo3d-sheet.cjs): draws animals big on a contact sheet.
import { SPECIES } from '../../src/zoo/species/index';
import { Renderer } from '../../src/zoo/3d/renderer';
import { sceneFor } from '../../src/zoo/3d/params';
import { camera, MAX_PRIMS } from '../../src/zoo/3d/model';
import type { PoseName } from '../../src/zoo/3d/build';

const w = window as unknown as Record<string, unknown>;
let r: Renderer | null = null;
w.z3 = {
  // one picture as a data URL (azim in degrees: 68 is the game's view, 90 the side, 0 the front)
  pic(id: string, o: { pose: PoseName; t: number; res: number; azim?: number; elev?: number; flip?: boolean }) {
    r ??= Renderer.create();
    if (!r) return null;
    const sp = SPECIES.find((s) => s.id === id)!;
    const scene = sceneFor(sp, { name: o.pose, t: o.t, under: false, seed: 0.3 });
    const cam = camera(((o.azim ?? 68) * Math.PI) / 180, ((o.elev ?? 30) * Math.PI) / 180);
    const t0 = performance.now();
    const out = r.render({ ...scene, flip: o.flip }, o.res, cam);
    const ms = performance.now() - t0;
    if (!out) return null;
    return { url: out.c.toDataURL('image/png'), ox: out.ox, oy: out.oy, w: out.w, h: out.h, ms, prims: scene.prims.length };
  },
  species: () => SPECIES.map((s) => s.id),
  shapeOf: (id: string) => SPECIES.find((s) => s.id === id)?.shape,
  sheet(canvas: HTMLCanvasElement, ids: string[], opts: { res: number; pose: PoseName; t: number; cols: number; cell: number; bg: string }) {
    r ??= Renderer.create();
    if (!r) return { error: 'no webgl' };
    const cols = opts.cols;
    const rows = Math.ceil(ids.length / cols);
    canvas.width = cols * opts.cell;
    canvas.height = rows * opts.cell;
    const g = canvas.getContext('2d')!;
    g.fillStyle = opts.bg;
    g.fillRect(0, 0, canvas.width, canvas.height);
    const times: number[] = [];
    ids.forEach((id, i) => {
      const [sid, pz, tz] = id.split('@');
      const sp = SPECIES.find((s) => s.id === sid)!;
      const t0 = performance.now();
      const scene = sceneFor(sp, { name: (pz as PoseName) || opts.pose, t: tz ? +tz : opts.t, under: false, seed: 0.3 });
      const out = r!.render(scene, opts.res);
      times.push(performance.now() - t0);
      if (!out) return;
      const cx = (i % cols) * opts.cell + opts.cell / 2;
      const cy = Math.floor(i / cols) * opts.cell + opts.cell * 0.72;
      g.fillStyle = 'rgba(0,0,0,0.18)';
      g.beginPath();
      g.ellipse(cx, cy, opts.cell * 0.28, opts.cell * 0.09, 0, 0, 7);
      g.fill();
      // shrink what would not fit the cell (big animals), keeping the foot point where it is
      const half = opts.cell / 2 * 0.97;
      const f = Math.min(1, half / (out.ox * opts.res), half / ((out.w - out.ox) * opts.res), (opts.cell * 0.72 - 6) / (out.oy * opts.res), (opts.cell * 0.27) / ((out.h - out.oy) * opts.res + 1));
      g.save();
      g.translate(cx, cy);
      g.scale(f, f);
      g.drawImage(out.c, -out.ox * opts.res, -out.oy * opts.res);
      g.restore();
      g.fillStyle = '#000';
      g.font = '14px sans-serif';
      g.fillText(`${id} ${times[times.length - 1].toFixed(0)}ms`, cx - opts.cell / 2 + 6, Math.floor(i / cols) * opts.cell + 16);
    });
    return { times };
  },
};

// every species, every pose: is something drawn? (res 1 keeps this quick even on a software GL)
w.z3all = (res: number, ids?: string[]) => {
  r ??= Renderer.create();
  if (!r) return { error: 'no webgl' };
  const canvas = document.createElement('canvas');
  const bad: string[] = [];
  let n = 0;
  let ms = 0;
  let maxPrims = 0;
  let worst = '';
  for (const sp of SPECIES) {
    if (ids && !ids.includes(sp.id)) continue;
    for (const pose of ['idle', 'walk', 'eat', 'sleep', 'idle@under'] as string[]) {
      const under = pose.endsWith('@under');
      const pn = pose.replace('@under', '') as PoseName;
      const scene = sceneFor(sp, { name: pn, t: pn === 'walk' ? 0.4 : 0, under, seed: 0.3 });
      const np = scene.prims.length;
      if (np > maxPrims) { maxPrims = np; worst = `${sp.id}@${pose}`; }
      if (np > MAX_PRIMS) bad.push(`${sp.id}@${pose}: ${np} primitives (budget ${MAX_PRIMS})`);
      const t0 = performance.now();
      const out = r.render(scene, res, undefined, canvas);
      const dt = performance.now() - t0;
      ms += dt;
      if (dt > 1500 && n > 0) bad.push(`${sp.id}@${pose}: ${dt.toFixed(0)} ms at res ${res} (budget 1500)`);
      n++;
      if (!out) { bad.push(`${sp.id}@${pose}: no picture`); continue; }
      const d = out.c.getContext('2d')!.getImageData(0, 0, out.c.width, out.c.height).data;
      let solid = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i] > 128) solid++;
      const frac = solid / (out.c.width * out.c.height);
      if (solid < 20 || frac < 0.02) bad.push(`${sp.id}@${pose}: only ${solid} pixels (${frac.toFixed(3)})`);
    }
  }
  return { n, bad, ms, maxPrims, worst };
};
w.z3fallback = () => {
  const orig = HTMLCanvasElement.prototype.getContext;
  (HTMLCanvasElement.prototype as unknown as { getContext: () => null }).getContext = () => null;
  try { return Renderer.create() === null; } finally { HTMLCanvasElement.prototype.getContext = orig; }
};
