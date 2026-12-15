// Entry of the mesh picture page (bundled by zoo-mesh-pic.cjs): draws the lion from its GLB at any angle, for LOOKING at.
import { MeshRenderer, loadMesh, assetOf } from '../../src/zoo/3d/mesh';
import { MESH_MODELS, meshPose } from '../../src/zoo/3d/meshmodels';
import { camera } from '../../src/zoo/3d/model';

const w = window as unknown as Record<string, unknown>;
let r: MeshRenderer | null = null;
w.zm = {
  async pic(id: string, o: { pose: string; t: number; res: number; azim: number; elev: number; unit: number; flip?: boolean }) {
    r ??= MeshRenderer.create();
    if (!r) return null;
    const m = MESH_MODELS[id];
    await loadMesh(id, m.url);
    const a = assetOf(id)!;
    const t0 = performance.now();
    const out = r.render(a, meshPose(o.pose, o.t, 3, m), { res: o.res, unit: o.unit, flip: o.flip, gain: m.gain ?? 1, yaw: (m.yawOffset * Math.PI) / 180, groundY: m.groundY, cam: camera((o.azim * Math.PI) / 180, (o.elev * Math.PI) / 180) });
    const ms = performance.now() - t0;
    if (!out) return null;
    return { url: out.c.toDataURL('image/png'), w: out.w, h: out.h, ms, cx: a.cx, cz: a.cz, cy: a.cy };
  },
};
