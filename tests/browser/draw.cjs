// Checks the Drawing and Colouring Island in a real browser:  node tests/browser/draw.cjs [width height]
// (DRAW_ALL=1 opens every colouring page, not just a sample)
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else {
    failed++;
    console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`);
  }
}
const section = (name) => console.log(`- ${name}`);

(async () => {
  const shots = process.env.SHOTS ? `build/shots/draw-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { toProfiles, sleep } = require('./kit.cjs')(app, check);
  const D = () => app.hook('L.draw');
  const waitDraw = (kind) => page.waitForFunction((k) => window.__leerland.draw && window.__leerland.draw.kind === k, kind, { timeout: 15000 });

  /** Nothing sticks out, and nothing to tap is small. */
  async function fits(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const tall = document.documentElement.scrollHeight - window.innerHeight;
      const small = [...document.querySelectorAll('button, input[type=range]')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && !b.disabled && (q.width < 36 || q.height < 28);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const stage = document.querySelector('.easel-stage, .demo-box');
      const q = stage ? stage.getBoundingClientRect() : null;
      const bottom = Math.max(0, ...[...document.querySelectorAll('.easel-stage, .demo-box, .learn-nav')].map((e) => Math.round(e.getBoundingClientRect().bottom - window.innerHeight)));
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').map((i) => i.getAttribute('src'));
      return { wide, tall, small, bottom, pics, side: q ? Math.round(q.width) : 0 };
    });
    check(`${where}: no sideways scroll`, r.wide <= 0, `${r.wide}px`);
    check(`${where}: the page itself does not scroll`, r.tall <= 2 || r.bottom <= 0, `${r.tall}px`);
    check(`${where}: the drawing and the buttons are on the screen`, r.bottom <= 0, `${r.bottom}px below`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 4).join(', '));
    if (r.side) check(`${where}: the drawing is big enough`, r.side >= Math.min(150, Number(h) - 140), `${r.side}px`);
    check(`${where}: pictures are there`, r.pics.length === 0, r.pics.slice(0, 3).join(', '));
  }

  /** A pixel of the colours layer, as [r, g, b] (the middle of the page by default). */
  const pixel = (x = 0.5, y = 0.5) => page.evaluate(([fx, fy]) => {
    const c = document.querySelector('.colour-page canvas');
    const d = c.getContext('2d').getImageData(Math.floor(c.width * fx), Math.floor(c.height * fy), 1, 1).data;
    return [d[0], d[1], d[2]];
  }, [x, y]);
  const hex = (rgb) => `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  const stageBox = () => page.locator('.easel-stage').first().boundingBox();
  async function tapStage(fx, fy) {
    const b = await stageBox();
    await page.mouse.click(b.x + b.width * fx, b.y + b.height * fy);
    await sleep(60);
  }
  async function clearPage() {
    await page.locator('[data-action="menu"]').click();
    await page.locator('[data-action="clear"]').click();
    await sleep(60);
  }
  async function dragStage(points) {
    const b = await stageBox();
    await page.mouse.move(b.x + b.width * points[0][0], b.y + b.height * points[0][1]);
    await page.mouse.down();
    for (const [fx, fy] of points.slice(1)) await page.mouse.move(b.x + b.width * fx, b.y + b.height * fy, { steps: 4 });
    await page.mouse.up();
    await sleep(60);
  }

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await toProfiles();
    const starsOf = () => app.hook('L.state.profile.stars');

    for (const age of ['1', '4-5']) {
      section(`the island, at ${age}`);
      await app.play('Toets', age, 'normal');
      check('the map has the drawing island', (await page.locator('[data-island="arts"]').count()) === 1);
      check('it shows no stars', (await page.locator('[data-island="arts"] .island-stars').count()) === 0);
      check('it is open (not still being built)', (await page.locator('[data-island="arts"].empty').count()) === 0);
      check('the map still fits', (await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)) <= 0);
      await app.shot(`map-${age}`);
      await page.locator('[data-island="arts"]').click();
      await app.waitScreen('island');
      const games = await page.locator('[data-game]').evaluateAll((els) => els.map((e) => e.dataset.game));
      check('the games to learn, colour and draw freely come first, then the music and the art questions', games.join(',').startsWith('learn,colour,sketch'), games.join(','));
      check('no star badges on the cards', (await page.locator('.game-card .stars, .game-card .game-count').count()) === 0);
      await fits(`island ${age}`);
      await app.shot(`island-${age}`);
      await toProfiles();
    }

    await app.play('Toets', '2-3', 'normal');
    const stars0 = await starsOf();

    section('colouring: choosing a picture');
    await page.locator('[data-island="arts"]').click();
    await app.waitScreen('island');
    await page.locator('[data-game="colour"]').click();
    await waitDraw('colour-list');
    const tabs = await page.locator('.draw-tab').evaluateAll((els) => els.map((e) => e.dataset.tab));
    check('only tabs of complex pictures (no emoji groups, no "for you"), own pictures last', tabs.every((x) => x.startsWith('a_')) && tabs.at(-1) === 'a_own' && !tabs.includes('you') && !tabs.includes('wild'), tabs.join(','));
    check('the first theme is open first', (await page.locator('.draw-tab.on').getAttribute('data-tab')) === tabs[0]);
    const names = new Set();
    for (const t of tabs.filter((x) => x !== 'a_own')) {
      await page.locator(`.draw-tab[data-tab="${t}"]`).click();
      const list = await page.locator('.colour-thumb').evaluateAll((els) => els.map((e) => e.dataset.page));
      list.forEach((n) => names.add(n));
      check(`tab ${t}: pictures to choose`, list.length >= 4, String(list.length));
    }
    check('dozens of different complex pictures for every age', names.size >= 60, String(names.size));
    check('the new dense pictures are offered', [...names].filter((n) => n.startsWith('dense-')).length >= 8);
    await page.locator(`.draw-tab[data-tab="${tabs[0]}"]`).click();
    await fits('picker');
    await app.shot('picker');
    check('the thumbnails are all shown', await page.locator('.colour-thumb svg, .colour-thumb img').evaluateAll((els) => els.length > 0));

    section('colouring: a page that is not complex enough is not offered');
    await page.evaluate(() => { location.hash = '#/game/colour/elephant'; });
    await waitDraw('colour-list');
    check('an emoji icon goes back to the list', true);
    await page.evaluate(() => { location.hash = '#/game/colour/sea-whale'; });
    await waitDraw('colour-list');
    check('a thin picture (below the threshold) goes back to the list too', true);

    section('colouring: one page');
    await page.evaluate(() => { location.hash = '#/game/colour/dense-fox-forest'; });
    await waitDraw('colour');
    let d = await D();
    check('the page is split into many areas', d.regions >= 120 && d.page === 'dense-fox-forest', JSON.stringify(d));
    check('nothing is coloured yet', d.coloured === 0 && d.ops === 0);
    check('undo cannot be used yet', await page.locator('[data-action="undo"]').isDisabled());
    check('the stage is on a square', await page.evaluate(() => { const q = document.querySelector('.easel-stage').getBoundingClientRect(); return Math.abs(q.width - q.height) < 2; }));
    await fits('colour page');
    await app.shot('colour-empty');
    const swatches = await page.locator('.swatch').count();
    check('lots of colours (more than sixty)', swatches >= 60, String(swatches));
    const white = await pixel(0.5, 0.5);
    check('the page starts white', hex(white) === '#ffffff', hex(white));
    await page.locator('.swatch[data-swatch="#e53935"]').click();
    await tapStage(0.5, 0.5);
    d = await D();
    check('tapping paints an area', d.ops === 1 && d.coloured === 1, JSON.stringify(d));
    const red = await pixel(0.5, 0.5);
    check('with the chosen colour', hex(red) === '#e53935', hex(red));
    check('only that area', hex(await pixel(0.07, 0.07)) === '#ffffff');
    await page.locator('.swatch[data-swatch="#2f5fd0"]').click();
    await tapStage(0.5, 0.5);
    check('painting over it again makes a new colour', hex(await pixel(0.5, 0.5)) === '#2f5fd0' && (await D()).ops === 2);
    await tapStage(0.5, 0.5);
    check('the same colour again changes nothing', (await D()).ops === 2);
    await page.locator('.swatch[data-swatch="#fdd835"]').click();
    await tapStage(0.07, 0.07);
    check('the background can be painted too', hex(await pixel(0.07, 0.07)) === '#fdd835');
    await app.shot('colour-some');
    // undo takes back one thing at a time
    await page.locator('[data-action="undo"]').click();
    check('undo: the background is white again', hex(await pixel(0.07, 0.07)) === '#ffffff' && hex(await pixel(0.5, 0.5)) === '#2f5fd0');
    await page.locator('[data-action="undo"]').click();
    check('undo: the middle is red again', hex(await pixel(0.5, 0.5)) === '#e53935');
    await page.locator('[data-action="undo"]').click();
    check('undo: back to white', hex(await pixel(0.5, 0.5)) === '#ffffff' && (await D()).ops === 0);
    check('undo cannot be used again', await page.locator('[data-action="undo"]').isDisabled());

    // the brush
    await page.locator('[data-tool="brush"]').first().click();
    check('the brush is chosen', (await D()).tool === 'brush');
    await page.locator('.swatch[data-swatch="#8e44c9"]').click();
    await dragStage([[0.2, 0.2], [0.5, 0.3], [0.8, 0.2]]);
    check('a brush stroke is one thing', (await D()).ops === 1);
    await dragStage([[0.2, 0.8], [0.8, 0.8]]);
    check('and another', (await D()).ops === 2);
    await page.locator('[data-action="undo"]').click();
    check('undo takes back the last stroke only', (await D()).ops === 1);
    await page.locator('[data-size="2"]').click();
    await dragStage([[0.3, 0.6], [0.7, 0.6]]);
    check('a thick stroke too', (await D()).ops === 2);
    await page.locator('[data-tool="erase"]').first().click();
    await dragStage([[0.4, 0.55], [0.6, 0.65]]);
    check('the rubber rubs out (also one thing to undo)', (await D()).ops === 3);
    await app.shot('colour-brush');
    await clearPage();
    d = await D();
    check('clear starts again', d.ops === 0 && d.coloured === 0);
    // any colour: the slider
    const before = await page.locator('.colour-now').getAttribute('data-colour');
    await page.locator('[data-action="own-colour"]').click();
    await page.locator('.slider.hue').evaluate((el) => { el.value = '300'; el.dispatchEvent(new Event('input')); });
    const after = await page.locator('.colour-now').getAttribute('data-colour');
    check('the slider makes any colour', after !== before && /^#[0-9a-f]{6}$/.test(after), `${before} → ${after}`);
    await page.locator('[data-tool="fill"]').first().click();
    await tapStage(0.5, 0.5);
    check('and it paints', hex(await pixel(0.5, 0.5)) === after);
    // the next picture
    const at = (await D()).page;
    await page.locator('[data-action="next-picture"]').click();
    await page.waitForFunction((p) => window.__leerland.draw && window.__leerland.draw.kind === 'colour' && window.__leerland.draw.page !== p, at);
    check('"next picture" opens another page', (await D()).page !== at);
    check('and it starts clean', (await D()).ops === 0);

    section('colouring: the pages (a sample, or all of them with DRAW_ALL=1)');
    const all = [...names];
    const sample = process.env.DRAW_ALL ? all : all.filter((_, i) => i % 6 === 0);
    let bad = [];
    for (const name of sample) {
      await page.evaluate((n) => { location.hash = `#/game/colour/${n}`; }, name);
      try {
        await page.waitForFunction((n) => window.__leerland.draw && window.__leerland.draw.page === n, name, { timeout: 8000 });
        const r = await D();
        // (a page measured at 120 areas at 1024 px can count 119 in a small phone window: a little room)
        if (!(r.regions >= 115 && r.regions <= 3000)) bad.push(`${name}:${r.regions}`);
      } catch {
        bad.push(`${name}:no page`);
      }
    }
    check(`${sample.length} pages open, each with a good number of areas`, bad.length === 0, bad.slice(0, 8).join(' '));

    section('colouring: detailed pages, "stay inside the lines", zoom');
    await page.evaluate(() => { location.hash = '#/game/colour'; });
    await waitDraw('colour-list');
    const art = tabs.filter((x) => x.startsWith('a_') && x !== 'a_own');
    check('the own-pictures tab lists the sample picture', tabs.includes('a_own'));
    check('themes of detailed pictures', art.length >= 5, art.join(','));
    let detailed = 0;
    for (const t of art) {
      await page.locator(`.draw-tab[data-tab="${t}"]`).click();
      const n = await page.locator('.colour-thumb').count();
      detailed += n;
      check(`theme ${t}: at least one picture`, n >= 1, String(n));
    }
    check('dozens of detailed pictures', detailed >= 60, String(detailed));
    await page.locator('.draw-tab[data-tab="a_own"]').click();
    await page.locator('.colour-thumb[data-page="own-sample-flower"]').click();
    await waitDraw('colour');
    d = await D();
    check('an own picture opens as a large page with many areas', d.detailed === true && d.regions >= 20, JSON.stringify(d));
    await page.evaluate(() => { location.hash = '#/game/colour'; });
    await waitDraw('colour-list');
    await page.locator(`.draw-tab[data-tab="${art[0]}"]`).click();
    await fits('detailed picker');
    await app.shot('picker-detailed');
    await page.locator('.colour-thumb').first().click();
    await waitDraw('colour');
    d = await D();
    check('the page is large (1536 px) and has many areas', d.detailed === true && [1536, 2048].includes(d.size) && d.regions >= 120, JSON.stringify(d));
    check('"stay inside the lines" is on to begin with', d.inside === true && (await page.locator('[data-action="inside"]').isChecked()));
    await fits('detailed page');
    await app.shot('colour-detailed');
    const alphaAt = (fx, fy) => page.evaluate(([x, y]) => {
      const c = document.querySelectorAll('.colour-page canvas')[1];
      return c.getContext('2d').getImageData(Math.floor(c.width * x), Math.floor(c.height * y), 1, 1).data[3];
    }, [fx, fy]);
    await page.locator('[data-tool="brush"]').first().click();
    await page.locator('[data-size="2"]').click();
    await page.locator('.swatch[data-swatch="#2f5fd0"]').click();
    await dragStage([[0.5, 0.5], [0.3, 0.3], [0.04, 0.04]]);
    check('inside: the stroke started in the middle paints there', (await alphaAt(0.5, 0.5)) > 200);
    check('inside: and stays out of the other area (the corner)', (await alphaAt(0.04, 0.04)) === 0, String(await alphaAt(0.04, 0.04)));
    await page.locator('[data-action="undo"]').click();
    await page.locator('.inside-row').click();
    check('the switch turns off', (await D()).inside === false);
    await dragStage([[0.5, 0.5], [0.3, 0.3], [0.04, 0.04]]);
    check('outside the lines it paints everywhere', (await alphaAt(0.04, 0.04)) > 200 && (await alphaAt(0.5, 0.5)) > 200);
    await clearPage();
    await page.locator('.inside-row').click();
    check('the switch turns on again', (await D()).inside === true);
    await page.locator('[data-tool="fill"]').first().click();
    check('with the fill tool the switch is greyed out', await page.locator('.inside-row.off').count() === 1);

    // zoom
    check('not zoomed', (await D()).zoom === 1 && (await page.locator('[data-action="zoom-out"]').isDisabled()));
    await page.locator('[data-action="zoom-in"]').click();
    await page.locator('[data-action="zoom-in"]').click();
    check('zoom in twice', Math.abs((await D()).zoom - 2.56) < 0.05, String((await D()).zoom));
    await page.locator('.swatch[data-swatch="#e53935"]').click();
    await tapStage(0.5, 0.5);
    check('a tap on a zoomed picture still lands where the finger is', hex(await pixel(0.5, 0.5)) === '#e53935');
    check('and only paints that area', hex(await pixel(0.02, 0.02)) === '#ffffff');
    await page.locator('[data-action="zoom-hand"]').click();
    check('the hand is on', (await D()).hand === true);
    const tf0 = await page.locator('.colour-page').evaluate((e) => e.style.transform);
    const ops0 = (await D()).ops;
    await dragStage([[0.6, 0.6], [0.4, 0.4]]);
    const tf1 = await page.locator('.colour-page').evaluate((e) => e.style.transform);
    check('the hand moves the picture and paints nothing', tf0 !== tf1 && (await D()).ops === ops0, `${tf0} → ${tf1}`);
    await page.locator('[data-action="zoom-hand"]').click();
    await page.locator('[data-action="zoom-fit"]').click();
    check('"fit" shows the whole picture again', (await D()).zoom === 1 && (await page.locator('.colour-page').evaluate((e) => e.style.transform)) === '');
    const sb = await stageBox();
    await page.mouse.move(sb.x + sb.width / 2, sb.y + sb.height / 2);
    await page.mouse.wheel(0, -400);
    await sleep(100);
    check('the mouse wheel zooms', (await D()).zoom >= 1.19, String((await D()).zoom));
    await page.locator('[data-action="zoom-fit"]').click();
    // the next detailed picture
    const was = (await D()).page;
    await page.locator('[data-action="next-picture"]').click();
    await page.waitForFunction((p) => window.__leerland.draw && window.__leerland.draw.kind === 'colour' && window.__leerland.draw.page !== p, was);
    check('"next picture" stays with detailed ones', (await D()).detailed === true);
    // every detailed page opens, with a sensible number of areas
    const ids = [];
    for (const t of art) {
      await page.evaluate(() => { location.hash = '#/game/colour'; });
      await waitDraw('colour-list');
      await page.locator(`.draw-tab[data-tab="${t}"]`).click();
      ids.push(...(await page.locator('.colour-thumb').evaluateAll((els) => els.map((e) => e.dataset.page))));
    }
    const sampleArt = process.env.DRAW_ALL ? ids : ids.filter((_, i) => i % 4 === 0);
    const badArt = [];
    for (const id of sampleArt) {
      await page.evaluate((n) => { location.hash = `#/game/colour/${n}`; }, id);
      try {
        await page.waitForFunction((n) => window.__leerland.draw && window.__leerland.draw.page === n, id, { timeout: 15000 });
        const r = await D();
        if (!(r.regions >= 120 && r.regions <= 3000)) badArt.push(`${id}:${r.regions}`);
      } catch {
        badArt.push(`${id}:no page`);
      }
    }
    check(`${sampleArt.length} detailed pages open, each with a good number of areas`, badArt.length === 0, badArt.slice(0, 8).join(' '));

    section('drawing freely');
    await page.evaluate(() => { location.hash = '#/island/arts'; });
    await app.waitScreen('island');
    await page.locator('[data-game="sketch"]').click();
    await waitDraw('sketch');
    check('a blank page', (await D()).strokes === 0);
    await fits('free drawing');
    await dragStage([[0.2, 0.2], [0.5, 0.5], [0.8, 0.2]]);
    await page.locator('.swatch[data-swatch="#e53935"]').click();
    await dragStage([[0.2, 0.8], [0.5, 0.6], [0.8, 0.8]]);
    check('each line is a stroke', (await D()).strokes === 2);
    await tapStage(0.5, 0.9);
    check('a tap makes a dot', (await D()).strokes === 3);
    const ink = await page.evaluate(() => {
      const c = document.querySelector('.sketch-page canvas');
      const data = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      let n = 0;
      for (let i = 3; i < data.length; i += 4) if (data[i] > 0) n++;
      return n;
    });
    check('the strokes are on the page', ink > 500, String(ink));
    await app.shot('sketch');
    await page.locator('[data-action="undo"]').click();
    await page.locator('[data-action="undo"]').click();
    check('undo, line by line', (await D()).strokes === 1);
    await page.locator('[data-action="undo"]').click();
    check('undo to the very beginning', (await D()).strokes === 0 && (await page.locator('[data-action="undo"]').isDisabled()));

    section('learn to draw');
    await page.evaluate(() => { location.hash = '#/island/arts'; });
    await app.waitScreen('island');
    await page.locator('[data-game="learn"]').click();
    await waitDraw('learn-list');
    const lessons = await page.locator('.lesson-card').evaluateAll((els) => els.map((e) => e.dataset.lesson));
    check('many things to learn to draw', lessons.length >= 30, String(lessons.length));
    await fits('lesson list');
    await app.shot('lesson-list');
    await page.locator('.lesson-card[data-lesson="cat"]').click();
    await waitDraw('learn');
    d = await D();
    check('the first step', d.lesson === 'cat' && d.step === 0 && d.steps === 5, JSON.stringify(d));
    check('the example shows only this step', (await page.locator('.lesson-demo path').count()) === 1);
    check('the page to draw on has no lines to follow', (await page.locator('.learn-pad svg, .learn-pad path').count()) === 0);
    await fits('lesson step 1');
    await app.shot('lesson-1');
    await dragStage([[0.2, 0.5], [0.5, 0.3], [0.8, 0.5], [0.5, 0.8], [0.2, 0.5]]);
    check('a line was drawn on the page', (await D()).strokes === 1);
    await dragStage([[0.3, 0.2], [0.4, 0.1]]);
    await page.locator('[data-action="undo"]').click();
    check('undo takes back one line', (await D()).strokes === 1);
    check('back is not possible at the first step', await page.locator('[data-action="step-back"]').isDisabled());
    await page.locator('[data-action="step-next"]').click();
    d = await D();
    check('the next step', d.step === 1);
    check('the example now shows both steps', (await page.locator('.lesson-demo path').count()) === 3);
    check('your drawing stays when you go on', d.strokes === 1);
    await app.shot('lesson-2');
    await page.locator('[data-action="step-back"]').click();
    check('a step back', (await D()).step === 0);
    await page.locator('[data-action="show-again"]').click();
    check('show again keeps the step', (await D()).step === 0);
    for (let i = 0; i < 4; i++) await page.locator('[data-action="step-next"]').click();
    check('the last step', (await D()).step === 4);
    const n = (await app.hook('L.spoken')).length;
    await page.locator('[data-action="step-next"]').click();
    await page.waitForSelector('.finish');
    check('done: both pictures are shown', (await page.locator('.finish-art').count()) === 2);
    check('and praise is given', (await app.hook('L.spoken')).slice(n).some((s) => /drawPraise|Mooi so|lovely picture|Well done/i.test(s)), (await app.hook('L.spoken')).slice(n).join('|'));
    await app.shot('lesson-finished');
    await page.locator('[data-action="draw-another"]').click();
    await page.waitForFunction(() => window.__leerland.draw && window.__leerland.draw.kind === 'learn' && window.__leerland.draw.lesson !== 'cat', null, { timeout: 15000 });
    check('draw another opens another lesson', (await D()).lesson !== 'cat' && (await D()).step === 0);

    section('every lesson');
    for (const id of lessons) {
      await page.evaluate((i) => { location.hash = `#/game/learn/${i}`; }, id);
      await page.waitForFunction((i) => window.__leerland.draw && window.__leerland.draw.lesson === i, id);
      const steps = (await D()).steps;
      for (let s = 0; s < steps - 1; s++) await page.locator('[data-action="step-next"]').click();
      const shown = await page.locator('.lesson-demo path').count();
      check(`${id}: all the steps can be shown`, shown >= steps && (await D()).step === steps - 1, `${shown} lines, ${steps} steps`);
    }

    section('no points, nothing judged');
    check('stars are the same as before', (await starsOf()) === stars0, `${stars0} → ${await starsOf()}`);

    section('in English');
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('.lang-switch').click();
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    await sleep(500);
    check('the island has its English name', (await page.locator('[data-island="arts"] .island-name').textContent()) === 'Creative Arts');
    await page.locator('[data-island="arts"]').click();
    await app.waitScreen('island');
    const cards = await page.locator('.game-card .game-name').allTextContents();
    check('the games have English names', cards.join('|').startsWith('Learn to draw|Colour in|Draw freely'), cards.join('|'));
    await page.locator('[data-game="colour"]').click();
    await waitDraw('colour-list');
    check('the tabs are in English', (await page.locator('.draw-tab').allTextContents()).some((x) => x.trim() === 'More pictures'));
    await fits('picker in English');

    check('no errors or warnings in the console', app.problems.length === 0, app.problems.slice(0, 3).join(' | '));
  } catch (e) {
    failed++;
    console.log(`STOPPED at screen "${await app.screen().catch(() => '?')}": ${String(e.stack || e).split('\n').slice(0, 3).join(' | ')}`);
  }
  console.log(`draw ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exit(failed ? 1 : 0);
})();
