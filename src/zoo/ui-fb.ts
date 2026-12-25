// The screen parts of this batch (opening hours and the night zoo, events, the conservation centre, what guests
// say): small builders that get a `FbCtx` from view.ts, so that view.ts only needs a few hooks. The pop-ups and
// toasts of events are made here; the rules are in hours.ts, events.ts, rescue.ts and talk.ts.
import { lang, t, type SayKey } from '../i18n';
import { sfx } from '../sfx';
import type { Dialog } from '../ui/common';
import { button, h, pic } from '../ui/dom';
import { say } from '../voice/player';
import { speciesOf } from './data';
import type { FbEv, HolidayId } from './events';
import { HOURS } from './extra';
import { NIGHT_LAMPS, clockText, nextOpening, nightNeeds, phaseOf, setHours, setNight, setNightPrice, shutAt } from './hours';
import { acceptOffer, careWait, declineOffer, factOf, giveCare, releasePatient, hasCentre } from './rescue';
import { sentenceClips, sentenceNow, sentenceText, say as saySentence, type TalkCtx } from './talk';
import type { Species, Zoo, ZooVisitor } from './types';

export interface FbCtx {
  zoo: Zoo;
  toast: (cls: string, ...content: Array<Node | string | null>) => void;
  panel: (cls: string, title: string, clips: string | string[], ...content: Array<Node | null>) => Dialog;
  close: () => void;
  touched: () => void;
  bars: () => void;
  afterAction: () => void;
  floatAt: (x: number, y: number, text: string, colour?: string) => void;
  /** confetti over a place (tile units) */
  burst: (x: number, y: number, n?: number) => void;
  nameAnimal: (id: number) => void;
  speciesThumb: (sp: Species, size?: number) => HTMLElement;
  meter: (label: string, value: number, cls?: string) => HTMLElement;
  /** the day or night changed: the music may change */
  onPhase: () => void;
  /** a sticker may be due for an event */
  reward: (e: { type: 'release'; sp: string; dollars: number }) => void;
}

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const spName = (s: Species) => (lang() === 'af' ? s.af : s.en);
const spFact = (s: Species) => (lang() === 'af' ? s.funAf : s.funEn);

// ----- the gate: a little label in the corner -----

/** What the corner label says: open until, closed (opens at), or the night zoo; and its state for the tests. */
export function hoursTag(zoo: Zoo): { text: string; state: 'open' | 'closed' | 'night' } {
  const ph = phaseOf(zoo);
  if (ph === 'day') return { text: `${t('fbOpenTag')} ${clockText(shutAt(zoo))}`, state: 'open' };
  if (ph === 'night') return { text: t('fbNightTag'), state: 'night' };
  return { text: `${t('fbClosedTag')} ${clockText((nextOpening(zoo) ?? zoo.extra.open * 60) % 1440)}`, state: 'closed' };
}

// ----- the opening hours and the night zoo (inside the price panel) -----

