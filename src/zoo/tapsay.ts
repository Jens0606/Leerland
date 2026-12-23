// Tap to hear: in the zoo's panels a child who can not read yet taps any line of text (a need, a goal, a number's name, a
// note) and the voice reads it. Only text that has a clip is spoken (the player says nothing for the rest).
import { lang } from '../i18n';
import { say } from '../voice/player';
import { zooClips } from './clips';
import { ZOO_SAY } from './text';

/** The things that are read when tapped, besides the ones that have their own speaker button. */
const READABLE = '.need > span:not(.need-mark), .need small, .zoo-fact, .zoo-sub, .panel-note, .zoo-goal .goal-name, .zoo-mission .goal-name, .meter-label, .hours-label, .zoo-fact-row > span, .zoo-value, .zoo-tip, .mood-what strong, .mood-what small, .star-tip, .about, .upkeep, h2, h3, .shop-name, .zoo-ex-row strong, .guest-feel, .guest-doing, .guest-line, .hint-text, .mode-note';

/** The words of an element as they are said: marks like a tick are left out, and numbers and prices are not part of it. */
export function wordsOf(el: Element): string {
  const clone = el.cloneNode(true) as Element;
  clone.querySelectorAll('.need-mark, .goal-mark, .price, small.mission-count, canvas, img, svg').forEach((n) => n.remove());
  return (clone.textContent ?? '').replace(/\s+/g, ' ').trim();
}

const knownBy = new Map<string, Set<string>>();
/** Whether the voice has a clip for this text (the text of the zoo, the names of things and animals, the fun facts). */
export function isKnown(text: string): boolean {
  const l = lang();
  let set = knownBy.get(l);
  if (!set) {
    set = new Set([...zooClips(l), ...Object.values(ZOO_SAY).map((p) => p[l])]);
    knownBy.set(l, set);
  }
  return set.has(text);
}

/** Lets a panel (or the whole screen) read its text when it is tapped. Returns a function that stops it. */
export function speakOnTap(root: HTMLElement): () => void {
  const born = Date.now();
  const on = (e: Event): void => {
    // (the tap that opened the panel ends with a click under the same finger: that one is not a tap on a line)
    if (Date.now() - born < 400) return;
    const target = e.target as Element | null;
    if (!target || target.closest('button, input, a, canvas, .speaker')) return;
    const hit = target.closest(READABLE);
    if (!hit || !root.contains(hit)) return;
    const text = wordsOf(hit);
    if (text.length < 2 || !isKnown(text)) return;
    void say(text);
  };
  root.addEventListener('click', on);
  return () => root.removeEventListener('click', on);
}
