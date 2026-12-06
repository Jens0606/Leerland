// Parts that several screens share: the bar at the top, the read-to-me
// button, the language switch, the number pad and pop-up dialogs.
import { back, state, switchLang } from '../app';
import { LANG_NAME, lang } from '../i18n';
import { WORD_BY_ID } from '../content/words';
import type { Profile } from '../db';
import { say } from '../voice/player';
import { general, have, KIND_PIC, POINT_KINDS, type Purse } from '../wallet';
import { button, h, icon, pic } from './dom';

/** A round "read it to me" button: says the given clips. */
export function speaker(clips: () => string | string[], cls = ''): HTMLButtonElement {
  const b = button(`round speaker ${cls}`, () => void say(clips()), icon('speaker'));
  b.setAttribute('aria-label', lang() === 'af' ? 'Lees vir my' : 'Read to me');
  return b;
}

/** Text with a read-to-me button beside it. */
export function spokenTitle(text: string, clips: string | string[] = text, tag: 'h1' | 'h2' | 'p' = 'h1'): HTMLElement {
  return h('div', { class: 'spoken' }, h(tag, {}, text), speaker(() => clips));
}

export function backButton(onBack: () => void = back): HTMLButtonElement {
  const b = button('round back', onBack, icon('back'));
  b.setAttribute('aria-label', lang() === 'af' ? 'Terug' : 'Back');
  return b;
}

/** Switches between Afrikaans and English. Shows the language you would switch to. */
export function langSwitch(): HTMLButtonElement {
  const other = lang() === 'af' ? 'en' : 'af';
  const b = button('pill lang-switch', () => void switchLang(other), h('span', { class: 'lang-now' }, lang().toUpperCase()), h('span', { class: 'lang-other' }, LANG_NAME[other]));
  b.setAttribute('aria-label', LANG_NAME[other]);
  return b;
}

/** A child's animal on their colour. */
export function avatar(p: Pick<Profile, 'animal' | 'colour'>, cls = ''): HTMLElement {
  return h('span', { class: `avatar ${cls}`.trim(), style: `background:${p.colour}` }, pic(WORD_BY_ID.get(p.animal)!.pic));
}

/** The number of stars a child has, as a small badge. */
export function starBadge(count: number): HTMLElement {
  return h('span', { class: 'star-badge', 'data-total-stars': count }, h('span', { class: 'star on' }, '★'), String(count));
}

/** The five kinds of points a child has: general stars and plant, animal, building and decoration points. */
export function walletBadge(p: Purse, compact = false): HTMLElement {
  const box = h('span', { class: 'wallet', 'data-total-stars': general(p) });
  box.append(h('span', { class: 'wallet-item general', 'data-kind': 'star', title: 'stars' }, h('span', { class: 'star on' }, '★'), String(Math.max(0, general(p)))));
  for (const k of POINT_KINDS) {
    if (compact && have(p, k) <= 0) continue;
    box.append(h('span', { class: 'wallet-item', 'data-kind': k, 'data-have': Math.max(0, have(p, k)) }, pic(KIND_PIC[k], 'wallet-pic'), String(Math.max(0, have(p, k)))));
  }
  return box;
}

export interface TopBarOptions {
  back?: (() => void) | false;
  title?: string;
  /** clips for the read-to-me button beside the title */
  say?: string | string[];
  right?: Array<Node | null | false>;
}

export function topBar(o: TopBarOptions): HTMLElement {
  const left = h('div', { class: 'bar-side' }, o.back === false ? null : backButton(o.back || back));
  const mid = h('div', { class: 'bar-mid' }, o.title ? h('h1', {}, o.title) : null, o.title && o.say ? speaker(() => o.say!) : null);
  const right = h('div', { class: 'bar-side right' });
  for (const n of o.right ?? []) if (n) right.append(n);
  return h('header', { class: 'topbar' }, left, mid, right);
}

/** The bar on the map and island screens: who is playing and their stars. */
export function playerChip(): HTMLElement | null {
  const p = state.profile;
  if (!p) return null;
  return h('span', { class: 'player-chip' }, avatar(p, 'small'), h('span', { class: 'player-name' }, p.name), walletBadge(p, true));
}

// ----- number pad -----

export interface PadOptions {
  maxDigits: number;
  /** called with the digits typed so far */
  onChange?: (digits: string) => void;
  /** called when the OK button is tapped (or, without an OK button, when all digits are in) */
  onDone: (digits: string) => void;
  /** show an OK button; without it the pad finishes by itself at maxDigits */
  ok?: boolean;
}

export interface Pad {
  el: HTMLElement;
  clear(): void;
  setEnabled(on: boolean): void;
  value(): string;
}

/** Big number keys for answers and for the PIN. No keyboard is needed anywhere in the app. */
export function numberPad(o: PadOptions): Pad {
  let digits = '';
  let on = true;
  const el = h('div', { class: 'pad' });
  const change = () => o.onChange?.(digits);
  const press = (d: string) => {
    if (!on || digits.length >= o.maxDigits) return;
    digits = digits === '0' && o.ok ? d : digits + d;
    change();
    if (!o.ok && digits.length === o.maxDigits) o.onDone(digits);
  };
  for (const d of ['1', '2', '3', '4', '5', '6', '7', '8', '9']) el.append(button('key', () => press(d), d));
  const erase = button('key erase', () => {
    if (!on) return;
    digits = digits.slice(0, -1);
    change();
  }, icon('erase'));
  erase.setAttribute('aria-label', 'Erase');
  const zero = button('key', () => press('0'), '0');
  const ok = o.ok
    ? button('key ok', () => {
        if (on && digits.length > 0) o.onDone(digits);
      }, icon('check'))
    : h('span', { class: 'key-gap' });
  if (o.ok) (ok as HTMLButtonElement).setAttribute('aria-label', 'OK');
  el.append(erase, zero, ok);
  return {
    el,
    clear() {
      digits = '';
      change();
    },
    setEnabled(v: boolean) {
      on = v;
      el.classList.toggle('off', !v);
    },
    value: () => digits,
  };
}

// ----- dialogs -----

export interface Dialog {
  el: HTMLElement;
  close(): void;
}

/** A pop-up in the middle of the screen. */
export function dialog(cls: string, ...content: Array<Node | string | null | false>): Dialog {
  const box = h('div', { class: `dialog ${cls}`.trim(), role: 'dialog', 'aria-modal': 'true' });
  for (const c of content) if (c) box.append(c);
  const el = h('div', { class: 'overlay' }, box);
  const d: Dialog = {
    el,
    close() {
      el.remove();
    },
  };
  document.body.append(el);
  return d;
}

/** Removes any pop-ups (when the screen changes underneath them). */
export function closeDialogs(): void {
  document.querySelectorAll('.overlay').forEach((e) => e.remove());
}
