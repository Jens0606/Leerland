// The parametrisation of the 3D animals: every species has a model, the same species is always the same animal, and every
// pose of every species gives a sane list of shapes (the picture itself is checked in the browser: tests/browser/zoo3d.cjs).
import { describe, expect, it } from 'vitest';
import { SPECIES } from '../src/zoo/species/index';
import { B, type Pose, type PoseName } from '../src/zoo/3d/build';
import { MAX_PRIMS, bounds, camera, screenRect } from '../src/zoo/3d/model';
import { paramsFor, sceneFor } from '../src/zoo/3d/params';
import { frameOf } from '../src/zoo/3d/hook';

const POSES: PoseName[] = ['idle', 'walk', 'eat', 'sleep'];
const pose = (name: PoseName, t: number): Pose => ({ name, t, under: false, seed: 0.3 });
const finite = (v: number[]): boolean => v.every((x) => Number.isFinite(x));

describe('3D animal parameters', () => {
  it('every species has a model of a known kind, and the same one every time', () => {
    for (const sp of SPECIES) {
      const a = paramsFor(sp);
      const b = paramsFor(sp);
      expect(JSON.stringify(a), sp.id).toBe(JSON.stringify(b));
      expect(['quad', 'bird', 'swim', 'crawl', 'misc'], sp.id).toContain(a.model.k);
      expect(a.mats.length, sp.id).toBe(8);
      expect(a.mats.every((m) => /^#[0-9a-f]{6}$/i.test(m.col)), sp.id).toBe(true);
    }
  });

  it('every shape family of the zoo is covered by its own model (not the fall-back)', () => {
    const shapes = new Set(SPECIES.map((s) => s.shape));
    for (const shape of shapes) {
      const sp = SPECIES.find((s) => s.shape === shape)!;
      expect(paramsFor(sp).family).toBe(shape);
    }
    expect(shapes.size).toBeGreaterThan(40);
  });

  it('every pose of every species gives a sane list of shapes', () => {
    let most = 0;
    for (const sp of SPECIES) {
      for (const name of POSES) {
        for (const t of name === 'walk' ? [0, 0.3, 0.6, 0.9] : [-1, 0, 0.5, 1.5]) {
          const sc = sceneFor(sp, pose(name, t));
          const n = sc.prims.length;
          most = Math.max(most, n);
          expect(n, `${sp.id} ${name} ${t}`).toBeGreaterThan(2);
          expect(n, `${sp.id} ${name} ${t}`).toBeLessThanOrEqual(MAX_PRIMS);
          for (const p of sc.prims) {
            expect(finite([...p.a, ...p.b, p.ra, p.rb, p.k]), `${sp.id} ${name}`).toBe(true);
            expect(p.ra, sp.id).toBeGreaterThan(0);
            expect(p.rb, sp.id).toBeGreaterThan(0);
          }
          const r = screenRect(bounds(sc.prims, 0), camera());
          const w = r.x1 - r.x0, h = r.y1 - r.y0;
          expect(w, `${sp.id} ${name} width`).toBeGreaterThan(5);
          expect(w, `${sp.id} ${name} width`).toBeLessThan(260);
          expect(h, `${sp.id} ${name} height`).toBeGreaterThan(4);
          expect(h, `${sp.id} ${name} height`).toBeLessThan(260);
        }
      }
    }
    expect(most).toBeLessThanOrEqual(MAX_PRIMS);
  });

  it('a bigger size class is a bigger animal within a family', () => {
    const area = (id: string): number => {
      const sp = SPECIES.find((s) => s.id === id)!;
      const r = screenRect(bounds(sceneFor(sp, pose('idle', 0)).prims, 0), camera());
      return (r.x1 - r.x0) * (r.y1 - r.y0);
    };
    expect(area('african-elephant')).toBeGreaterThan(area('rabbit'));
    expect(area('giraffe')).toBeGreaterThan(area('european-wildcat'));
  });

  it('the stripes, manes and horns follow the species', () => {
    const p = (id: string) => paramsFor(SPECIES.find((s) => s.id === id)!);
    expect(p('plains-zebra').pattern.kind).toBe(1);
    expect(p('siberian-tiger').pattern.kind).toBe(1);
    expect(p('giraffe').pattern.kind).toBe(4);
    expect(p('african-leopard').pattern.kind).toBe(3);
    expect((p('african-lion').model as any).q.mane).toBe('lion');
    expect((p('white-rhino').model as any).q.horn?.kind).toBe('nose');
    expect((p('dromedary').model as any).q.hump).toBeGreaterThan(0);
    expect(p('clownfish').swims).toBe(true);
    expect(p('african-lion').swims).toBe(false);
  });

  it('builders add no more than the room allows and are deterministic', () => {
    const sp = SPECIES.find((s) => s.id === 'african-elephant')!;
    const a = sceneFor(sp, pose('walk', 0.4));
    const b = sceneFor(sp, pose('walk', 0.4));
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
    expect(new B().prims.length).toBe(0);
  });

  it('frames of a cycle: 12 for a walk, a few for the rest, always inside the range', () => {
    const seen = new Set<number>();
    for (let t = 0; t < 4; t += 0.01) {
      const f = frameOf('walk', t, 1, 3);
      expect(f.fi).toBeGreaterThanOrEqual(0);
      expect(f.fi).toBeLessThan(12);
      seen.add(f.fi);
    }
    expect(seen.size).toBe(12);
    const small = new Set<number>();
    for (let t = 0; t < 4; t += 0.01) small.add(frameOf('walk', t, 1, 1).fi);
    expect(small.size).toBe(8);
    const idle = new Set<number>();
    for (let t = 0; t < 30; t += 0.05) idle.add(frameOf('idle', t, 2, 3).fi);
    expect([...idle].every((i) => i >= 0 && i <= 7)).toBe(true);
    expect(idle.has(0)).toBe(true);
    expect(frameOf('sleep', 5, 1, 2).fi).toBe(0);
    for (let t = 0; t < 4; t += 0.1) expect(frameOf('eat', t, 1, 2).fi).toBeLessThan(6);
  });

  it('the hero animals are detailed, fit in the shape budget in every pose, and are the same every time', () => {
    const heroes = ['african-lion', 'siberian-tiger', 'african-elephant', 'hippo', 'white-rhino', 'giraffe', 'plains-zebra', 'emperor-penguin', 'greater-flamingo', 'springbok', 'giant-panda'];
    for (const id of heroes) {
      const sp = SPECIES.find((x) => x.id === id)!;
      expect(sp, id).toBeTruthy();
      for (const name of POSES) for (const t of name === 'walk' ? [0, 0.3, 0.7] : name === 'idle' ? [0, 1, -1] : [0, 0.5]) {
        const sc = sceneFor(sp, pose(name, t));
        expect(sc.prims.length, `${id} ${name}`).toBeLessThanOrEqual(MAX_PRIMS);
        expect(sc.prims.length, `${id} ${name}`).toBeGreaterThan(id.endsWith('penguin') || id.endsWith('panda') ? 14 : 30);
        for (const p of sc.prims) expect(finite([...p.a, ...p.b, p.ra, p.rb, p.k]), id).toBe(true);
      }
      expect(JSON.stringify(sceneFor(sp, pose('walk', 0.4)))).toBe(JSON.stringify(sceneFor(sp, pose('walk', 0.4))));
    }
  });
});
