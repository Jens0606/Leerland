// The daily challenge: five questions from different islands, once a day, with
// a streak of days in a row, a gentle freeze, a calendar and stickers for long streaks.
import { go, replace, state, type Screen } from '../app';
import { listProgress, listRounds, saveProfile, type RoundRecord } from '../db';
import { awardMilestone, type Award } from '../content/stickers';
import { dailyPool, dailySpecs } from '../daily/pool';
import {
  DAILY_GAME, DAILY_QUESTIONS, STREAK_REWARDS, computeStreak, dayKeyOf, nextReward, planDay, rewardFor, addDays, seedOf, seeded, type Streak,
} from '../daily/streak';
import { game as gameOf, offeredAt } from '../games/registry';
import { level } from '../games/common';
import { quizScreen, type Question, type QuizSpec } from '../games/quiz';
import { lang, t } from '../i18n';
import { tierRange } from '../levels';
import type { RoundSaved } from '../db';
import { say } from '../voice/player';
import { button, h, pic, stars } from './dom';
import { playerChip, speaker, topBar } from './common';
import { stickerArt, stickerDefs } from './sticker-art';

interface DailyData {
  rounds: RoundRecord[];
  /** the days done, with the stars of that day */
  done: Map<string, number>;
  streak: Streak;
}

async function load(profileId: string, now = Date.now()): Promise<DailyData> {
  const rounds = await listRounds(profileId);
  const done = new Map<string, number>();
  for (const r of rounds) {
    if (r.game !== DAILY_GAME) continue;
    const day = dayKeyOf(r.at);
    done.set(day, Math.max(done.get(day) ?? 0, r.stars));
  }
  return { rounds, done, streak: computeStreak(done.keys(), dayKeyOf(now)) };
}

/** What the map shows: the streak and a way in. */
export async function mapShortcuts(): Promise<HTMLElement | null> {
  const p = state.profile!;
  const data = await load(p.id);
  const row = h('div', { class: 'map-shortcuts' });
  const daily = button(`daily-btn${data.streak.doneToday ? ' done' : ''}`, () => {
    void say(t('dailyTitle'));
    go('/daily');
  },
  pic('fire', 'daily-pic'),
  h('span', { class: 'daily-text' }, h('strong', {}, t('dailyTitle')),
    h('small', {}, data.streak.current > 0 ? `${data.streak.current} ${t(data.streak.current === 1 ? 'dailyInARow1' : 'dailyInARow')}` : t('dailyShort'))),
  data.streak.doneToday ? h('span', { class: 'daily-tick' }, '✓') : h('span', { class: 'daily-dot', 'aria-hidden': 'true' }));
  daily.dataset.action = 'daily';
  daily.dataset.streak = String(data.streak.current);
  daily.dataset.done = data.streak.doneToday ? '1' : '0';
  row.append(daily);
  // carry on where the child stopped: the last game played (not the daily challenge)
  const last = data.rounds.filter((r) => r.game !== DAILY_GAME && gameOf(r.game) && offeredAt(gameOf(r.game)!, p.age)).sort((a, b) => b.at - a.at)[0];
  if (last) {
    const g = gameOf(last.game)!;
    const carry = button('continue-btn', () => {
      void say(t(g.title));
      go(`/game/${g.id}`);
    }, pic(g.pic, 'daily-pic'), h('span', { class: 'daily-text' }, h('strong', {}, t('continueWhere')), h('small', {}, t(g.title))));
    carry.dataset.action = 'continue';
    carry.dataset.game = g.id;
    row.append(carry);
  }
  return row;
}