/** The hours, the night zoo switch and its ticket; `redraw` is called after each change. */
export function hoursSection(c: FbCtx, redraw: () => void): HTMLElement {
  const { zoo } = c;
  const x = zoo.extra;
  const change = (f: () => void): void => {
    f();
    c.touched();
    redraw();
    c.bars();
  };
  const stepper = (key: string, label: SayKey, value: string, minus: () => void, plus: () => void): HTMLElement => {
    const m = button('round', () => change(minus), '−');
    const p = button('round', () => change(plus), '+');
    m.dataset.action = `${key}-minus`;
    p.dataset.action = `${key}-plus`;
    m.setAttribute('aria-label', '−');
    p.setAttribute('aria-label', '+');
    return h('div', { class: 'zoo-hours-row', 'data-row': key }, h('span', { class: 'hours-label' }, t(label)), m, h('strong', { class: 'hours-value', [`data-${key}`]: value }, value), p);
  };
  const need = nightNeeds(zoo);
  const tick = (ok: boolean, text: string): HTMLElement => h('li', { class: ok ? 'need ok' : 'need no' }, ok ? '✓ ' : '✗ ', text);
  const toggle = button(`pill act night-toggle ${x.night ? 'on' : ''}`.trim(), () => change(() => setNight(zoo, !x.night)), pic('crescent-moon'), h('span', {}, t(x.night ? 'fbNightOn' : 'fbNightOff')));
  toggle.dataset.action = 'night-toggle';
  toggle.dataset.on = x.night ? '1' : '0';
  const night = h('div', { class: 'zoo-night', 'data-ready': need.ok ? '1' : '0' },
    h('h3', {}, t('fbNightTitle')),
    h('p', { class: 'panel-note' }, t('fbNightHelp')),
    h('ul', { class: 'zoo-needs night-needs' },
      tick(need.building, need.building ? t('fbNightTitle') : t('fbNightNeedBuilding')),
      tick(need.lamps >= NIGHT_LAMPS, need.lamps >= NIGHT_LAMPS ? `${need.lamps} / ${NIGHT_LAMPS}` : `${t('fbNightNeedLamps')} (${need.lamps} / ${NIGHT_LAMPS})`),
      tick(need.time, need.time ? t('fbNightReady') : t('fbNightNeedTime'))),
    toggle,
    stepper('night-price', 'fbNightTicket', money(x.nightPrice), () => setNightPrice(zoo, x.nightPrice - 1), () => setNightPrice(zoo, x.nightPrice + 1)));
  return h('div', { class: 'zoo-hours' },
    h('h3', {}, t('fbHoursTitle')),
    h('p', { class: 'panel-note' }, t('fbHoursHelp')),
    stepper('open', 'fbOpens', clockText(x.open * 60), () => setHours(zoo, x.open - 1, x.close), () => setHours(zoo, Math.min(HOURS.openMax, x.open + 1), x.close)),
    stepper('close', 'fbCloses', clockText(x.close * 60), () => setHours(zoo, x.open, x.close - 1), () => setHours(zoo, x.open, x.close + 1)),
    night);
}

// ----- events -----

const HOLIDAY_TEXT: Record<HolidayId, SayKey> = { christmas: 'fbHolidayChristmas', easter: 'fbHolidayEaster', heritage: 'fbHolidayHeritage', newyear: 'fbHolidayNewyear' };
const HOLIDAY_PIC: Record<HolidayId, string> = { christmas: 'christmas-tree', easter: 'egg', heritage: 'triangular-flag', newyear: 'fireworks' };

let lastTour = -1e9;

