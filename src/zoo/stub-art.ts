// PLACEHOLDER sprites until the art part lands (src/zoo/art/index.ts). The merge deletes this file.
import type { Species, StaffKind, Terrain, VisitorLook } from './types';

type G = CanvasRenderingContext2D;

/** An animal: (x, y) is where its feet are (the middle of its tile), scale 1 is a tile 64 px wide. */
export function drawAnimal(g: G, s: Species, frame: number, x: number, y: number, scale: number, flip: boolean): void {
  const r = (6 + s.size * 5) * scale;
  const bob = Math.sin(frame * 0.5) * 1.5 * scale;
  g.save();
  g.translate(x, y - r * 0.9 + bob);
  if (flip) g.scale(-1, 1);
  g.fillStyle = s.colours[0];
  g.beginPath();
  g.ellipse(0, 0, r, r * 0.7, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = s.colours[1];
  g.beginPath();
  g.arc(r * 0.9, -r * 0.3, r * 0.4, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

export function drawVisitor(g: G, look: VisitorLook, frame: number, x: number, y: number, scale: number, flip: boolean): void {
  const h = (look.kid ? 22 : 30) * scale;
  const step = Math.sin(frame * 0.8) * 2 * scale;
  g.save();
  g.translate(x, y);
  if (flip) g.scale(-1, 1);
  g.fillStyle = look.pants;
  g.fillRect(-3 * scale + step, -h * 0.4, 3 * scale, h * 0.4);
  g.fillRect(0.5 * scale - step, -h * 0.4, 3 * scale, h * 0.4);
  g.fillStyle = look.shirt;
  g.fillRect(-4 * scale, -h * 0.75, 8 * scale, h * 0.4);
  g.fillStyle = look.skin;
  g.beginPath();
  g.arc(0, -h * 0.85, 4 * scale, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

export function drawStaff(g: G, kind: StaffKind, frame: number, x: number, y: number, scale: number, flip: boolean): void {
  drawVisitor(g, { skin: '#f1c27d', hair: '#432', shirt: kind === 'vet' ? '#ffffff' : kind === 'keeper' ? '#2e7d32' : kind === 'cleaner' ? '#ef6c00' : '#1565c0', pants: '#37474f', kid: false, hat: 1 }, frame, x, y, scale, flip);
}

export function drawBuilding(g: G, id: string, x: number, y: number, scale: number): void {
  g.save();
  g.fillStyle = '#c9a36a';
  g.strokeStyle = '#6d4c2a';
  g.fillRect(x - 20 * scale, y - 36 * scale, 40 * scale, 30 * scale);
  g.strokeRect(x - 20 * scale, y - 36 * scale, 40 * scale, 30 * scale);
  g.fillStyle = '#b33';
  g.fillRect(x - 24 * scale, y - 42 * scale, 48 * scale, 8 * scale);
  void id;
  g.restore();
}

export function drawDecor(g: G, id: string, x: number, y: number, scale: number): void {
  g.save();
  g.fillStyle = '#4c8c3a';
  g.beginPath();
  g.arc(x, y - 18 * scale, 14 * scale, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#6b4a2a';
  g.fillRect(x - 2 * scale, y - 10 * scale, 4 * scale, 10 * scale);
  void id;
  g.restore();
}

const GROUND: Record<Terrain, string> = { grass: '#8fcf6a', savanna: '#d8c46a', forest: '#5ea052', jungle: '#3f8a4a', sand: '#ecd9a0', snow: '#f1f7fb', rock: '#a8a8a8', mud: '#8a6a45', water: '#5aa9e6', ocean: '#2f7fc4' };

/** One ground tile: a diamond (64 x 32 at scale 1) whose middle is (x, y). */
export function drawTerrain(g: G, terrain: Terrain, x: number, y: number, scale: number): void {
  g.fillStyle = GROUND[terrain];
  g.beginPath();
  g.moveTo(x, y - 16 * scale);
  g.lineTo(x + 32 * scale, y);
  g.lineTo(x, y + 16 * scale);
  g.lineTo(x - 32 * scale, y);
  g.closePath();
  g.fill();
}
