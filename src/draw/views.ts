// The Drawing and Colouring Island: colour in a picture, learn to draw an
// animal step by step, or draw whatever you like. Nothing here gives points:
// it is for the pleasure of it.
import { go, replace, state, type Screen } from '../app';
import { hook } from '../hook';
import { lang, t, ui } from '../i18n';
import { sfx } from '../sfx';
import { backButton, playerChip, speaker, topBar } from '../ui/common';
import { BASE } from '../platform';
import { button, h, icon, pic, svg } from '../ui/dom';
import { say } from '../voice/player';
import { OWN_BY_ID, OWN_PICTURES } from './own';
import { ART_BY_ID, LESSON_BY_ID, colouringTabs, isColourable, lessonsFor } from './catalogue';
import { lessonSvg, lineWidth, pathMarkup, type Lesson } from './lessons';
import { zoomView } from './zoom';
import { StrokeLayer, addPoint, trackPointer, type Stroke } from './pad';
import { ColourPage } from './page';
import { studio, toolbox, type Toolbox } from './tools';

// ---------- colouring ----------

/** The tab that was open last, so that Back from a picture comes back to the same place. */
let lastTab = '';

export function colourPicker(): Screen {
  interface Tab {
    id: string;
    label: string;
    pic: string;
    items: string[];
  }
  // only complex pictures are offered, to every grade (docs/colouring-complexity.md)
  const tabs: Tab[] = colouringTabs().map((x) => ({ id: `a_${x.id}`, label: x[lang()], pic: x.pic, items: x.items.map((l) => l.id) }));
  if (OWN_PICTURES.length) tabs.push({ id: 'a_own', label: ui('drawOwn'), pic: 'framed-picture', items: OWN_PICTURES.map((o) => o.id) });
  if (!tabs.some((x) => x.id === lastTab)) lastTab = tabs[0].id;
  const bar = h('div', { class: 'draw-tabs', role: 'tablist' });
  const grid = h('div', { class: 'colour-grid' });
  // thumbnails are drawn when they come near the screen (see thumbOf)
  const watch = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver((seen) => {
      // a few at a time: scrolling fast should not make one long wait
      for (const e of seen) {
        if (!e.isIntersecting) continue;
        watch!.unobserve(e.target);
        thumbFill.get(e.target)?.();
      }
    }, { root: grid, rootMargin: '200px' })
    : null;
  const show = (id: string): void => {
    lastTab = id;
    const tab = tabs.find((x) => x.id === id)!;
    for (const b of bar.querySelectorAll('button')) b.classList.toggle('on', (b as HTMLElement).dataset.tab === id);
    grid.classList.toggle('detailed', id.startsWith('a_'));
    watch?.disconnect();
    grid.replaceChildren(
      ...tab.items.map((name) => {
        const art = ART_BY_ID.get(name);
        const own = OWN_BY_ID.get(name);
        const thumb = art
          ? thumbOf(art, watch)
          : own
          ? h('img', { class: 'pic art-thumb', src: own.url, alt: own.title, draggable: 'false', loading: 'lazy' })
          : h('img', { class: 'pic', src: `${BASE}pics/${name}.svg`, alt: '', draggable: 'false', loading: 'lazy' });
        const b = button('colour-thumb', () => go(`/game/colour/${name}`), thumb);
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
  return { el, dispose: () => watch?.disconnect() };
}

/**
 * A small picture of a detailed drawing. The drawing itself (hundreds of lines) is put in only when the thumbnail comes near
 * the screen: a tab can hold dozens, and drawing them all at once took seconds on a slow tablet.
 */
function thumbOf(l: Lesson, watch: IntersectionObserver | null): SVGSVGElement | HTMLImageElement {
  const box = l.size ?? 100;
  // the big pictures have a small file made at build time (scripts/art-thumbs.ts): no lines to build here
  if (box >= 300) {
    const img = h('img', { class: 'pic art-thumb', src: `${BASE}art-thumbs/${l.id}.svg`, alt: '', draggable: 'false', loading: 'lazy' }) as HTMLImageElement;
    // (no file, as in a dev server that did not run the asset step: draw it here, when it comes near the screen)
    img.addEventListener('error', () => {
      const art = thumbSvg(l, watch);
      img.replaceWith(art);
    }, { once: true });
    return img;
  }
  return thumbSvg(l, watch);
}

function thumbSvg(l: Lesson, watch: IntersectionObserver | null): SVGSVGElement {
  const box = l.size ?? 100;
  const art = svg('svg', { viewBox: `0 0 ${box} ${box}`, class: 'pic art-thumb', 'aria-hidden': 'true' });
  const fill = (): void => {
    art.innerHTML = lessonSvg(l);
  };
  if (watch) {
    thumbFill.set(art, fill);
    watch.observe(art);
  } else fill();
  return art;
}

const thumbFill = new WeakMap<Element, () => void>();

export async function colourScreen(args: string[]): Promise<Screen> {
  const name = args[0];
  if (!name) return colourPicker();
  const art = ART_BY_ID.get(name);
  // a picture that is not complex enough (or an emoji icon) is not a colouring page
  if (!OWN_BY_ID.has(name) && !(art && isColourable(art))) {
    replace('/game/colour');
    return { el: h('main', {}) };
  }
  let box!: Toolbox;
  let page: ColourPage;
  try {
    const own = OWN_BY_ID.get(name);
    page = art
      ? await ColourPage.loadLesson(art, () => box.state, () => box.width())
      : own
      ? await ColourPage.loadImage(own.url, () => box.state, () => box.width())
      : await ColourPage.load(name, () => box.state, () => box.width());
  } catch {
    replace('/game/colour');
    return { el: h('main', {}) };
  }
  const stage = h('div', { class: 'easel-stage' }, page.el);
  const view = zoomView(stage, page.el, { onGesture: () => page.abort(), onChange: () => publish() });
  stage.append(view.controls);
  box = toolbox({
    tools: ['fill', 'erase'],
    start: 'fill',
    sizes: art ? [4, 9, 20] : undefined,
    insideSwitch: true,
    onUndo: () => void page.undo(),
    onRedo: () => void page.redo(),
    onClear: () => page.clear(),
    onDone: () => go('/game/colour'),
    menu: [{ action: 'pictures', label: ui('drawPictures'), icon: 'home', onTap: () => go('/game/colour') }],
    onChange: () => publish(),
  });
  function publish(): void {
    if (!box) return;
    page.inside = box.state.inside;
    page.paused = view.hand();
    box.setCanUndo(page.count > 0);
    box.setCanRedo(page.canRedo);
    hook().draw = {
      kind: 'colour', page: name, regions: page.regions.count, ops: page.count, coloured: page.coloured, colour: box.state.colour, tool: box.state.tool,
      inside: box.state.inside, size: page.size, zoom: view.scale(), hand: view.hand(), detailed: Boolean(art) || OWN_BY_ID.has(name),
    };
  }
  page.onChange = publish;
  publish();

  // the next picture of the same group
  const list = art ? (colouringTabs().find((x) => x.items.includes(art))?.items.map((l) => l.id) ?? [name]) : OWN_PICTURES.map((o) => o.id);
  const next = (): void => {
    const at = list.indexOf(name);
    replace(`/game/colour/${list[(at + 1) % list.length]}`);
  };
  const nextButton = button('plain', next, icon('next'), h('span', {}, ui('drawNextPicture')));
  nextButton.dataset.action = 'next-picture';
  const el = h('main', { class: 'screen draw-screen' },
    topBar({ title: t('gameColour'), say: [t('gameColour')], right: [nextButton] }),
    studio(box, [h('div', { class: 'sq-slot' }, stage)]),
  );
  return { el, dispose: () => (view.stop(), page.dispose(), box.dispose()) };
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
    box.setCanRedo(layer.undone.length > 0);
    hook().draw = { kind: 'sketch', strokes: layer.strokes.length, colour: box.state.colour, tool: box.state.tool };
  };
  box = toolbox({
    tools: ['erase'],
    start: 'brush',
    colour: '#2f5fd0',
    onUndo: () => {
      layer.undo();
      publish();
    },
    onRedo: () => {
      layer.redo();
      publish();
    },
    onDone: () => go('/island/arts'),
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
    studio(box, [h('div', { class: 'sq-slot' }, h('div', { class: 'easel-stage' }, stage))]),
  );
  return { el, dispose: () => (stop(), box.dispose()) };
}

/** Lets a finger draw strokes on a layer; each stroke is one thing to undo. */
function followPen(el: HTMLElement, size: number, layer: StrokeLayer, box: () => Toolbox, done: () => void): () => void {
  let live: Stroke | null = null;
  return trackPointer(el, size, {
    down: (p) => {
      const b = box();
      live = { pts: [p], colour: b.state.colour, size: b.width(), erase: b.state.tool === 'erase', alpha: b.state.alpha };
      layer.preview(live);
    },
    move: (p) => {
      if (!live) return;
      addPoint(live.pts, p);
      layer.preview(live);
    },
    up: () => {
      if (!live) return;
      layer.add(live);
      live = null;
      done();
    },
  });
}

// ---------- learning to draw ----------

const LEVEL_TEXT = { 1: 'drawEasy', 2: 'drawMedium', 3: 'drawHard', 4: 'drawExpert' } as const;

export function learnPicker(): Screen {
  const p = state.profile!;
  const grid = h('div', { class: 'lesson-grid' });
  // the small pictures are drawn when they come near the screen (the detailed ones from their ready-made files), not all at once
  const watch = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver((seen) => {
      for (const e of seen) {
        if (!e.isIntersecting) continue;
        watch!.unobserve(e.target);
        thumbFill.get(e.target)?.();
      }
    }, { rootMargin: '200px' })
    : null;
  for (const l of lessonsFor(p.gender, p.age)) {
    const art = thumbOf(l, watch);
    art.classList.add('lesson-thumb');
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
  hook().draw = { kind: 'learn-list', lessons: lessonsFor(p.gender, p.age).length };
  return { el };
}

export function learnScreen(args: string[]): Screen {
  const found = LESSON_BY_ID.get(args[0] ?? '');
  if (!found) return learnPicker();
  const lesson: Lesson = found;
  const SIZE = lesson.size && lesson.size > 100 ? 1200 : 600;
  const box100 = lesson.size ?? 100;
  let index = 0;
  let over = false;
  const layer = new StrokeLayer(SIZE);
  layer.canvas.className = 'layer';
  const pad = h('div', { class: 'sketch-page lesson-pad' }, layer.canvas);

  const demo = svg('svg', { viewBox: `0 0 ${box100} ${box100}`, class: 'lesson-demo', 'aria-label': ui('drawWatch') });
  const stepText = h('p', { class: 'lesson-step' });
  const dots = h('div', { class: 'lesson-dots' });
  const publish = (): void => {
    box.setCanUndo(layer.strokes.length > 0);
    box.setCanRedo(layer.undone.length > 0);
    hook().draw = { kind: 'learn', lesson: lesson.id, step: index, steps: lesson.steps.length, strokes: layer.strokes.length, done: over, colour: box.state.colour };
  };
  const box = toolbox({
    tools: ['erase'],
    start: 'pen',
    paint: 'pen',
    kinds: ['pencil', 'liner', 'crayon', 'marker', 'brush'],
    colour: '#2b2b2b',
    sizes: SIZE > 600 ? [5, 9, 16] : [8, 14, 24],
    onUndo: () => {
      layer.undo();
      publish();
    },
    onRedo: () => {
      layer.redo();
      publish();
    },
    onDone: () => finish(),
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
    const defs: string[] = [];
    const base = lineWidth(lesson);
    lesson.steps.forEach((step, i) => {
      if (i > index) return;
      const now = i === index;
      step.forEach((piece, j) => {
        const style = now ? ` style="--i:${j}"` : '';
        const ink = now ? NOW : INK;
        parts.push(pathMarkup(piece, defs, ink, base, ` class="${now ? 'now' : 'before'}${piece.dot ? ' spot' : ''}" pathLength="1"`, style));
      });
    });
    demo.innerHTML = (defs.length ? `<defs>${defs.join('')}</defs>` : '') + parts.join('');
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
    studio(box, [
      h('div', { class: 'learn-pair' },
        h('section', { class: 'learn-demo' }, h('h2', {}, ui('drawWatch')), h('div', { class: 'sq-slot' }, h('div', { class: 'demo-box' }, demo))),
        h('section', { class: 'learn-pad' }, h('h2', {}, ui('drawYours')), h('div', { class: 'sq-slot' }, h('div', { class: 'easel-stage' }, pad)))),
      h('div', { class: 'learn-steps' }, stepText, dots),
      h('div', { class: 'learn-nav' }, back, again, nextB),
    ], 'learn'),
  );

  function finish(): void {
    over = true;
    const mine = h('img', { class: 'finish-art', alt: '', src: layer.canvas.toDataURL('image/png') });
    const model = svg('svg', { viewBox: `0 0 ${box100} ${box100}`, class: 'finish-art model' });
    model.innerHTML = lessonSvg(lesson);
    const lessons = lessonsFor(state.profile!.gender, state.profile!.age);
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
  return { el, dispose: () => (stop(), box.dispose()) };
}
