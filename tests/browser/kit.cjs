// What the checks of the islands share: is everything on the screen, and opening a game at a step.
//   const { layout, openAt, toProfiles } = require('./kit.cjs')(app, check);
module.exports = function kit(app, check) {
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);

  /** A question and its answers are on the screen whole, nothing sticks out, nothing to tap is tiny. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => {
        const q = b.getBoundingClientRect();
        // (a thing that has been sorted lies small in its basket and is no longer tapped; an empty place in a program neither)
        return q.width > 0 && !b.disabled && !b.classList.contains('placed') && (q.width < 40 || q.height < 40);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const body = document.querySelector('.q-body');
      // (a picture that is shown enlarged in a little window is bigger than its window: the window counts)
      const boxes = body ? [...body.querySelectorAll('*')].filter((e) => !e.parentElement.closest('.zoomed')).map((e) => e.getBoundingClientRect()).filter((q) => q.width > 0) : [];
      const tall = Math.max(0, ...boxes.map((q) => Math.round(q.bottom - window.innerHeight)));
      const out = Math.max(0, ...boxes.map((q) => Math.round(Math.max(q.right - window.innerWidth, -q.left))));
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      // the picture of the question and the answers do not lie on top of each other
      const stage = document.querySelector('.q-stage'), answers = document.querySelector('.q-answers');
      const a = stage && stage.firstElementChild ? stage.firstElementChild.getBoundingClientRect() : null;
      const b = answers && answers.firstElementChild ? answers.getBoundingClientRect() : null;
      const over = a && b && b.height > 0 ? Math.round(Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)) > 4 && Math.round(Math.min(a.right, b.right) - Math.max(a.left, b.left)) > 4 : false;
      const underBar = a ? Math.round(document.querySelector('.topbar').getBoundingClientRect().bottom - a.top) : 0;
      return { wide, small, tall, out, pics, over, underBar };
    });
    check(`${where}: fits the height of the screen`, r.tall <= 0, `${r.tall}px too tall`);
    check(`${where}: fits the width of the screen`, r.wide <= 0 && r.out <= 0, `${Math.max(r.wide, r.out)}px too wide`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 5).join(', '));
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.slice(0, 4).join(', '));
    check(`${where}: the question and the answers do not cover each other`, !r.over && r.underBar <= 2, `${r.underBar}px under the bar`);
  }

  /** Opens a game at a given step of difficulty. */
  async function openAt(game, tier) {
    if ((await page.evaluate(() => location.hash)) === `#/game/${game}`) {
      await page.evaluate(() => { location.hash = '#/map'; });
      await app.waitScreen('map');
    }
    await page.evaluate(([t, g]) => {
      window.__leerland.tier = t;
      window.__leerland.q = null;
      location.hash = `#/game/${g}`;
    }, [tier, game]);
    await page.waitForFunction((g) => window.__leerland.q && window.__leerland.q.game === g && !window.__leerland.q.finished, game);
    await page.evaluate(() => { window.__leerland.tier = 0; });
    await sleep(350);
    return app.hook('L.q');
  }

  const toProfiles = async () => {
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.waitScreen('profiles');
  };
  const toIsland = async (island) => {
    await page.evaluate((i) => { location.hash = `#/island/${i}`; }, island);
    await page.waitForFunction((i) => location.hash === `#/island/${i}` && document.getElementById('app').dataset.screen === 'island', island);
    await sleep(200);
  };
  const gamesShown = () => page.locator('[data-game]').evaluateAll((els) => els.map((e) => e.dataset.game));
  return { layout, openAt, toProfiles, toIsland, gamesShown, sleep };
};
