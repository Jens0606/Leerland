// Zoom and move for a picture: two fingers (pinch), the + and − buttons, the
// mouse wheel, and a "hand" that moves the picture with one finger. The
// picture is moved with a CSS transform, so the pad's own coordinates (see
// trackPointer, which measures the element on the screen) stay right.
import { ui } from '../i18n';
import { button, h, icon } from '../ui/dom';

export const MAX_ZOOM = 6;

export interface ZoomView {
  /** the buttons, to put on the stage */
  controls: HTMLElement;
  scale: () => number;
  hand: () => boolean;
  zoomBy: (factor: number) => void;
  reset: () => void;
  stop: () => void;
}

/**
 * @param stage the box that shows part of the picture (it clips)
 * @param content the picture (fills the stage at scale 1)
 * @param opt.onGesture called when a second finger comes down (a stroke begun by the first finger must be dropped)
 * @param opt.onChange called after the zoom, the place or the hand changed
 */
export function zoomView(stage: HTMLElement, content: HTMLElement, opt: { onGesture: () => void; onChange: () => void }): ZoomView {
  let s = 1;
  let tx = 0;
  let ty = 0;
  let hand = false;
  content.style.transformOrigin = '0 0';

  const clamp = (): void => {
    const r = stage.getBoundingClientRect();
    tx = Math.min(0, Math.max(r.width * (1 - s), tx));
    ty = Math.min(0, Math.max(r.height * (1 - s), ty));
  };
  const apply = (): void => {
    clamp();
    content.style.transform = s === 1 ? '' : `translate(${tx}px, ${ty}px) scale(${s})`;
    stage.classList.toggle('zoomed', s > 1.001);
    stage.dataset.zoom = s.toFixed(2);
    zin.disabled = s >= MAX_ZOOM - 0.001;
    zout.disabled = s <= 1.001;
    fit.disabled = s <= 1.001 && tx === 0 && ty === 0;
    opt.onChange();
  };
  /** Zooms by a factor round a point of the stage (in pixels from its top left). */
  const zoomAt = (factor: number, cx: number, cy: number): void => {
    const next = Math.min(MAX_ZOOM, Math.max(1, s * factor));
    const k = next / s;
    tx = cx - (cx - tx) * k;
    ty = cy - (cy - ty) * k;
    s = next;
    apply();
  };
  const zoomBy = (factor: number): void => {
    const r = stage.getBoundingClientRect();
    zoomAt(factor, r.width / 2, r.height / 2);
  };
  const reset = (): void => {
    s = 1;
    tx = 0;
    ty = 0;
    apply();
  };

  const zin = button('zoom-btn', () => zoomBy(1.6), icon('plus'));
  zin.dataset.action = 'zoom-in';
  zin.setAttribute('aria-label', ui('drawZoomIn'));
  const zout = button('zoom-btn', () => zoomBy(1 / 1.6), icon('minus'));
  zout.dataset.action = 'zoom-out';
  zout.setAttribute('aria-label', ui('drawZoomOut'));
  const fit = button('zoom-btn', reset, icon('fit'));
  fit.dataset.action = 'zoom-fit';
  fit.setAttribute('aria-label', ui('drawZoomFit'));
  const grab = button('zoom-btn', () => {
    hand = !hand;
    grab.classList.toggle('on', hand);
    grab.setAttribute('aria-pressed', String(hand));
    stage.classList.toggle('hand', hand);
    opt.onChange();
  }, icon('hand'));
  grab.dataset.action = 'zoom-hand';
  grab.setAttribute('aria-label', ui('drawHand'));
  grab.setAttribute('aria-pressed', 'false');
  const controls = h('div', { class: 'zoom-controls' }, zin, zout, fit, grab);

  // fingers on the stage
  const down = new Map<number, { x: number; y: number }>();
  let last: { d: number; x: number; y: number } | null = null;
  const local = (e: PointerEvent): { x: number; y: number } => {
    const r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const gesture = (): { d: number; x: number; y: number } => {
    const [a, b] = [...down.values()];
    return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  };
  const onDown = (e: PointerEvent): void => {
    if ((e.target as HTMLElement).closest('.zoom-controls')) return;
    down.set(e.pointerId, local(e));
    if (down.size === 2) {
      opt.onGesture();
      last = gesture();
    }
  };
  const onMove = (e: PointerEvent): void => {
    if (!down.has(e.pointerId)) return;
    const was = down.get(e.pointerId)!;
    const now = local(e);
    down.set(e.pointerId, now);
    if (down.size === 2 && last) {
      const g = gesture();
      tx += g.x - last.x;
      ty += g.y - last.y;
      zoomAt(g.d / last.d, g.x, g.y);
      last = g;
    } else if (down.size === 1 && hand && s > 1) {
      tx += now.x - was.x;
      ty += now.y - was.y;
      apply();
    }
  };
  const onUp = (e: PointerEvent): void => {
    down.delete(e.pointerId);
    last = down.size === 2 ? gesture() : null;
  };
  const onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    const p = local(e as unknown as PointerEvent);
    zoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, p.x, p.y);
  };
  stage.addEventListener('pointerdown', onDown, true);
  stage.addEventListener('pointermove', onMove, true);
  stage.addEventListener('pointerup', onUp, true);
  stage.addEventListener('pointercancel', onUp, true);
  stage.addEventListener('wheel', onWheel, { passive: false });
  apply();
  return {
    controls,
    scale: () => s,
    hand: () => hand,
    zoomBy,
    reset,
    stop: () => {
      stage.removeEventListener('pointerdown', onDown, true);
      stage.removeEventListener('pointermove', onMove, true);
      stage.removeEventListener('pointerup', onUp, true);
      stage.removeEventListener('pointercancel', onUp, true);
      stage.removeEventListener('wheel', onWheel);
    },
  };
}
