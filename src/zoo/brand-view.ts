// The panel "Name and logo": the child names the zoo, picks the colour and emblem of its logo and the zoo's theme.
// Everything but the name takes effect at once and costs nothing.
import { lang, t } from '../i18n';
import { sfx } from '../sfx';
import { button, h, icon, pic } from '../ui/dom';
import { say } from '../voice/player';
import { EMBLEMS, LOGO_COLOURS, THEMES, setLogo, setTheme } from './brand';
import { nameZoo } from './actions';
import type { PanelCtx } from './panels';
import { drawGatePicture, drawLogoPicture } from './render';
import type { Zoo } from './types';

function canvas(w: number, h2: number, draw: (g: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const c = h('canvas', { class: 'zoo-thumb', width: w * 2, height: h2 * 2 });
  c.style.width = `${w}px`;
  c.style.height = `${h2}px`;
  const g = c.getContext('2d');
  if (g) {
    g.scale(2, 2);
    try { draw(g); } catch { /* a missing picture is not drawn */ }
  }
  return c;
}

/** Opens the panel. `ideas` are names to pick from; `saved` is called after the name was saved. */
export function brandPanel(ctx: PanelCtx, ideas: string[], saved: () => void): void {
  const zoo: Zoo = ctx.zoo;
  const title = t('zooBrandTitle');
  const input = h('input', { class: 'zoo-name-input', type: 'text', maxlength: '24', placeholder: t('zooNameHint'), 'aria-label': t('zooNameZoo'), value: zoo.name ?? '' }) as HTMLInputElement;
  const preview = h('div', { class: 'zoo-brand-preview' });
  const colours = h('div', { class: 'zoo-groups zoo-colours' });
  const emblems = h('div', { class: 'zoo-groups zoo-emblems' });
  const themes = h('div', { class: 'zoo-themes' });
  const draw = (): void => {
    preview.replaceChildren(canvas(220, 150, (g) => drawGatePicture(g, zoo, 220)), canvas(64, 64, (g) => drawLogoPicture(g, zoo, 64)));
    preview.dataset.colour = zoo.logo.colour;
    preview.dataset.emblem = zoo.logo.emblem;
    preview.dataset.theme = zoo.theme;
    colours.replaceChildren(...LOGO_COLOURS.map((c) => {
      const b = button(`zoo-colour ${c.id === zoo.logo.colour ? 'on' : ''}`.trim(), () => { change({ colour: c.id }); void say(c[lang()]); }, '');
      b.style.background = c.hex;
      b.dataset.colour = c.id;
      b.setAttribute('aria-label', c[lang()]);
      b.setAttribute('aria-pressed', String(c.id === zoo.logo.colour));
      return b;
    }));
    emblems.replaceChildren(...EMBLEMS.map((e) => {
      const b = button(`zoo-emblem ${e.id === zoo.logo.emblem ? 'on' : ''}`.trim(), () => { change({ emblem: e.id }); void say(e[lang()]); },
        canvas(44, 44, (g) => drawLogoPicture(g, { logo: { colour: zoo.logo.colour, emblem: e.id } }, 44)));
      b.dataset.emblem = e.id;
      b.setAttribute('aria-label', e[lang()]);
      b.setAttribute('aria-pressed', String(e.id === zoo.logo.emblem));
      return b;
    }));
    themes.replaceChildren(...THEMES.map((th) => {
      const b = button(`zoo-theme ${th.id === zoo.theme ? 'on' : ''}`.trim(), () => { if (setTheme(zoo, th.id)) { ctx.touched(); sfx('star'); draw(); } void say([th[lang()], th.about[lang()]]); },
        h('strong', {}, th[lang()]), h('small', {}, th.about[lang()]));
      b.dataset.theme = th.id;
      b.setAttribute('aria-pressed', String(th.id === zoo.theme));
      return b;
    }));
  };
  const change = (c: { colour?: string; emblem?: string }): void => {
    if (setLogo(zoo, c)) { ctx.touched(); sfx('star'); }
    draw();
  };
  const saveName = (): void => {
    nameZoo(zoo, input.value);
    ctx.touched();
    sfx('star');
    ctx.close();
    ctx.toast('zoo-yes', pic('sparkles', 'toast-pic'), t('zooNameSaved'));
    void say(t('zooNameSaved'));
    saved();
  };
  const ok = button('pill primary big', saveName, icon('check'), h('span', {}, t('zooNameSave')));
  ok.dataset.action = 'name-save';
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') saveName(); });
  const idea = ideas.map((n) => {
    const b = button('pill act idea', () => { input.value = n; }, n);
    b.dataset.idea = n;
    return b;
  });
  const section = (key: Parameters<typeof t>[0]): HTMLElement => h('h3', { class: 'zoo-sub' }, t(key));
  ctx.panel('zoo-name zoo-brand zoo-tall', title, [title, t('zooBrandHelp')],
    h('div', { class: 'zoo-scroll' },
      input,
      section('zooBrandPreview'), preview,
      section('zooBrandColour'), colours,
      section('zooBrandEmblem'), emblems,
      section('zooBrandTheme'), themes,
      h('p', { class: 'zoo-sub' }, t('zooNameIdeas')), h('div', { class: 'zoo-ideas' }, ...idea),
      h('p', { class: 'panel-note' }, t('zooBrandFree'))),
    h('div', { class: 'dialog-actions' }, ok));
  draw();
}
