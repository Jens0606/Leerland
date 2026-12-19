// The parents' view of one child: how long they played, which games go well,
// and the limit on play time. Behind the PIN; nothing here is for the child.
import { reportRounds } from '../testmode-core';
import { back, go, parentIsUnlocked, reloadProfiles, replace, state, unlockParent, type Screen } from '../app';
import { listProgress, listRounds, saveProfile, type Profile } from '../db';
import { GAMES, ISLANDS, game as gameOf } from '../games/registry';
import { lang, t, ui, type UiKey } from '../i18n';
import { GRADE_LABEL, CHALLENGE_SAY } from '../levels';
import { LIMITS, dayOf, lastDays, loadPlayTime, minutesText, secondsLeft, usedToday, type PlayTime } from '../playtime';
import { report, type GameReport, type Mood } from '../progress';
import { button, h, pic } from './dom';
import { avatar, topBar, walletBadge } from './common';
import { isTestProfile } from '../marks/data';
import { subjectCard } from './subjects';

const WEEKDAYS: Record<string, string[]> = {
  af: ['So', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Sa'],
  en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
};

const MOOD_TEXT: Record<Mood, UiKey> = { new: 'moodNew', well: 'moodWell', steady: 'moodSteady', practice: 'moodPractice', fun: 'moodFun' };

function ago(ms: number, now: number): string {
  const days = Math.round((new Date(dayOf(now)).getTime() - new Date(dayOf(ms)).getTime()) / 86_400_000);
  return days <= 0 ? ui('agoToday') : days === 1 ? ui('agoYesterday') : ui('agoDays', { n: days });
}

/** The bars of the last seven days. */
function weekChart(time: PlayTime, limit: number | undefined, now: number): HTMLElement {
  const days = lastDays(time, now, 7);
  const most = Math.max(30 * 60, (limit ?? 0) * 60, ...days.map((d) => d.seconds));
  const chart = h('div', { class: 'week-chart', role: 'img', 'aria-label': ui('last7') });
  for (const d of days) {
    const minutes = Math.round(d.seconds / 60);
    const [y, m, dd] = d.day.split('-').map(Number);
    const weekday = new Date(y, m - 1, dd).getDay();
    const bar = h('span', { class: 'week-bar', style: `height:${Math.round((d.seconds / most) * 100)}%` });
    const col = h('div', { class: d.day === dayOf(now) ? 'week-day today' : 'week-day', 'data-day': d.day, 'data-minutes': minutes },
      h('span', { class: 'week-num' }, minutes > 0 ? String(minutes) : ''),
      h('span', { class: 'week-room' }, bar),
      h('span', { class: 'week-name' }, WEEKDAYS[lang()][weekday]));
    chart.append(col);
  }
  if (limit) {
    const line = h('span', { class: 'week-limit', style: `bottom:${Math.round(((limit * 60) / most) * 100)}%` });
    chart.querySelectorAll('.week-room').forEach((room) => room.append(line.cloneNode()));
  }
  return chart;
}

function gameRow(g: GameReport, now: number): HTMLElement {
  const info = gameOf(g.game)!;
  const facts: string[] = [g.rounds === 1 ? ui('roundsOne') : ui('roundsN', { n: g.rounds })];
  if (g.items) facts.push(ui('itemsDone', { n: g.items }));
  if (g.step) facts.push(ui('stepNow', { n: g.step.now, a: g.step.min, b: g.step.max }));
  facts.push(ago(g.lastAt, now));
  const row = h('div', { class: 'game-row', 'data-game': g.game, 'data-mood': g.mood, 'data-rounds': g.rounds },
    pic(info.pic, 'game-row-pic'),
    h('div', { class: 'game-row-text' },
      h('strong', {}, t(info.title)),
      h('small', {}, facts.join(' · ')),
      g.accuracy !== null && g.mood !== 'new' ? h('small', { class: 'game-row-first' }, ui('rightFirst', { n: Math.round(g.accuracy * 100) })) : null),
    h('span', { class: `mood mood-${g.mood}` }, ui(MOOD_TEXT[g.mood])));
  return row;
}

function timeCard(p: Profile, time: PlayTime): HTMLElement {
  const card = h('section', { class: 'card time-card' });
  const draw = () => {
    const now = Date.now();
    const left = secondsLeft(time, p.limit, now);
    const todayText = `${ui('today')}: ${minutesText(usedToday(time, now))}`;
    const leftText = left === null ? '' : left > 0 ? ` · ${ui('timeLeft', { t: minutesText(left) })}` : ` · ${ui('timeDone')}`;
    const limits = h('div', { class: 'segmented limits' });
    for (const minutes of LIMITS) {
      const on = (p.limit ?? 0) === minutes;
      const b = button(on ? 'seg on' : 'seg', async () => {
        p.limit = minutes || undefined;
        await saveProfile(p);
        await reloadProfiles();
        draw();
      }, minutes === 0 ? ui('noLimit') : `${minutes} min`);
      b.dataset.limit = String(minutes);
      limits.append(b);
    }
    const today = dayOf(now);
    const extra = p.limit && time.freeDay === today
      ? ui('limitFreeToday')
      : p.limit && time.bonusDay === today && (time.bonus ?? 0) > 0 ? ui('limitBonusToday', { t: minutesText(time.bonus ?? 0) }) : '';
    card.replaceChildren(
      h('h2', {}, ui('playTime')),
      h('p', { class: 'time-today', 'data-used': Math.round(usedToday(time, now)), 'data-left': left === null ? '' : left }, todayText + leftText),
      h('small', {}, ui('last7')),
      weekChart(time, p.limit, now),
      h('h3', {}, ui('limitDay')),
      limits,
      h('p', { class: 'note', hidden: !extra }, extra),
      h('small', {}, ui('limitHint')),
    );
  };
  draw();
  return card;
}

export async function progressScreen(args: string[]): Promise<Screen> {
  const p = state.profiles.find((x) => x.id === args[0]);
  if (!parentIsUnlocked() || !p || p.test) {
    replace('/parents');
    return { el: h('main', {}) };
  }
  unlockParent();
  const now = Date.now();
  const [rounds, progress, time] = await Promise.all([listRounds(p.id).then((r) => reportRounds(p, r)), listProgress(p.id), loadPlayTime(p.id)]);
  const order = ISLANDS.flatMap((i) => GAMES.filter((g) => g.island === i.id));
  const r = report(rounds, progress, order.map((g) => ({ id: g.id, island: g.island, picker: g.picker, bands: g.bands, fun: g.fun })));
  const names = (ids: string[]) => ids.map((id) => t(gameOf(id)!.title)).join(', ');

  const head = h('section', { class: 'card child-head' },
    avatar(p, 'big'),
    h('div', { class: 'child-head-text' },
      h('h2', {}, p.name),
      h('p', {}, `${GRADE_LABEL[p.age]} · ${t(CHALLENGE_SAY[p.challenge])} · ${lang().toUpperCase()}`),
      walletBadge(p),
      isTestProfile(p) ? null : (() => {
        const b = button('primary report-link', () => go(`/report/${p.id}`), ui('reportCard'));
        b.dataset.action = 'report';
        return b;
      })()));

  const glance = h('section', { class: 'card glance' }, h('h2', {}, ui('summary')));
  if (r.rounds === 0) glance.append(h('p', { class: 'empty' }, ui('nothingYet')));
  else {
    const fact = (label: string, value: string, key: string) => h('div', { class: 'fact', 'data-fact': key }, h('strong', {}, value), h('small', {}, label));
    glance.append(h('div', { class: 'facts' },
      fact(ui('roundsPlayed'), String(r.rounds), 'rounds'),
      fact(ui('timeInGames'), minutesText(r.seconds), 'time'),
      fact(ui('daysPlayed'), String(r.days), 'days'),
      fact(ui('starsEarned'), String(p.stars), 'stars')));
    if (r.strong.length) glance.append(h('p', { class: 'glance-line well', 'data-strong': r.strong.join(',') }, h('span', { class: 'mood mood-well' }, ui('goesWell')), names(r.strong)));
    if (r.practise.length) glance.append(h('p', { class: 'glance-line practice', 'data-practise': r.practise.join(',') }, h('span', { class: 'mood mood-practice' }, ui('needsPractice')), names(r.practise)));
  }

  const islands: HTMLElement[] = [];
  for (const i of r.islands) {
    const island = ISLANDS.find((x) => x.id === i.island)!;
    const list = h('div', { class: 'game-rows' });
    for (const g of i.games) list.append(gameRow(g, now));
    islands.push(h('section', { class: 'card island-report', 'data-island': i.island },
      h('h2', {}, pic(island.pic, 'island-report-pic'), t(island.title)),
      h('small', {}, `${i.rounds === 1 ? ui('roundsOne') : ui('roundsN', { n: i.rounds })} · ${minutesText(i.seconds)} · ★ ${i.stars}`),
      list));
  }

  const el = h('main', { class: 'screen parents progress' },
    topBar({ title: ui('progress'), back }),
    h('div', { class: 'parents-body' },
      head,
      timeCard(p, time),
      glance,
      r.rounds > 0 ? subjectCard(p, rounds, r, now) : null,
      ...islands,
      r.rounds > 0 ? h('p', { class: 'note progress-note' }, ui('progressNote')) : null),
  );
  return { el };
}
