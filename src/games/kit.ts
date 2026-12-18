// Small things the number games share.
import { word } from '../content/words';
import { lang } from '../i18n';
import { sfx } from '../sfx';
import { say } from '../voice/player';
import { h, pic } from '../ui/dom';
import type { Rnd } from './quiz';

export const between = (rnd: Rnd, lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
export const coin = (rnd: Rnd) => rnd() < 0.5;

/** The question, written out for those who can read. */
export function questionText(text: string): HTMLElement {
  return h('p', { class: 'q-text' }, text);
}

/** Counts things out loud as they are tapped: "1, 2, 3 ...". */
export class TapCounter {
  private counted = 0;

  /** A thing that can be tapped to count it. */
  thing(wordId: string): HTMLButtonElement {
    const b = h('button', { class: 'thing', type: 'button', 'aria-label': word(wordId)[lang()] }, pic(word(wordId).pic));
    b.addEventListener('click', () => {
      if (b.classList.contains('counted')) return;
      this.counted++;
      b.classList.add('counted');
      b.append(h('span', { class: 'thing-number' }, String(this.counted)));
      sfx('tap');
      void say(String(this.counted));
    });
    return b;
  }
}

/** A number of the same picture in neat rows of five, not for tapping. */
export function thingRows(wordId: string, count: number, cls = ''): HTMLElement {
  const box = h('span', { class: `thing-rows ${cls}`.trim(), 'data-count': count });
  for (let i = 0; i < count; i++) box.append(pic(word(wordId).pic));
  return box;
}

/** Wrong answers for a list of choices: from `candidates`, in that order, without the answer or repeats. */
export function distinct<T>(answer: T, candidates: readonly T[], howMany: number, same: (a: T, b: T) => boolean = (a, b) => a === b): T[] {
  const out: T[] = [];
  for (const c of candidates) {
    if (out.length >= howMany) break;
    if (same(c, answer) || out.some((o) => same(o, c))) continue;
    out.push(c);
  }
  return out;
}
