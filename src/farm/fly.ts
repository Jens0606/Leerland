// Things that fly from where they were picked up to where they are kept: a
// carrot to the store, a star to the level. A real picture on the page, moved
// by the browser's own animation (so that it costs the picture of the farm nothing).
import { sfx } from '../sfx';
import { h, pic } from '../ui/dom';

export const flights = { started: 0, landed: 0 };
let lastCoin = 0;

export interface Spot {
  x: number;
  y: number;
}

const centre = (el: Element): Spot => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

/** Sends a picture from a page position to the middle of an element (which then hops). `delay` lets several fly one after the other. */
export function fly(layer: HTMLElement, picName: string, from: Spot, to: Element | null, delay = 0, text?: string): void {
  if (!to) return;
  flights.started++;
  const goal = centre(to);
  const el = h('span', { class: 'farm-fly' }, pic(picName), text ? h('b', {}, text) : null);
  el.style.left = `${from.x}px`;
  el.style.top = `${from.y}px`;
  layer.append(el);
  const done = () => {
    el.remove();
    flights.landed++;
    // one little sound for a handful that lands together
    if (performance.now() - lastCoin > 250) {
      lastCoin = performance.now();
      sfx('coin');
    }
    to.classList.remove('landed');
    // restart the hop even if two things land one after the other
    void (to as HTMLElement).offsetWidth;
    to.classList.add('landed');
    setTimeout(() => to.classList.remove('landed'), 450);
  };
  if (typeof el.animate !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setTimeout(done, 30);
    return;
  }
  const dx = goal.x - from.x;
  const dy = goal.y - from.y;
  const anim = el.animate(
    [
      { transform: 'translate(-50%, -50%) scale(0.6)', opacity: 0 },
      { transform: 'translate(-50%, calc(-50% - 2.6rem)) scale(1.25)', opacity: 1, offset: 0.25 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.55)`, opacity: 0.9 },
    ],
    { duration: 800, delay, easing: 'cubic-bezier(0.35, 0.1, 0.4, 1)', fill: 'both' },
  );
  anim.onfinish = done;
  anim.oncancel = () => el.remove();
}