/** What the screen does for the events of this batch (toasts, sounds, pop-ups). Events of other kinds are left alone. */
export function reactFb(e: { type: string }, c: FbCtx): void {
  const ev = e as FbEv;
  switch (ev.type) {
    case 'hours':
      c.toast('zoo-day', pic(ev.phase === 'closed' ? 'crescent-moon' : ev.phase === 'night' ? 'full-moon' : 'sun', 'toast-pic'), t(ev.phase === 'closed' ? 'fbHoursClosedToast' : ev.phase === 'night' ? 'fbNightOpenToast' : 'fbHoursOpenToast'));
      sfx(ev.phase === 'closed' ? 'tap' : 'fanfare');
      c.onPhase();
      break;
    case 'holiday':
      c.toast('zoo-yes level-up', pic(HOLIDAY_PIC[ev.id], 'toast-pic'), h('strong', { 'data-holiday': ev.id }, t(HOLIDAY_TEXT[ev.id])));
      sfx('fanfare');
      void say(t(HOLIDAY_TEXT[ev.id]));
      c.burst(5, 10, 18);
      break;
    case 'eggs':
      c.toast('zoo-yes', pic('egg', 'toast-pic'), t('fbEggsHidden'));
      break;
    case 'trip':
      if (ev.phase === 'arrive') {
        c.toast('zoo-yes level-up', pic('bus', 'toast-pic'), h('strong', { 'data-trip': 'arrive' }, t('fbTripArrive')));
        sfx('fanfare');
        void say(t('fbTripArrive'));
      } else if (ev.phase === 'fact') {
        const sp = speciesOf(ev.sp);
        if (sp) {
          c.toast('zoo-yes zoo-aotd', pic('school', 'toast-pic'), h('strong', { 'data-trip': 'fact' }, t('fbTripFact')), h('small', {}, `${spName(sp)}: ${spFact(sp)}`));
          void say([t('fbTripFact'), spFact(sp)]);
        }
      } else {
        c.toast('zoo-yes', pic('school-backpack', 'toast-pic'), h('strong', { 'data-trip': 'end' }, t(ev.happy ? 'fbTripHappy' : 'fbTripBye')), ev.tip ? `+${money(ev.tip)}` : null);
        sfx(ev.tip ? 'coin' : 'tap');
        if (ev.tip) c.floatAt(5.5, 11, `+${money(ev.tip)}`, '#fff59d');
      }
      break;
    case 'bonus':
      if (ev.phase === 'start') {
        c.toast('zoo-yes level-up zoo-bonus', pic('bus', 'toast-pic'), h('strong', { 'data-bonus': 'start' }, t('mkBonusDay')), h('small', {}, t('mkBonusStart')));
        sfx('fanfare');
        void say([t('mkBonusDay'), t('mkBonusStart')]);
        c.burst(5, 10, 24);
      } else {
        c.toast('zoo-yes', pic('smiling-face-with-smiling-eyes', 'toast-pic'), h('strong', { 'data-bonus': 'end' }, t(ev.tip ? 'mkBonusEnd' : 'mkBonusBye')), ev.tip ? `+${money(ev.tip)}` : null);
        sfx(ev.tip ? 'coin' : 'tap');
        if (ev.tip) c.floatAt(5.5, 11, `+${money(ev.tip)}`, '#fff59d');
      }
      break;
    case 'tour': {
      const sp = speciesOf(ev.sp);
      if (sp && Date.now() - lastTour > 40000) {
        lastTour = Date.now();
        c.toast('zoo-yes', pic('information', 'toast-pic'), h('strong', {}, t('fbTour')), h('small', {}, `${spName(sp)}: ${spFact(sp)}`));
      }
      break;
    }
    case 'offer':
      if (document.querySelector('.zoo-panel')) c.toast('zoo-yes', pic('adhesive-bandage', 'toast-pic'), t('fbRescueArrived'));
      else offerPanel(c);
      break;
    case 'patient':
      c.toast('zoo-yes level-up', pic('adhesive-bandage', 'toast-pic'), `${speciesOf(ev.sp) ? spName(speciesOf(ev.sp)!) : ''} ${t('fbRescueWell')}`);
      sfx('win');
      void say(t('fbRescueWell'));
      break;
    default:
      break;
  }
}

/** A baby animal is born: confetti, a name for it (a button in the news toast) and a few dollars. */
export function babyParty(e: { sp: string; x: number; y: number; id?: number; bonus?: number }, c: FbCtx): void {
  const sp = speciesOf(e.sp);
  c.burst(e.x, e.y, 22);
  const name = e.id !== undefined ? button('pill act name-baby', (ev) => { ev.stopPropagation(); c.nameAnimal(e.id!); }, pic('pencil'), h('span', {}, t('fbBabyNameIt'))) : null;
  if (name) name.dataset.action = 'name-baby';
  c.toast('zoo-yes level-up baby-born', pic('hatching-chick', 'toast-pic'), h('strong', {}, `${t('zooBabyBorn')} ${sp ? spName(sp) : ''}`), e.bonus ? h('small', {}, `${t('fbBabyBonus')} +${money(e.bonus)}`) : null, name);
  if (e.bonus) c.floatAt(e.x, e.y, `+${money(e.bonus)}`, '#fff59d');
  sfx('baby');
  void say(t('zooBabyBorn'));
}

// ----- the conservation centre -----

/** The offer of a rescued animal: take it in, or not now. */
export function offerPanel(c: FbCtx): void {
  const { zoo } = c;
  const sp = zoo.extra.offer ? speciesOf(zoo.extra.offer) : undefined;
  if (!sp) return;
  const yes = button('pill primary big', () => {
    if (acceptOffer(zoo)) {
      c.touched();
      sfx('star');
      c.close();
      c.toast('zoo-yes', pic('adhesive-bandage', 'toast-pic'), `${spName(sp)} ✓`);
      c.bars();
    }
  }, pic('adhesive-bandage'), h('span', {}, t('fbRescueTake')));
  yes.dataset.action = 'rescue-take';
  const no = button('pill act', () => { declineOffer(zoo); c.touched(); c.close(); }, h('span', {}, t('fbRescueLater')));
  no.dataset.action = 'rescue-later';
  c.panel('zoo-rescue-offer', t('fbRescueTitle'), [t('fbRescueTitle'), spName(sp), t('fbRescueOffer')],
    h('div', { class: 'zoo-card-head' }, c.speciesThumb(sp, 96), h('div', {}, h('p', { class: 'zoo-fact' }, `${spName(sp)}. ${t('fbRescueOffer')}`))),
    h('div', { class: 'dialog-actions zoo-actions' }, yes, no));
  sfx('baby');
}

