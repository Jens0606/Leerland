// Helpers for driving Leerland in a real browser (Playwright). Used by the
// scripts in this folder; they need the built site to be served:
//   npm run build && npx vite preview --port 4173
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const URL = process.env.LEERLAND_URL || 'http://localhost:4173/Leerland/';
/** The area of the farm's dock that each tool lives in. */
const FARM_AREA = { shop: 'build', pen: 'build', move: 'build', workers: 'work', jobs: 'work', daily: 'work', orders: 'work', store: 'things', kitchen: 'things', mine: 'things', album: 'album' };

async function open({ width, height, shots, touch = false, args = [] }) {
  const browser = await chromium.launch({ args });
  // Movement that never ends (the islands bob on the sea) is switched off, so the test can tap things that would otherwise never stand still.
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: Number(process.env.DSF || 1), hasTouch: touch, reducedMotion: 'reduce' });
  // The zoo decorates itself on a holiday (more guests, one more note at the start): on such a day its suites see a date some days
  // earlier or later, so that they check the same ordinary day all year round (the holidays themselves are tried through the test mode).
  if (/^zoo/.test(require('path').basename(process.argv[1] || ''))) await context.addInitScript(() => {
    const Real = Date; const now = new Real(); const m = now.getMonth() + 1; const d = now.getDate();
    const holiday = (m === 12 && d >= 24) || (m === 1 && d <= 2) || (m === 9 && d === 24) || (m === 3 || m === 4);
    if (!holiday) return;
    const shift = (m === 12 ? -12 : m === 3 || m === 4 ? 70 : 12) * 86400000;
    window.Date = class extends Real {
      constructor(...a) { if (a.length) super(...a); else super(Real.now() + shift); }
      static now() { return Real.now() + shift; }
    };
  });
  const page = await context.newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  page.on('console', (m) => {
    if ((m.type() === 'error' || m.type() === 'warning') && !/GL Driver Message/.test(m.text())) problems.push(`${m.type()}: ${m.text()}`);
  });
  if (shots) fs.mkdirSync(shots, { recursive: true });
  let n = 0;
  const app = {
    browser, context, page, problems,
    async start({ maps = false, areas = false } = {}) {
      await page.goto(URL);
      await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
      // the lessons of the tutor have their own test
      await page.evaluate(() => { localStorage.setItem('leerland-lessons', 'off'); localStorage.setItem('leerland-unlock-all', 'yes'); localStorage.setItem('leerland-grow', '0'); }, undefined);
      // the map of levels has its own test; the others look at one game at a time
      await page.evaluate((m) => { if (m) localStorage.removeItem('leerland-maps'); else localStorage.setItem('leerland-maps', 'off'); }, maps);
      // the areas of a big island (the chips that show a few games at a time) have their own test (areas.cjs); the others see every tile
      await page.evaluate((a) => { if (a) localStorage.removeItem('leerland-areas'); else localStorage.setItem('leerland-areas', 'off'); }, areas);
    },
    /** Taps a game tile on an island; with areas on, the area of the tile is opened first. */
    async tile(game) {
      const card = page.locator(`[data-game="${game}"]`);
      const area = await card.evaluate((c) => (c.hidden ? c.dataset.area : '')).catch(() => '');
      if (area) await page.locator(`[data-action="area"][data-area="${area}"]`).click();
      await card.click();
    },
    /** Opens a tab of the parents' area (children, sound, backup, about); nothing happens when there are no tabs. */
    async parentsTab(name) {
      const b = page.locator(`.parents-tabs [data-tab="${name}"]`);
      if (await b.count()) await b.click();
    },
    async shot(name) {
      if (!shots) return;
      n++;
      await page.screenshot({ path: path.join(shots, `${String(n).padStart(2, '0')}-${name}.png`) });
    },
    screen: () => page.evaluate(() => document.getElementById('app').dataset.screen),
    async waitScreen(name) {
      await page.waitForFunction((s) => document.getElementById('app').dataset.screen === s, name);
    },
    hook: (expr) => page.evaluate(`(() => { const L = window.__leerland; return ${expr}; })()`),
    async pin(digits) {
      for (const d of digits) await page.locator('.pad .key', { hasText: new RegExp(`^${d}$`) }).last().click();
    },
    /** The very first start: language, PIN (twice), and one child per name given. */
    async firstRun({ lang = 'af', pin = '1234', children = [['Toets', 'lion']] } = {}) {
      await app.waitScreen('welcome');
      await page.locator(`[data-lang="${lang}"]`).click();
      await app.shot('welcome');
      await page.locator('.welcome .btn.primary').click();
      await app.shot('pin-choose');
      await app.pin(pin);
      await page.waitForTimeout(300);
      await app.pin(pin);
      await app.waitScreen('parents');
      for (const [name, animal, grade] of children) await app.addChild(name, animal, grade);
    },
    async addChild(name, animal, grade = '2-3') {
      await page.locator('.add-child').click();
      await page.locator('.name-input').fill(name);
      await page.locator(`.edit-dialog [data-grade="${grade}"]`).click();
      await page.locator(`[data-animal="${animal}"]`).click();
      await app.shot(`edit-${name}`);
      await page.locator('.edit-dialog .btn.primary').click();
      await page.waitForFunction((n) => [...document.querySelectorAll('.child-name')].some((e) => e.textContent === n), name);
    },
    /** From "who is playing": choose a child and a level, and land on the map. */
    async play(name, age, challenge) {
      await app.waitScreen('profiles');
      await page.locator('.profile-card', { hasText: name }).click();
      await app.waitScreen('start');
      await page.locator(`[data-age="${age}"]`).click();
      await page.locator(`[data-challenge="${challenge}"]`).click();
      await app.shot(`start-${age}-${challenge}`);
      await page.locator('.btn.play').click();
      await app.waitScreen('map');
    },
    async openGame(island, game) {
      await page.locator(`[data-island="${island}"]`).click();
      await app.waitScreen('island');
      await app.tile(game);
      await app.waitScreen('game');
    },
    /** Answers the question on the screen; `right` false gives a wrong answer. */
    async answer(right = true) {
      const q = await app.hook('L.q');
      if (q.kind === 'custom' && q.game === 'money') {
        await app.pay(Number(String(q.correct).split(':')[1]), right);
      } else if (q.kind === 'custom' && q.game === 'puzzles') {
        await app.pair(String(q.correct).split(':')[1].split(',').map(Number), right);
      } else if (q.kind === 'custom' && /^(sort|pairs|gone|maze|robot|hear|sentence|gap):/.test(String(q.correct))) {
        await app.think(String(q.correct), right);
      } else if (q.kind === 'custom' && q.game === 'seek') {
        await app.seekTap(right);
      } else if (q.kind === 'custom' && q.game === 'freehand') {
        await app.writeFree(right);
      } else if (q.kind === 'custom') {
        // letter tiles: the whole word, or one tile that does not come next
        if (right) await app.buildWord();
        else await app.wrongTile();
      } else if (q.kind === 'choice') {
        const count = await page.locator('[data-option]').count();
        const i = right ? q.correct : (q.correct + 1) % count;
        await page.locator(`[data-option="${i}"]`).click();
      } else {
        const value = right ? q.correct : q.correct + 1;
        for (const d of String(value)) await page.locator('.q-answers .pad .key', { hasText: new RegExp(`^${d}$`) }).click();
        await page.locator('.q-answers .pad .key.ok').click();
      }
      return q;
    },
    /** Touches the thing that was asked for in the picture (or, for a wrong answer, another thing), where nothing lies over it. */
    async seekTap(right = true) {
      const at = await page.evaluate((wantRight) => {
        const scene = document.querySelector('svg.seek-scene');
        const items = [...scene.querySelectorAll('[data-id]')];
        const pool = wantRight ? items.filter((g) => g.dataset.target === '1') : items.filter((g) => g.dataset.target !== '1');
        for (const g of pool.reverse()) {
          const r = g.getBoundingClientRect();
          for (let i = 1; i <= 7; i++) for (let j = 1; j <= 7; j++) {
            const x = r.left + (r.width * i) / 8, y = r.top + (r.height * j) / 8;
            const hit = document.elementFromPoint(x, y);
            if (hit && hit.closest('[data-id]') === g) return { x, y };
          }
        }
        return null;
      }, right);
      if (!at) throw new Error('nothing to touch in the picture');
      await page.mouse.click(at.x, at.y);
    },
    /** Writes the word of "write it yourself" on the board with the mouse (or, for a wrong answer, another word) and presses Done. */
    async writeFree(right = true) {
      const info = await app.hook('({ word: L.freehand.word, w: L.freehand.width, h: L.freehand.height })');
      const text = right ? info.word : info.word.split('').map((c) => (c === 'x' ? 'o' : 'x')).join('');
      const strokes = await page.evaluate((s) => window.__leerland.freehand.sample(s), text);
      const box = await page.locator('svg.free-board').boundingBox();
      const k = Math.min(box.width / info.w, box.height / info.h);
      const ox = box.x + (box.width - info.w * k) / 2;
      const oy = box.y + (box.height - info.h * k) / 2;
      for (const s of strokes) {
        await page.mouse.move(ox + s[0].x * k, oy + s[0].y * k);
        await page.mouse.down();
        for (let i = 1; i < s.length; i += 2) await page.mouse.move(ox + s[i].x * k, oy + s[i].y * k);
        await page.mouse.move(ox + s[s.length - 1].x * k, oy + s[s.length - 1].y * k);
        await page.mouse.up();
      }
      await page.locator('[data-action="free-done"]').click();
    },
    /** At the shop: taps coins and notes that make the price (or, for a wrong answer, one coin too many) and then OK. */
    async pay(price, right = true) {
      const tray = await page.locator('.pay-tray .pay-piece').evaluateAll((els) => els.map((e) => Number(e.dataset.money)));
      const taps = [];
      let left = price;
      for (const p of tray.slice().sort((a, b) => b - a)) while (left >= p) { taps.push(p); left -= p; }
      if (left !== 0) throw new Error(`the price ${price} cannot be paid with ${tray}`);
      if (!right) taps.push(Math.min(...tray));
      for (const p of taps) await page.locator(`.pay-tray .pay-piece[data-money="${p}"]`).click();
      await page.locator('.pay-ok').click();
    },
    /** Taps the two number tiles that make the target, or two that do not. */
    async pair([i, j], right = true) {
      const count = await page.locator('.pair-tray .ntile').count();
      const other = [...Array(count).keys()].find((k) => k !== i && k !== j);
      await page.locator(`.pair-tray .ntile[data-i="${i}"]`).click();
      await page.locator(`.pair-tray .ntile[data-i="${right ? j : other}"]`).click();
    },
    /** How many boxes of the word are filled, and which letter comes next. */
    built: () => page.evaluate(() => {
      const word = document.querySelector('.slots').dataset.word;
      const filled = document.querySelectorAll('.slot.filled, .slot.shown').length;
      return { word, filled, next: word[filled] };
    }),
    /** Taps the letter tiles of the word that is asked for, in order. */
    async buildWord() {
      for (;;) {
        const b = await app.built();
        if (b.filled >= b.word.length) break;
        await page.locator(`.tray .ltile[data-letter="${b.next}"]:not(.used)`).first().click();
        await page.waitForFunction((n) => document.querySelectorAll('.slot.filled, .slot.shown').length > n, b.filled);
      }
    },
    /** Taps a tile whose letter does not come next. */
    async wrongTile() {
      const b = await app.built();
      const tile = page.locator(`.tray .ltile:not(.used):not([data-letter="${b.next}"])`).first();
      await tile.click();
    },
    /** Plays a whole round of a question game. `wrongAt` lists question numbers to get wrong once first. */
    /**
     * The thinking games with their own way of answering. `key` is what the app says the answer is:
     * "sort:0,1,1" (the basket of each thing), "pairs:0,1,0,1" (the picture on each card), "gone:2"
     * (the choice that is right), "maze:0.0 1.0 ..." (the squares of the way), "robot:U,U,R" or
     * "robot:F3,TL,F" (the program). A wrong answer is one thing in a wrong basket, a wrong choice,
     * or a program that does not get there; cards and mazes have no wrong answer, only a long way round.
     */
    async think(key, right = true) {
      const [kind, rest] = [key.slice(0, key.indexOf(':')), key.slice(key.indexOf(':') + 1)];
      if (kind === 'sort') {
        const baskets = rest.split(',').map(Number);
        const count = await page.locator('.basket').count();
        if (!right) {
          const i = Number(await page.locator('.sort-item.on').getAttribute('data-i'));
          await page.locator(`.basket[data-basket="${(baskets[i] + 1) % count}"]`).click();
          return;
        }
        for (let i = 0; i < baskets.length; i++) {
          const item = page.locator(`.sort-item[data-i="${i}"]`);
          if (await item.evaluate((e) => e.classList.contains('placed'))) continue;
          await item.click();
          await page.locator(`.basket[data-basket="${baskets[i]}"]`).click();
        }
      } else if (kind === 'pairs') {
        const cards = rest.split(',').map(Number);
        if (!right) {
          // two cards that are not the same: they turn back
          const a = cards.findIndex((c, i) => i >= 0 && c === 0);
          const b = cards.findIndex((c) => c !== 0);
          await page.locator(`.mem-card[data-i="${a}"]`).click();
          await page.locator(`.mem-card[data-i="${b}"]`).click();
          await page.waitForTimeout(1100);
          return;
        }
        for (const id of [...new Set(cards)]) {
          for (const [i, c] of cards.entries()) {
            if (c !== id) continue;
            const card = page.locator(`.mem-card[data-i="${i}"]`);
            if (!(await card.evaluate((e) => e.classList.contains('matched')))) await card.click();
          }
        }
      } else if (kind === 'gone') {
        const eye = page.locator('.mem-eye');
        if (await eye.isVisible()) await eye.click();
        await page.waitForSelector('.mem-options:not([hidden])');
        const count = await page.locator('.mem-options [data-option]').count();
        const i = right ? Number(rest) : (Number(rest) + 1) % count;
        await page.locator(`.mem-options [data-option="${i}"]`).click();
      } else if (kind === 'maze') {
        if (!right) return;
        // (the maze is fitted to the screen a moment after it is drawn: wait until it lies still)
        let box = await page.locator('.maze').boundingBox();
        for (let i = 0; i < 20; i++) {
          await page.waitForTimeout(120);
          const now = await page.locator('.maze').boundingBox();
          const still = now && box && Math.abs(now.x - box.x) < 0.5 && Math.abs(now.y - box.y) < 0.5 && Math.abs(now.width - box.width) < 0.5 && Math.abs(now.height - box.height) < 0.5;
          box = now;
          if (still) break;
        }
        const w = Number(await page.locator('.maze').getAttribute('data-w'));
        const h = Number(await page.locator('.maze').getAttribute('data-h'));
        for (const cell of rest.split(' ').slice(1)) {
          const [x, y] = cell.split('.').map(Number);
          box = (await page.locator('.maze').boundingBox()) || box;
          await page.mouse.click(box.x + ((x + 0.5) * box.width) / w, box.y + ((y + 0.5) * box.height) / h);
        }
      } else if (kind === 'hear') {
        // cards with an ear: one is chosen (it says its word), the green button says "this one"
        const count = await page.locator('.ear-card').count();
        const i = right ? Number(rest) : (Number(rest) + 1) % count;
        await page.locator(`.ear-card[data-i="${i}"]`).click();
        await page.locator('.ear-ok').click();
      } else if (kind === 'sentence') {
        const words = rest.split('|');
        const tile = (want, is) => page.locator('.wtile:not(.used)').evaluateAll((els, [w, same]) => els.findIndex((e) => (e.dataset.word === w) === same), [want, is]);
        if (!right) {
          const placed = await page.locator('.sentence-line .sword').count();
          await page.locator('.wtile:not(.used)').nth(await tile(words[placed], false)).click();
          return;
        }
        for (;;) {
          const placed = await page.locator('.sentence-line .sword').count();
          if (placed >= words.length) break;
          await page.locator('.wtile:not(.used)').nth(await tile(words[placed], true)).click();
          await page.waitForFunction((n) => document.querySelectorAll('.sentence-line .sword').length > n, placed);
        }
      } else if (kind === 'gap') {
        const i = await page.locator('.gap-option').evaluateAll((els, [w, same]) => els.findIndex((e) => !e.disabled && (e.dataset.word === w) === same), [rest, right]);
        await page.locator('.gap-option').nth(i).click();
      } else if (kind === 'robot') {
        // (the robot may still be walking back from an earlier try)
        await page.waitForFunction(() => !document.querySelector('.rb-panel.running') && !document.querySelector('.rb-robot.nope'));
        while (await page.locator('.rb-slot.full').count()) await page.locator('.rb-erase').click();
        const turns = (await page.locator('.rb-op[data-op="F"]').count()) > 0;
        const program = right ? rest.split(',') : [turns ? 'TL' : 'U'];
        for (const [i, cmd] of program.entries()) {
          const m = /^([A-Z]+)(\d*)$/.exec(cmd);
          await page.locator(`.rb-op[data-op="${m[1]}"]`).click();
          for (let k = 1; k < Number(m[2] || 1); k++) await page.locator(`.rb-slot[data-slot="${i}"]`).click();
        }
        await page.locator('.rb-go').click();
      }
    },
    async playRound({ wrongAt = [], shotName } = {}) {
      let guard = 0;
      for (;;) {
        await page.waitForFunction(() => window.__leerland.q && (window.__leerland.q.finished || document.querySelector('[data-option], .q-answers .pad:not(.off), .tray:not(.off) .ltile, .pay-tray:not(.off) .pay-piece, .pair-tray:not(.off):not(.busy) .ntile, .sort-item, .mem-card, .mem-eye, .maze, .rb-op, .ear-card, .wtray:not(.off) .wtile, .gap-option, .free-stage, .seek-scene')));
        const q = await app.hook('L.q');
        if (q.finished) break;
        if (shotName && q.index === 0) await app.shot(shotName);
        if (wrongAt.includes(q.index)) {
          await app.answer(false);
          await page.waitForTimeout(700);
        }
        await app.answer(true);
        await page.waitForFunction((i) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== i), q.index, { timeout: 25000 });
        if (++guard > 40) throw new Error('the round does not end');
      }
      await page.waitForSelector('.results');
      return app.hook('L.q');
    },
    /** Writes the letter on the screen by dragging along its strokes. `wobble` moves off the line by that many pixels. */
    async trace({ wobble = 0, step = 2 } = {}) {
      await page.waitForFunction(() => window.__leerland.trace && window.__leerland.trace.busy === false && !window.__leerland.trace.done, null, { timeout: 20000 });
      const strokes = await app.hook('L.trace.path()');
      for (const s of strokes) {
        await page.mouse.move(s[0].x, s[0].y);
        await page.mouse.down();
        for (let i = 1; i < s.length; i += step) {
          const w = wobble ? Math.sin(i / 3) * wobble : 0;
          await page.mouse.move(s[i].x + w, s[i].y + w);
        }
        await page.mouse.move(s[s.length - 1].x, s[s.length - 1].y);
        await page.mouse.up();
      }
    },
    /**
     * Changes what the tablet has stored for one child (the stars, the farm) and starts the app again,
     * so that a test can look at a farm that would take weeks of playing to reach. `farm` is laid over
     * the stored farm. Afterwards the app stands at "who is playing".
     */
    async seed(name, { stars, farm } = {}) {
      await page.evaluate(async ({ name, stars, farm }) => {
        const db = await new Promise((res, rej) => {
          const r = indexedDB.open('leerland');
          r.onsuccess = () => res(r.result);
          r.onerror = () => rej(r.error);
        });
        const ask = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
        const tx = db.transaction(['profiles', 'kv'], 'readwrite');
        const all = await ask(tx.objectStore('profiles').getAll());
        const p = all.find((x) => x.name === name);
        if (stars !== undefined) {
          p.stars = p.spent + stars;
          p.pts = {};
          p.used = {};
          tx.objectStore('profiles').put(p);
        }
        if (farm) {
          const old = (await ask(tx.objectStore('kv').get(`farm2:${p.id}`))) || {};
          tx.objectStore('kv').put({ ...old, ...farm }, `farm2:${p.id}`);
        }
        await new Promise((res) => { tx.oncomplete = res; });
        db.close();
      }, { name, stars, farm });
      await page.evaluate(() => { location.hash = '#/profiles'; });
      await page.reload();
      await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
      await app.waitScreen('profiles');
    },
    /** Opens the farm from the map and waits until it is drawn. */
    async openFarm() {
      await page.locator('[data-island="farm"]').click();
      await app.waitScreen('farm');
      await page.waitForFunction(() => window.__leerland.farmApi && window.__leerland.farm);
      await page.waitForTimeout(300);
    },
    /** The dock of the farm is in four areas: opens the area that holds a tool (its row comes out above the bar), unless it is open already. */
    async openArea(toolId) {
      const area = FARM_AREA[toolId];
      const tab = page.locator(`.farm-tab[data-tab="${area}"]`);
      if (await tab.evaluate((e) => e.classList.contains('on'))) return;
      await tab.click();
      await page.waitForTimeout(200);
    },
    /** Taps a tool of the farm's dock: its area first, then the tool (an area with one tool, the album, opens at once). */
    async tapTool(toolId) {
      await app.openArea(toolId);
      if (FARM_AREA[toolId] === 'album') return;
      await page.locator(`.farm-tool[data-tool="${toolId}"]`).click();
    },
    farm: () => app.hook('L.farm()'),
    /** Where a tile is on the page (its middle), for a tap. */
    async tileAt(x, y) {
      return page.evaluate(([x, y]) => window.__leerland.farmApi.screenOf(x, y), [x, y]);
    },
    /** Looks at a tile from close by (so that it is on the screen), at a zoom. */
    async look(x, y, zoom = 1) {
      await page.evaluate(([x, y, z]) => window.__leerland.farmApi.look(x, y, z), [x, y, zoom]);
      await page.waitForTimeout(120);
    },
    /** Taps a tile of the farm (a finger: down and up on the picture). */
    async tapTile(x, y, wait = 250) {
      const p = await app.tileAt(x, y);
      await page.touchscreen.tap(p.x, p.y);
      await page.waitForTimeout(wait);
    },
    /** Taps a thing on the farm, by its kind (the first one) or by its number; the picture is moved to show it. */
    async tapItem(which) {
      const f = await app.farm();
      const item = typeof which === 'number' ? f.items.find((i) => i.id === which) : f.items.find((i) => i.kind === which);
      const size = (await page.evaluate((k) => window.__leerland.farmApi.sizeOf(k), item.kind)) || { w: 1, h: 1 };
      await app.look(item.x + (size.w - 1) / 2, item.y + (size.h - 1) / 2, 1.1);
      await app.tapTile(item.x + (size.w - 1) / 2, item.y + (size.h - 1) / 2);
    },
    /** Lets time pass on the farm, quickly (the workers and the animals go on). */
    async wait(seconds) {
      await page.evaluate((s) => window.__leerland.farmApi.step(s), seconds);
    },
    async closePanel() {
      await page.locator('.farm-panel [data-action="close"]').click();
      await page.waitForFunction(() => !document.querySelector('.farm-panel'));
    },
    async close() {
      await browser.close();
    },
  };
  return app;
}

// The grades of a child: Grade 1, Grades 2-3, 4-5 and 6-7 (the ids of `data-age` on the start screen). The tier tables of the games
// are still keyed by the old age bands; a grade band's steps are the lower or upper half of one of them (GRADE_TIERS in src/levels.ts).
const GRADES = ['1', '2-3', '4-5', '6-7'];
const TIER = { '1': ['6-8', 'lower', ['3-5', '6-8']], '2-3': ['6-8', 'upper', ['6-8']], '4-5': ['9-11', 'lower', ['9-11']], '6-7': ['9-11', 'upper', ['9-11']] };
/** The range of steps of a table keyed by the old age bands, for a grade band. */
function rangeOf(bands, grade) {
  const [key, half] = TIER[grade];
  const [min, max] = bands[key];
  const mid = (min + max) / 2;
  return half === 'lower' ? [min, Math.ceil(mid)] : [Math.floor(mid), max];
}
/** True when a game whose tables have these old age bands is offered at the grade band (`minGrade`, e.g. 2 for the reading games, is checked by the caller). */
const offered = (ages, grade) => TIER[grade][2].some((a) => ages.includes(a));

module.exports = { open, URL, GRADES, rangeOf, offered };
