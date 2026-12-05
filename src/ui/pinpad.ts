// Asking for the parent PIN, and choosing one.
import { ui } from '../i18n';
import { checkPin, setPin, waitAfterWrongTries } from '../pin';
import { getValue, setValue } from '../db';
import { button, h } from './dom';
import { dialog, numberPad, type Pad } from './common';

function dots(): { el: HTMLElement; show(n: number): void } {
  const el = h('div', { class: 'pin-dots' });
  for (let i = 0; i < 4; i++) el.append(h('span', { class: 'pin-dot' }));
  return {
    el,
    show(n: number) {
      [...el.children].forEach((d, i) => d.classList.toggle('on', i < n));
    },
  };
}

interface Tries {
  wrong: number;
  until: number;
}

/** A panel that asks for the PIN and calls `onOpen` when it is right. */
export function pinGate(onOpen: () => void, onCancel?: () => void): HTMLElement {
  const d = dots();
  const message = h('p', { class: 'pin-message', role: 'status' });
  let pad: Pad;
  let timer = 0;
  const countdown = (until: number) => {
    clearInterval(timer);
    const tick = () => {
      const left = Math.ceil((until - Date.now()) / 1000);
      if (left <= 0 || !message.isConnected) {
        clearInterval(timer);
        if (message.isConnected) message.textContent = '';
        pad.setEnabled(true);
        return;
      }
      message.textContent = ui('pinWait', { n: left });
    };
    pad.setEnabled(false);
    tick();
    timer = window.setInterval(tick, 500);
  };
  pad = numberPad({
    maxDigits: 4,
    onChange: (digits) => d.show(digits.length),
    onDone: async (digits) => {
      pad.setEnabled(false);
      const tries = (await getValue<Tries>('pinTries')) ?? { wrong: 0, until: 0 };
      if (await checkPin(digits)) {
        await setValue('pinTries', { wrong: 0, until: 0 });
        onOpen();
        return;
      }
      tries.wrong++;
      tries.until = Date.now() + waitAfterWrongTries(tries.wrong) * 1000;
      await setValue('pinTries', tries);
      pad.clear();
      message.textContent = ui('pinWrong');
      if (tries.until > Date.now()) countdown(tries.until);
      else pad.setEnabled(true);
    },
  });
  const el = h('div', { class: 'pin-panel' }, h('h2', {}, ui('pinEnter')), d.el, message, pad.el, onCancel ? button('plain', onCancel, ui('cancel')) : null);
  void getValue<Tries>('pinTries').then((t) => {
    if (t && t.until > Date.now()) countdown(t.until);
  });
  return el;
}

/** Asks for the PIN in a pop-up. Resolves true when it was right, false when cancelled. */
export function askPin(): Promise<boolean> {
  return new Promise((resolve) => {
    const dlg = dialog('pin-dialog');
    const finish = (ok: boolean) => {
      dlg.close();
      resolve(ok);
    };
    dlg.el.firstElementChild!.append(pinGate(() => finish(true), () => finish(false)));
  });
}

/** A panel for choosing a new PIN (typed twice). Calls `onSet` when it is stored. */
export function pinChooser(onSet: () => void, onCancel?: () => void): HTMLElement {
  const d = dots();
  const title = h('h2', {}, ui('pinSetTitle'));
  const message = h('p', { class: 'pin-message', role: 'status' });
  let first = '';
  let pad: Pad;
  pad = numberPad({
    maxDigits: 4,
    onChange: (digits) => d.show(digits.length),
    onDone: async (digits) => {
      if (!first) {
        first = digits;
        title.textContent = ui('pinRepeat');
        message.textContent = '';
        setTimeout(() => pad.clear(), 150);
        return;
      }
      if (digits !== first) {
        first = '';
        title.textContent = ui('pinSetTitle');
        message.textContent = ui('pinMismatch');
        setTimeout(() => pad.clear(), 150);
        return;
      }
      pad.setEnabled(false);
      await setPin(digits);
      onSet();
    },
  });
  return h('div', { class: 'pin-panel' }, title, d.el, message, pad.el, onCancel ? button('plain', onCancel, ui('cancel')) : null);
}
