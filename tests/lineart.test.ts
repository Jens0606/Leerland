import { describe, expect, it } from 'vitest';
import { labelLineArt } from '../src/draw/regions';

/** Black lines on see-through, as the pixels of a canvas: a frame with a cross inside, and a gap in one line. */
function drawing(w: number, h: number, lines: Array<[number, number, number, number]>) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (const [x0, y0, x1, y1] of lines) {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) data.set([0, 0, 0, 255], (y * w + x) * 4);
  }
  return data;
}

describe('the areas of a line drawing', () => {
  const W = 100;
  // a square frame (10..89) cut into four by a cross (lines 3 wide)
  const frame: Array<[number, number, number, number]> = [
    [10, 10, 89, 12], [10, 87, 89, 89], [10, 10, 12, 89], [87, 10, 89, 89],
    [48, 10, 50, 89], [10, 48, 89, 50],
  ];

  it('finds every closed shape: the four rooms and the outside', () => {
    const r = labelLineArt(drawing(W, W, frame), W, W, { speck: 10 });
    expect(r.count).toBe(5);
    const at = (x: number, y: number) => r.label[y * W + x];
    expect(new Set([at(25, 25), at(70, 25), at(25, 70), at(70, 70), at(2, 2)]).size).toBe(5);
  });

  it('gives the pixels of a line to the area beside it, so every pixel has an area', () => {
    const r = labelLineArt(drawing(W, W, frame), W, W, { speck: 10 });
    for (const l of r.label) expect(l).toBeGreaterThanOrEqual(0);
    // the top line belongs to the room under it or to the outside: one of the two
    expect([r.label[30 * W + 30], r.label[2 * W + 2]]).toContain(r.label[11 * W + 30]);
  });

  it('does not let a colour leak through a one-pixel gap in a line', () => {
    const gap = frame.flatMap((l) => (l[0] === 10 && l[1] === 10 && l[2] === 89 && l[3] === 12 ? [[10, 10, 40, 12], [42, 10, 89, 12]] : [l])) as Array<[number, number, number, number]>;
    const r = labelLineArt(drawing(W, W, gap), W, W, { speck: 10 });
    expect(r.label[30 * W + 25]).not.toBe(r.label[2 * W + 2]);
  });

  it('turns tiny specks into part of their neighbour', () => {
    const r = labelLineArt(drawing(W, W, [...frame, [60, 60, 61, 61], [30, 30, 30, 30]]), W, W, { speck: 10, close: 0 });
    expect(r.count).toBeLessThanOrEqual(5);
  });

  it('copes with a blank page', () => {
    const r = labelLineArt(new Uint8ClampedArray(20 * 20 * 4), 20, 20);
    expect(r.count).toBe(1);
  });
});
