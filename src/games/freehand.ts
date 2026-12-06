// "Write it yourself": the word is said out loud (older children are given no
// picture), and the child writes it on the lines in their own way, with no
// letters to follow. The tablet reads what was written (see recognize.ts) and
// says whether it is the word.
//
// Steps: 1 to 7, from short words with a picture to long words without one.
import { lang, t } from '../i18n';
import { spellWords } from '../content/spelling';
import { word, type Word } from '../content/words';
import { hook } from '../hook';
import type { Level, TierBands } from '../levels';
import { sfx } from '../sfx';
import { say } from '../voice/player';
import { button, h, icon, pic, pick, svg } from '../ui/dom';
import { judge, type Stroke } from './recognize';
import { composeWord, glyph } from './trace/glyphs';
import { flatten, resample } from './trace/path';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from './quiz';
import { Recent } from './recent';

export const FREE_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 4], '9-11': [3, 7] };

/** The shortest and longest word of each step. From step 5 on there is no picture. */
export const FREE_STEPS: Record<number, readonly [min: number, max: number]> = {
  1: [3, 3],
  2: [3, 4],
  3: [4, 5],
  4: [4, 6],
  5: [5, 7],
  6: [6, 8],
  7: [7, 10],
};
export const FREE_PICTURE_UP_TO = 4;

/** The writing board: room for each letter, and the writing lines in board units (the top line at 30). */
export const LETTER_ROOM = 80;
export const BOARD_TOP = 30;
export const boardWidth = (letters: number): number => Math.max(260, letters * LETTER_ROOM + 40);
export const BOARD_HEIGHT = 200;

export function freePool(l: 'af' | 'en', tier: number): Word[] {
  const [min, max] = FREE_STEPS[Math.max(1, Math.min(7, tier))];
  return spellWords(l).filter((w) => w[l].length >= min && w[l].length <= max);
}

const recent = new Recent(10);