/** The patient of the centre (or what to do when there is none), for the card of the centre building. */
export function rescueSection(c: FbCtx, redraw: () => void): HTMLElement {
  const { zoo } = c;
  const x = zoo.extra;
  const p = x.patient;
  const sp = p ? speciesOf(p.sp) : undefined;
  if (!p || !sp) {
    if (x.offer) {
      const b = button('pill act', () => offerPanel(c), pic('adhesive-bandage'), h('span', {}, t('fbRescueTitle')));
      b.dataset.action = 'rescue-open-offer';
      return h('div', { class: 'zoo-rescue', 'data-state': 'offer' }, b);
    }
    return h('div', { class: 'zoo-rescue', 'data-state': 'none' }, h('p', { class: 'panel-note' }, t('fbRescueNone')));
  }
  const vet = zoo.staff.some((s) => s.kind === 'vet' && !zoo.strike);
  const wait = careWait(zoo);
  const well = p.care >= 100;
  const care = button(`pill act ${wait > 0 || well ? 'dim' : ''}`.trim(), () => {
    const r = giveCare(zoo);
    if (r.ok) { c.touched(); sfx('star'); }
    redraw();
  }, pic('heart-with-ribbon'), h('span', {}, wait > 0 && !well ? t('fbRescueRest') : t('fbRescueCare')));
  care.dataset.action = 'rescue-care';
  const born = performance.now();
  const release = button('pill primary big', () => {
    // a tap that opened the card must not press the button under the finger as well
    if (performance.now() - born < 450) return;
    const r = releasePatient(zoo);
    if (!r) return;
    c.touched();
    c.afterAction();
    sfx('win');
    c.burst(3, 6, 24);
    c.reward({ type: 'release', sp: r.sp, dollars: r.dollars });
    const fact = factOf(r.sp, lang());
    void say([spName(sp), t('fbRescueReleased'), fact]);
    c.close();
    c.panel('zoo-released', `${spName(sp)} ${t('fbRescueReleased')}`, [`${spName(sp)}`, t('fbRescueReleased'), fact],
      h('div', { class: 'zoo-card-head' }, c.speciesThumb(sp, 96), h('div', {}, h('p', { class: 'zoo-fact', 'data-released': r.sp }, `+${money(r.dollars)}`), h('p', { class: 'zoo-fact' }, fact))));
    c.bars();
  }, pic('dove'), h('span', {}, t('fbRescueRelease')));
  release.dataset.action = 'rescue-release';
  return h('div', { class: 'zoo-rescue', 'data-state': well ? 'well' : 'nursing', 'data-care': String(Math.round(p.care)) },
    h('div', { class: 'zoo-card-head' }, c.speciesThumb(sp, 80), h('div', {}, h('p', { class: 'zoo-fact' }, spName(sp)), h('p', { class: 'zoo-sub' }, t(vet ? 'fbRescueVet' : 'fbRescueNoVet')))),
    c.meter(t('fbRescueMeter'), p.care, 'm-care'),
    h('div', { class: 'dialog-actions zoo-actions' }, well ? release : care));
}

export { hasCentre };

// ----- what a guest says -----

/** The sentence for the card of a guest and its voice clips; also makes the guest say it in a bubble. */
export function guestSentence(v: ZooVisitor, ctx: TalkCtx): { text: string; clips: string[] } {
  const pick = sentenceNow(v, ctx);
  saySentence(v, pick.s, pick.sp);
  const l = lang();
  return { text: sentenceText(pick.s, pick.sp, l), clips: sentenceClips(pick.s, pick.sp, l) };
}
