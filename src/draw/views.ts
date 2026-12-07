// The Drawing and Colouring Island: colour in a picture, learn to draw an
// animal step by step, or draw whatever you like. Nothing here gives points:
// it is for the pleasure of it.
import { go, replace, state, type Screen } from '../app';
import { forYou, groupOf, groupsFor, type Group } from '../content/colouring';
import { hook } from '../hook';
import { lang, t, ui } from '../i18n';
import { sfx } from '../sfx';
import { backButton, playerChip, speaker, topBar } from '../ui/common';
import { BASE } from '../platform';
import { button, h, icon, pic, svg } from '../ui/dom';
import { say } from '../voice/player';
import { LESSON_BY_ID, lessonSvg, lessonsFor, type Lesson } from './lessons';
import { StrokeLayer, addPoint, trackPointer, type Stroke } from './pad';
import { ColourPage } from './page';
import { toolbox, type Toolbox } from './tools';

// ---------- colouring ----------

/** The tab that was open last, so that Back from a picture comes back to the same place. */
let lastTab = '';

export function colourPicker(): Screen {
  const p = state.profile!;
  const groups = groupsFor(p.gender);
  const tabs: Array<{ id: string; label: string; pic: string; items: string[] }> = [
    { id: 'you', label: ui('drawForYou'), pic: 'glowing-star', items: forYou(p.gender) },
    ...groups.map((g: Group) => ({ id: g.id, label: g[lang()], pic: g.pic, items: g.items })),
  ];
  if (!tabs.some((x) => x.id === lastTab)) lastTab = 'you';
  const bar = h('div', { class: 'draw-tabs', role: 'tablist' });
  const grid = h('div', { class: 'colour-grid' });
  const show = (id: string): void => {
    lastTab = id;
    const tab = tabs.find((x) => x.id === id)!;
    for (const b of bar.querySelectorAll('button')) b.classList.toggle('on', (b as HTMLElement).dataset.tab === id);
    grid.replaceChildren(
      ...tab.items.map((name) => {
        const b = button('colour-thumb', () => go(`/game/colour/${name}`), h('img', { class: 'pic', src: `${BASE}pics/${name}.svg`, alt: '', draggable: 'false', loading: 'lazy' }));
        b.dataset.page = name;
        return b;
      }),
    );
    grid.scrollTop = 0;
    hook().colourTab = { id, count: tab.items.length };
  };
  for (const tab of tabs) {
    const b = button('chip draw-tab', () => show(tab.id), pic(tab.pic, 'chip-pic'), h('span', {}, tab.label));
    b.dataset.tab = tab.id;
    bar.append(b);
  }
  const title = t('gameColour');
  const el = h('main', { class: 'screen draw-screen draw-picker' },
    topBar({ title, say: [title], right: [playerChip()] }),
    bar,
    grid,
  );
  show(lastTab);
  hook().draw = { kind: 'colour-list' };
  return { el };
}

export async function colourScreen(args: string[]): Promise<Screen> {
  const name = args[0];
  if (!name) return colourPicker();
  let box!: Toolbox;
  let page: ColourPage;
  try {
    page = await ColourPage.load(name, () => box.state, () => box.width());
  } catch {
    replace('/game/colour');
    return { el: h('main', {}) };
  }
  box = toolbox({
    tools: ['fill', 'brush', 'erase'],
    start: 'fill',
    onUndo: () => void page.undo(),
    onClear: () => page.clear(),
    onChange: () => publish(),
  });
  const publish = (): void => {
    box.setCanUndo(page.count > 0);
    hook().draw = { kind: 'colour', page: name, regions: page.regions.count, ops: page.count, coloured: page.coloured, colour: box.state.colour, tool: box.state.tool };
  };
  page.onChange = publish;
  publish();

  // the next picture of the same group
  const group = groupOf(name);
  const next = (): void => {
    const list = group?.items ?? [];
    const at = list.indexOf(name);
    replace(`/game/colour/${list[(at + 1) % list.length]}`);
  };
  const nextButton = button('plain', next, icon('next'), h('span', {}, ui('drawNextPicture')));
  nextButton.dataset.action = 'next-picture';
  const el = h('main', { class: 'screen draw-screen' },
    topBar({ title: t('gameColour'), say: [t('gameColour')], right: [nextButton] }),
    h('div', { class: 'easel' }, h('div', { class: 'easel-stage' }, page.el), box.el),
  );
  return { el, dispose: () => page.dispose() };
}

