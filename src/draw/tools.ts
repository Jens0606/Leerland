// The tools of a drawing, laid out like a colouring studio:
//   · on the left a tall panel of drawing tools (each drawn as a picture of the tool, its tip in the colour in use),
//   · on the right a tall panel of colours: an own-colour button, a "more colours" button, then round colour dots,
//   · under the picture a small bar (rubber, undo, redo, fill, menu, done) and above it the "Smart colouring" switch.
// Both panels scroll. On a narrow upright screen the two panels sit under the picture, side by side.
import { ui, type UiKey } from '../i18n';
import { button, h, icon, svg } from '../ui/dom';
import { CRAYONS, EARTH, SPECTRUM, hsl, sliderColour } from './palette';

export type ToolId = 'fill' | 'brush' | 'pen' | 'erase';

export const SIZES = [8, 18, 34] as const;
/** thinner lines for the pen that follows a lesson */
export const PEN_SIZES = [5, 9, 15] as const;

/** The kinds of drawing tool in the left panel. `w` makes the line thinner or thicker than the chosen size; `a` is how solid it is. */
export type KindId = 'pencil' | 'liner' | 'crayon' | 'marker' | 'brush' | 'chunky' | 'glow';
interface Kind {
  id: KindId;
  w: number;
  a: number;
}
export const KINDS: Record<KindId, Kind> = {
  pencil: { id: 'pencil', w: 0.55, a: 1 },
  liner: { id: 'liner', w: 0.4, a: 1 },
  crayon: { id: 'crayon', w: 0.9, a: 0.92 },
  marker: { id: 'marker', w: 1.1, a: 0.88 },
  brush: { id: 'brush', w: 1.5, a: 1 },
  chunky: { id: 'chunky', w: 2.2, a: 0.85 },
  glow: { id: 'glow', w: 2, a: 0.45 },
};

export interface ToolState {
  tool: ToolId;
  colour: string;
  /** index in the sizes */
  size: number;
  /** strokes of the brush and pencil stay inside the area they were started in (Smart colouring) */
  inside: boolean;
  /** the kind of drawing tool in use */
  kind: KindId;
  /** how solid the line is (0–1) */
  alpha: number;
}

/** The choice of "Smart colouring" is kept from one picture to the next. */
let insideChoice = true;

export interface MenuItem {
  action: string;
  label: string;
  icon: string;
  onTap: () => void;
}

export interface ToolOptions {
  /** the behaviours the bar offers besides the drawing tools: 'fill' and 'erase' */
  tools: ToolId[];
  start: ToolId;
  colour?: string;
  sizes?: readonly number[];
  /** the kinds of drawing tool in the left panel, and the behaviour they have ('brush' or 'pen') */
  kinds?: KindId[];
  paint?: 'brush' | 'pen';
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
  /** the "Done" button of the bar */
  onDone?: () => void;
  /** more things for the menu (next to "Clear") */
  menu?: MenuItem[];
  /** shows the "Smart colouring" switch */
  insideSwitch?: boolean;
  /** called when something changed (tool, colour, size) */
  onChange?: (s: ToolState) => void;
}

export interface Toolbox {
  /** the left panel (tools), the right panel (colours) and the foot (switch and bar) */
  left: HTMLElement;
  right: HTMLElement;
  foot: HTMLElement;
  state: ToolState;
  /** the line width of the chosen size and tool */
  width: () => number;
  setCanUndo: (can: boolean) => void;
  setCanRedo: (can: boolean) => void;
  /** lets go of what the box holds on the page (call when the screen is left) */
  dispose: () => void;
}

const label = (k: string): string => ui(`kind_${k}` as never);

/** The groups of the tool panel: the pens, the crayons and brushes, and the effects. */
const TOOL_GROUPS: Array<{ id: string; label: UiKey; kinds: KindId[] }> = [
  { id: 'pen', label: 'toolGroupPen', kinds: ['pencil', 'liner', 'marker'] },
  { id: 'brush', label: 'toolGroupBrush', kinds: ['crayon', 'brush', 'chunky'] },
  { id: 'fx', label: 'toolGroupFx', kinds: ['glow'] },
];

// ---------- the pictures of the tools (drawn here, as small vector pictures, 120 × 36, pointing right) ----------

