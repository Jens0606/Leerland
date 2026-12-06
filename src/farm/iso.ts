// The angled ("isometric") view of the farm: how a tile of the land maps to
// the screen, and back. A tile is a diamond, twice as wide as it is high.
// x grows towards the lower right, y towards the lower left.
export const TW = 64;
export const TH = 32;

export interface Cam {
  /** the point of the picture (in unzoomed pixels) that sits in the middle of the screen */
  x: number;
  y: number;
  zoom: number;
}

export const ZOOM_MIN = 0.35;
export const ZOOM_MAX = 2.2;

export const clampZoom = (z: number): number => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));

/** The unzoomed picture coordinates of a (possibly fractional) tile position. */
export function toIso(tx: number, ty: number): { x: number; y: number } {
  return { x: ((tx - ty) * TW) / 2, y: ((tx + ty) * TH) / 2 };
}

/** The tile position (fractional) at a point of the unzoomed picture. */
export function fromIso(x: number, y: number): { x: number; y: number } {
  const a = x / (TW / 2);
  const b = y / (TH / 2);
  return { x: (a + b) / 2, y: (b - a) / 2 };
}

export interface Size {
  w: number;
  h: number;
}

/** Screen pixel of a tile position. */
export function toScreen(cam: Cam, size: Size, tx: number, ty: number): { x: number; y: number } {
  const p = toIso(tx, ty);
  return { x: (p.x - cam.x) * cam.zoom + size.w / 2, y: (p.y - cam.y) * cam.zoom + size.h / 2 };
}

/** The tile position (fractional) under a screen pixel. */
export function fromScreen(cam: Cam, size: Size, px: number, py: number): { x: number; y: number } {
  return fromIso((px - size.w / 2) / cam.zoom + cam.x, (py - size.h / 2) / cam.zoom + cam.y);
}

/** The whole tiles under a screen pixel. */
export function tileAt(cam: Cam, size: Size, px: number, py: number): { x: number; y: number } {
  const f = fromScreen(cam, size, px, py);
  return { x: Math.floor(f.x), y: Math.floor(f.y) };
}

/** The range of tiles that are (at least partly) on screen, with a margin of `pad` tiles. */
export function visible(cam: Cam, size: Size, pad = 2): { x0: number; y0: number; x1: number; y1: number } {
  const corners = [fromScreen(cam, size, 0, 0), fromScreen(cam, size, size.w, 0), fromScreen(cam, size, 0, size.h), fromScreen(cam, size, size.w, size.h)];
  return {
    x0: Math.floor(Math.min(...corners.map((c) => c.x))) - pad,
    x1: Math.ceil(Math.max(...corners.map((c) => c.x))) + pad,
    y0: Math.floor(Math.min(...corners.map((c) => c.y))) - pad,
    y1: Math.ceil(Math.max(...corners.map((c) => c.y))) + pad,
  };
}

/** A camera that looks at the middle of a block of tiles, as close as it can while all of it shows. */
export function fit(size: Size, x0: number, y0: number, x1: number, y1: number, margin = 0.9): Cam {
  const corners = [toIso(x0, y0), toIso(x1, y0), toIso(x0, y1), toIso(x1, y1)];
  const minX = Math.min(...corners.map((c) => c.x));
  const maxX = Math.max(...corners.map((c) => c.x));
  const minY = Math.min(...corners.map((c) => c.y));
  const maxY = Math.max(...corners.map((c) => c.y));
  const zoom = clampZoom(Math.min((size.w * margin) / Math.max(1, maxX - minX), (size.h * margin) / Math.max(1, maxY - minY + 60)));
  return { x: (minX + maxX) / 2, y: (minY + maxY) / 2 - 10, zoom };
}

/** Zoom by a factor around a screen point, so that the ground under the point stays under it. */
export function zoomAt(cam: Cam, size: Size, px: number, py: number, factor: number): Cam {
  const zoom = clampZoom(cam.zoom * factor);
  const before = { x: (px - size.w / 2) / cam.zoom + cam.x, y: (py - size.h / 2) / cam.zoom + cam.y };
  return { zoom, x: before.x - (px - size.w / 2) / zoom, y: before.y - (py - size.h / 2) / zoom };
}

/** Moves the camera so the picture follows a finger that moved by (dx, dy) screen pixels. */
export function pan(cam: Cam, dx: number, dy: number): Cam {
  return { ...cam, x: cam.x - dx / cam.zoom, y: cam.y - dy / cam.zoom };
}