// ---------- free drawing ----------

export function sketchScreen(): Screen {
  const SIZE = 640;
  const layer = new StrokeLayer(SIZE);
  let box!: Toolbox;
  const stage = h('div', { class: 'sketch-page' });
  layer.canvas.className = 'layer';
  stage.append(layer.canvas);
  const publish = (): void => {
    box.setCanUndo(layer.strokes.length > 0);
    hook().draw = { kind: 'sketch', strokes: layer.strokes.length, colour: box.state.colour, tool: box.state.tool };
  };
  box = toolbox({
    tools: ['brush', 'erase'],
    start: 'brush',
    colour: '#2f5fd0',
    onUndo: () => {
      layer.undo();
      publish();
    },
    onClear: () => {
      layer.clear();
      publish();
    },
    onChange: publish,
  });
  const stop = followPen(stage, SIZE, layer, () => box, publish);
  publish();
  const el = h('main', { class: 'screen draw-screen' },
    topBar({ title: t('gameSketch'), say: [t('gameSketch')], right: [playerChip()] }),
    h('div', { class: 'easel' }, h('div', { class: 'easel-stage' }, stage), box.el),
  );
  return { el, dispose: stop };
}

/** Lets a finger draw strokes on a layer; each stroke is one thing to undo. */
function followPen(el: HTMLElement, size: number, layer: StrokeLayer, box: () => Toolbox, done: () => void): () => void {
  let live: Stroke | null = null;
  return trackPointer(el, size, {
    down: (p) => {
      const b = box();
      live = { pts: [p], colour: b.state.colour, size: b.width(), erase: b.state.tool === 'erase' };
      layer.preview(live);
    },
    move: (p) => {
      if (!live) return;
      addPoint(live.pts, p);
      layer.preview(live);
    },
    up: () => {
      if (!live) return;
      layer.strokes.push(live);
      layer.redraw();
      live = null;
      done();
    },
  });
}

// ---------- learning to draw ----------

const LEVEL_TEXT = { 1: 'drawEasy', 2: 'drawMedium', 3: 'drawHard' } as const;

export function learnPicker(): Screen {
  const p = state.profile!;
  const grid = h('div', { class: 'lesson-grid' });
  for (const l of lessonsFor(p.gender)) {
    const art = svg('svg', { viewBox: '0 0 100 100', class: 'lesson-thumb', 'aria-hidden': 'true' });
    art.innerHTML = lessonSvg(l);
    const b = button('lesson-card', () => go(`/game/learn/${l.id}`), art, h('span', { class: 'lesson-name' }, l[lang()]), h('span', { class: `lesson-level level-${l.level}`, title: ui(LEVEL_TEXT[l.level]) }, '●'.repeat(l.level)));
    b.dataset.lesson = l.id;
    grid.append(b);
  }
  const title = t('gameLearn');
  const el = h('main', { class: 'screen draw-screen draw-picker' },
    topBar({ title, say: [title], right: [playerChip()] }),
    h('p', { class: 'draw-note' }, ui('drawNoPoints')),
    grid,
  );
  hook().draw = { kind: 'learn-list', lessons: lessonsFor(p.gender).length };
  return { el };
}

