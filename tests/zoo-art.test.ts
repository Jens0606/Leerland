import { describe, expect, it } from 'vitest';
import {
  ART_ITEMS, BUBBLE_ICONS, FACES, PERSON_POSES, drawEmoji, BUILDING_IDS, DECOR_IDS, FAMILIES, FENCE_KINDS, STAFF_ROLES, TERRAIN_KINDS,
  drawAnimal, drawBubble, drawBuilding, drawDecor, drawFence, drawFenceBack, drawFenceFront, drawStaff, drawTerrain, drawVisitor, visitorLook,
} from '../src/zoo/art';
import type { Frame } from '../src/zoo/art';
import { SAMPLE_OTHER, SAMPLE_QUAD } from './browser/zoo-art-samples';
import { SPECIES } from '../src/zoo/species';

type Fake = { ctx: CanvasRenderingContext2D; stats: { calls: number; depth: number; minDepth: number } };

function fakeCtx(): Fake {
  const stats = { calls: 0, depth: 0, minDepth: 0 };
  const grad = { addColorStop: () => undefined };
  const props: Record<string, unknown> = {};
  const ctx = new Proxy(props, {
    get(t, k: string) {
      if (k in t) return t[k];
      return (...args: unknown[]) => {
        stats.calls++;
        if (k === 'save') stats.depth++;
        if (k === 'restore') { stats.depth--; stats.minDepth = Math.min(stats.minDepth, stats.depth); }
        if (k === 'createLinearGradient' || k === 'createRadialGradient') return grad;
        if (k === 'measureText') return { width: String(args[0] ?? '').length * 6 };
        return undefined;
      };
    },
    set(t, k: string, v) { t[k] = v; return true; },
  }) as unknown as CanvasRenderingContext2D;
  return { ctx, stats };
}

function run(fn: (c: CanvasRenderingContext2D) => void): void {
  const { ctx, stats } = fakeCtx();
  expect(() => fn(ctx)).not.toThrow();
  expect(stats.calls).toBeGreaterThan(0);
  expect(stats.minDepth).toBe(0);
  expect(stats.depth).toBe(0);
}

describe('zoo art', () => {
  it('has every animal family', () => {
    const want = 'cat bigcat bear hoofed tall elephant rhino hippo primate ape bird bigbird waterbird penguin reptile snake croc turtle fish shark dolphin seal rodent marsupial bat frog insect sloth camel pig dog otter whale jelly octopus starfish seahorse ray manatee spider armadillo spiny theropod sauropod ceratopsian armored hadrosaur pterosaur marine-reptile'.split(' ');
    for (const w of want) expect(FAMILIES[w], w).toBeTypeOf('function');
  });

  it('draws every sample species in every pose, both ways', () => {
    for (const s of [...SAMPLE_QUAD, ...SAMPLE_OTHER]) {
      for (const pose of ['idle', 'walk', 'eat', 'sleep'] as const) {
        for (const flip of [false, true]) {
          const f: Frame = { pose, t: 1.3 };
          run((c) => drawAnimal(c, s, f, 10, 20, 1.5, flip));
        }
      }
    }
  });

  it('draws every animal of the Fossil Park in every pose, both ways, and has its families', () => {
    for (const f of ['theropod', 'sauropod', 'ceratopsian', 'armored', 'hadrosaur', 'pterosaur', 'marine-reptile']) expect(FAMILIES[f], f).toBeTypeOf('function');
    const park = SPECIES.filter((s) => s.group === 'prehistoric');
    expect(park.length).toBeGreaterThanOrEqual(18);
    for (const s of park) {
      for (const pose of ['idle', 'walk', 'eat', 'sleep'] as const) {
        for (const flip of [false, true]) run((c) => drawAnimal(c, s, { pose, t: 0.9 }, 10, 20, 1.2, flip));
      }
    }
  });

  it('draws each family at every size, and falls back for unknown shapes', () => {
    for (const shape of Object.keys(FAMILIES)) {
      for (const size of [1, 2, 3, 4] as const) {
        run((c) => drawAnimal(c, { id: 'x-' + shape, shape, size, colours: ['#aa8844', '#332211'] }, { pose: 'walk', t: 0.4 }, 0, 0));
      }
    }
    run((c) => drawAnimal(c, { id: 'q', shape: 'nonsense', size: 2, colours: ['#fff', '#000'] }, { pose: 'idle', t: 0 }, 0, 0));
  });

  it('draws visitors, staff and bubbles', () => {
    for (let i = 0; i < 60; i++) {
      const look = visitorLook(i);
      for (const pose of ['stand', 'walk', 'sit', 'eat', 'look', 'cheer'] as const) {
        run((c) => drawVisitor(c, look, { pose, t: i * 0.3, bubble: BUBBLE_ICONS[i % BUBBLE_ICONS.length] }, 5, 5, 1, i % 2 === 0));
      }
    }
    for (const role of STAFF_ROLES) {
      for (const pose of ['stand', 'walk', 'sit', 'eat'] as const) run((c) => drawStaff(c, role, { pose, t: 0.7 }, 0, 0, 1, false));
    }
    for (const b of BUBBLE_ICONS) run((c) => drawBubble(c, b, 0, 0, 1, 0.5));
  });

  it('draws every pose with every face, in every outfit', () => {
    for (let i = 0; i < 40; i++) {
      const look = visitorLook(i);
      for (const pose of PERSON_POSES) for (const face of FACES) run((c) => drawVisitor(c, look, { pose, t: i * 0.37, face, carry: i % 3 === 0 ? 'icecream' : i % 3 === 1 ? 'cup' : 'balloon', bubble: 'wow', bubbleA: 0.5 }, 3, 3, 1.2, i % 2 === 0));
    }
    for (const role of STAFF_ROLES) for (const pose of PERSON_POSES) run((c) => drawStaff(c, role, { pose, t: 1.1, face: 'angry' }, 0, 0, 1.2, false));
    for (const f of FACES) run((c) => drawEmoji(c, f, 5, 5, 10, 0.4));
  });

  it('draws every building, decor, terrain and fence', () => {
    for (const id of BUILDING_IDS) run((c) => drawBuilding(c, id, 0, 0, 1));
    for (const id of DECOR_IDS) run((c) => drawDecor(c, id, 0, 0, 1));
    for (const k of TERRAIN_KINDS) run((c) => drawTerrain(c, k, 0, 0, 1));
    const edgeSets = [{ n: true }, { e: true }, { s: true }, { w: true }, { n: true, w: true }, { s: true, e: true }, { n: true, e: true, s: true, w: true }, {}];
    for (const k of FENCE_KINDS) {
      for (const e of edgeSets) {
        const { ctx } = fakeCtx();
        expect(() => { drawFence(ctx, k, 0, 0, 1, e); drawFenceBack(ctx, k, 0, 0, 1, e); drawFenceFront(ctx, k, 0, 0, 1, e); }).not.toThrow();
      }
    }
  });

  it('has a consistent catalogue', () => {
    const ids = ART_ITEMS.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of [...BUILDING_IDS, ...DECOR_IDS]) expect(ids).toContain(id);
    for (const i of ART_ITEMS) {
      expect(i.af.length).toBeGreaterThan(0);
      expect(i.en.length).toBeGreaterThan(0);
      expect(i.w).toBeGreaterThan(0);
      expect(i.h).toBeGreaterThan(0);
      expect(i.af).not.toBe(i.id);
    }
  });
});
