// Small helpers for building the screens.
import { BASE } from '../platform';
import { sfx } from '../sfx';
import { lang } from '../i18n';
import { WORDS } from '../content/words';

type Child = Node | string | number | null | undefined | false;
type Attrs = Record<string, string | number | boolean | null | undefined | ((e: Event) => void)>;

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Attrs = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (typeof value === 'function') el.addEventListener(key.replace(/^on/, '').toLowerCase(), value as EventListener);
    else if (key === 'class') el.className = String(value);
    else if (value === true) el.setAttribute(key, '');
    else el.setAttribute(key, String(value));
  }
  add(el, ...children);
  return el;
}

export function add(el: Element, ...children: Child[]): void {
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

/** A picture from the picture set (public/pics). */
export function pic(name: string, cls = ''): HTMLImageElement {
  return h('img', { class: `pic ${cls}`.trim(), src: `${BASE}pics/${name}.svg`, alt: '', draggable: 'false' });
}

const SVG_NS = 'http://www.w3.org/2000/svg';

export function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}, ...children: Node[]): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, String(value));
  el.append(...children);
  return el;
}

/** A big button. `onTap` runs once per tap, with the tap sound. */
export function button(cls: string, onTap: (e: Event) => void, ...children: Child[]): HTMLButtonElement {
  const b = h('button', { class: `btn ${cls}`.trim(), type: 'button' }, ...children);
  b.addEventListener('click', (e) => {
    if (b.disabled) return;
    sfx('tap');
    onTap(e);
  });
  nameFromPicture(b);
  return b;
}

let PIC_WORDS: Map<string, { af: string; en: string }> | null = null;

/** A button that holds only a picture gets a name for screen readers: the word of the picture ("leeu"), or its file name. */
function nameFromPicture(b: HTMLButtonElement): void {
  if (b.getAttribute('aria-label') || b.textContent?.trim()) return;
  const names: string[] = [];
  for (const img of b.querySelectorAll('img.pic')) {
    const file = (img.getAttribute('src') ?? '').split('/').pop()?.replace(/\.svg$/, '') ?? '';
    if (!file) continue;
    PIC_WORDS ??= new Map(WORDS.map((w) => [w.pic, w]));
    names.push(PIC_WORDS.get(file)?.[lang()] ?? file.replace(/-/g, ' '));
  }
  if (names.length) b.setAttribute('aria-label', names.join(', '));
}

/** The symbols used on buttons, drawn as simple line pictures. */
const ICONS: Record<string, string> = {
  back: 'M15 5 L8 12 L15 19',
  speaker: 'M4 9 H8 L13 5 V19 L8 15 H4 Z M16 9 Q18.5 12 16 15 M18.5 6.5 Q23 12 18.5 17.5',
  lock: 'M6 11 H18 V20 H6 Z M8.5 11 V8 A3.5 3.5 0 0 1 15.5 8 V11',
  close: 'M6 6 L18 18 M18 6 L6 18',
  check: 'M5 12.5 L10 17.5 L19 7',
  erase: 'M9 6 H20 V18 H9 L3 12 Z M12 9.5 L16.5 14.5 M16.5 9.5 L12 14.5',
  again: 'M19 12 A7 7 0 1 1 16.9 7 M17 3 V7.5 H12.5',
  next: 'M9 5 L16 12 L9 19',
  home: 'M4 11 L12 4 L20 11 M6.5 9.5 V19 H17.5 V9.5',
  plus: 'M12 5 V19 M5 12 H19',
  minus: 'M5 12 H19',
  fit: 'M4 9 V4 H9 M15 4 H20 V9 M20 15 V20 H15 M9 20 H4 V15',
  hand: 'M8 12 V5.5 A1.3 1.3 0 0 1 10.6 5.5 V11 M10.6 10 V4.5 A1.3 1.3 0 0 1 13.2 4.5 V10.5 M13.2 10 V5.5 A1.3 1.3 0 0 1 15.8 5.5 V11 M15.8 9.5 A1.3 1.3 0 0 1 18.4 9.5 V15 C18.4 18.5 16 21 12.5 21 C9.5 21 8 19.5 6.5 16.5 L4.8 13 A1.2 1.2 0 0 1 7 12 L8 13.5',
  eye: 'M2.5 12 Q12 3 21.5 12 Q12 21 2.5 12 Z M12 9.5 A2.5 2.5 0 1 1 11.99 9.5',
  pen: 'M4 20 L5 15 L16 4 L20 8 L9 19 Z',
  trash: 'M5 7 H19 M9 7 V4.5 H15 V7 M7 7 L8 20 H16 L17 7',
  rotate: 'M4 12 A8 8 0 0 1 18.5 7 M19 3 V8 H14 M20 12 A8 8 0 0 1 5.5 17 M5 21 V16 H10',
  chart: 'M5 20 V12 M12 20 V5 M19 20 V15 M3 20 H21',
  undo: 'M9 14 L4 9 L9 4 M4 9 H14.5 A5.5 5.5 0 0 1 14.5 20 H8',
};

export function icon(name: keyof typeof ICONS | string, cls = ''): SVGSVGElement {
  const el = svg('svg', { viewBox: '0 0 24 24', class: `icon ${cls}`.trim(), 'aria-hidden': 'true' });
  el.append(svg('path', { d: ICONS[name] ?? '', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return el;
}

/** Up to three stars, the earned ones gold. */
export function stars(count: number, cls = ''): HTMLElement {
  const row = h('span', { class: `stars ${cls}`.trim(), 'data-stars': count });
  for (let i = 1; i <= 3; i++) row.append(h('span', { class: i <= count ? 'star on' : 'star' }, '★'));
  return row;
}

export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Picks one at random. */
export function pick<T>(list: readonly T[], rnd: () => number = Math.random): T {
  return list[Math.floor(rnd() * list.length)];
}

export function shuffle<T>(list: readonly T[], rnd: () => number = Math.random): T[] {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