export function learnScreen(args: string[]): Screen {
  const found = LESSON_BY_ID.get(args[0] ?? '');
  if (!found) return learnPicker();
  const lesson: Lesson = found;
  const SIZE = 600;
  let index = 0;
  let over = false;
  const layer = new StrokeLayer(SIZE);
  layer.canvas.className = 'layer';
  const pad = h('div', { class: 'sketch-page lesson-pad' }, layer.canvas);

  const demo = svg('svg', { viewBox: '0 0 100 100', class: 'lesson-demo', 'aria-label': ui('drawWatch') });
  const stepText = h('p', { class: 'lesson-step' });
  const dots = h('div', { class: 'lesson-dots' });
  const publish = (): void => {
    box.setCanUndo(layer.strokes.length > 0);
    hook().draw = { kind: 'learn', lesson: lesson.id, step: index, steps: lesson.steps.length, strokes: layer.strokes.length, done: over, colour: box.state.colour };
  };
  const box = toolbox({
    tools: ['pen', 'erase'],
    start: 'pen',
    colour: '#2b2b2b',
    sizes: [8, 14, 24],
    onUndo: () => {
      layer.undo();
      publish();
    },
    onClear: () => {
      layer.clear();
      publish();
    },
    onChange: publish,
  });
  const stop = followPen(pad, SIZE, layer, () => box, publish);

  const INK = '#555555';
  const NOW = '#e8641b';
  const paint = (): void => {
    const parts: string[] = [];
    lesson.steps.forEach((step, i) => {
      if (i > index) return;
      const now = i === index;
      step.forEach((piece, j) => {
        const style = now ? ` style="--i:${j}"` : '';
        parts.push(`<path class="${now ? 'now' : 'before'}${piece.dot ? ' spot' : ''}" d="${piece.d}" pathLength="1" fill="${piece.dot ? (now ? NOW : INK) : 'none'}" stroke="${now ? NOW : INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"${style}/>`);
      });
    });
    demo.innerHTML = parts.join('');
    stepText.textContent = ui('drawStep', { n: index + 1, m: lesson.steps.length });
    dots.replaceChildren(...lesson.steps.map((_, i) => h('span', { class: `dot${i === index ? ' on' : i < index ? ' past' : ''}` })));
    back.disabled = index === 0;
    nextB.querySelector('span')!.textContent = index === lesson.steps.length - 1 ? ui('drawDone') : ui('drawNextStep');
    publish();
  };
  const back = button('plain', () => {
    if (index > 0) {
      index--;
      paint();
    }
  }, icon('back'), h('span', {}, ui('drawPrevStep')));
  back.dataset.action = 'step-back';
  const again = button('plain', () => paint(), icon('again'), h('span', {}, ui('drawShowAgain')));
  again.dataset.action = 'show-again';
  const nextB = button('primary big', () => {
    if (index < lesson.steps.length - 1) {
      index++;
      sfx('stroke');
      paint();
    } else finish();
  }, icon('next'), h('span', {}));
  nextB.dataset.action = 'step-next';

  const el = h('main', { class: 'screen draw-screen lesson-draw' },
    topBar({ title: lesson[lang()], right: [] }),
    h('div', { class: 'easel learn' },
      h('section', { class: 'learn-demo' }, h('h2', {}, ui('drawWatch')), h('div', { class: 'demo-box' }, demo), stepText, dots),
      h('section', { class: 'learn-pad' }, h('h2', {}, ui('drawYours')), h('div', { class: 'easel-stage' }, pad)),
      box.el),
    h('div', { class: 'learn-nav' }, back, again, nextB),
  );

  function finish(): void {
    over = true;
    const mine = h('img', { class: 'finish-art', alt: '', src: layer.canvas.toDataURL('image/png') });
    const model = svg('svg', { viewBox: '0 0 100 100', class: 'finish-art model' });
    model.innerHTML = lessonSvg(lesson);
    const lessons = lessonsFor(state.profile!.gender);
    const nextLesson = lessons[(lessons.findIndex((x: Lesson) => x.id === lesson.id) + 1) % lessons.length];
    const another = button('primary big', () => replace(`/game/learn/${nextLesson.id}`), icon('next'), h('span', {}, ui('drawAnother')));
    another.dataset.action = 'draw-another';
    const same = button('plain', () => replace(`/game/learn/${lesson.id}`), icon('again'), h('span', {}, ui('drawSame')));
    same.dataset.action = 'draw-same';
    el.replaceChildren(
      h('div', { class: 'lesson-back' }, backButton()),
      h('div', { class: 'finish' },
        h('div', { class: 'spoken' }, h('h1', {}, t('drawPraise')), speaker(() => t('drawPraise'))),
        h('div', { class: 'finish-pair' },
          h('figure', {}, model, h('figcaption', {}, ui('drawModel'))),
          h('figure', { class: 'paper' }, mine, h('figcaption', {}, ui('drawMine')))),
        h('div', { class: 'finish-buttons' }, same, another)),
    );
    el.classList.add('lesson-finished');
    sfx('win');
    void say(t('drawPraise'));
    publish();
  }

  paint();
  return { el, dispose: stop };
}
