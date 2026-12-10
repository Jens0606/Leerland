// Pen-control patterns for the younger writers: lines, waves, zigzags,
// bridges, loops and spirals to follow from left to right with the pen.
import type { Pt } from './curve';

export const PATTERN_W = 520;
export const PATTERN_H = 220;
const LEFT = 36;
const RIGHT = PATTERN_W - 36;
const MID = PATTERN_H / 2;

export type PatternId = 'line' | 'slope' | 'wave' | 'zigzag' | 'bridges' | 'scallops' | 'loops' | 'spiral';

export interface PatternSpec {
  id: PatternId;
  /** how many waves, peaks, bridges, loops or turns */
  n: number;
}

/** The picture that goes with a pattern. */
export const PATTERN_PIC: Record<PatternId, string> = {
  line: 'straight-ruler',
  slope: 'mountain',
  wave: 'water-wave',
  zigzag: 'high-voltage',
  bridges: 'rainbow',
  scallops: 'bowl-with-spoon',
  loops: 'cyclone',
  spiral: 'spiral-shell',
};

/** The patterns of each step of difficulty. */
export const PATTERN_STEPS: Record<number, PatternSpec[]> = {
  1: [{ id: 'line', n: 1 }, { id: 'slope', n: 1 }],
  2: [{ id: 'wave', n: 2 }, { id: 'bridges', n: 2 }, { id: 'zigzag', n: 3 }],
  3: [{ id: 'zigzag', n: 4 }, { id: 'bridges', n: 3 }, { id: 'scallops', n: 3 }, { id: 'wave', n: 3 }],
  4: [{ id: 'loops', n: 3 }, { id: 'wave', n: 4 }, { id: 'scallops', n: 4 }],
  5: [{ id: 'spiral', n: 2 }, { id: 'zigzag', n: 5 }, { id: 'bridges', n: 4 }],
  6: [{ id: 'loops', n: 4 }, { id: 'spiral', n: 2.5 }, { id: 'wave', n: 5 }],
  7: [{ id: 'loops', n: 5 }, { id: 'zigzag', n: 7 }, { id: 'bridges', n: 6 }, { id: 'spiral', n: 3 }],
};
export const PATTERN_TOP = 7;

export function patternLine(spec: PatternSpec): Pt[] {
  const { id, n } = spec;
  const pts: Pt[] = [];
  const span = RIGHT - LEFT;
  switch (id) {
    case 'line':
      return [{ x: LEFT, y: MID }, { x: RIGHT, y: MID }];
    case 'slope':
      return [{ x: LEFT, y: MID + 60 }, { x: RIGHT, y: MID - 60 }];
    case 'wave': {
      const amp = n <= 3 ? 52 : 40;
      for (let i = 0; i <= 120; i++) {
        const t = i / 120;
        pts.push({ x: LEFT + span * t, y: MID - amp * Math.sin(2 * Math.PI * n * t) });
      }
      return pts;
    }
    case 'zigzag': {
      const amp = n <= 4 ? 52 : 44;
      // start at the bottom left and go up and down n times
      const peaks = n * 2;
      for (let i = 0; i <= peaks; i++) pts.push({ x: LEFT + (span * i) / peaks, y: MID + (i % 2 === 0 ? amp : -amp) });
      return pts;
    }
    case 'bridges': {
      const w = span / n;
      const base = MID + 46;
      const h = n <= 3 ? 84 : 68;
      for (let k = 0; k < n; k++) {
        for (let i = k === 0 ? 0 : 1; i <= 24; i++) {
          const a = Math.PI * (i / 24);
          pts.push({ x: LEFT + k * w + (w / 2) * (1 - Math.cos(a)), y: base - h * Math.sin(a) });
        }
      }
      return pts;
    }
    case 'scallops': {
      const w = span / n;
      const top = MID - 46;
      const h = n <= 3 ? 84 : 68;
      for (let k = 0; k < n; k++) {
        for (let i = k === 0 ? 0 : 1; i <= 24; i++) {
          const a = Math.PI * (i / 24);
          pts.push({ x: LEFT + k * w + (w / 2) * (1 - Math.cos(a)), y: top + h * Math.sin(a) });
        }
      }
      return pts;
    }
    case 'loops': {
      // a row of loops (the tall letter l written again and again): along the bottom, up and round the top, down again
      const b = n <= 3 ? 44 : 36;
      const hb = n <= 3 ? 50 : 44;
      const c = (span - 2 * b) / (2 * Math.PI * n);
      const steps = 44 * n;
      for (let i = 0; i <= steps; i++) {
        const t = Math.PI + (2 * Math.PI * n * i) / steps;
        pts.push({ x: LEFT + b + c * (t - Math.PI) - b * Math.sin(t), y: MID - hb * Math.cos(t) });
      }
      return pts;
    }
    case 'spiral': {
      const cx = PATTERN_W / 2;
      const cy = MID;
      const outer = 98;
      const inner = 10;
      const steps = Math.round(90 * n);
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const ang = -Math.PI / 2 + 2 * Math.PI * n * t;
        const r = outer - (outer - inner) * t;
        pts.push({ x: cx + r * Math.cos(ang) * 1.0, y: cy + r * Math.sin(ang) });
      }
      return pts;
    }
  }
}
