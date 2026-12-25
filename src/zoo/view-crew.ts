// The screen parts of the workers' attributes: the bars on a worker's card (with a + where a point can go), the choice between three people for a job,
// and how many guests fit into the zoo with the cleaners they ask for. The rules are traits.ts and economy.ts.
import './zoo-crew.css';
import { ui, type UiKey } from '../i18n';
import { sfx } from '../sfx';
import { button, h, pic } from '../ui/dom';
import { STAFF } from './catalogue';
import { speciesOf } from './data';
import { CAPACITY_MAX, capacityOf } from './economy';
import { layoutOf } from './layout';
import { levelOf } from './b4-staff';
import { ANIMAL_SPECS, ATTS, ATT_MAX, SPECS, attsOf, candidates, canGrow, canLearnSpec, cleanersWanted, growAtt, learnSpec, pointsOf, specOfAnimal, specRoom, specsOf, type AttId, type Atts, type Candidate, type SpecId } from './traits';
import type { StaffKind, Zoo, ZooStaff } from './types';

const money = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
const ATT_WORD: Record<AttId, [UiKey, UiKey, string]> = { work: ['crWork', 'crWorkHelp', 'flexed-biceps'], speed: ['crSpeed', 'crSpeedHelp', 'running-shoe'], skill: ['crSkill', 'crSkillHelp', 'star'] };
const SPEC_PIC: Record<SpecId, string> = {
  africa: 'lion', asia: 'tiger', americas: 'llama', woods: 'bear', australia: 'kangaroo', water: 'dolphin', cold: 'penguin', birds: 'parrot', reptiles: 'crocodile',
  sweep: 'broom', shops: 'shopping-bags', busy: 'hourglass-not-done', kids: 'child', elders: 'older-person', tourists: 'camera', food: 'hamburger', gifts: 'wrapped-gift', queues: 'hourglass-not-done', watch: 'eyes',
};
/** The pictures this screen shows (copied into the app). */
export const CREW_PICS: readonly string[] = [...new Set([...Object.values(SPEC_PIC), ...ATTS.map((a) => ATT_WORD[a][2])])];
const specWord = (id: SpecId): string => ui(`crS_${id}` as UiKey);
const specChip = (id: SpecId): HTMLElement => h('span', { class: 'crew-spec', 'data-spec': id }, pic(SPEC_PIC[id]), h('span', {}, specWord(id)));

function bar(id: AttId, v: number, extra: HTMLElement | null, help: boolean): HTMLElement {
  return h('div', { class: 'crew-att', 'data-att': id, 'data-value': v },
    pic(ATT_WORD[id][2], 'crew-att-pic'),
    h('div', { class: 'crew-att-what' }, h('span', { class: 'crew-att-name' }, ui(ATT_WORD[id][0])),
      h('span', { class: 'crew-dots', role: 'img', 'aria-label': `${v}/${ATT_MAX}` }, ...Array.from({ length: ATT_MAX }, (_, i) => h('i', { class: i < v ? 'on' : '' }))),
      help ? h('small', { class: 'dim' }, ui(ATT_WORD[id][1])) : null),
    extra);
}
const bars = (att: Atts): HTMLElement[] => ATTS.map((a) => bar(a, att[a], null, false));

/** One line for the staff list: what this worker is best with. */
export const specLine = (s: ZooStaff): HTMLElement | null => (specsOf(s).length ? h('small', { class: 'dim crew-line' }, specsOf(s).map(specWord).join(', ')) : null);

/** The attributes on a worker's card. */
export function traitBlock(s: ZooStaff, changed: () => void): HTMLElement {
  const pts = pointsOf(s);
  const att = attsOf(s);
  const grow = ATTS.some((a) => canGrow(s, a));
  const next = specRoom(levelOf(s)) >= SPECS[s.kind].length ? 0 : [3, 5].find((l) => l > levelOf(s) && specRoom(l) > specsOf(s).length) ?? 0;
  const learn = canLearnSpec(s) ? h('div', { class: 'crew-learn' }, h('small', { class: 'crew-tip' }, ui('crLearn')),
    h('div', { class: 'crew-specs' }, ...SPECS[s.kind].filter((k) => !specsOf(s).includes(k)).map((k) => {
      const b = button('pill crew-spec pick', () => { if (learnSpec(s, k)) { sfx('star'); changed(); } }, pic(SPEC_PIC[k]), h('span', {}, specWord(k)));
      b.dataset.learn = k;
      return b;
    }))) : null;
  return h('section', { class: 'crew-block', 'data-points': pts },
    h('strong', { class: 'crew-title' }, ui('crTitle', { name: s.name ?? ui('crThis') })),
    grow ? h('p', { class: 'crew-tip', role: 'status' }, pts === 1 ? ui('crPoint') : ui('crPoints', { n: pts })) : null,
    ...ATTS.map((a) => {
      let plus: HTMLButtonElement | null = null;
      if (canGrow(s, a)) {
        plus = button('round crew-plus', () => { if (growAtt(s, a)) { sfx('star'); changed(); } }, '+');
        plus.dataset.grow = a;
        plus.setAttribute('aria-label', `${ui(ATT_WORD[a][0])} +1`);
      }
      return bar(a, att[a], plus, true);
    }),
    grow || levelOf(s) >= 5 ? null : h('small', { class: 'dim' }, ui('crNoPoints')),
    h('div', { class: 'crew-best' }, h('span', { class: 'crew-att-name' }, ui('crBest')), h('div', { class: 'crew-specs' }, ...specsOf(s).map(specChip))),
    learn, !learn && next ? h('small', { class: 'dim' }, ui('crLearnAt', { n: next })) : null);
}

