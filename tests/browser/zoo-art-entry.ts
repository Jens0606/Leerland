// Bundled for the browser by zoo-art-sheet.cjs: draws the sheets of the zoo art.
import { DECOR, DECOR_IDS, TERRAIN_KINDS, FENCE_KINDS, drawDecor, drawTerrain, drawFenceBack, drawFenceFront, BUILDING_IDS, BUILDINGS, drawBuilding, BUBBLE_ICONS, STAFF_ROLES, FACES, PERSON_POSES, drawBubble, drawEmoji, drawStaff, drawVisitor, visitorLook, fromGuest, type Face, drawAnimal, type AnimalLook, type Frame, type PoseName } from '../../src/zoo/art';
import { SAMPLE_OTHER, SAMPLE_QUAD } from './zoo-art-samples';
import { SPECIES } from '../../src/zoo/species';
import { party } from '../../src/zoo/guests';
const ALL = (): AnimalLook[] => [...SAMPLE_QUAD, ...SAMPLE_OTHER];

const SPECIES_SHEETS: Record<string, () => Sheet> = {};
type Sheet = { w: number; h: number; draw: (ctx: CanvasRenderingContext2D) => void };
const DPR = 2;

function backdrop(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, i: number): void {
  ctx.fillStyle = i % 2 ? '#a3d96e' : '#98d065';
  ctx.fillRect(x, y, w, h);
}
function tile(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.moveTo(x, y - 16);
  ctx.lineTo(x + 32, y);
  ctx.lineTo(x, y + 16);
  ctx.lineTo(x - 32, y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.stroke();
}
function label(ctx: CanvasRenderingContext2D, text: string, x: number, y: number): void {
  ctx.fillStyle = '#103010';
  ctx.font = '10px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(text, x, y);
}

const POSES: Array<[PoseName, number]> = [['idle', 1.3], ['walk', 0.62], ['eat', 2.2], ['sleep', 1.0]];

function animalSheet(list: AnimalLook[], scale: number, cols: number, poses = POSES): Sheet {
  const cw = 150 * scale;
  const ch = 120 * scale;
  const perRow = Math.max(1, Math.floor(cols / poses.length));
  const rows = Math.ceil(list.length / perRow);
  return {
    w: perRow * poses.length * cw,
    h: rows * ch,
    draw(ctx) {
      list.forEach((sp, i) => {
        const gx = (i % perRow) * poses.length * cw;
        const gy = Math.floor(i / perRow) * ch;
        poses.forEach(([pose, t], k) => {
          const x = gx + k * cw;
          backdrop(ctx, x, gy, cw, ch, i + k);
          tile(ctx, x + cw / 2, gy + ch * 0.8);
          const frame: Frame = { pose, t };
          drawAnimal(ctx, sp, frame, x + cw / 2, gy + ch * 0.8, scale, pose === 'walk');
        });
        label(ctx, `${sp.id} (${sp.shape} ${sp.size})`, gx + 4, gy + 12);
      });
    },
  };
}

// Every real species: idle large, walking and eating at the game size (scale 1), three species to a row.
const PER_SHEET = 15;
function speciesSheet(list: typeof SPECIES): Sheet {
  const cw = 270;
  const ch = 150;
  const perRow = 3;
  const rows = Math.ceil(list.length / perRow);
  return {
    w: perRow * cw,
    h: rows * ch,
    draw(ctx) {
      list.forEach((sp, i) => {
        const x = (i % perRow) * cw;
        const y = Math.floor(i / perRow) * ch;
        const look: AnimalLook = { id: sp.id, shape: sp.shape, size: sp.size, colours: sp.colours };
        backdrop(ctx, x, y, cw, ch, i);
        const big = sp.size >= 4 ? 1.05 : sp.size === 3 ? 1.45 : 2;
        drawAnimal(ctx, look, { pose: 'idle', t: 1.3 }, x + 80, y + 118, big, false);
        drawAnimal(ctx, look, { pose: 'walk', t: 0.62 }, x + 205, y + 78, 1, true);
        drawAnimal(ctx, look, { pose: 'eat', t: 2.2 }, x + 205, y + 132, 1, false);
        label(ctx, `${sp.id} (${sp.shape} ${sp.size})`, x + 4, y + 12);
      });
    },
  };
}
const keyOf = (s: (typeof SPECIES)[number]): string => ((s as unknown as { continent?: string }).continent ?? s.group);
const SP_KEYS = [...new Set(SPECIES.map(keyOf))].sort();
for (const k of SP_KEYS) {
  const list = SPECIES.filter((s) => keyOf(s) === k).sort((a, b) => a.shape.localeCompare(b.shape) || a.id.localeCompare(b.id));
  for (let i = 0; i * PER_SHEET < list.length; i++) SPECIES_SHEETS[`sp-${k}-${i + 1}`] = () => speciesSheet(list.slice(i * PER_SHEET, (i + 1) * PER_SHEET));
}

// By shape family across all continents: fam-<shape>-<n>.
for (const shape of [...new Set(SPECIES.map((s) => s.shape))].sort()) {
  const list = SPECIES.filter((s) => s.shape === shape);
  for (let i = 0; i * PER_SHEET < list.length; i++) SPECIES_SHEETS[`fam-${shape}-${i + 1}`] = () => speciesSheet(list.slice(i * PER_SHEET, (i + 1) * PER_SHEET));
}

// The Fossil Park: every species in all four poses at a large scale, and at the game scale.
const FOSSIL = SPECIES.filter((s) => s.group === 'prehistoric');
const FOSSIL_PER = 8;
for (let i = 0; i * FOSSIL_PER < FOSSIL.length; i++) {
  const part = FOSSIL.slice(i * FOSSIL_PER, (i + 1) * FOSSIL_PER);
  SPECIES_SHEETS[`fossil-poses-${i + 1}`] = () => animalSheet(part.map((s) => ({ id: s.id, shape: s.shape, size: s.size, colours: s.colours })), 1.5, 4, POSES);
}
for (let i = 0; i * PER_SHEET < FOSSIL.length; i++) SPECIES_SHEETS[`fossil-${i + 1}`] = () => speciesSheet(FOSSIL.slice(i * PER_SHEET, (i + 1) * PER_SHEET));

// zoom: the species in window.zooIds (env ZOO_IDS), big, idle and eating, for close looks.
function zoomSheet(): Sheet {
  const list = ids().map((id) => SPECIES.find((s) => s.id === id)).filter((s): s is (typeof SPECIES)[number] => !!s);
  const cw = 300;
  const ch = 220;
  const perRow = 4;
  return {
    w: perRow * cw,
    h: Math.ceil(list.length / perRow) * ch,
    draw(ctx) {
      list.forEach((sp, i) => {
        const x = (i % perRow) * cw;
        const y = Math.floor(i / perRow) * ch;
        const look: AnimalLook = { id: sp.id, shape: sp.shape, size: sp.size, colours: sp.colours };
        backdrop(ctx, x, y, cw, ch, i);
        const k = sp.size >= 4 ? 2.2 : sp.size === 3 ? 3 : sp.size === 2 ? 4.2 : 6;
        drawAnimal(ctx, look, { pose: 'idle', t: 1.3 }, x + 90, y + 190, k, false);
        drawAnimal(ctx, look, { pose: 'walk', t: 0.62 }, x + 235, y + 100, k * 0.55, true);
        drawAnimal(ctx, look, { pose: 'eat', t: 2.2 }, x + 235, y + 205, k * 0.55, false);
        label(ctx, sp.id, x + 4, y + 12);
      });
    },
  };
}
const ids = (): string[] => ((window as unknown as { zooIds?: string[] }).zooIds ?? []);
const KINDS = ['solo', 'family', 'couple', 'school', 'tourist', 'elder', 'pram'] as const;
function seeded(n: number): () => number {
  let s = n >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** The guests: every kind of party, three rows of each with different poses. */
function peopleSheet(): Sheet {
  const cw = 104;
  const ch = 124;
  const cols = 8;
  const rows = KINDS.length * 2;
  const poses = ['stand', 'walk', 'look', 'run', 'wave', 'eat', 'photo', 'sit'] as const;
  return {
    w: cols * cw,
    h: rows * ch,
    draw(ctx) {
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) backdrop(ctx, c * cw, r * ch, cw, ch, r + c);
      KINDS.forEach((kind, ki) => {
        for (let pass = 0; pass < 2; pass++) {
          const rnd = seeded(ki * 31 + pass * 7 + 5);
          const members = party(rnd, kind);
          const row = ki * 2 + pass;
          label(ctx, `${kind} #${pass + 1}`, 4, row * ch + 12);
          members.slice(0, cols).forEach((m, i) => {
            const look = fromGuest(m.look);
            const pose = poses[(i + pass * 3 + ki) % poses.length];
            const faces: Face[] = ['happy', 'happy', 'neutral', 'excited', 'happy', 'love', 'happy', 'neutral'];
            drawVisitor(ctx, look, { pose, t: 0.4 + i * 0.33 + ki * 0.1, face: faces[(i + pass) % faces.length], carry: pose === 'eat' ? (i % 2 ? 'icecream' : 'burger') : null }, i * cw + cw * (kind === 'pram' ? 0.32 : 0.5), row * ch + ch - 14, 2.2, (i + pass) % 3 === 0 && kind !== 'pram');
          });
        }
      });
    },
  };
}

/** One adult and one child in every pose. */
function posesSheet(): Sheet {
  const cw = 104;
  const ch = 124;
  const cols = 9;
  const rows = Math.ceil(PERSON_POSES.length / cols) * 2;
  return {
    w: cols * cw,
    h: rows * ch,
    draw(ctx) {
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) backdrop(ctx, c * cw, r * ch, cw, ch, r + c);
      const rnd = seeded(77);
      const adult = fromGuest({ ...party(rnd, 'family')[0].look, hat: 0, hatKind: 'none', bag: undefined, acc: 'none' });
      const kid = fromGuest({ ...party(rnd, 'family')[2].look, hat: 0, hatKind: 'none', bag: undefined, acc: 'none' });
      PERSON_POSES.forEach((pose, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols) * 2;
        label(ctx, pose, c * cw + 4, r * ch + 12);
        const face: Face = pose === 'cry' ? 'cry' : pose === 'cheer' ? 'excited' : 'happy';
        drawVisitor(ctx, adult, { pose, t: 0.7, face, carry: pose === 'eat' ? 'icecream' : pose === 'drink' ? 'cup' : null }, c * cw + cw * 0.45, r * ch + ch - 14, 2.2);
        drawVisitor(ctx, kid, { pose, t: 0.7, face, carry: pose === 'eat' ? 'icecream' : pose === 'drink' ? 'cup' : null }, c * cw + cw * 0.45, (r + 1) * ch + ch - 14, 2.2);
      });
    },
  };
}