function freeQuestion(tier: number, rnd: Rnd, _level: Level): Question {
  const l = lang();
  const pool = freePool(l, tier);
  const fresh = pool.filter((w) => !recent.items.includes(w.id));
  const chosen = pick(fresh.length ? fresh : pool, rnd);
  recent.add(chosen.id);
  const w = word(chosen.id);
  const text = w[l].toLowerCase();
  const spoken = w[l];
  const W = boardWidth(text.length);

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    const board = svg('svg', { viewBox: `0 0 ${W} ${BOARD_HEIGHT}`, class: 'board free-board', preserveAspectRatio: 'xMidYMid meet' });
    const lines = svg('g', { class: 'lines' });
    for (const y of [0, 50, 100, 150]) {
      lines.append(svg('line', { class: `line line-${y}`, x1: 8, x2: W - 8, y1: BOARD_TOP + y, y2: BOARD_TOP + y }));
    }
    const model = svg('g', { class: 'free-model' });
    const ink = svg('g', { class: 'free-ink' });
    const verdict = svg('g', { class: 'free-verdict' });
    board.append(lines, model, ink, verdict);
    const read = h('div', { class: 'free-read', 'aria-live': 'polite' });
    const stage = h('div', { class: 'free-stage' }, board);
    stage.style.setProperty('--ar', String(W / BOARD_HEIGHT));
    const wrap = h('div', { class: 'free-wrap' }, stage, read);
    host.append(wrap);

    let strokes: Stroke[] = [];
    let current: { id: number; type: string; points: Stroke; line: SVGPolylineElement } | null = null;
    /** the last try was wrong: the next stroke starts on a clean board */
    let tidy = false;
    let revealed = false;

    const toBoard = (e: PointerEvent) => {
      const r = board.getBoundingClientRect();
      // the board is drawn at its own proportions in the middle of its box
      const scale = Math.min(r.width / W, r.height / BOARD_HEIGHT);
      const ox = r.left + (r.width - W * scale) / 2;
      const oy = r.top + (r.height - BOARD_HEIGHT * scale) / 2;
      return { x: (e.clientX - ox) / scale, y: (e.clientY - oy) / scale };
    };

    const clear = () => {
      strokes = [];
      ink.replaceChildren();
      verdict.replaceChildren();
      read.replaceChildren();
      board.classList.remove('wrong');
      tidy = false;
    };

    board.addEventListener('pointerdown', (e) => {
      if (ctl.locked || revealed) return;
      if (current) {
        // a hand resting on the glass does not take the pen's place
        if (!(e.pointerType === 'pen' && current.type !== 'pen')) return;
        current.line.remove();
        current = null;
      }
      e.preventDefault();
      if (tidy) clear();
      const p = toBoard(e);
      const line = svg('polyline', { points: `${p.x},${p.y}` });
      ink.append(line);
      current = { id: e.pointerId, type: e.pointerType, points: [p], line };
      try { board.setPointerCapture(e.pointerId); } catch { /* not every pointer can be held on to */ }
    });
    board.addEventListener('pointermove', (e) => {
      if (!current || e.pointerId !== current.id) return;
      const p = toBoard(e);
      const last = current.points[current.points.length - 1];
      if (Math.hypot(p.x - last.x, p.y - last.y) < 0.8) return;
      current.points.push(p);
      current.line.setAttribute('points', current.points.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' '));
    });
    const lift = (e: PointerEvent) => {
      if (!current || e.pointerId !== current.id) return;
      // a touch without a movement is a dot (the dot of an i)
      if (current.points.length === 1) current.points.push({ x: current.points[0].x + 0.4, y: current.points[0].y });
      strokes.push(current.points);
      current = null;
      setHook();
    };
    board.addEventListener('pointerup', lift);
    board.addEventListener('pointercancel', (e) => {
      if (current && e.pointerId === current.id) {
        current.line.remove();
        current = null;
      }
    });
    board.addEventListener('contextmenu', (e) => e.preventDefault());

    const erase = button('round', () => {
      if (ctl.locked || revealed) return;
      clear();
      setHook();
    }, icon('erase'));
    erase.setAttribute('aria-label', 'Erase');
    erase.dataset.action = 'free-erase';
    const done = button('primary free-done', () => check(), icon('check'), h('span', {}, t('freeCheck')));
    done.dataset.action = 'free-done';
    wrap.append(h('div', { class: 'free-buttons' }, erase, done));

    function check() {
      if (ctl.locked || revealed || strokes.length === 0) return;
      const j = judge(
        strokes.map((s) => s.map((p) => ({ x: p.x, y: p.y - BOARD_TOP }))),
        text,
      );
      // what the tablet read, letter by letter: the wrong ones in red
      read.replaceChildren(h('span', { class: 'free-read-label' }, `${t('freeIRead')} `), ...j.marks.map((m, i) => h('span', { class: `free-read-letter ${m.ok ? 'ok' : 'bad'}` }, m.ok ? (text[i] ?? m.read) : m.read)));
      if (j.marks.length < text.length && j.marks.every((m) => m.ok)) read.append(h('span', { class: 'free-read-letter bad' }, '…'));
      L().freehand = { ...(L().freehand as object), judged: { right: j.right, read: j.marks.map((m) => m.read).join(''), marks: j.marks.map((m) => m.ok) } };
      if (j.right) {
        board.classList.add('right');
        done.disabled = true;
        erase.disabled = true;
        ctl.right([spoken]);
        return;
      }
      sfx('tap');
      board.classList.add('wrong');
      tidy = true;
      ctl.wrong([spoken]);
    }

    const sample = (word: string = text) => sampleWord(word);
    const L = () => hook() as Record<string, unknown>;
    function setHook() {
      L().freehand = { word: text, width: W, height: BOARD_HEIGHT, top: BOARD_TOP, strokes: strokes.length, sample, judged: (L().freehand as { judged?: unknown } | undefined)?.judged };
    }
    setHook();

    return {
      reveal() {
        // the word is shown on the lines, pale, to be copied
        revealed = true;
        clear();
        const g = composeWord(text);
        const room = (W - 40) / Math.max(text.length * LETTER_ROOM - 30, 1);
        void room;
        let x = 20 + (W - 40 - g.width) / 2;
        x = Math.max(8, x);
        g.strokes.forEach((d) => {
          const pts = resample(flatten(d), 3).map((p) => `${(p.x + x).toFixed(1)},${(p.y + BOARD_TOP).toFixed(1)}`);
          model.append(svg('polyline', { points: pts.join(' ') }));
        });
        erase.disabled = true;
        done.disabled = true;
      },
    };
  };

  return {
    show(host) {
      const card = button('pic-card', () => void say(spoken), tier <= FREE_PICTURE_UP_TO ? pic(w.pic) : icon('speaker'));
      card.dataset.word = chosen.id;
      host.append(h('div', { class: 'free-prompt' }, card));
    },
    say: [t('freeAsk'), spoken],
    sayEach: [spoken],
    answer: { kind: 'custom', key: text, mount },
    explain: [spoken],
    seconds: 25 + 10 * text.length,
  };
}

/** A word written the way it is taught, letter after letter on the board (the automatic tests draw this with the pen). */
export function sampleWord(text: string): Stroke[] {
  const out: Stroke[] = [];
  [...text].forEach((ch, i) => {
    const g = glyph(ch);
    const x = 20 + i * LETTER_ROOM + (LETTER_ROOM - g.width) / 2 - 10;
    for (const d of g.strokes) out.push(resample(flatten(d), 3).map((p) => ({ x: p.x + x, y: p.y + BOARD_TOP })));
  });
  return out;
}

export const freeQuiz: QuizSpec = { game: 'freehand', bands: FREE_BANDS, make: freeQuestion };
