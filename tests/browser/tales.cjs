// Checks Story Island in a real browser:  node tests/browser/tales.cjs [width height]
// (needs the built site to be served, see lib.cjs)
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
const TRY_AGAIN = /robeer|Amper|Kyk mooi|Try|Almost|Look/;

(async () => {
  const shots = process.env.SHOTS ? `build/shots/tales-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { layout, toProfiles, sleep } = require('./kit.cjs')(app, check);
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  const spokenSince = async (n) => (await app.hook('L.spoken')).slice(n);
  const spokenHas = (n, test) => page.waitForFunction(([from, src]) => window.__leerland.spoken.slice(from).some((x) => new RegExp(src).test(x)), [n, test.source], { timeout: 8000 }).then(() => true).catch(() => false);
  const nextQuestion = (i) => page.waitForFunction((n) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== n), i, { timeout: 25000 });
  const toHash = (hash) => page.evaluate((x) => { location.hash = x; }, hash);
  const tale = () => app.hook('L.tale');
  const waitTale = (id, pageNo = 0) => page.waitForFunction(([i, n]) => window.__leerland.tale && window.__leerland.tale.id === i && window.__leerland.tale.page === n, [id, pageNo], { timeout: 20000 });
  const waitQuiz = (game) => page.waitForFunction((g) => window.__leerland.q && window.__leerland.q.game === g && !window.__leerland.q.finished, game, { timeout: 20000 });
  const items = () => page.locator('.tale-card').evaluateAll((els) => els.map((e) => e.dataset.item));

  /** The picker of a game: all its cards, each with a picture, nothing sticking out sideways. */
  async function pickerLooksRight(where, count) {
    const r = await page.evaluate(() => ({
      cards: document.querySelectorAll('.tale-card').length,
      covers: [...document.querySelectorAll('.tale-card img.tale-cover')].every((i) => i.complete && i.naturalWidth > 0),
      titles: [...document.querySelectorAll('.tale-title')].every((t) => t.textContent.trim().length > 3 && t.scrollWidth <= t.clientWidth + 1),
      wide: document.documentElement.scrollWidth - innerWidth,
      small: [...document.querySelectorAll('.tale-card')].filter((c) => c.getBoundingClientRect().width < 110 || c.getBoundingClientRect().height < 100).length,
      nextUp: [...document.querySelectorAll('.tale-card.next-up')].map((c) => c.dataset.item),
      first: document.querySelector('.tale-card') ? document.querySelector('.tale-card').dataset.item : null,
    }));
    check(`${where}: at least ${count} stories to choose from`, r.cards >= count, `${r.cards}`);
    check(`${where}: every story has its picture and its title`, r.covers && r.titles);
    check(`${where}: the list fits the width of the screen, the cards are big enough`, r.wide <= 0 && r.small === 0, `wide ${r.wide}, small ${r.small}`);
    return r;
  }

  /** A page of a story that is read out: everything on the screen, the words not under the buttons. */
  async function pageFits(where) {
    await sleep(120);
    const r = await page.evaluate(() => {
      const box = (s) => document.querySelector(s).getBoundingClientRect();
      const text = box('.tale-text'), pics = box('.tale-pics'), controls = box('.tale-controls'), bar = box('.topbar');
      const imgs = [...document.querySelectorAll('img.tale-pic')];
      const buttons = [...document.querySelectorAll('.tale-controls .btn')].filter((b) => !b.hidden).map((b) => b.getBoundingClientRect());
      return {
        tall: document.documentElement.scrollHeight - innerHeight,
        wide: document.documentElement.scrollWidth - innerWidth,
        textIn: text.top >= bar.bottom - 1 && text.bottom <= controls.top + 1 && text.left >= 0 && text.right <= innerWidth,
        picsIn: pics.top >= bar.bottom - 1 && pics.bottom <= controls.top + 1 && pics.left >= 0 && pics.right <= innerWidth,
        apart: pics.bottom <= text.top + 1 || pics.right <= text.left + 1,
        controlsIn: controls.bottom <= innerHeight + 1,
        pics: imgs.length,
        loaded: imgs.every((i) => i.complete && i.naturalWidth > 0),
        picSize: Math.min(...imgs.map((i) => i.getBoundingClientRect().width)),
        buttons: Math.min(...buttons.map((b) => Math.min(b.width, b.height))),
        font: parseFloat(getComputedStyle(document.querySelector('.tale-text')).fontSize),
      };
    });
    check(`${where}: fits the screen`, r.tall <= 0 && r.wide <= 0 && r.controlsIn, `tall ${r.tall} wide ${r.wide}`);
    check(`${where}: the pictures and the words are whole and apart`, r.textIn && r.picsIn && r.apart, JSON.stringify(r));
    check(`${where}: one to three pictures, all there, big enough to see`, r.pics >= 1 && r.pics <= 3 && r.loaded && r.picSize >= 56, `${r.pics} pictures, ${Math.round(r.picSize)}px`);
    check(`${where}: big buttons, words big enough to read along`, r.buttons >= 48 && r.font >= 17, `buttons ${Math.round(r.buttons)}px, words ${r.font}px`);
  }

  /** Answers every question of the round that is showing, checking that each fits; returns the last state. */
  async function answerAll(where, { checkEach = true } = {}) {
    for (let guard = 0; guard < 12; guard++) {
      const q = await app.hook('L.q');
      if (!q || q.finished) return q;
      if (checkEach) {
        await sleep(200);
        await layout(`${where}, question ${q.index + 1}`);
        const r = await page.evaluate(() => ({
          clipped: [...document.querySelectorAll('[data-option]')].filter((b) => b.scrollWidth > b.clientWidth + 2 || b.scrollHeight > b.clientHeight + 2).length,
          ask: document.querySelector('.tale-ask').textContent.length,
        }));
        check(`${where}, question ${q.index + 1}: no answer is cut off`, r.clipped === 0 && r.ask > 5, `${r.clipped} cut off`);
      }
      await page.locator(`[data-option="${q.correct}"]`).click();
      await nextQuestion(q.index);
    }
    return app.hook('L.q');
  }

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await toProfiles();

    section('the map: the Reading and Writing island is there, and everything still fits');
    await app.play('Toets', '1', 'normal');
    {
      const r = await page.evaluate(() => {
        const boxes = [...document.querySelectorAll('.sea .island')].map((e) => ({ id: e.dataset.island, r: e.getBoundingClientRect(), sign: e.querySelector('.island-sign').getBoundingClientRect() }));
        const overlap = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
        const covered = [];
        for (const a of boxes) for (const b of boxes) if (a !== b && overlap(a.sign, b.sign)) covered.push(`${a.id}/${b.id}`);
        const rows = new Set(boxes.map((b) => Math.round(b.r.top / 40)));
        return {
          ids: boxes.map((b) => b.id),
          out: boxes.filter((b) => b.r.left < -1 || b.r.right > innerWidth + 1).map((b) => b.id),
          small: boxes.filter((b) => b.r.width < 100).map((b) => `${b.id} ${Math.round(b.r.width)}`),
          covered,
          rows: rows.size,
          wide: document.documentElement.scrollWidth - innerWidth,
          tall: document.documentElement.scrollHeight - innerHeight,
          tiles: document.querySelector('.sea').dataset.tiles,
        };
      });
      check('the islands with games for the little ones, the farm and the sticker book are on the map', ['reading', 'afrikaans', 'english', 'zulu', 'maths', 'science', 'biology', 'technology', 'geography', 'history', 'social', 'lifeskills', 'arts', 'thinking', 'bible', 'together', 'farm', 'zoo', 'stickers'].every((i) => r.ids.includes(i)) && r.tiles === '19', r.ids.join(' ') + ' ' + r.tiles);
      check('each is whole inside the width of the screen (the map scrolls up and down)', r.out.length === 0 && r.wide <= 0, `${r.out.join(' ')} wide ${r.wide}`);
      check('none is too small to tap', r.small.length === 0, r.small.join(', '));
      check('no name covers another', r.covered.length === 0, r.covered.join(' '));
      await app.shot('map');
      const n = await spokenCount();
      await page.locator('[data-island="reading"]').click();
      await app.waitScreen('island');
      check('the island says its name', await spokenHas(n, /Lees en skryf/));
      await page.locator('[data-game="hear"]').click();
      await app.waitScreen('game');
      check('the stories to listen to are one of its games', (await page.evaluate(() => location.hash)) === '#/game/hear');
    }

    section('choosing a story that is read to me');
    let heardIds;
    {
      const r = await pickerLooksRight('the youngest', 8);
      heardIds = await items();
      check('the first story waves: it has not been heard yet', r.nextUp.length === 1 && r.nextUp[0] === r.first, r.nextUp.join(' '));
      const n = await spokenCount();
      await page.locator('.topbar .speaker').click();
      check('the title of the list is read out', await spokenHas(n, /Kies 'n storie/));
      await app.shot('picker-heard');
      await page.locator('.topbar .btn').first().click();
      await app.waitScreen('island');
      check('back from the list leads to the island', true);
      await page.locator('[data-game="hear"]').click();
      await app.waitScreen('game');
    }

    section('a story is read out, page by page');
    {
      const id = heardIds[0];
      let n = await spokenCount();
      await page.locator(`.tale-card[data-item="${id}"]`).click();
      await waitTale(id, 0);
      const t0 = await tale();
      check('the story opens at its first page', t0.kind === 'heard' && t0.pages === 5 && (await page.locator('.tale-heard').count()) === 1, JSON.stringify(t0));
      const title = await page.locator('.topbar h1').textContent();
      const first = await page.locator('.tale-text').textContent();
      await page.waitForFunction((k) => window.__leerland.spoken.slice(k).length >= 2, n, { timeout: 8000 }).catch(() => null);
      const said = await spokenSince(n);
      check('the title is read, and then the first page', said[0] === `af:${title}` && said[1] === `af:${first}`, said.slice(0, 3).join(' | '));
      check('there is no way back before the first page, and one on', (await page.locator('.tale-prev').isDisabled()) && (await page.locator('.tale-next').isVisible()) && !(await page.locator('.tale-questions').isVisible()));
      check('five dots show where the story is', (await page.locator('.tale-dots .dot').count()) === 5 && (await page.locator('.tale-dots .dot.now').count()) === 1);
      await pageFits('page 1');
      await app.shot('heard-page-1');
      // the page is read to its end: the way on lights up
      await page.waitForFunction(() => window.__leerland.tale && window.__leerland.tale.heard, null, { timeout: 40000 }).catch(() => null);
      check('when the page has been read, the arrow lights up', (await tale()).heard === true && (await page.locator('.tale-next.ready').count()) === 1);
      // read again
      n = await spokenCount();
      await page.locator('.tale-again').click();
      check('the speaker reads the page again', await spokenHas(n, new RegExp(`^af:${first.slice(0, 12).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)));
      check('...and the arrow waits again', (await page.locator('.tale-next.ready').count()) === 0);
      const texts = [first];
      for (let p = 1; p < 5; p++) {
        n = await spokenCount();
        await page.locator('.tale-next').click();
        await waitTale(id, p);
        const text = await page.locator('.tale-text').textContent();
        texts.push(text);
        check(`page ${p + 1} is read out`, await spokenHas(n, new RegExp(`^af:${text.slice(0, 12).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)), text);
        await pageFits(`page ${p + 1}`);
      }
      check('every page says something else', new Set(texts).size === 5);
      check('on the last page the way leads to the questions', !(await page.locator('.tale-next').isVisible()) && (await page.locator('.tale-questions').isVisible()));
      check('the story ends with "the end"', await spokenHas(n, /^af:Die einde\.$/) || (await page.waitForFunction((k) => window.__leerland.spoken.slice(k).includes('af:Die einde.'), n, { timeout: 30000 }).then(() => true).catch(() => false)));
      await app.shot('heard-last-page');
      await page.locator('.tale-prev').click();
      await waitTale(id, 3);
      check('the arrow back turns a page back', (await page.locator('.tale-text').textContent()) === texts[3]);
      await page.locator('.tale-next').click();
      await waitTale(id, 4);

      section('the questions about the story');
      n = await spokenCount();
      await page.locator('.tale-questions').click();
      await waitQuiz('hear');
      const q = await app.hook('L.q');
      check('four questions, never against the clock', q.total === 4 && q.kind === 'choice' && q.timed === false && !(await page.locator('.clock').isVisible()), JSON.stringify(q));
      check('the address is that of the questions of this story', (await page.evaluate(() => location.hash)) === `#/game/hear/${id}/q`);
      const ask = await page.locator('.tale-ask').textContent();
      await page.waitForFunction((k) => window.__leerland.spoken.slice(k).length >= 2, n, { timeout: 8000 }).catch(() => null);
      const said2 = await spokenSince(n);
      check('"Now for the questions", and the first question is asked', said2[0] === 'af:Nou kom die vrae.' && said2[1] === `af:${ask}`, said2.slice(0, 3).join(' | '));
      const opts = await page.locator('[data-option]').evaluateAll((els) => els.map((e) => ({ pic: !!e.querySelector('img') && e.querySelector('img').naturalWidth > 0, text: e.textContent.trim() })));
      check('three answers, each a picture with its word', opts.length === 3 && opts.every((o) => o.pic && o.text.length > 1), JSON.stringify(opts));
      await sleep(300);
      await layout('the first question');
      await app.shot('heard-question');

      // look at the story again
      await page.locator('.tale-look').click();
      await page.waitForSelector('.dialog.tale-peek');
      const peek = await page.evaluate(() => {
        const d = document.querySelector('.dialog.tale-peek').getBoundingClientRect();
        return { paras: document.querySelectorAll('.tale-peek .tale-para').length, pics: document.querySelectorAll('.tale-peek .tale-para-pics img').length, inside: d.top >= 0 && d.bottom <= innerHeight + 1 && d.left >= 0 && d.right <= innerWidth + 1 };
      });
      check('"look at the story again" shows its five pages with their pictures', peek.paras === 5 && peek.pics >= 5 && peek.inside, JSON.stringify(peek));
      n = await spokenCount();
      await page.locator('.tale-peek .tale-para-say').nth(2).click();
      check('a page in the little window can be read out again', await spokenHas(n, new RegExp(`^af:${texts[2].slice(0, 12).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)));
      await app.shot('heard-peek');
      await page.locator('.tale-peek-close').click();
      check('the little window closes', (await page.locator('.dialog.tale-peek').count()) === 0);

      // one wrong answer first
      n = await spokenCount();
      const wrong = (q.correct + 1) % 3;
      await page.locator(`[data-option="${wrong}"]`).click();
      check('a wrong answer: its word is said, and "try again"', (await spokenHas(n, new RegExp(`^af:${opts[wrong].text}$`))) && (await spokenHas(n, TRY_AGAIN)), (await spokenSince(n)).join(' | '));
      n = await spokenCount();
      await page.locator(`[data-option="${q.correct}"]`).click();
      check('the right answer: its word is said', await spokenHas(n, new RegExp(`^af:${opts[q.correct].text}$`)));
      await nextQuestion(0);
      const done = await answerAll('the first story');
      const stars = Number(await page.locator('.results').getAttribute('data-stars'));
      check('the round ends with stars', done.finished && stars >= 2, `${stars} stars`);
      check('the panel at the end offers the next story', (await page.locator('.results [data-action="next"]').count()) === 1 && (await page.locator('.results [data-action="again"]').count()) === 1);
      check('the farm gets its water', (await page.locator('.results .water-won').count()) === 1);
      await sleep(300);
      await layout('the results');
      await app.shot('heard-results');

      // on to the next story
      await page.locator('.results [data-action="next"]').click();
      await waitTale(heardIds[1], 0);
      check('"next" opens the story after this one', (await tale()).id === heardIds[1]);
      await page.locator('.topbar .btn').first().click();
      await page.waitForSelector('.tale-card');
      const after = await page.evaluate(() => ({ stars: [...document.querySelectorAll('.tale-card')].map((c) => Number(c.dataset.stars)), nextUp: [...document.querySelectorAll('.tale-card.next-up')].map((c) => c.dataset.item) }));
      check('the list shows the stars of the story, and the next one waves', after.stars[0] === stars && after.stars[1] === 0 && after.nextUp[0] === heardIds[1], JSON.stringify(after));
    }

    section('two wrong answers: the answer is shown, and the question comes back');
    {
      const id = heardIds[1];
      await toHash(`#/game/hear/${id}/q`);
      await waitQuiz('hear');
      const q = await app.hook('L.q');
      const asked = await page.locator('.tale-ask').textContent();
      const others = [0, 1, 2].filter((i) => i !== q.correct);
      await page.locator(`[data-option="${others[0]}"]`).click();
      await sleep(250);
      const n = await spokenCount();
      await page.locator(`[data-option="${others[1]}"]`).click();
      await page.waitForSelector(`[data-option="${q.correct}"].shown`, { timeout: 5000 }).catch(() => null);
      check('after two wrong answers the right one is shown', (await page.locator(`[data-option="${q.correct}"].shown`).count()) === 1);
      const word = await page.locator(`[data-option="${q.correct}"]`).textContent();
      check('...and said', await spokenHas(n, new RegExp(`^af:${word.trim()}$`)));
      await nextQuestion(0);
      check('the round has grown by one question', (await app.hook('L.q')).total === 5);
      for (let i = 1; i < 4; i++) {
        const now = await app.hook('L.q');
        await page.locator(`[data-option="${now.correct}"]`).click();
        await nextQuestion(i);
      }
      const back = await app.hook('L.q');
      check('the question that went wrong is asked once more at the end', back.index === 4 && (await page.locator('.tale-ask').textContent()) === asked, await page.locator('.tale-ask').textContent());
      await page.locator(`[data-option="${back.correct}"]`).click();
      await nextQuestion(4);
      const stars = Number(await page.locator('.results').getAttribute('data-stars'));
      check('the round still ends with stars', (await app.hook('L.q')).finished && stars >= 1, `${stars}`);
      await page.locator('.results [data-action="again"]').click();
      await waitTale(id, 0);
      check('"again" starts the same story from its first page', (await tale()).id === id);
    }

    section('every page of every read-to-me story fits the screen');
    for (const id of heardIds) {
      await toHash(`#/game/hear/${id}`);
      await waitTale(id, 0);
      for (let p = 0; p < 5; p++) {
        if (p > 0) {
          await page.locator('.tale-next').click();
          await waitTale(id, p);
        }
        await pageFits(`${id}, page ${p + 1}`);
      }
      await page.locator('.tale-questions').click();
      await waitQuiz('hear');
      const done = await answerAll(id);
      check(`${id}: a round without mistakes earns three stars`, done.finished && Number(await page.locator('.results').getAttribute('data-stars')) === 3);
    }

    section('the middle age: stories to listen to and stories to read');
    await toProfiles();
    await app.play('Toets', '2-3', 'normal');
    let youngIds;
    {
      await page.locator('[data-island="reading"]').click();
      await app.waitScreen('island');
      const games = await page.locator('[data-game]').evaluateAll((els) => els.map((e) => e.dataset.game));
      check('the island offers both story games, and the games about the world', games.includes('hear') && games.includes('read'), games.join(' '));
      check('the games about the world are on the Biology and Geography islands', await (async () => { const got = []; for (const [isl, g] of [['biology', 'body'], ['geography', 'geo']]) { await page.locator('.topbar .btn').first().click(); await app.waitScreen('map'); await page.locator(`[data-island="${isl}"]`).click(); await app.waitScreen('island'); got.push(await page.locator(`[data-game="${g}"]`).count()); } await page.locator('.topbar .btn').first().click(); await app.waitScreen('map'); await page.locator('[data-island="reading"]').click(); await app.waitScreen('island'); return got.every((n) => n > 0); })());
      await page.waitForFunction(() => [...document.querySelectorAll('.game-card img')].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 8000 }).catch(() => null);
      check('the game cards have their pictures', await page.locator('.game-card img').evaluateAll((els) => els.every((i) => i.complete && i.naturalWidth > 0)));
      await app.shot('island');
      const n = await spokenCount();
      await page.locator('[data-game="read"]').click();
      await app.waitScreen('game');
      check('the game says its name', await spokenHas(n, /Lees 'n storie/));
      await pickerLooksRight('stories to read, middle age', 6);
      youngIds = await items();
      await app.shot('picker-read');
      check('the stories to read are not those that are read out', youngIds.every((i) => !heardIds.includes(i)));
    }

    section('a story to read alone');
    {
      const id = youngIds[0];
      let n = await spokenCount();
      await page.locator(`.tale-card[data-item="${id}"]`).click();
      await waitTale(id, 0);
      check('the story is one sheet with three paragraphs', (await page.locator('.tale-read .tale-sheet .tale-para').count()) === 3 && (await tale()).kind === 'read');
      check('the voice says what to do, and does not read the story by itself', (await spokenHas(n, /^af:Lees die storie\. Tik dan op die groen knoppie\.$/)) && (await spokenSince(n)).length === 1, (await spokenSince(n)).join(' | '));
      const r = await page.evaluate(() => {
        const scroll = document.querySelector('.tale-scroll');
        const sheet = document.querySelector('.tale-sheet').getBoundingClientRect();
        return {
          wide: document.documentElement.scrollWidth - innerWidth,
          tall: document.documentElement.scrollHeight - innerHeight,
          inside: sheet.left >= 0 && sheet.right <= innerWidth + 1,
          scrolls: scroll.scrollHeight > scroll.clientHeight + 2,
          font: parseFloat(getComputedStyle(document.querySelector('.tale-para p')).fontSize),
          barTop: Math.round(document.querySelector('.topbar').getBoundingClientRect().top),
          clipped: [...document.querySelectorAll('.tale-para p, .tale-head h2')].filter((e) => e.scrollWidth > e.clientWidth + 2).length,
          speakers: Math.min(...[...document.querySelectorAll('.tale-para-say')].map((b) => b.getBoundingClientRect().width)),
        };
      });
      check('the sheet fits the width; only the sheet scrolls, the bar stays', r.wide <= 0 && r.tall <= 0 && r.inside && r.barTop === 0 && r.clipped === 0, JSON.stringify(r));
      check('the words are big enough for a beginner, the speakers big enough to tap', r.font >= 17.5 && r.speakers >= 40, `${r.font}px, ${Math.round(r.speakers)}px`);
      await app.shot('read-sheet');
      const para = await page.locator('.tale-para p').nth(1).textContent();
      n = await spokenCount();
      await page.locator('.tale-para-say').nth(1).click();
      check('a paragraph is read out when its speaker is tapped', await spokenHas(n, new RegExp(`^af:${para.slice(0, 12).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)));
      n = await spokenCount();
      await page.locator('.tale-head .speaker').click();
      check('...and so is the title', await spokenHas(n, new RegExp(`^af:${(await page.locator('.tale-head h2').textContent()).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`)));
      // the green button is at the end of the sheet
      await page.locator('.tale-questions').scrollIntoViewIfNeeded();
      const end = await page.evaluate(() => { const b = document.querySelector('.tale-questions').getBoundingClientRect(); return b.top >= 0 && b.bottom <= innerHeight + 1 && b.height >= 48; });
      check('the green button at the end can be reached', end);
      await app.shot('read-sheet-end');
      n = await spokenCount();
      await page.locator('.tale-questions').click();
      await waitQuiz('read');
      const q = await app.hook('L.q');
      check('four written questions', q.total === 4 && q.kind === 'choice' && q.timed === false, JSON.stringify(q));
      const opts = await page.locator('[data-option]').evaluateAll((els) => els.map((e) => ({ pic: !!e.querySelector('img'), text: e.textContent.trim() })));
      check('three written answers, one under the other', opts.length === 3 && opts.every((o) => !o.pic && o.text.length > 1) && (await page.locator('.q-answers.tale-answers.written').count()) === 1, JSON.stringify(opts));
      const rows = await page.locator('[data-option]').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
      check('...in a column', new Set(rows).size === 3, rows.join(' '));
      await sleep(300);
      await layout('a written question');
      await app.shot('read-question');
      await page.locator('.tale-look').click();
      await page.waitForSelector('.dialog.tale-peek');
      check('"look at the story again" shows the three paragraphs', (await page.locator('.tale-peek .tale-para').count()) === 3);
      await page.locator('.tale-peek-close').click();
      n = await spokenCount();
      await page.locator(`[data-option="${q.correct}"]`).click();
      await nextQuestion(0);
      const said = await spokenSince(n);
      check('a written answer is not read out: reading is the game', said.every((s) => s !== `af:${opts[q.correct].text}`), said.join(' | '));
      const done = await answerAll(id);
      check('a round without mistakes earns three stars', done.finished && Number(await page.locator('.results').getAttribute('data-stars')) === 3);
      await layout('the results of a story read alone');
    }

    section('every story to read, middle age: the questions fit');
    for (const id of youngIds.slice(1)) {
      await toHash(`#/game/read/${id}`);
      await waitTale(id, 0);
      const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.querySelectorAll('.tale-para').length === 3);
      check(`${id}: the sheet fits the width`, fits);
      await page.locator('.tale-questions').scrollIntoViewIfNeeded();
      await page.locator('.tale-questions').click();
      await waitQuiz('read');
      const done = await answerAll(id);
      check(`${id}: three stars`, done.finished && Number(await page.locator('.results').getAttribute('data-stars')) === 3);
    }

    section('the oldest, at the challenge level: longer texts, more questions, no clock');
    await toProfiles();
    await app.play('Toets', '4-5', 'hard');
    {
      await page.locator('[data-island="reading"]').click();
      await app.waitScreen('island');
      await page.locator('[data-game="read"]').click();
      await app.waitScreen('game');
      check('the texts to read are one of its games', (await page.evaluate(() => location.hash)) === '#/game/read');
      await pickerLooksRight('stories to read, oldest', 8);
      const oldIds = await items();
      check('they are other texts than those of the middle age', oldIds.every((i) => !youngIds.includes(i) && !heardIds.includes(i)));
      await app.shot('picker-read-old');
      for (const [k, id] of oldIds.entries()) {
        await toHash(`#/game/read/${id}`);
        await waitTale(id, 0);
        const r = await page.evaluate(() => ({ paras: document.querySelectorAll('.tale-para').length, wide: document.documentElement.scrollWidth - innerWidth, words: document.querySelector('.tale-sheet').textContent.split(/\s+/).length }));
        check(`${id}: four paragraphs, a longer text, fits the width`, r.paras === 4 && r.wide <= 0 && r.words > 140, JSON.stringify(r));
        if (k === 0) await app.shot('read-old-sheet');
        await page.locator('.tale-questions').scrollIntoViewIfNeeded();
        await page.locator('.tale-questions').click();
        await waitQuiz('read');
        const q = await app.hook('L.q');
        check(`${id}: five questions with four answers, and no clock even at the challenge level`, q.total === 5 && q.timed === false && (await page.locator('[data-option]').count()) === 4 && !(await page.locator('.clock').isVisible()) && !(await page.locator('.q-score').isVisible()), JSON.stringify(q));
        if (k === 0) await app.shot('read-old-question');
        const done = await answerAll(id);
        check(`${id}: three stars`, done.finished && Number(await page.locator('.results').getAttribute('data-stars')) === 3);
      }
    }

    section('a story that is not for this child');
    {
      await toHash(`#/game/read/${youngIds[0]}`);
      await page.waitForSelector('.tale-card');
      check('a story of another age leads to the list', (await page.evaluate(() => location.hash)) === '#/game/read');
      await toHash('#/game/read/no-such-story/q');
      await page.waitForSelector('.tale-card');
      check('a story that does not exist leads to the list', (await page.evaluate(() => location.hash)) === '#/game/read');
      await toHash('#/game/hear');
      await app.waitScreen('map');
      check('a game that is not offered at this age leads to the map', true);
    }

    section('with the app in English');
    await toProfiles();
    await app.play('Toets', '2-3', 'normal');
    await page.locator('.lang-switch').click();
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    await sleep(500); // (the map is drawn again in English: wait for that before going on)
    {
      const id = heardIds[2];
      await page.evaluate(() => { window.__leerland.spoken.length = 0; }); // (the log is capped: start it empty)
      let n = 0;
      await toHash(`#/game/hear/${id}`);
      await waitTale(id, 0);
      const text = await page.locator('.tale-text').textContent();
      await page.waitForFunction((k) => window.__leerland.spoken.slice(k).length >= 2, n, { timeout: 8000 }).catch(() => null);
      const said = await spokenSince(n);
      check('the story is told in English, by the English voice', said.length >= 2 && said.every((s) => s.startsWith('en:')) && said[1] === `en:${text}`, said.join(' | '));
      await pageFits('an English page');
      for (let p = 1; p < 5; p++) {
        await page.locator('.tale-next').click();
        await waitTale(id, p);
        await pageFits(`an English page ${p + 1}`);
      }
      await page.evaluate(() => { window.__leerland.spoken.length = 0; });
      n = 0;
      await page.locator('.tale-questions').click();
      await waitQuiz('hear');
      check('the questions are asked in English', await spokenHas(n, /^en:Now for the questions\.$/));
      await answerAll('an English round');
      await toHash(`#/game/read/${youngIds[1]}`);
      await waitTale(youngIds[1], 0);
      check('the story to read is in English too', (await page.locator('.tale-questions').textContent()).includes('To the questions'));
      await page.locator('.tale-questions').scrollIntoViewIfNeeded();
      await page.locator('.tale-questions').click();
      await waitQuiz('read');
      await answerAll('an English story to read');
    }
    await toHash('#/map');
    await app.waitScreen('map');
    await page.locator('.lang-switch').click();
    await page.waitForFunction(() => document.documentElement.lang === 'af');

    section('the parents see the island in the progress view');
    await page.locator('.parents-btn').first().click();
    await Promise.race([app.waitScreen('parents'), page.waitForSelector('.pin-dialog .pad:not(.off)', { timeout: 20000 })]);
    if ((await app.screen()) !== 'parents') {
      await app.pin('1234');
      await app.waitScreen('parents');
    }
    await page.locator('.child-row', { hasText: 'Toets' }).locator('[data-action="progress"]').click();
    await app.waitScreen('progress');
    {
      const rows = await page.locator('.island-report[data-island="reading"] .game-row').evaluateAll((els) => els.map((e) => `${e.dataset.game}:${e.dataset.rounds}:${e.textContent}`));
      check('both story games are listed under Story Island, with their rounds', rows.length === 2 && rows.some((r) => r.startsWith('hear:') && Number(r.split(':')[1]) >= 9) && rows.some((r) => r.startsWith('read:') && Number(r.split(':')[1]) >= 14), rows.join(' | ').slice(0, 300));
      await app.shot('progress');
    }

    section('nothing was said that has no clip');
    const missing = await app.hook('L.missing');
    check('every clip was there', missing.length === 0, missing.slice(0, 8).join(' | '));
    check('no errors in the browser', app.problems.length === 0, app.problems.slice(0, 4).join(' | '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => "?")}": ${e.message.split("\n")[0]} | ${(e.stack || "").split("\n").filter((l) => l.includes("tales.cjs")).slice(0, 2).join(" ").trim()}`);
    await page.screenshot({ path: `build/shots/tales-stopped-${w}x${h}.png` }).catch(() => null);
  }
  await app.close();
  console.log(`tales ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