/** Every face on a body, on a big head, in the round emoji, and every bubble. */
function emotionsSheet(): Sheet {
  const cw = 104;
  const ch = 124;
  const cols = 9;
  const rnd = seeded(12);
  const adult = fromGuest({ ...party(rnd, 'couple')[0].look, hat: 0, hatKind: 'none', acc: 'none', glasses: 0 });
  const kid = fromGuest({ ...party(rnd, 'family')[2].look, hat: 0, hatKind: 'none', acc: 'none' });
  const rowsN = 5 + Math.ceil(BUBBLE_ICONS.length / cols) + 1;
  return {
    w: cols * cw,
    h: rowsN * ch,
    draw(ctx) {
      for (let r = 0; r < rowsN; r++) for (let c = 0; c < cols; c++) backdrop(ctx, c * cw, r * ch, cw, ch, r + c);
      FACES.forEach((face, i) => {
        label(ctx, face, i * cw + 4, 12);
        drawVisitor(ctx, adult, { pose: face === 'cry' ? 'cry' : face === 'excited' ? 'cheer' : face === 'tired' ? 'stand' : 'stand', t: 0.9 + i * 0.2, face }, i * cw + cw / 2, ch - 14, 2.2);
        drawVisitor(ctx, kid, { pose: face === 'cry' ? 'cry' : face === 'excited' ? 'cheer' : 'stand', t: 0.9 + i * 0.2, face }, i * cw + cw / 2, 2 * ch - 14, 2.2);
      });
      // heads big: draw a person at a high scale and clip to the head
      FACES.forEach((face, i) => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(i * cw, 3 * ch, cw, ch);
        ctx.clip();
        drawVisitor(ctx, adult, { pose: 'stand', t: 0.9 + i * 0.2, face }, i * cw + cw / 2 - 4.5, 3 * ch + ch / 2 + 38.5 * 7.5, 7.5);
        ctx.restore();
      });
      FACES.forEach((face, i) => drawEmoji(ctx, face, i * cw + cw / 2, 4 * ch + ch / 2, 22, 1 + i * 0.3));
      BUBBLE_ICONS.forEach((ic, i) => {
        const c = i % cols;
        const r = 5 + Math.floor(i / cols);
        label(ctx, ic, c * cw + 4, r * ch + 12);
        drawBubble(ctx, ic, c * cw + cw / 2, r * ch + ch - 30, 3.4, i * 0.2);
      });
      // a row of the same bubble at the size it has in the game (1.7 x 18 wide = 30px), on grass
      const r = rowsN - 1;
      BUBBLE_ICONS.forEach((ic, i) => drawBubble(ctx, ic, 30 + i * 44, r * ch + ch / 2, 1.7, i * 0.2));
    },
  };
}