/** The three people who offer themselves for a job: tapping "Hire" on one of them hires them. */
export function pickList(zoo: Zoo, kind: StaffKind, picture: string, hire: (who: Candidate) => void): HTMLElement {
  const cost = STAFF.get(kind)?.hire ?? 0;
  const lives = new Set(zoo.animals.map((a) => { const sp = speciesOf(a.sp); return sp ? specOfAnimal(sp) : ''; }));
  return h('div', { class: 'crew-pick' },
    h('p', { class: 'zoo-sub' }, `${ui('crPick')} ${ui('crPickHelp')}`),
    h('div', { class: 'crew-cands' }, ...candidates(zoo, kind).map((c, i) => {
      const b = button(`pill act primary ${zoo.dollars < cost ? 'dim' : ''}`.trim(), () => hire(c), h('span', {}, ui('crHire', { cost: money(cost) })));
      b.dataset.action = 'hire-one';
      b.dataset.i = String(i);
      return h('article', { class: 'crew-cand', 'data-i': i },
        h('div', { class: 'crew-cand-head' }, pic(picture), h('strong', {}, c.name), h('span', { class: 'price' }, `${money(c.wage)}/${ui('crDay')}`)),
        ...bars(c.att),
        h('div', { class: 'crew-best' }, h('span', { class: 'crew-att-name' }, ui('crBest')), h('div', { class: 'crew-specs' }, ...c.spec.map(specChip))),
        c.spec.some((k) => (ANIMAL_SPECS as readonly string[]).includes(k) && lives.has(k as never)) ? h('small', { class: 'crew-here' }, `✓ ${ui('crHere')}`) : h('small', { class: 'crew-here' }, '\u00a0'),
        b);
    })));
}

const cleaners = (zoo: Zoo): number => zoo.staff.filter((s) => s.kind === 'cleaner').length;
/** A note above the staff list when there are more guests than the cleaners can keep up with. */
export function cleanerNote(zoo: Zoo): HTMLElement | null {
  const want = cleanersWanted(zoo.visitors.length);
  return cleaners(zoo) >= want ? null : h('p', { class: 'panel-note crew-clean', 'data-want': want }, pic('broom', 'note-pic'), ui('crCleanMore', { n: cleaners(zoo), want }));
}

/** How many guests are here, how many fit in and what makes room for more, and whether there are enough cleaners for them. */
export function crowdSection(zoo: Zoo, max: number, toStaff: () => void): HTMLElement {
  const n = zoo.visitors.length;
  const parts = capacityOf(zoo, layoutOf(zoo).exhibits.length);
  const want = cleanersWanted(n);
  const have = cleaners(zoo);
  const go = have < want ? button('pill act primary', toStaff, pic('broom'), h('span', {}, ui('crCleanGo'))) : null;
  if (go) go.dataset.action = 'more-cleaners';
  return h('section', { class: 'crew-crowd', 'data-now': n, 'data-max': max },
    h('h3', { class: 'zoo-sub' }, ui('crCrowd')),
    h('strong', {}, ui('crCrowdNow', { n, max })),
    h('span', { class: 'meter-bar' }, h('span', { class: 'meter-fill good', style: `width:${Math.min(100, Math.round((n / Math.max(1, max)) * 100))}%` })),
    h('small', { class: 'dim' }, max >= CAPACITY_MAX ? ui('crMax') : ui('crCrowdHelp')),
    h('ul', { class: 'crew-parts' }, ...(['level', 'stars', 'pens', 'paths', 'parking', 'base'] as const).map((k) => h('li', { 'data-part': k }, h('span', {}, ui(`crP_${k}` as UiKey)), h('b', {}, `+${parts[k]}`)))),
    h('div', { class: `crew-clean-row ${have < want ? 'short' : 'ok'}`, 'data-want': want, 'data-have': have }, pic('broom', 'note-pic'), h('span', {}, have < want ? ui('crCleanMore', { n: have, want }) : ui('crCleanOk', { n: have })), go));
}
