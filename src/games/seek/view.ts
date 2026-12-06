// "Find it": the tablet names something ("find the ball") and the child taps it
// in a busy picture of the beach, the city, the zoo... The easy steps have a
// few big things; the hard ones a crowd of small ones that lie over each other.
import { lang, t } from '../../i18n';
import { SCENES, thing, type Scene, type SceneId } from '../../content/seek';
import { hook } from '../../hook';
import type { Level, TierBands } from '../../levels';
import { BASE } from '../../platform';
import { sfx } from '../../sfx';
import { say } from '../../voice/player';
import { button, h, icon, pic, pick, svg } from '../../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { Recent } from '../recent';
import { DRAWN, SCENERY } from './art';
import { PICTURE_H, PICTURE_W, layout, type Placed } from './layout';

export const SEEK_BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 5], '9-11': [4, 7] };

/** From this step on, the picture of the thing is not shown, only its name. */
export const SEEK_PICTURE_UP_TO = 3;

const recentScenes = new Recent(3);
const recentThings = new Recent(10);

export interface SeekTask {
  scene: SceneId;
  target: string;
  items: Placed[];
}

export function seekTask(tier: number, rnd: Rnd, avoidScenes: readonly string[] = [], avoidThings: readonly string[] = []): SeekTask {
  const scenes = SCENES.filter((s) => !avoidScenes.includes(s.id));
  const scene: Scene = pick(scenes.length ? scenes : SCENES, rnd);
  const fresh = scene.things.filter((id) => !avoidThings.includes(id));
  const target = pick(fresh.length ? fresh : scene.things, rnd);
  return { scene: scene.id, target, items: layout(scene.id, tier, rnd, target) };
}

function itemEl(p: Placed): SVGGElement {
  const x = thing(p.id);
  const k = p.size / 40;
  const g = svg('g', { class: `seek-item${p.target ? ' target' : ''}`, 'data-id': p.id, transform: `translate(${(p.x - p.size / 2).toFixed(2)} ${(p.y - p.size / 2).toFixed(2)}) scale(${k.toFixed(4)})` });
  if (p.target) g.setAttribute('data-target', '1');
  // the whole box can be touched, not only the painted parts
  g.append(svg('rect', { width: 40, height: 40, fill: 'transparent' }));
  const inner = svg('g', p.flip ? { transform: 'translate(40 0) scale(-1 1)' } : {});
  if (x.pic) inner.append(svg('image', { href: `${BASE}pics/${x.pic}.svg`, width: 40, height: 40 }));
  else inner.innerHTML = DRAWN[x.draw!];
  g.append(inner);
  return g;
}

/** The picture of a place with its things, as a drawing. */
export function sceneSvg(scene: SceneId, items: Placed[]): SVGSVGElement {
  const el = svg('svg', { viewBox: `0 0 ${PICTURE_W} ${PICTURE_H}`, class: 'seek-scene', 'data-scene': scene, preserveAspectRatio: 'xMidYMid meet' });
  const back = svg('g', { class: 'seek-back' });
  back.innerHTML = SCENERY[scene];
  el.append(back);
  for (const p of items) el.append(itemEl(p));
  return el;
}

function seekQuestion(tier: number, rnd: Rnd, _level: Level): Question {
  const l = lang();
  const task = seekTask(tier, rnd, recentScenes.items, recentThings.items);
  recentScenes.add(task.scene);
  recentThings.add(task.target);
  const found = thing(task.target);
  const name = found[l];
  const target = task.items.find((i) => i.target)!;

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    const scene = sceneSvg(task.scene, task.items);
    const stage = h('div', { class: 'seek-stage' }, scene);
    host.append(stage);
    (hook() as Record<string, unknown>).seek = { target: task.target, scene: task.scene, count: task.items.length, tier: Math.round(tier) };
    let over = false;
    scene.addEventListener('pointerdown', (e) => {
      if (ctl.locked || over) return;
      const g = (e.target as Element).closest<SVGGElement>('[data-id]');
      if (!g) return;
      e.preventDefault();
      if (g.dataset.target === '1') {
        over = true;
        g.classList.add('found');
        scene.classList.add('done');
        ctl.right([name]);
        return;
      }
      sfx('oops');
      g.classList.remove('nope');
      void (g as unknown as HTMLElement).getBoundingClientRect();
      g.classList.add('nope');
      ctl.wrong([t('seekNot')]);
    });
    scene.addEventListener('contextmenu', (e) => e.preventDefault());
    return {
      reveal() {
        over = true;
        // a ring round the one that was asked for
        const ring = svg('circle', { class: 'seek-ring', cx: target.x, cy: target.y, r: target.size * 0.8 });
        scene.append(ring);
        scene.classList.add('shown');
      },
    };
  };

  return {
    show(host) {
      const card = button('seek-ask', () => void say([t('seekAsk'), name]), tier <= SEEK_PICTURE_UP_TO && found.pic ? pic(found.pic, 'seek-pic') : icon('speaker'), h('strong', {}, name));
      card.dataset.thing = task.target;
      host.append(card);
    },
    say: [t('seekAsk'), name],
    sayEach: [t('seekAsk'), name],
    answer: { kind: 'custom', key: task.target, mount },
    explain: [name],
    seconds: 14 + 3 * tier,
  };
}

export const seekQuiz: QuizSpec = { game: 'seek', bands: SEEK_BANDS, make: seekQuestion };
