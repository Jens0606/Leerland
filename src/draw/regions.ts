// Turns a picture into a colouring page: it finds the areas of one colour (and
// of smoothly changing colour), so that tapping an area can fill all of it.
// The edges between the areas are what is drawn as the black outline.
//
//   1. Where the colour jumps (an edge), the pixel is a wall.
//   2. Neighbouring pixels of nearly the same colour, with no wall between,
//      belong to one area.
//   3. The wall pixels join the area beside them.
//   4. Tiny areas (highlights, specks) join the neighbour they touch most, so
//      a page has big shapes a small finger can fill.

export interface Regions {
  w: number;
  h: number;
  /** the area of each pixel, numbered from 0 */
  label: Int32Array;
  /** how many areas there are */
  count: number;
}

export interface RegionOptions {
  /** the biggest colour step between neighbours inside one area */
  tolerance: number;
  /** the colour step across two pixels that makes a wall */
  edge: number;
  /** areas smaller than this many pixels join a neighbour */
  minArea: number;
}

export const DEFAULTS: RegionOptions = { tolerance: 14, edge: 40, minArea: 150 };

export function findRegions(rgba: Uint8ClampedArray | Uint8Array, w: number, h: number, opt: Partial<RegionOptions> = {}): Regions {
  const { tolerance, edge, minArea } = { ...DEFAULTS, ...opt };
  const n = w * h;
  const parent = new Int32Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  const find = (a: number): number => {
    while (parent[a] !== a) {
      parent[a] = parent[parent[a]];
      a = parent[a];
    }
    return a;
  };
  const union = (a: number, b: number): void => {
    a = find(a);
    b = find(b);
    if (a !== b) parent[Math.max(a, b)] = Math.min(a, b);
  };

  // the colours, laid over white where the picture is see-through
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = rgba[i * 4 + 3] / 255;
    for (let c = 0; c < 3; c++) col[i * 3 + c] = rgba[i * 4 + c] * a + 255 * (1 - a);
  }
  const d2 = (i: number, j: number): number => {
    const r = col[i * 3] - col[j * 3];
    const g = col[i * 3 + 1] - col[j * 3 + 1];
    const b = col[i * 3 + 2] - col[j * 3 + 2];
    return r * r + g * g + b * b;
  };
  const T2 = tolerance * tolerance;
  const E2 = edge * edge;

  const wall = new Uint8Array(n);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (d2(i - 1, i + 1) > E2 || d2(i - w, i + w) > E2) wall[i] = 1;
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (wall[i]) continue;
      if (x + 1 < w && !wall[i + 1] && d2(i, i + 1) < T2) union(i, i + 1);
      if (y + 1 < h && !wall[i + w] && d2(i, i + w) < T2) union(i, i + w);
    }
  }

  // wall pixels join the area next to them, a step at a time
  let todo: number[] = [];
  const own = new Int32Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    if (wall[i]) todo.push(i);
    else own[i] = find(i);
  }
  for (let pass = 0; pass < 6 && todo.length; pass++) {
    const left: number[] = [];
    const joined: Array<[number, number]> = [];
    for (const i of todo) {
      const x = i % w;
      const y = (i / w) | 0;
      let r = -1;
      if (x > 0 && own[i - 1] >= 0) r = own[i - 1];
      else if (x + 1 < w && own[i + 1] >= 0) r = own[i + 1];
      else if (y > 0 && own[i - w] >= 0) r = own[i - w];
      else if (y + 1 < h && own[i + w] >= 0) r = own[i + w];
      if (r >= 0) joined.push([i, r]);
      else left.push(i);
    }
    for (const [i, r] of joined) {
      own[i] = r;
      parent[i] = r;
    }
    todo = left;
  }

  // tiny areas join the neighbour they share the most edge with
  for (let round = 0; round < 8; round++) {
    const size = new Int32Array(n);
    for (let i = 0; i < n; i++) size[find(i)]++;
    const border = new Map<number, Map<number, number>>();
    const note = (a: number, b: number): void => {
      if (a === b || size[a] >= minArea) return;
      let m = border.get(a);
      if (!m) border.set(a, (m = new Map()));
      m.set(b, (m.get(b) ?? 0) + 1);
    };
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const a = find(y * w + x);
        if (x + 1 < w) {
          const b = find(y * w + x + 1);
          note(a, b);
          note(b, a);
        }
        if (y + 1 < h) {
          const b = find((y + 1) * w + x);
          note(a, b);
          note(b, a);
        }
      }
    }
    if (!border.size) break;
    for (const [a, m] of border) {
      let best = -1;
      let most = -1;
      for (const [b, c] of m) {
        if (c > most) {
          most = c;
          best = b;
        }
      }
      if (best >= 0) union(a, best);
    }
  }

  const ids = new Map<number, number>();
  const label = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const r = find(i);
    let id = ids.get(r);
    if (id === undefined) {
      id = ids.size;
      ids.set(r, id);
    }
    label[i] = id;
  }
  return { w, h, label, count: ids.size };
}

/** The outline: a pixel is on it when a neighbour (right or below) is in another area, thickened by one pixel. */
export function outlineOf(r: Regions, thick = 1): Uint8Array {
  const { w, h, label } = r;
  const line = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if ((x + 1 < w && label[i + 1] !== label[i]) || (y + 1 < h && label[i + w] !== label[i])) line[i] = 1;
    }
  }
  if (thick <= 0) return line;
  const out = line.slice();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!line[y * w + x]) continue;
      for (let dy = -thick; dy <= thick; dy++) {
        for (let dx = -thick; dx <= thick; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx >= 0 && yy >= 0 && xx < w && yy < h) out[yy * w + xx] = 1;
        }
      }
    }
  }
  return out;
}
