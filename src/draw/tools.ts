// The tool box beside a drawing: tools, brush sizes, undo, clear, and the colours.
import { ui } from '../i18n';
import { button, h, icon, pic } from '../ui/dom';
import { CRAYONS, EARTH, SPECTRUM, hsl, sliderColour } from './palette';

export type ToolId = 'fill' | 'brush' | 'pen' | 'erase';

export const SIZES = [8, 18, 34] as const;
/** thinner lines for the pen that follows a lesson */
export const PEN_SIZES = [5, 9, 15] as const;

export interface ToolState {
  tool: ToolId;
  colour: string;
  /** index in the sizes */
  size: number;
  /** strokes of the brush and pencil stay inside the area they were started in (Pen.Up style) */
  inside: boolean;
}

/** The choice of "stay inside the lines" is kept from one picture to the next. */
let insideChoice = true;

export interface ToolOptions {
  tools: ToolId[];
  start: ToolId;
  colour?: string;
  sizes?: readonly number[];
  onUndo: () => void;
  onClear: () => void;
  /** shows the "stay inside the lines" switch */
  insideSwitch?: boolean;
  /** called when something changed (tool, colour, size) */
  onChange?: (s: ToolState) => void;
}

export interface Toolbox {
  el: HTMLElement;
  state: ToolState;
  /** the line width of the chosen size */
  width: () => number;
  setCanUndo: (can: boolean) => void;
}

const TOOL_PIC: Record<ToolId, string> = { fill: 'droplet', brush: 'paintbrush', pen: 'pencil', erase: 'eraser' };

export function toolbox(o: ToolOptions): Toolbox {
  const sizes = o.sizes ?? SIZES;
  const state: ToolState = { tool: o.start, colour: o.colour ?? CRAYONS[0].hex, size: 1, inside: insideChoice };
  const changed = (): void => o.onChange?.(state);

  const toolRow = h('div', { class: 'tool-row' });
  const toolButtons = new Map<ToolId, HTMLButtonElement>();
  for (const id of o.tools) {
    const b = button('tool', () => {
      state.tool = id;
      mark();
      changed();
    }, pic(TOOL_PIC[id], 'tool-pic'), h('span', { class: 'tool-name' }, ui(`tool_${id}` as never)));
    b.dataset.tool = id;
    toolButtons.set(id, b);
    toolRow.append(b);
  }

  const undo = button('tool', () => o.onUndo(), icon('undo'), h('span', { class: 'tool-name' }, ui('drawUndo')));
  undo.dataset.action = 'undo';
  undo.disabled = true;
  const clear = button('tool', () => o.onClear(), icon('trash'), h('span', { class: 'tool-name' }, ui('drawClear')));
  clear.dataset.action = 'clear';
  toolRow.append(undo, clear);

  const inside = h('input', { type: 'checkbox', class: 'inside-box' }) as HTMLInputElement;
  inside.checked = state.inside;
  inside.dataset.action = 'inside';
  inside.addEventListener('change', () => {
    state.inside = insideChoice = inside.checked;
    changed();
  });
  const insideRow = h('label', { class: 'inside-row' }, inside, h('span', { class: 'inside-track', 'aria-hidden': 'true' }), h('span', { class: 'inside-text' }, ui('drawInside')));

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

  const current = h('span', { class: 'colour-now', 'data-colour': state.colour, style: `background:${state.colour}` });
  const grid = h('div', { class: 'swatches' });
  const swatchButtons = new Map<string, HTMLButtonElement>();
  const addSwatch = (hex: string, cls = ''): void => {
    if (swatchButtons.has(hex)) return;
    const b = button(`swatch ${cls}`.trim(), () => setColour(hex), h('span', {}));
    b.style.background = hex;
    b.dataset.swatch = hex;
    b.setAttribute('aria-label', hex);
    swatchButtons.set(hex, b);
    grid.append(b);
  };
  for (const c of CRAYONS) addSwatch(c.hex, 'big');
  for (const c of SPECTRUM) addSwatch(c.hex);
  for (const c of EARTH) addSwatch(c.hex);

  // any colour at all: along the slider the hue changes, then the lightness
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

  function setColour(hex: string): void {
    state.colour = hex;
    current.style.background = hex;
    current.dataset.colour = hex;
    for (const [k, b] of swatchButtons) b.classList.toggle('on', k === hex);
    // a colour taken while erasing goes back to painting
    if (state.tool === 'erase') state.tool = o.tools.find((x) => x !== 'erase') ?? state.tool;
    mark();
    changed();
  }

  function mark(): void {
    for (const [id, b] of toolButtons) b.classList.toggle('on', id === state.tool);
    sizeButtons.forEach((b, i) => b.classList.toggle('on', i === state.size));
    sizeRow.classList.toggle('off', state.tool === 'fill');
    insideRow.classList.toggle('off', state.tool === 'fill' || state.tool === 'erase');
  }
  mark();
  swatchButtons.get(state.colour)?.classList.add('on');

  const el = h('aside', { class: 'toolbox' },
    toolRow,
    h('div', { class: 'size-line' }, current, sizeRow),
    ...(o.insideSwitch ? [insideRow] : []),
    grid,
    h('div', { class: 'sliders' }, hue, light));
  return {
    el,
    state,
    width: () => sizes[state.size],
    setCanUndo: (can) => {
      undo.disabled = !can;
    },
  };
}