/** The weekday headings of a week that starts on Monday. */
const WEEK: Record<string, string[]> = { af: ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Sa', 'So'], en: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] };

function calendar(data: DailyData, today: string): HTMLElement {
  let [year, month] = today.split('-').map(Number);
  const box = h('div', { class: 'daily-calendar' });
  const draw = () => {
    const first = new Date(year, month - 1, 1);
    const title = first.toLocaleDateString(lang() === 'af' ? 'af-ZA' : 'en-ZA', { month: 'long', year: 'numeric' });
    const grid = h('div', { class: 'cal-grid', role: 'grid' });
    for (const w of WEEK[lang()]) grid.append(h('span', { class: 'cal-head' }, w));
    const lead = (first.getDay() + 6) % 7;
    for (let i = 0; i < lead; i++) grid.append(h('span', { class: 'cal-day blank' }));
    const length = new Date(year, month, 0).getDate();
    for (let d = 1; d <= length; d++) {
      const key = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const got = data.done.get(key);
      const frozen = data.streak.frozen.includes(key);
      const cell = h('span', { class: `cal-day${got ? ' done' : ''}${frozen ? ' frozen' : ''}${key === today ? ' today' : ''}${key > today ? ' later' : ''}`, 'data-day': key, 'data-state': got ? 'done' : frozen ? 'frozen' : 'none' },
        h('span', { class: 'cal-n' }, String(d)),
        got ? h('span', { class: 'cal-mark' }, '★') : frozen ? pic('snowflake', 'cal-freeze') : null);
      grid.append(cell);
    }
    const nowMonth = Number(today.slice(5, 7)) === month && Number(today.slice(0, 4)) === year;
    const prev = button('round cal-nav', () => {
      month--;
      if (month < 1) { month = 12; year--; }
      draw();
    }, '‹');
    prev.setAttribute('aria-label', lang() === 'af' ? 'Vorige maand' : 'Earlier month');
    const next = button('round cal-nav', () => {
      month++;
      if (month > 12) { month = 1; year++; }
      draw();
    }, '›');
    next.setAttribute('aria-label', lang() === 'af' ? 'Volgende maand' : 'Later month');
    next.disabled = nowMonth;
    box.replaceChildren(h('div', { class: 'cal-title' }, prev, h('strong', {}, title), next), grid);
  };
  draw();
  return box;
}

export async function dailyScreen(args: string[]): Promise<Screen> {
  const p = state.profile!;
  if (args[0] === 'play') return dailyPlay();
  const today = dayKeyOf(Date.now());
  const data = await load(p.id);
  const s = data.streak;
  const plan = planDay(p.id, today, dailyPool(p.age, lang()));
  const specs = dailySpecs(p.age);

  const chips = h('div', { class: 'daily-plan' });
  for (const id of plan) {
    const g = gameOf(id);
    if (g && specs.has(id)) chips.append(h('span', { class: 'daily-chip', 'data-game': id }, pic(g.pic), h('small', {}, t(g.title))));
  }
  const todayStars = data.done.get(today);
  const action = s.doneToday
    ? h('div', { class: 'daily-done' }, stars(todayStars ?? 1, 'huge'), h('p', { class: 'daily-done-text' }, t('dailyDone')))
    : (() => {
        const b = button('primary big daily-start', () => go('/daily/play'), t('play'));
        b.dataset.action = 'start-daily';
        return b;
      })();

  const note = s.fresh && !s.doneToday ? t('dailyFresh') : s.frozen.length && s.frozen[s.frozen.length - 1] >= addDays(today, -7) ? t('dailyFreezeUsed') : s.freezeReady ? t('dailyFreezeReady') : '';
  const next = nextReward(s.current);
  const ladder = h('div', { class: 'daily-ladder' });
  for (const r of STREAK_REWARDS) {
    const got = (p.stickers?.[DAILY_GAME] ?? []).find((x) => x.at === `${r.setting}:${r.days}`);
    const step = h('div', { class: `ladder-step${got ? ' won' : ''}`, 'data-days': r.days }, ...(got ? [stickerDefs(), stickerArt(got, 'node-sticker')] : [pic('wrapped-gift', 'ladder-gift')]), h('strong', {}, String(r.days)));
    ladder.append(step);
  }
  const el = h('main', { class: 'screen daily-screen' },
    topBar({ back: () => go('/map'), title: t('dailyTitle'), say: [t('dailyTitle'), t('dailyAsk')], right: [playerChip()] }),
    h('div', { class: 'daily-body' },
      h('section', { class: 'daily-hero' },
        h('div', { class: 'streak-badge', 'data-streak': s.current }, pic('fire', 'streak-fire'), h('span', { class: 'streak-n' }, String(s.current))),
        h('div', { class: 'streak-text' }, h('strong', {}, t(s.current === 1 ? 'dailyInARow1' : 'dailyInARow')), note ? h('small', { class: 'streak-note' }, note) : null,
          next ? h('small', { class: 'streak-next' }, `${t('dailyNextReward')} ${next.days - s.current} ${t(next.days - s.current === 1 ? 'dailyDay1' : 'dailyDays')}`) : null)),
      h('section', { class: 'daily-today' }, h('p', { class: 'daily-ask' }, t('dailyAsk'), speaker(() => t('dailyAsk'))), chips, action),
      h('section', { class: 'daily-cal' }, h('h2', {}, t('dailyCalendar')), calendar(data, today)),
      h('section', { class: 'daily-rewards' }, h('h2', {}, t('dailyRewards')), ladder)));
  return { el };
}

/** The five questions of the day, played as one round of the quiz framework. */
async function dailyPlay(): Promise<Screen> {
  const p = state.profile!;
  const lv = level();
  const day = dayKeyOf(Date.now());
  const data = await load(p.id);
  if (data.streak.doneToday) {
    replace('/daily');
    return { el: h('main', {}) };
  }
  const specs = dailySpecs(p.age);
  const plan = planDay(p.id, day, dailyPool(p.age, lang())).filter((id) => specs.has(id));
  // each question is at the step the child has reached in that game
  const progress = await listProgress(p.id);
  const tiers = plan.map((id) => {
    const range = tierRange(specs.get(id)!.bands, lv);
    const mine = progress.filter((x) => x.game === id && x.tier !== undefined).sort((a, b) => b.updatedAt - a.updatedAt)[0];
    return Math.round(Math.min(range.max, Math.max(range.min, mine?.tier ?? range.start)));
  });
  let cursor = 0;
  const spec: QuizSpec = {
    game: DAILY_GAME,
    bands: { '3-5': [1, 1], '6-8': [1, 1], '9-11': [1, 1] },
    length: () => DAILY_QUESTIONS,
    untimed: true,
    again: () => go('/daily'),
    make(_tier, rnd, level, again): Question {
      const i = (again ?? cursor++) % plan.length;
      // the same questions for the same child on the same day; one that comes back is made new
      const r = again === undefined ? seeded(seedOf(`${p.id}|${day}|${i}`)) : rnd;
      return specs.get(plan[i])!.make(tiers[i], r, level);
    },
    afterRound: (saved) => streakReward(saved),
  };
  return quizScreen(spec);
}

/** After the round: a sticker and stars when this day makes a streak of 3, 7, 14, 30 or 100 days. */
async function streakReward(saved: RoundSaved): Promise<void> {
  const p = state.profile!;
  const data = await load(p.id);
  const reward = rewardFor(data.streak.current);
  if (!reward) return;
  p.stickers ??= {};
  const won: Award | null = awardMilestone(p.stickers, DAILY_GAME, reward.setting, reward.days, p.age, p.gender);
  if (!won) return;
  p.stars += reward.stars;
  if (saved.paid) saved.paid.general += reward.stars;
  saved.sticker = won;
  await saveProfile(p);
}
