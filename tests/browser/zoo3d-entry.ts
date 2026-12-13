// Entry of the 3D sheet page (bundled by zoo3d-sheet.cjs): draws animals big on a contact sheet.
import { SPECIES } from '../../src/zoo/species/index';
import { Renderer } from '../../src/zoo/3d/renderer';
import { sceneFor } from '../../src/zoo/3d/params';
import type { PoseName } from '../../src/zoo/3d/build';

const w = window as unknown as Record<string, unknown>;
let r: Renderer | null = null;
w.z3 = {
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
      g.drawImage(out.c, cx - out.ox * opts.res, cy - out.oy * opts.res);
      g.fillStyle = '#000';
      g.font = '14px sans-serif';
      g.fillText(`${id} ${times[times.length - 1].toFixed(0)}ms`, cx - opts.cell / 2 + 6, Math.floor(i / cols) * opts.cell + 16);
    });
    return { times };
  },
};