/** The staff with their tools, still, walking and working. */
function staffSheet(): Sheet {
  const cw = 104;
  const ch = 124;
  const poses = ['stand', 'walk', 'work'] as const;
  return {
    w: STAFF_ROLES.length * cw,
    h: poses.length * ch + ch,
    draw(ctx) {
      for (let r = 0; r < poses.length + 1; r++) for (let c = 0; c < STAFF_ROLES.length; c++) backdrop(ctx, c * cw, r * ch, cw, ch, r + c);
      STAFF_ROLES.forEach((role, c) => {
        label(ctx, role, c * cw + 4, 12);
        poses.forEach((pose, r) => drawStaff(ctx, role, { pose, t: 0.55 + c * 0.1 }, c * cw + cw * 0.45, r * ch + ch - 16, 2.2, false));
        drawStaff(ctx, role, { pose: 'walk', t: 0.3, bubble: 'happy' }, c * cw + cw * 0.5, 3 * ch + ch - 14, 2.2, true);
      });
    },
  };
}

function footprintSheet(ids: string[], draw: (ctx: CanvasRenderingContext2D, id: string, x: number, y: number) => void, dims: (id: string) => [number, number], cols: number, cw = 340, ch = 300): Sheet {
  const rows = Math.ceil(ids.length / cols);
  return {
    w: cols * cw,
    h: rows * ch,
    draw(ctx) {
      ids.forEach((id, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        backdrop(ctx, c * cw, r * ch, cw, ch, c + r);
        const [w, d] = dims(id);
        const ox = c * cw + cw / 2 - ((w - d) * 32) / 2;
        const oy = r * ch + ch - 30 - (w + d) * 16;
        // footprint outline
        ctx.strokeStyle = 'rgba(0,0,0,0.25)';
        ctx.beginPath();
        ctx.moveTo(ox, oy); ctx.lineTo(ox + w * 32, oy + w * 16); ctx.lineTo(ox + (w - d) * 32, oy + (w + d) * 16); ctx.lineTo(ox - d * 32, oy + d * 16); ctx.closePath();
        ctx.stroke();
        draw(ctx, id, ox, oy);
        label(ctx, id, c * cw + 4, r * ch + 12);
      });
    },
  };
}
function terrainSheet(): Sheet {
  const cw = 260;
  const ch = 190;
  const cols = 6;
  const kinds = TERRAIN_KINDS as readonly string[];
  const rows = Math.ceil(kinds.length / cols);
  return {
    w: cols * cw,
    h: rows * ch,
    draw(ctx) {
      kinds.forEach((k, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        backdrop(ctx, c * cw, r * ch, cw, ch, c + r);
        for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) drawTerrain(ctx, k, c * cw + cw / 2 + (a - b) * 32 * 0.8, r * ch + 40 + (a + b) * 16 * 0.8, 0.8, a * 7 + b * 3 + i, 1.2);
        label(ctx, k, c * cw + 4, r * ch + 12);
      });
    },
  };
}
function fenceSheet(): Sheet {
  const cw = 300;
  const ch = 230;
  const cols = 3;
  const kinds = FENCE_KINDS as readonly string[];
  return {
    w: cols * cw,
    h: 2 * ch,
    draw(ctx) {
      kinds.forEach((k, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        backdrop(ctx, c * cw, r * ch, cw, ch, c + r);
        const ox = c * cw + cw / 2;
        const oy = r * ch + 50;
        const N = 4;
        const tile = (a: number, b: number) => [ox + (a - b) * 32, oy + (a + b) * 16] as const;
        for (let a = -1; a <= N; a++) for (let b = -1; b <= N; b++) { const [x, y] = tile(a, b); drawTerrain(ctx, k === 'aviary' ? 'savanna' : 'grass', x, y, 1, a * 5 + b, 0); }
        const edgesOf = (a: number, b: number) => ({ n: b === 0, s: b === N - 1, w: a === 0, e: a === N - 1 });
        for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const e = edgesOf(a, b); if (e.n || e.w || e.s || e.e) { const [x, y] = tile(a, b); drawFenceBack(ctx, k, x, y, 1, e); } }
        drawAnimal(ctx, { id: 'giraffe', shape: 'tall', size: 4, colours: ['#e8b850', '#8a5020'] }, { pose: 'idle', t: 1 }, ...tile(1.5, 1.5).map((v, j) => v + (j ? 16 : 0)) as [number, number], 0.7, false);
        for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const e = edgesOf(a, b); if (e.n || e.w || e.s || e.e) { const [x, y] = tile(a, b); drawFenceFront(ctx, k, x, y, 1, e); } }
        label(ctx, k, c * cw + 4, r * ch + 12);
      });
    },
  };
}
function sceneSheet(): Sheet {
  return {
    w: 1100,
    h: 700,
    draw(ctx) {
      ctx.fillStyle = '#8fcf5a';
      ctx.fillRect(0, 0, 1100, 700);
      const ox = 550;
      const oy = 60;
      const T = (a: number, b: number): [number, number] => [ox + (a - b) * 32, oy + (a + b) * 16];
      const N = 16;
      for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) {
        const path = a === 6 || b === 5 || (b === 11 && a > 5 && a < 14);
        const pen = a >= 8 && a < 13 && b >= 7 && b < 11;
        const water = a >= 9 && a < 11 && b >= 8 && b < 10;
        const kind = water ? 'water-shallow' : pen ? 'savanna' : path ? (a === 6 ? 'path-stone' : 'path-brick') : (a * 3 + b * 5) % 11 === 0 ? 'forest' : 'grass';
        const [x, y] = T(a, b);
        drawTerrain(ctx, kind, x, y, 1, a * 31 + b * 17, 1);
      }
      const things: Array<[number, () => void]> = [];
      const add = (k: number, fn: () => void) => things.push([k, fn]);
      for (let a = 8; a < 13; a++) for (let b = 7; b < 11; b++) {
        const e = { n: b === 7, s: b === 10, w: a === 8, e: a === 12 };
        if (e.n || e.w) { const [x, y] = T(a, b); add(a + b - 0.9, () => drawFenceBack(ctx, 'wood', x, y, 1, e)); }
        if (e.s || e.e) { const [x, y] = T(a, b); add(a + b + 0.9, () => drawFenceFront(ctx, 'wood', x, y, 1, e)); }
      }
      add(10.5 + 8.5, () => { const [x, y] = T(10.2, 8.2); drawAnimal(ctx, { id: 'african-lion', shape: 'bigcat', size: 3, colours: ['#d9a441', '#7a4a1c'] }, { pose: 'idle', t: 1 }, x, y, 1, false); });
      add(11 + 9.7, () => { const [x, y] = T(11.2, 9.5); drawAnimal(ctx, { id: 'giraffe', shape: 'tall', size: 4, colours: ['#e8b850', '#8a5020'] }, { pose: 'walk', t: 0.5 }, x, y, 1, true); });
      add(9 + 7.8, () => { const [x, y] = T(9.5, 7.9); drawAnimal(ctx, { id: 'plains-zebra', shape: 'hoofed', size: 3, colours: ['#f4f2ea', '#1c1c20'] }, { pose: 'eat', t: 1 }, x, y, 1, false); });
      add(12 + 7, () => { const [x, y] = T(12.2, 7.6); drawDecor(ctx, 'tree-acacia', ...T(12, 7), 1, 1); void x; void y; });
      add(8 + 10, () => drawDecor(ctx, 'rock-big', ...T(8.2, 9.8), 1, 1));
      add(1 + 1, () => drawBuilding(ctx, 'entrance-gate', ...T(5, 14), 1, 1));
      add(3 + 8, () => drawBuilding(ctx, 'stall-icecream', ...T(3, 5), 1, 1));
      add(2 + 9, () => drawBuilding(ctx, 'toilets', ...T(2, 8), 1, 1));
      add(7 + 12, () => drawBuilding(ctx, 'cafe', ...T(7, 12), 1, 1));
      add(4 + 3, () => drawDecor(ctx, 'tree-oak', ...T(3, 2), 1, 1));
      add(7 + 3, () => drawDecor(ctx, 'fountain', ...T(7, 2), 1, 1));
      add(5 + 6, () => drawDecor(ctx, 'bench', ...T(5, 6), 1, 1));
      add(7 + 6, () => drawDecor(ctx, 'lamp-post', ...T(7, 6), 1, 1));
      for (const [i, [a, b]] of ([[6.5, 8.5], [6.5, 5.5], [3.5, 5.6], [10, 5.6]] as Array<[number, number]>).entries()) add(a + b, () => { const [x, y] = T(a, b); if (i % 2) drawVisitor(ctx, visitorLook(i + 3), { pose: 'walk', t: 0.7 + i }, x, y, 1, i === 1); else drawVisitor(ctx, visitorLook(i + 9), { pose: 'look', t: 1, bubble: i === 0 ? 'love' : 'hungry' }, x, y, 1, false); });
      add(7.5 + 8.5, () => { const [x, y] = T(7.2, 9.5); drawStaff(ctx, 'keeper', { pose: 'walk', t: 1 }, x, y, 1, false); });
      things.sort((p, q) => p[0] - q[0]);
      for (const [, fn] of things) fn();
    },
  };
}
function decorSheet(ids: string[]): Sheet {
  return footprintSheet(ids, (c, id, x, y) => drawDecor(c, id, x, y, 1.5, 1.1), (id) => [DECOR[id].w, DECOR[id].d], 6, 250, 240);
}
const SHEETS: Record<string, () => Sheet> = {
  ...SPECIES_SHEETS,
  zoom: zoomSheet,
  terrain: terrainSheet,
  fences: fenceSheet,
  scene: sceneSheet,
  'decor-a': () => decorSheet(DECOR_IDS.slice(0, 18)),
  'decor-b': () => decorSheet(DECOR_IDS.slice(18, 36)),
  'decor-c': () => decorSheet(DECOR_IDS.slice(36)),
  'buildings-a': () => footprintSheet(BUILDING_IDS.slice(0, 9), (c, id, x, y) => drawBuilding(c, id, x, y, 1, 1.3), (id) => [BUILDINGS[id].w, BUILDINGS[id].d], 3, 420, 330),
  'buildings-b': () => footprintSheet(BUILDING_IDS.slice(9, 18), (c, id, x, y) => drawBuilding(c, id, x, y, 1, 1.3), (id) => [BUILDINGS[id].w, BUILDINGS[id].d], 3, 420, 380),
  'buildings-c': () => footprintSheet(BUILDING_IDS.slice(18), (c, id, x, y) => drawBuilding(c, id, x, y, 1, 1.3), (id) => [BUILDINGS[id].w, BUILDINGS[id].d], 3, 420, 380),
  people: peopleSheet,
  pick: () => speciesSheet(SPECIES.filter((s) => ids().includes(s.id))),
  'samples-pick': () => animalSheet(ALL().filter((s) => ids().includes(s.id)), 3, 4),
  poses: posesSheet,
  emotions: emotionsSheet,
  staff: staffSheet,
  'quad-a': () => animalSheet(SAMPLE_QUAD.slice(0, 22), 1.6, 8),
  'quad-b': () => animalSheet(SAMPLE_QUAD.slice(22, 44), 1.6, 8),
  'quad-c': () => animalSheet(SAMPLE_QUAD.slice(44, 66), 1.6, 8),
  'other-a': () => animalSheet(SAMPLE_OTHER.slice(0, 20), 1.6, 8),
  'other-b': () => animalSheet(SAMPLE_OTHER.slice(20, 40), 1.6, 8),
  'other-c': () => animalSheet(SAMPLE_OTHER.slice(40, 60), 1.6, 8),
  'other-d': () => animalSheet(SAMPLE_OTHER.slice(60), 1.6, 8),
  'quad-d': () => animalSheet(SAMPLE_QUAD.slice(66), 1.6, 8),
};

(window as unknown as { zooArt: unknown }).zooArt = {
  names: () => Object.keys(SHEETS),
  render(name: string, canvas: HTMLCanvasElement, arg?: unknown) {
    void arg;
    const s = SHEETS[name]();
    canvas.width = s.w * DPR;
    canvas.height = s.h * DPR;
    canvas.style.width = `${s.w}px`;
    canvas.style.height = `${s.h}px`;
    const ctx = canvas.getContext('2d')!;
    ctx.scale(DPR, DPR);
    s.draw(ctx);
  },
};