const OUT = '#4a3b2a';
const path = (d: string, fill: string, extra = ''): string => `<path d="${d}" fill="${fill}" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const TIP = 'var(--tip, #e53935)';

/** The picture of a tool: its tip has the colour in use (CSS variable --tip). */
export function toolArt(kind: KindId): string {
  switch (kind) {
    case 'pencil':
      return (
        path('M2 11 H70 V25 H2 Z', '#f2c14e') +
        path('M2 11 H70 V15 H2 Z', '#e7a928', 'stroke="none"') +
        `<path d="M14 18 H60 M14 22 H60" stroke="#fff" stroke-opacity=".5" stroke-width="1.2" fill="none"/>` +
        path('M2 11 V25 Q-1 18 2 11 Z', '#e8837d') +
        path('M70 11 L104 18 L70 25 Z', '#f3d6a7') +
        path('M92 15.3 L104 18 L92 20.7 Q94 18 92 15.3 Z', TIP)
      );
    case 'liner':
      return (
        path('M4 12 H66 Q70 12 70 14 V22 Q70 24 66 24 H4 Z', '#f5f5f2') +
        path('M4 12 H28 V24 H4 Z', TIP) +
        path('M70 14 H84 L92 17 V19 L84 22 H70 Z', '#8d99a6') +
        path('M92 17.2 L108 18 L92 18.8 Z', '#222', 'stroke-width="2.2"') +
        `<path d="M36 15 H62" stroke="#c9ced3" stroke-width="1.4" fill="none"/>`
      );
    case 'crayon':
      return (
        path('M6 10 H74 V26 H6 Z', TIP) +
        `<path d="M6 10 H74 V13.5 H6 Z" fill="#fff" fill-opacity=".28"/>` +
        path('M22 10 H60 V26 H22 Z', '#fbf3e2') +
        `<path d="M28 18 H54" stroke="${OUT}" stroke-width="1.6" stroke-dasharray="3 3" fill="none"/>` +
        path('M74 10 L96 14 Q104 18 96 22 L74 26 Z', TIP)
      );
    case 'marker':
      return (
        path('M4 9 H62 Q66 9 66 12 V24 Q66 27 62 27 H4 Z', '#eef1f4') +
        path('M4 9 H30 V27 H4 Z', TIP) +
        path('M66 12 H80 V24 H66 Z', '#59616a') +
        path('M80 14 L98 15.5 Q104 18 98 20.5 L80 22 Z', TIP) +
        `<path d="M38 13 H58" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>`
      );
    case 'brush':
      return (
        path('M2 14 Q40 10 70 15 V21 Q40 26 2 22 Z', '#8a5a33') +
        `<path d="M10 16 Q40 14 66 17" stroke="#c28a56" stroke-width="1.6" fill="none"/>` +
        path('M70 13 H86 V23 H70 Z', '#c8ced4') +
        `<path d="M76 13 V23 M81 13 V23" stroke="${OUT}" stroke-width="1.2"/>` +
        path('M86 13 Q104 12 116 18 Q104 24 86 23 Z', TIP)
      );
    case 'chunky':
      return (
        path('M4 6 H58 Q64 6 64 12 V24 Q64 30 58 30 H4 Z', '#fff3d6') +
        path('M4 6 H24 V30 H4 Z', TIP) +
        path('M64 9 H76 V27 H64 Z', '#6f7881') +
        path('M76 10 L100 12 Q108 18 100 24 L76 26 Z', TIP) +
        `<circle cx="42" cy="18" r="6" fill="${TIP}" stroke="${OUT}" stroke-width="1.4"/>`
      );
    case 'glow':
    default:
      return (
        path('M4 10 H58 V26 H4 Z', '#f4f7e8') +
        path('M4 10 H22 V26 H4 Z', TIP) +
        path('M58 10 H72 V26 H58 Z', '#59616a') +
        path('M72 11 L98 8 L106 12 V24 L98 28 L72 25 Z', TIP, 'fill-opacity=".8"') +
        `<path d="M30 14 H50 M30 22 H50" stroke="#c4cbb0" stroke-width="1.4" fill="none"/>`
      );
  }
}

const WHEEL_STOPS = '#ff3b30, #ff9500, #ffe600, #34c759, #00c7be, #0a84ff, #af52de, #ff2d78, #ff3b30';

const glyph = (d: string, w = 2.2): SVGSVGElement => {
  const el = svg('svg', { viewBox: '0 0 24 24', class: 'icon', 'aria-hidden': 'true' });
  el.append(svg('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return el;
};
const bucketIcon = (): SVGSVGElement => glyph('M4.5 12 L11 5.5 L18.5 13 L12 19.5 Z M4.5 12 H18.5 M11 5.5 V3.5 M20 15.5 Q22 18 20 19.6 Q18 18 20 15.5 Z', 2);
const gridIcon = (): SVGSVGElement => {
  const el = svg('svg', { viewBox: '0 0 24 24', class: 'icon', 'aria-hidden': 'true' });
  for (const [x, y] of [[7, 7], [17, 7], [7, 17], [17, 17]]) el.append(svg('circle', { cx: x, cy: y, r: 2.6, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2 }));
  return el;
};
const sendIcon = (): SVGSVGElement => glyph('M3.5 11 L20.5 3.5 L13 20.5 L11 13 Z M11 13 L20.5 3.5');
const redoIcon = (): SVGSVGElement => glyph('M15 14 L20 9 L15 4 M20 9 H9.5 A5.5 5.5 0 0 0 9.5 20 H16', 2.4);

export function toolbox(o: ToolOptions): Toolbox {
  const sizes = o.sizes ?? SIZES;
  const paint = o.paint ?? 'brush';
  const kinds = o.kinds ?? (['pencil', 'crayon', 'marker', 'brush', 'chunky', 'glow'] as KindId[]);
  const first = kinds.includes('marker') ? 'marker' : kinds[0];
  const state: ToolState = { tool: o.start, colour: o.colour ?? CRAYONS[0].hex, size: 1, inside: insideChoice, kind: first, alpha: KINDS[first].a };
  const changed = (): void => o.onChange?.(state);

  // ----- the left panel: the drawing tools
  const sizeRow = h('div', { class: 'size-row' });
  const sizeButtons: HTMLButtonElement[] = [];
  sizes.forEach((_, i) => {
    const b = button('size', () => {
      state.size = i;
      mark();
      changed();
    }, h('span', { class: 'size-dot', style: `--dot:${0.6 + i * 0.55}rem` }));
    b.dataset.size = String(i);
    b.setAttribute('aria-label', String(i + 1));
    sizeButtons.push(b);
    sizeRow.append(b);
  });

  const toolList = h('div', { class: 'tool-list' });
  const kindButtons = new Map<KindId, HTMLButtonElement>();
  // With many tools the list has small headers (pen, crayon and brush, effects), so a child can find a tool in the scroll.
  const grouped = kinds.length >= 5;
  const order: KindId[] = grouped ? TOOL_GROUPS.flatMap((g) => g.kinds.filter((k) => kinds.includes(k))) : [...kinds];
  for (const k of kinds) if (!order.includes(k)) order.push(k);
  for (const k of order) {
    const group = TOOL_GROUPS.find((g) => g.kinds.includes(k));
    if (grouped && group && !toolList.querySelector(`[data-group="${group.id}"]`)) toolList.append(h('span', { class: 'tool-group', 'data-group': group.id }, ui(group.label)));
    const art = svg('svg', { viewBox: '-4 0 124 36', class: 'tool-art', 'aria-hidden': 'true' });
    art.innerHTML = toolArt(k);
    const b = button('tool-item', () => {
      state.tool = paint;
      state.kind = k;
      state.alpha = KINDS[k].a;
      mark();
      changed();
    }, art, h('span', { class: 'tool-name' }, label(k)));
    b.dataset.tool = paint;
    b.dataset.kind = k;
    b.setAttribute('aria-label', label(k));
    kindButtons.set(k, b);
    toolList.append(b);
  }
  const left = h('aside', { class: 'tool-panel', 'aria-label': ui('drawTools') }, sizeRow, toolList);

  // ----- the right panel: colours
  const current = h('span', { class: 'colour-now', 'data-colour': state.colour, style: `background:${state.colour}` });
  const grid = h('div', { class: 'swatches' });
  const swatchButtons = new Map<string, HTMLButtonElement>();
  const marks: Record<string, HTMLElement> = {};
  const addSwatch = (hex: string, cls = ''): void => {
    if (swatchButtons.has(hex)) return;
    const b = button(`swatch ${cls}`.trim(), () => setColour(hex), h('span', {}));
    b.style.background = hex;
    b.dataset.swatch = hex;
    b.setAttribute('aria-label', hex);
    swatchButtons.set(hex, b);
    grid.append(b);
  };
  const section = (id: string, list: Array<{ hex: string }>, cls = ''): void => {
    const before = grid.children.length;
    for (const c of list) addSwatch(c.hex, cls);
    if (grid.children.length > before) marks[id] = grid.children[before] as HTMLElement;
  };
  section('crayons', CRAYONS, 'big');
  section('bright', SPECTRUM.filter((_, i) => i < 16 * 3));
  section('deep', SPECTRUM.filter((_, i) => i >= 16 * 3));
  section('earth', EARTH);

  const hue = h('input', { type: 'range', min: '0', max: '359', value: '200', class: 'slider hue', 'aria-label': 'hue' });
  const light = h('input', { type: 'range', min: '10', max: '92', value: '55', class: 'slider light', 'aria-label': 'light' });
  const slide = (): void => setColour(sliderColour(Number(hue.value), Number(light.value)));
  hue.addEventListener('input', slide);
  light.addEventListener('input', slide);
  const paintSliders = (): void => {
    const hv = Number(hue.value);
    light.style.background = `linear-gradient(90deg, ${hsl(hv, 90, 10)}, ${hsl(hv, 90, 50)}, ${hsl(hv, 90, 92)})`;
  };
  hue.style.background = `linear-gradient(90deg, ${[0, 60, 120, 180, 240, 300, 359].map((x) => hsl(x, 90, 50)).join(',')})`;
  paintSliders();
  hue.addEventListener('input', paintSliders);

  // the floating card for the own colour, the sets of colours and the menu
  const pop = h('div', { class: 'studio-pop', hidden: true });
  let popOf = '';
  const buttons: HTMLButtonElement[] = [];
  const closePop = (): void => {
    pop.hidden = true;
    popOf = '';
    for (const b of buttons) b.classList.remove('open');
  };
  const openPop = (id: string, btn: HTMLButtonElement, ...content: HTMLElement[]): void => {
    if (popOf === id) return closePop();
    closePop();
    popOf = id;
    pop.replaceChildren(...content);
    pop.hidden = false;
    btn.classList.add('open');
  };
  const wheelBtn = button('wheel-btn', () => openPop('wheel', wheelBtn, h('div', { class: 'sliders' }, hue, light)), current);
  wheelBtn.style.setProperty('--wheel', WHEEL_STOPS);
  wheelBtn.dataset.action = 'own-colour';
  wheelBtn.setAttribute('aria-label', ui('drawOwnColour'));
  const setsBtn = button('sets-btn', () => {
    const chips = Object.keys(marks).map((id) => {
      const c = button('chip set-chip', () => {
        closePop();
        grid.scrollTo({ top: Math.max(0, marks[id].offsetTop - grid.offsetTop - 4) });
      }, h('span', {}, ui(`set_${id}` as never)));
      c.dataset.set = id;
      return c;
    });
    openPop('sets', setsBtn, h('div', { class: 'set-list' }, ...chips));
  }, h('span', { class: 'dots6', 'aria-hidden': 'true' }, ...['#e53935', '#fb8c00', '#fdd835', '#2e9e4f', '#4fb3f0', '#8e44c9'].map((c) => h('i', { style: `background:${c}` }))));
  setsBtn.dataset.action = 'more-colours';
  setsBtn.setAttribute('aria-label', ui('drawMoreColours'));
  buttons.push(wheelBtn, setsBtn);
  const right = h('aside', { class: 'colour-panel', 'aria-label': ui('drawColours') }, h('div', { class: 'colour-head' }, wheelBtn, setsBtn), grid);

  // ----- the foot: the Smart colouring switch and the bar
  const inside = h('input', { type: 'checkbox', class: 'inside-box' }) as HTMLInputElement;
  inside.checked = state.inside;
  inside.dataset.action = 'inside';
  inside.addEventListener('change', () => {
    state.inside = insideChoice = inside.checked;
    changed();
  });
  const insideRow = h('label', { class: 'inside-row' }, h('span', { class: 'inside-text' }, ui('drawInside')), inside, h('span', { class: 'inside-track', 'aria-hidden': 'true' }));

  const barButtons = new Map<ToolId, HTMLButtonElement>();
  const bar = h('div', { class: 'studio-bar' });
  const tool = (id: ToolId, art: SVGSVGElement, name: string): void => {
    const b = button('bar-btn', () => {
      state.tool = id;
      mark();
      changed();
    }, art);
    b.dataset.tool = id;
    b.setAttribute('aria-label', name);
    barButtons.set(id, b);
    bar.append(b);
  };
  if (o.tools.includes('erase')) tool('erase', icon('erase'), ui('tool_erase'));
  const undo = button('bar-btn', () => o.onUndo(), icon('undo'));
  undo.dataset.action = 'undo';
  undo.setAttribute('aria-label', ui('drawUndo'));
  undo.disabled = true;
  const redo = button('bar-btn', () => o.onRedo(), redoIcon());
  redo.dataset.action = 'redo';
  redo.setAttribute('aria-label', ui('drawRedo'));
  redo.disabled = true;
  bar.append(undo, redo);
  if (o.tools.includes('fill')) tool('fill', bucketIcon(), ui('tool_fill'));

  const clear = button('menu-item', () => {
    closePop();
    o.onClear();
  }, icon('trash'), h('span', {}, ui('drawClear')));
  clear.dataset.action = 'clear';
  const menuBtn = button('bar-btn', () => {
    const items = (o.menu ?? []).map((m) => {
      const b = button('menu-item', () => {
        closePop();
        m.onTap();
      }, icon(m.icon), h('span', {}, m.label));
      b.dataset.action = m.action;
      return b;
    });
    openPop('menu', menuBtn, h('div', { class: 'menu-list' }, clear, ...items));
  }, gridIcon());
  menuBtn.dataset.action = 'menu';
  menuBtn.setAttribute('aria-label', ui('drawMenu'));
  buttons.push(menuBtn);
  bar.append(menuBtn);
  if (o.onDone) {
    const done = button('bar-btn done', () => o.onDone?.(), sendIcon());
    done.dataset.action = 'done';
    done.setAttribute('aria-label', ui('drawDoneBar'));
    bar.append(done);
  }
  const foot = h('div', { class: 'studio-foot' }, ...(o.insideSwitch ? [insideRow] : []), bar, pop);
  let seen = false;
  const outside = (e: Event): void => {
    if (foot.isConnected) seen = true;
    else if (seen) return document.removeEventListener('pointerdown', outside);
    if (popOf && !(e.target as HTMLElement).closest('.studio-pop, .wheel-btn, .sets-btn, [data-action="menu"]')) closePop();
  };
  document.addEventListener('pointerdown', outside);

  function setColour(hex: string): void {
    state.colour = hex;
    current.style.background = hex;
    current.dataset.colour = hex;
    for (const el of [left, right, bar]) el.style.setProperty('--tip', hex);
    for (const [k, b] of swatchButtons) b.classList.toggle('on', k === hex);
    // a colour taken while erasing goes back to painting
    if (state.tool === 'erase') state.tool = paint;
    mark();
    changed();
  }

  function mark(): void {
    const paintOn = state.tool === 'brush' || state.tool === 'pen';
    for (const [k, b] of kindButtons) b.classList.toggle('on', paintOn && k === state.kind);
    for (const [id, b] of barButtons) b.classList.toggle('on', id === state.tool);
    sizeButtons.forEach((b, i) => b.classList.toggle('on', i === state.size));
    sizeRow.classList.toggle('off', state.tool === 'fill');
    insideRow.classList.toggle('off', state.tool === 'fill' || state.tool === 'erase');
  }
  for (const el of [left, right, bar]) el.style.setProperty('--tip', state.colour);
  mark();
  swatchButtons.get(state.colour)?.classList.add('on');

  return {
    left,
    right,
    foot,
    state,
    dispose: () => document.removeEventListener('pointerdown', outside),
    width: () => sizes[state.size] * KINDS[state.kind].w,
    setCanUndo: (can) => {
      undo.disabled = !can;
    },
    setCanRedo: (can) => {
      redo.disabled = !can;
    },
  };
}

/** The studio: the tool panel, the picture(s) with the foot under them, the colour panel. */
export function studio(box: Toolbox, centre: HTMLElement[], cls = ''): HTMLElement {
  return h('div', { class: `easel studio ${cls}`.trim() }, box.left, h('div', { class: 'studio-centre' }, ...centre, box.foot), box.right);
}
