// A diagram of a lesson: the picture (SVG of 400 x 300) with a round button on each part.
// In a lesson the buttons carry numbers and a tap tells about the part; in a question
// ("tap the part called ...") they are plain dots and a tap is an answer.
import type { Diagram } from '../content/deep/kit';
import { h } from '../ui/dom';

export interface DiagramView {
  el: HTMLElement;
  /** the dot of a part */
  dot(id: string): HTMLButtonElement | undefined;
  /** marks a dot: 'on' (chosen), 'seen' (explored), 'right', 'wrong', 'shown' */
  mark(id: string, ...classes: string[]): void;
}

export interface DiagramOptions {
  /** 'explore' draws numbers, 'pick' plain dots */
  mode: 'explore' | 'pick';
  onTap: (id: string) => void;
  /** names the dot for screen readers */
  label?: (index: number, id: string) => string;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

/** The picture alone, drawn from the inner markup of an SVG (anything that could run is taken out). */
export function diagramPicture(d: Diagram): SVGSVGElement {
  const svgEl = document.createElementNS(SVG_NS, 'svg');
  svgEl.setAttribute('viewBox', '0 0 400 300');
  svgEl.setAttribute('class', 'deep-svg');
  svgEl.setAttribute('role', 'img');
  svgEl.setAttribute('aria-hidden', 'true');
  svgEl.innerHTML = d.svg;
  svgEl.querySelectorAll('script, foreignObject, image').forEach((n) => n.remove());
  return svgEl;
}

export function diagramView(d: Diagram, o: DiagramOptions): DiagramView {
  const box = h('div', { class: `deep-diagram ${o.mode}` });
  box.append(diagramPicture(d));
  const dots = new Map<string, HTMLButtonElement>();
  d.parts.forEach((part, i) => {
    const b = h('button', { class: 'deep-dot', type: 'button', 'data-part': part.id, 'aria-label': o.label ? o.label(i + 1, part.id) : String(i + 1) }, o.mode === 'explore' ? String(i + 1) : '');
    b.style.left = `${(part.x / 400) * 100}%`;
    b.style.top = `${(part.y / 300) * 100}%`;
    b.addEventListener('click', () => o.onTap(part.id));
    dots.set(part.id, b);
    box.append(b);
  });
  return {
    el: box,
    dot: (id) => dots.get(id),
    mark(id, ...classes) {
      dots.get(id)?.classList.add(...classes);
    },
  };
}
