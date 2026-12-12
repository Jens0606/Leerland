// Checks "Play together" (games for two) in a real browser:  node tests/browser/duel.cjs [width height]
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

(async () => {
  const shots = process.env.SHOTS ? `build/shots/duel-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { toProfiles, sleep } = require('./kit.cjs')(app, check);
  const toHash = (hash) => page.evaluate((x) => { location.hash = x; }, hash);
  const duel = () => app.hook('L.duel');
  const waitDuel = (game) => page.waitForFunction((g) => window.__leerland.duel && window.__leerland.duel.game === g, game, { timeout: 20000 });
  const spoken = () => app.hook('L.spoken');
  const cdp = await page.context().newCDPSession(page);

  const centre = async (selector) => {
    const loc = page.locator(selector).last();
    await loc.waitFor({ state: 'visible', timeout: 10000 });
    const b = await loc.boundingBox();
    return { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) };
  };
  const tap = async (selector) => {
    await page.locator(selector).first().scrollIntoViewIfNeeded().catch(() => undefined);
    const c = await centre(selector);
    await page.touchscreen.tap(c.x, c.y);
  };
  /** Two fingers go down at the very same moment, one on each side. */
  const tapBoth = async (a, b) => {
    const [p, q] = [await centre(a), await centre(b)];
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: p.x, y: p.y, id: 1 }, { x: q.x, y: q.y, id: 2 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  const wait = (expr, arg, timeout = 15000) => page.waitForFunction(expr, arg, { timeout });
  const profiles = () => app.hook('L.state.profiles.map(p => ({ id: p.id, name: p.name, stars: (p.pts && p.pts.animal) || 0, age: p.age }))');

  /** Everything is on the screen whole, and nothing to tap is tiny. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - innerWidth;
      const tall = document.documentElement.scrollHeight - innerHeight;
      const small = [...document.querySelectorAll('.duel button')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && !b.disabled && (q.width < 40 || q.height < 40);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const out = [...document.querySelectorAll('.duel *')].filter((e) => {
        const q = e.getBoundingClientRect();
        return q.width > 0 && !e.closest('.duel-end-wrap') && (q.right > innerWidth + 1 || q.left < -1 || q.bottom > innerHeight + 1 || q.top < -1);
      }).map((e) => e.className.baseVal ?? e.className).slice(0, 4);
      const pics = [...document.querySelectorAll('.duel img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      const sides = [...document.querySelectorAll('.duel-side')].map((s) => s.getBoundingClientRect());
      // the sides do not lie on top of each other, and each child has room
      const overlap = sides.length === 2 && Math.min(sides[0].right, sides[1].right) - Math.max(sides[0].left, sides[1].left) > 2 && Math.min(sides[0].bottom, sides[1].bottom) - Math.max(sides[0].top, sides[1].top) > 2;
      const roomy = sides.every((s) => s.width >= 150 && s.height >= 150);
      return { wide, tall, small, out, pics, overlap, roomy, sides: sides.length };
    });
    check(`${where}: fits the height`, r.tall <= 0, `${r.tall}px too tall`);
    check(`${where}: fits the width`, r.wide <= 0, `${r.wide}px too wide`);
    check(`${where}: nothing sticks out of the screen`, r.out.length === 0, r.out.join(' | '));
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 5).join(', '));
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.join(', '));
    check(`${where}: the two sides do not cover each other, and each has room`, !r.overlap && r.roomy, `overlap ${r.overlap}`);
  }

  async function toMatch(game, partner) {
    await toHash(`#/game/${game}`);
    await page.waitForSelector('.duel-pick');
    await tap(`[data-partner="${partner}"]`);
    await waitDuel(game);
    await sleep(500);
  }
  async function backToIsland() {
    await toHash('#/island/together');
    await app.waitScreen('island');
  }
  const endShown = () => page.waitForFunction(() => window.__leerland.duel && window.__leerland.duel.over, null, { timeout: 25000 });

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion'], ['Maatjie', 'zebra']] });
    await toProfiles();

    // The little one first, so that she has her own level.
    await app.play('Maatjie', '1', 'gentle');
    await toProfiles();
    await app.play('Toets', '2-3', 'normal');
    const people = await profiles();
    const me = people.find((p) => p.name === 'Toets');
    const little = people.find((p) => p.name === 'Maatjie');

    section('the map and the island');
    {
      const r = await page.evaluate(() => {
        const boxes = [...document.querySelectorAll('.sea .island')].map((e) => ({ id: e.dataset.island, r: e.getBoundingClientRect(), sign: e.querySelector('.island-sign').getBoundingClientRect() }));
        const overlap = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
        const covered = [];
        for (const a of boxes) for (const b of boxes) if (a !== b && overlap(a.sign, b.sign)) covered.push(`${a.id}/${b.id}`);
        return { ids: boxes.map((b) => b.id), covered, tall: document.documentElement.scrollHeight - innerHeight, wide: document.documentElement.scrollWidth - innerWidth, tiles: document.querySelector('.sea').dataset.tiles };
      });
      check('the map has the islands of the subjects, with the island for two', r.ids.join(',') === 'reading,afrikaans,english,zulu,maths,science,biology,technology,geography,history,social,lifeskills,arts,thinking,bible,together,farm,zoo,stickers', r.ids.join(','));
      check('the map fits and no island covers another one\'s name', r.wide <= 0 && r.covered.length === 0, `${r.wide} ${r.covered.join(' ')}`);
      await app.shot('map');
      await page.locator('[data-island="together"]').click();
      await page.waitForSelector('.screen.together');
      check('the island for two first asks who plays', await page.locator('.together-seat').count() === 2 && await page.locator('.together-play').isDisabled());
      await toHash('#/island/together');
      await app.waitScreen('island');
      const games = await page.locator('[data-game]').evaluateAll((els) => els.map((e) => e.dataset.game));
      check('five games for two', games.join(' ') === 'tug eyes pairs2 four seek2', games.join(' '));
      check('the game cards have their pictures', await page.locator('.game-card img').evaluateAll((els) => els.every((i) => i.complete && i.naturalWidth > 0)));
      await app.shot('island');
    }

    section('who plays along');
    {
      await tap('[data-game="tug"]');
      await app.waitScreen('game');
      await page.waitForSelector('.duel-pick');
      const r = await page.evaluate(() => ({
        partners: [...document.querySelectorAll('[data-partner]')].map((e) => e.dataset.partner),
        names: [...document.querySelectorAll('.duel-partner strong')].map((e) => e.textContent),
        wide: document.documentElement.scrollWidth - innerWidth,
        small: [...document.querySelectorAll('button')].filter((b) => b.getBoundingClientRect().width > 0 && (b.getBoundingClientRect().width < 40 || b.getBoundingClientRect().height < 40)).length,
      }));
      check('the brother or sister, and a friend of every age', r.partners.join(' ') === `${little.id} guest-1 guest-2-3 guest-4-5 guest-6-7`, r.partners.join(' '));
      check('the sister is shown by her name', r.names.join() === 'Maatjie', r.names.join());
      check('the picker fits the width and nothing is tiny', r.wide <= 0 && r.small === 0, `${r.wide}/${r.small}`);
      await app.shot('who');
      check('the question is asked out loud', await page.waitForFunction(() => window.__leerland.spoken.some((x) => /Wie speel saam/.test(x)), null, { timeout: 15000 }).then(() => true).catch(() => false), (await spoken()).slice(-4).join(' | '));
      // the profile that is playing is not offered
      check('you cannot play against yourself', !r.partners.includes(me.id));
    }

    section('tug of war: two at the same moment');
    {
      const before = await spoken();
      await tap(`[data-partner="${little.id}"]`);
      await waitDuel('tug');
      await sleep(600);
      let d = await duel();
      check('the match has two sides, at their own levels', d.players.length === 2 && d.players[0].age === '2-3' && d.players[1].age === '1', JSON.stringify(d.players));
      check('the rule is read out once', (await spoken()).slice(before.length).filter((x) => /trek die tou/i.test(x) || /Elkeen het sy eie kant\. Elke regte/.test(x)).length >= 1);
      const sums = await page.evaluate(() => [...document.querySelectorAll('.duel-side')].map((s) => ({ sum: s.querySelector('.tug-stage').textContent, count: s.querySelectorAll('.tug-count img').length, options: s.querySelectorAll('.tug-option').length })));
      check('the older one has a sum, the younger one things to count', /[+−×]/.test(sums[0].sum) && sums[0].count === 0 && sums[1].count >= 1 && sums[1].sum === '', JSON.stringify(sums));
      check('three answers on each side', sums.every((s) => s.options === 3));
      await layout('tug of war');
      await app.shot('tug');
      // a wrong answer on the left costs a moment; the right side goes on at the same moment
      const wrong = await page.evaluate(() => { const a = window.__leerland.duel.answers[0]; return [...document.querySelectorAll('.s0 .tug-option')].map((b) => b.dataset.value).find((v) => v !== a); });
      await tap(`.s0 .tug-option[data-value="${wrong}"]`);
      await sleep(200);
      check('a wrong answer freezes that side for a moment', await page.evaluate(() => document.querySelector('.s0 .tug-options').classList.contains('frozen')));
      await tapBoth(`.s0 .tug-option[data-value="${wrong}"]`, `.s1 .tug-option[data-value="${d.answers[1]}"]`);
      await sleep(300);
      d = await duel();
      check('the right side pulled while the left was frozen', d.scores[1] === 1 && d.scores[0] === 0, JSON.stringify(d.scores));
      await wait(() => !document.querySelector('.s0 .tug-options').classList.contains('frozen'), null, 4000);
      d = await duel();
      // both right at the very same moment: the rope is one to the right now; if both pulls count it stays there (if one was lost it would move)
      await tapBoth(`.s0 .tug-option[data-value="${d.answers[0]}"]`, `.s1 .tug-option[data-value="${d.answers[1]}"]`);
      await sleep(500);
      d = await duel();
      check('two answers at once both count (one pull each: the rope stays where it was)', d.scores[0] === 0 && d.scores[1] === 1, JSON.stringify(d.scores));
      // the older one pulls until the flag is at the left end
      for (let i = 0; i < 7 && !(await duel()).over; i++) {
        const cur = await duel();
        const before0 = cur.scores[0];
        await tap(`.s0 .tug-option[data-value="${cur.answers[0]}"]`);
        await page.waitForFunction((n) => window.__leerland.duel.over || window.__leerland.duel.scores[0] > n, before0, { timeout: 5000 }).catch(() => undefined);
        await sleep(450);
      }
      await endShown();
      d = await duel();
      check('the first side won', d.over.winner === 0, JSON.stringify(d.over));
      check('two stars for the winner, one for the other', d.over.stars[0] === 2 && d.over.stars[1] === 1, d.over.stars.join());
      await app.shot('tug-end');
      const end = await page.evaluate(() => ({ headline: document.querySelector('.duel-end h2').textContent, results: document.querySelectorAll('.duel-result').length, cups: document.querySelectorAll('.duel-result.won').length, wide: document.documentElement.scrollWidth - innerWidth }));
      check('the end says who won, by name', /Toets wen!/.test(end.headline), end.headline);
      check('one cup', end.results === 2 && end.cups === 1);
      check('the voice announces the winner', (await spoken()).some((x) => /Ons het .n wenner/.test(x)));
      const after = await profiles();
      check('the stars were paid to both children', after.find((p) => p.id === me.id).stars === me.stars + 2 && after.find((p) => p.id === little.id).stars === little.stars + 1, JSON.stringify(after.map((p) => p.stars)));
      me.stars += 2;
      little.stars += 1;
      // "again" starts a new match with the same two
      await tap('[data-action="again"]');
      await sleep(600);
      d = await duel();
      check('"again" is a new match with the same two', !d.over && d.scores[0] === 0 && d.scores[1] === 0 && d.players[1].id === little.id);
      await page.evaluate(() => history.back());
      await page.waitForSelector('.duel-pick', { timeout: 5000 }).catch(() => undefined);
      check('the Back button goes back to who plays along', await page.locator('.duel-pick').count() === 1);
    }

    section('tug of war with a friend: nothing is stored for a friend');
    {
      await toMatch('tug', 'guest-4-5');
      let d = await duel();
      check('the friend is a guest at their own level', d.players[1].id === null && d.players[1].age === '4-5');
      for (let i = 0; i < 5 && !(await duel()).over; i++) {
        const cur = await duel();
        const n = cur.scores[1];
        await tap(`.s1 .tug-option[data-value="${cur.answers[1]}"]`);
        await page.waitForFunction((k) => window.__leerland.duel.over || window.__leerland.duel.scores[1] > k, n, { timeout: 5000 }).catch(() => undefined);
        await sleep(450);
      }
      await endShown();
      d = await duel();
      check('the friend won, and got no stars', d.over.winner === 1 && d.over.stars[1] === 0 && d.over.stars[0] === 1, JSON.stringify(d.over));
      me.stars += 1;
      check('the child who lost still got a star, and the friend left no trace', (await profiles()).find((p) => p.id === me.id).stars === me.stars && (await profiles()).length === 2);
    }

    section('quick eyes');
    {
      await toMatch('eyes', little.id);
      let d = await duel();
      const t = await page.evaluate(() => [...document.querySelectorAll('.eyes-target')].map((e) => ({ show: e.dataset.show, text: e.textContent.trim(), pics: e.querySelectorAll('img').length })));
      check('the older one has a word to find, the younger one a picture', t[0].show === 'word' && t[0].text.length > 1 && t[1].show === 'pic' && t[1].pics === 1, JSON.stringify(t));
      const cells = await page.evaluate(() => [...document.querySelectorAll('.duel-side')].map((s) => s.querySelectorAll('.eyes-cell').length));
      check('each board has its own size for the age', cells[0] === 9 && cells[1] === 3, cells.join());
      await layout('quick eyes');
      await app.shot('eyes');
      // a wrong cell is a short wait
      const wrongCell = await page.evaluate(() => { const a = window.__leerland.duel.answers[1]; return [...document.querySelectorAll('.s1 .eyes-cell')].map((b) => b.dataset.word).find((x) => x !== a); });
      await tap(`.s1 .eyes-cell[data-word="${wrongCell}"]`);
      await sleep(150);
      check('a wrong picture freezes the side for a moment', await page.evaluate(() => document.querySelector('.s1 .eyes-grid').classList.contains('frozen')));
      // the race: both find at the same time, the older one is quicker
      await wait(() => !document.querySelector('.s1 .eyes-grid').classList.contains('frozen'), null, 4000);
      for (let i = 0; i < 7 && !(await duel()).over; i++) {
        const cur = await duel();
        const n = cur.scores[0];
        if (i === 0) await tapBoth(`.s0 .eyes-cell[data-word="${cur.answers[0]}"]`, `.s1 .eyes-cell[data-word="${cur.answers[1]}"]`);
        else await tap(`.s0 .eyes-cell[data-word="${cur.answers[0]}"]`);
        await page.waitForFunction((k) => window.__leerland.duel.over || window.__leerland.duel.scores[0] > k, n, { timeout: 5000 }).catch(() => undefined);
        await sleep(450);
      }
      await endShown();
      d = await duel();
      check('the first to find seven wins', d.over.winner === 0 && d.scores[0] === 7 && d.scores[1] === 1, JSON.stringify([d.over, d.scores]));
      check('the runner is at the flag', await page.evaluate(() => getComputedStyle(document.querySelector('.l0 .lane-runner')).getPropertyValue('--at') === '1'));
      await app.shot('eyes-end');
      me.stars += 2;
      little.stars += 1;
    }

    section('memory for two');
    {
      await toMatch('pairs2', little.id);
      let d = await duel();
      check('the board suits the youngest of the two (twelve cards)', d.answers.length === 12, `${d.answers.length}`);
      await layout('memory for two');
      await app.shot('pairs');
      const cards = d.answers;
      const pairIndex = (id) => cards.map((c, i) => (c === id ? i : -1)).filter((i) => i >= 0);
      const ids = [...new Set(cards)];
      const flip = async (i) => { await tap(`.pairs-card[data-i="${i}"]`); await sleep(120); };
      // the child who is not the youngest gets one try, the youngest two
      const turnOf = async () => (await duel()).turn;
      const first = await turnOf();
      const [a, b] = [ids[0], ids[1]];
      await flip(pairIndex(a)[0]);
      await flip(pairIndex(b)[0]);
      await sleep(1400);
      let second = await turnOf();
      if (first === 0) check('a miss ends the turn of the older one', second === 1, `${first} -> ${second}`);
      else check('the youngest has another try after a miss', second === 1, `${first} -> ${second}`);
      if (first === 1) {
        // the second try, a miss again: now it is the other's turn
        await flip(pairIndex(a)[1]);
        await flip(pairIndex(ids[2])[0]);
        await sleep(1400);
        second = await turnOf();
        check('after the second miss the turn passes', second === 0, `${second}`);
      }
      // a pair: a point and the same child goes on
      const who = await turnOf();
      await flip(pairIndex(ids[3])[0]);
      await flip(pairIndex(ids[3])[1]);
      await sleep(400);
      d = await duel();
      check('a pair is a point and the same child goes on', d.scores[who] === 1 && d.turn === who, JSON.stringify([d.scores, d.turn, who]));
      check('the pair stays turned over in the colour of who found it', await page.evaluate((w) => document.querySelectorAll(`.pairs-card.matched.by${w}`).length === 2, who));
      // the rest: the older one finds everything that is left
      for (const id of ids.filter((x) => x !== ids[3])) {
        const turn = (await duel()).turn;
        if (turn !== 0) {
          // let the youngest miss until it is the older one's turn
          const [x, y] = [pairIndex(id)[0], pairIndex(ids.filter((z) => z !== ids[3] && z !== id)[0])[0]];
          if (x !== undefined && y !== undefined) {
            for (let k = 0; k < 2 && (await duel()).turn !== 0; k++) {
              await flip(x);
              await flip(y);
              await sleep(1400);
            }
          }
        }
        if (await page.evaluate(() => document.querySelectorAll('.pairs-card.matched').length) >= cards.length) break;
        if (await page.evaluate((i) => document.querySelector(`.pairs-card[data-i="${i}"]`).classList.contains('matched'), pairIndex(id)[0])) continue;
        await flip(pairIndex(id)[0]);
        await flip(pairIndex(id)[1]);
        await sleep(300);
      }
      await endShown().catch(() => undefined);
      d = await duel();
      check('the match ends when all pairs are found, and the points add up to six', d.over && d.scores[0] + d.scores[1] === 6, JSON.stringify([d.over, d.scores]));
      await app.shot('pairs-end');
    }

    section('four in a row: three for the youngest');
    {
      await toMatch('four', little.id);
      let d = await duel();
      check('a big board, seven columns', await page.locator('.four-col').count() === 7);
      check('the younger one needs three, the older four (and it says so)', await page.evaluate(() => [...document.querySelectorAll('.duel-need')].map((e) => e.dataset.need).join() === '4,3'));
      check('the rule says the youngest only needs three', await page.waitForFunction(() => window.__leerland.spoken.some((x) => /Die jongste het net drie/.test(x)), null, { timeout: 15000 }).then(() => true).catch(() => false), (await spoken()).slice(-3).join(' | '));
      await layout('four in a row');
      await app.shot('four');
      // the youngest keeps to the first column, the older one to the last: three in a column is a win
      for (let i = 0; i < 12 && !(await duel()).over; i++) {
        const cur = await duel();
        await tap(cur.turn === 1 ? '.four-col[data-col="0"]' : '.four-col[data-col="6"]');
        await sleep(450);
      }
      await endShown();
      d = await duel();
      check('the youngest won with three in a column', d.over.winner === 1, JSON.stringify(d.over));
      check('the winning discs are marked', await page.locator('.four-cell.win').count() === 3);
      await app.shot('four-end');
      me.stars += 1;
      little.stars += 2;
      // a full column cannot be played
      await tap('[data-action="again"]');
      await sleep(600);
      for (let i = 0; i < 7; i++) {
        const cur = await duel();
        // everybody plays the middle column: nobody gets three in a column when they alternate
        await tap('.four-col[data-col="3"]');
        await sleep(300);
        void cur;
      }
      const column = JSON.parse((await duel()).answers[0])[3];
      check('a column holds six discs and no more', column.length === 6, `${column.length}`);
    }

    section('two children of the same age');
    {
      await toHash('#/game/four/guest-2-3');
      await page.waitForFunction(() => window.__leerland.duel && window.__leerland.duel.game === 'four', null, { timeout: 10000 });
      check('same grade: both need four', await page.evaluate(() => [...document.querySelectorAll('.duel-need')].map((e) => e.dataset.need).join() === '4,4'));
      await layout('four in a row, same age');
      await toHash('#/game/four/guest-1');
      await sleep(500);
      // me at Grades 2-3 against Grade 1: 4 and 3 again; Grade 1 against Grade 1 would be a smaller board (see the unit tests)
      check('a friend in Grade 1: the friend needs three', await page.evaluate(() => [...document.querySelectorAll('.duel-need')].map((e) => e.dataset.need).join() === '4,3'));
    }

    section('a profile or a friend that does not exist leads back to the choice');
    {
      await toHash('#/game/tug/nobody');
      await page.waitForSelector('.duel-pick', { timeout: 5000 }).catch(() => undefined);
      check('an unknown partner shows the choice again', await page.locator('.duel-pick').count() === 1);
    }

    section('English');
    {
      await toProfiles();
      await app.play('Toets', '4-5', 'hard');
      await page.locator('[data-lang="en"]').first().click().catch(() => undefined);
      await sleep(500);
      await toMatch('tug', 'guest-2-3');
      const d = await duel();
      check('the older one has bigger sums at the challenge level', d.players[0].age === '4-5');
      await layout('tug of war, Grades 4-5 against 2-3');
      await app.shot('tug-4-5');
    }

    section('choosing who plays, whose turn it is, facing each other, and finding it first');
    {
      await toHash('#/together');
      await page.waitForSelector('.screen.together');
      await tap(`.together-seat[data-seat="0"] [data-profile="${me.id}"]`);
      check('one seat alone is not enough', await page.locator('.together-play').isDisabled());
      await page.locator('.together-seat[data-seat="1"] .together-guest-name').fill('Pieter');
      await tap('.together-seat[data-seat="1"] [data-guest-age="4-5"]');
      check('a profile and a visiting friend can play', !(await page.locator('.together-play').isDisabled()));
      await tap('.together-play');
      await app.waitScreen('island');
      check('the pair is shown on the island', await page.locator('.together-who').count() >= 1);
      await tap('[data-game="four"]');
      await waitDuel('four');
      await sleep(500);
      let d = await duel();
      check('the match starts at once with the chosen pair', d.players.length === 2 && d.players[1].id === null && d.players[1].age === '4-5', JSON.stringify(d.players));
      check('the turn banner shows a name', await page.evaluate(() => /Toets|Pieter/.test(document.querySelector('.duel').dataset.turnName || '')));
      const l0 = await page.evaluate(() => document.querySelector('.duel').dataset.layout);
      await tap('.layout-btn');
      const l1 = await page.evaluate(() => document.querySelector('.duel').dataset.layout);
      check('the rotate button changes the layout', l0 === 'side' && l1 === 'face', `${l0} -> ${l1}`);
      await toHash('#/game/seek2/together');
      await waitDuel('seek2');
      await sleep(800);
      check('the layout is remembered', await page.evaluate(() => document.querySelector('.duel').dataset.layout) === 'face');
      check('each side has its own picture to search', await page.locator('.duel-side .seek-scene').count() === 2);
      // (facing each other needs a tall screen: on a short one the check is made side by side)
      if (await page.evaluate(() => innerHeight < 600)) { await tap('.layout-btn'); await tap('.layout-btn'); await sleep(200); }
      await layout('find it first');
      await app.shot('seek2');
      for (let i = 0; i < 6 && !(await duel()).over; i++) {
        const before = (await duel()).scores[0];
        await page.locator('.s0 [data-target="1"]').first().dispatchEvent('pointerdown');
        await page.waitForFunction((b) => window.__leerland.duel.over || window.__leerland.duel.scores[0] > b, before, { timeout: 5000 });
        await sleep(1300);
      }
      d = await duel();
      check('first to five wins the find-it race', d.over && d.scores[0] === 5, JSON.stringify([d.over, d.scores]));
      await page.evaluate(() => localStorage.removeItem('leerland-duel-layout'));
    }

    section('the parents see these games as played together');
    {
      await toProfiles();
      await page.locator('.parents-btn').first().click();
      await Promise.race([app.waitScreen('parents'), page.waitForSelector('.pin-dialog .pad:not(.off)', { timeout: 20000 })]);
      if ((await app.screen()) !== 'parents') {
        await app.pin('1234');
        await app.waitScreen('parents');
      }
      await page.locator('.child-row', { hasText: 'Maatjie' }).locator('[data-action="progress"]').click();
      await app.waitScreen('progress');
      const r = await page.evaluate(() => ({
        island: !!document.querySelector('.island-report[data-island="together"]'),
        rows: [...document.querySelectorAll('.island-report[data-island="together"] .game-row')].map((e) => `${e.dataset.game}:${e.dataset.mood}`),
        practise: document.querySelector('.glance-line.practice') ? document.querySelector('.glance-line.practice').dataset.practise : '',
        text: [...document.querySelectorAll('.island-report[data-island="together"] .mood')].map((e) => e.textContent),
        wide: document.documentElement.scrollWidth - innerWidth,
      }));
      check('the island for two is in the report', r.island);
      check('the games played are marked as played together, not judged', r.rows.length >= 1 && r.rows.every((x) => x.endsWith(':fun')), r.rows.join(' '));
      check('and none of them needs practice', !/tug|eyes|pairs2|four/.test(r.practise), r.practise);
      check('the words are "played together"', r.text.every((x) => /^(saam gespeel|played together)$/.test(x)), r.text.join());
      check('the report fits the width', r.wide <= 0);
      await app.shot('progress');
    }

    check('no errors in the console', app.problems.length === 0, app.problems.slice(0, 3).join(' | '));
  } catch (e) {
    check('the test ran to the end', false, e.message.split('\n')[0]);
    await app.shot('failure').catch(() => undefined);
  }
  console.log(`duel ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
