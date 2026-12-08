// A model of a detailed picture: an owl on a branch under the moon.
// Every picture is a Lesson on a square of 200 × 200 (level 4). Its steps are the order a child draws it in:
// first the big shapes, then the outlines, the details, the patterns, and last the surroundings.
// The same picture, all steps together, is also a colouring page, so every shape that should be coloured
// on its own has to be a closed outline (no gaps), and nothing may be drawn twice on top of itself.
import { ellipsePath, feathers, hatch, scales } from '../pattern';
import type { Lesson } from '../lessons';

const BODY = 'M60 40 L78 62 Q100 54 122 62 L140 40 Q150 70 150 95 Q168 120 160 160 Q150 188 100 190 Q50 188 40 160 Q32 120 50 95 Q50 70 60 40 Z';
const BELLY = ellipsePath(100, 152, 30, 34);
const WING_L = 'M52 104 Q28 140 46 178 Q62 150 66 116 Z';
const WING_R = 'M148 104 Q172 140 154 178 Q138 150 134 116 Z';
const spot = (x: number, y: number, r: number) => ({ d: `M${x - r} ${y} A${r} ${r} 0 1 0 ${x + r} ${y} A${r} ${r} 0 1 0 ${x - r} ${y}Z`, dot: true });

export const OWL: Lesson = {
  id: 'owl-night', af: 'Uil in die nag', en: 'Owl at night', level: 4, size: 200,
  steps: [
    [{ d: BODY }],
    [{ d: ellipsePath(78, 92, 21, 21) }, { d: ellipsePath(122, 92, 21, 21) }],
    [{ d: ellipsePath(78, 92, 12, 12) }, { d: ellipsePath(122, 92, 12, 12) }],
    [spot(78, 92, 6.5), spot(122, 92, 6.5)],
    [{ d: 'M92 106 Q100 100 108 106 L100 126 Z' }],
    [{ d: 'M60 80 Q76 66 93 79' }, { d: 'M140 80 Q124 66 107 79' }, { d: 'M86 64 Q93 71 100 64 Q107 71 114 64', w: 0.9 }],
    [{ d: WING_L }, { d: WING_R }],
    [{ d: BELLY }],
    [feathers(BELLY, { x: 70, y: 120, w: 60, h: 70 }, 11, 0.7)],
    [hatch(WING_L, { x: 26, y: 100, w: 44, h: 80 }, 70, 6, 0.6), hatch(WING_R, { x: 130, y: 100, w: 44, h: 80 }, 110, 6, 0.6)],
    [scales(ellipsePath(100, 62, 38, 10), { x: 62, y: 54, w: 76, h: 20 }, 5, 0.6)],
    [{ d: 'M8 184 Q100 174 192 186 L194 197 Q100 187 6 193 Z' }, { d: 'M70 186 Q74 198 80 192 M92 188 Q96 199 102 192 M114 188 Q118 199 124 191 M136 186 Q140 197 146 190' }],
    [{ d: 'M168 183 Q176 164 168 150 Q186 156 188 176 Z' }, { d: 'M168 183 Q174 168 170 156', w: 0.6 }, { d: 'M26 186 Q18 168 28 158 Q36 174 32 186' }],
    [{ d: 'M160 22 A24 24 0 1 0 184 52 A18 18 0 1 1 160 22 Z' }, { d: 'M20 20 L22.5 26 L29 26.5 L24 31 L25.5 37.5 L20 34 L14.5 37.5 L16 31 L11 26.5 L17.5 26 Z' }, { d: 'M62 18 L63.8 22 L68 22.4 L64.8 25.2 L65.8 29.4 L62 27.2 L58.2 29.4 L59.2 25.2 L56 22.4 L60.2 22 Z' }, spot(120, 30, 1.8), spot(40, 52, 1.6), spot(184, 90, 1.6)],
  ],
};
