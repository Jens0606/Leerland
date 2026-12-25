// Checks the report card in the parents' area, the CAPS scale, the print/copy actions and the offline tasks
// (the child's card on an island, the parent's rubric) in a real browser:
//   node tests/browser/marks.cjs [width height]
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
  const shots = process.env.SHOTS ? `build/shots/marks-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);

  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && !b.disabled && (q.width < 40 || q.height < 40);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const boxes = [...document.querySelectorAll('#app *, .overlay *')].map((e) => ({ e, q: e.getBoundingClientRect() })).filter((x) => x.q.width > 0);
      const out = boxes.reduce((most, x) => Math.max(most, Math.round(x.q.right - window.innerWidth), Math.round(-x.q.left)), 0);
      const widest = boxes.sort((a, b) => b.q.right - a.q.right)[0]?.e;
      window.__widest = widest ? `${widest.tagName}.${widest.className}` : '';
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      return { wide, small, out, pics, widest: window.__widest };
    });
    check(`${where}: fits the width of the screen`, r.wide <= 0 && r.out <= 1, `${Math.max(r.wide, r.out)}px too wide (${r.widest})`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 5).join(', '));
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.slice(0, 4).join(', '));
  }

  /** Writes finished rounds (and the levels of the map) straight into the device's storage. */
  async function seed(name, rounds, levels) {
    await page.evaluate(async ({ name, rounds, levels }) => {
      const db = await new Promise((res, rej) => {
        const r = indexedDB.open('leerland');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
      const ask = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      const tx = db.transaction(['profiles', 'rounds', 'kv'], 'readwrite');
      const p = (await ask(tx.objectStore('profiles').getAll())).find((x) => x.name === name);
      for (const r of rounds) tx.objectStore('rounds').add({ profileId: p.id, item: '6-8', age: '6-8', challenge: 'normal', lang: 'af', tier: 3, total: 10, stars: 2, duration: 120000, ...r });
      if (levels) tx.objectStore('kv').put(levels, `levels:${p.id}`);
      await new Promise((res) => { tx.oncomplete = res; });
      db.close();
    }, { name, rounds, levels });
  }
  async function openParents(pin = '1234') {
    await page.locator('.parents-btn').first().click();
    await Promise.race([app.waitScreen('parents'), page.waitForSelector('.pin-dialog .pad:not(.off)', { timeout: 20000 })]);
    if ((await app.screen()) !== 'parents') {
      await app.pin(pin);
      await app.waitScreen('parents');
    }
  }
  const openReport = async (name) => {
    await page.locator('.child-row', { hasText: name }).locator('[data-action="progress"]').click();
    await app.waitScreen('progress');
    await page.locator('[data-action="report"]').click();
    await app.waitScreen('report');
    await page.waitForSelector('.rc-card');
  };

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });

    section('the report card of a child who has played');
    const now = Date.now();
    const day = 86400000;
    // the middle of last term, whatever the date is today
    const starts = [[0, 14], [3, 8], [6, 21], [9, 13]];
    const here = new Date(now);
    let idx = 3;
    for (let i = 3; i >= 0; i--) if (now >= new Date(here.getFullYear(), starts[i][0], starts[i][1]).getTime()) { idx = i; break; }
    const lastStart = idx === 0 ? new Date(here.getFullYear() - 1, 9, 13).getTime() : new Date(here.getFullYear(), starts[idx - 1][0], starts[idx - 1][1]).getTime();
    const lastTerm = lastStart + 20 * day;
    await seed('Toets', [
      { game: 'plus', firstTry: 9, at: now - 2 * day },
      { game: 'plus', firstTry: 9, at: now - 3 * day },
      { game: 'clock', firstTry: 3, at: now - 2 * day },
      { game: 'clock', firstTry: 4, at: now - 4 * day },
      { game: 'spell', firstTry: 8, at: now - day },
      { game: 'spell', firstTry: 7, at: now - 3 * day },
      { game: 'deep-body', level: 3, firstTry: 8, challenge: 'gentle', at: now - day },
      { game: 'deep-body', level: 4, firstTry: 7, challenge: 'gentle', at: now - 2 * day },
      { game: 'plus', firstTry: 2, at: lastTerm },
      { game: 'plus', firstTry: 3, at: lastTerm + day },
    ], { 'deep-body:6-8': { setting: 'normal', reached: { gentle: 30, normal: 6 } } });
    await openReport('Toets');
    check('the report card has a title and the child’s name', (await page.locator('.rc-card h2').textContent()).includes('Toets'));
    check('there are three periods', (await page.locator('.rc-periods [data-period]').count()) === 3);
    check('"this term" is open', (await page.locator('.rc-periods .seg.on').getAttribute('data-period')) === 'term');
    check('one row for each of the 14 subjects', (await page.locator('.rc-subject').count()) === 14, String(await page.locator('.rc-subject').count()));
    const row = (s) => page.locator(`.rc-subject[data-subject="${s}"]`);
    check('maths has a mark and a code', Number(await row('maths').getAttribute('data-percent')) > 0 && Number(await row('maths').getAttribute('data-code')) >= 1);
    const mp = Number(await row('maths').getAttribute('data-percent'));
    const mc = Number(await row('maths').getAttribute('data-code'));
    const expected = mp >= 80 ? 7 : mp >= 70 ? 6 : mp >= 60 ? 5 : mp >= 50 ? 4 : mp >= 40 ? 3 : mp >= 30 ? 2 : 1;
    check('the code follows the CAPS scale', mc === expected, `${mp}% code ${mc}`);
    check('the mark and the bar are shown', (await row('maths').locator('.rc-mark').textContent()).includes('%') && (await row('maths').locator('.rc-bar i').getAttribute('style')).includes(`${mp}%`));
    check('English is marked', Number(await row('english').getAttribute('data-percent')) >= 70);
    check('Life Sciences gets the unit rounds', Number(await row('biology').getAttribute('data-rounds')) === 2);
    check('a subject not played shows no mark', (await row('bible').getAttribute('data-percent')) === '' && (await row('bible').locator('.rc-mark').textContent()) === '–');
    check('the overall line is there', (await page.locator('.rc-overall').count()) === 1);
    await layout('the report card');
    await app.shot('report');

    section('a subject opens to its topics, tips and the progress through the course');
    await row('maths').locator('summary').click();
    check('topics are listed', (await row('maths').locator('.rc-topic').count()) === 2);
    check('the strongest and weakest topic are named', (await row('maths').locator('.rc-strong').count()) === 1 && (await row('maths').locator('.rc-weak').count()) === 1);
    check('a plain-language tip is given', (await row('maths').locator('.rc-tip').textContent()).length > 20);
    check('the levels in the three tiers are shown', /van 100/.test(await row('maths').locator('.rc-levels').textContent()));
    await row('biology').locator('summary').click();
    check('Life Sciences shows levels passed', /29 van 100 \/ 5 van 100 \/ 0 van 300/.test(await row('biology').locator('.rc-levels').textContent()), await row('biology').locator('.rc-levels').textContent());
    check('the unit of the round is a topic', (await row('biology').locator('.rc-topic[data-topic^="unit:"]').count()) >= 1);
    await layout('an open subject');
    await app.shot('report-open');

    section('the periods');
    await page.locator('[data-period="last"]').click();
    check('last term has only last term’s round', (await page.locator('.rc-card').getAttribute('data-period')) === 'last' && Number(await row('maths').getAttribute('data-rounds')) === 2 && Number(await row('english').getAttribute('data-rounds')) === 0);
    check('and a low mark there', Number(await row('maths').getAttribute('data-percent')) <= 30 && Number(await row('maths').getAttribute('data-code')) <= 2);
    await page.locator('[data-period="all"]').click();
    check('all time has every round', Number(await row('maths').getAttribute('data-rounds')) === 6, await row('maths').getAttribute('data-rounds'));
    await page.locator('[data-period="term"]').click();

    section('the curriculum coverage');
    check('the coverage card is there', (await page.locator('.rc-coverage').count()) === 1);
    check('it says clearly when no unit has CAPS references yet, or lists them', (await page.locator('.rc-coverage .empty').count()) + (await page.locator('.rc-cover-subject').count()) >= 1);
    await layout('coverage');

    section('copy and print');
    await page.locator('[data-action="copy-report"]').click();
    await sleep(300);
    const text = await page.locator('.rc-text').inputValue();
    check('the text has the child, the subjects, codes and the scale', text.includes('Toets') && text.includes('WISKUNDE') && /kode \d/.test(text) && text.includes('Uitmuntend'), text.slice(0, 120));
    check('the text says it was copied or shows the box', (await page.locator('.copy-note').textContent()).length > 0 || (await page.locator('.rc-text:not([hidden])').count()) === 1);
    check('there is a print button', (await page.locator('[data-action="print-report"]').count()) === 1);
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.body.classList.add('printing-report'));
    const hidden = await page.evaluate(() => ({ top: getComputedStyle(document.querySelector('.topbar')).display, actions: getComputedStyle(document.querySelector('.rc-actions')).display, card: getComputedStyle(document.querySelector('.rc-card')).display }));
    check('the print layout hides the bar and buttons and keeps the card', hidden.top === 'none' && hidden.actions === 'none' && hidden.card !== 'none', JSON.stringify(hidden));
    await page.evaluate(() => document.body.classList.remove('printing-report'));
    await page.emulateMedia({ media: 'screen' });

    section('the child sees an offline task on the island of its subject');
    await page.locator('.topbar .back').click();
    await app.waitScreen('progress');
    await page.locator('.topbar .back').click();
    await app.waitScreen('parents');
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    await app.play('Toets', '2-3', 'normal');
    const island = (await page.locator('[data-island="maths"]').count()) ? 'maths' : 'numbers';
    await page.locator(`[data-island="${island}"]`).click();
    await app.waitScreen('island');
    await page.waitForSelector('.offline-card');
    const card = page.locator('.offline-card');
    const taskId = await card.getAttribute('data-task');
    check('the Offline task card shows a maths task', /^maths-[a-z]*\d+$/.test(taskId), taskId);
    check('it says "show it to your parent"', /Wys dit vir jou ouer/.test(await card.textContent()));
    check('it starts open', (await card.getAttribute('data-state')) === 'open');
    await layout('the island with the card');
    await app.shot('island-card');
    const spokenBefore = (await app.hook('L.spoken')).length;
    await card.locator('.speaker').click();
    await sleep(600);
    check('the instruction is read aloud by the voice', (await app.hook('L.spoken')).length > spokenBefore);
    await card.locator('[data-action="offline-done"]').click();
    await page.waitForFunction(() => document.querySelector('.offline-card').dataset.state === 'waiting');
    check('after "I am done" it waits for the parent', /nagaan/.test(await card.textContent()));
    check('and is not done yet', (await card.getAttribute('data-task')) === taskId);

    section('the parent marks the task against the rubric');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await page.locator('.topbar .back').click();
    await app.waitScreen('start').catch(() => undefined);
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.waitScreen('profiles');
    await openParents();
    await openReport('Toets');
    const waiting = page.locator('.rc-tasks .task-list.waiting .task-row');
    check('the task waits in the parent’s list', (await waiting.count()) === 1 && (await waiting.getAttribute('data-task')) === taskId);
    const mathsBefore = Number(await row('maths').getAttribute('data-percent'));
    await waiting.locator('[data-action="mark-task"]').click();
    check('the rubric has three to five criteria with three choices each', (await page.locator('.rubric-row').count()) >= 3 && (await page.locator('.rubric-row').count()) <= 5 && (await page.locator('.rubric-row').first().locator('.rubric-score').count()) === 3);
    await layout('the rubric');
    await app.shot('rubric');
    await page.locator('.rubric-save').click();
    check('saving with unticked criteria is refused', /Kies/.test(await page.locator('.rubric-note').textContent()));
    const n = await page.locator('.rubric-row').count();
    for (let i = 0; i < n; i++) await page.locator('.rubric-row').nth(i).locator('.rubric-score.s2').click();
    check('the mark shows before saving', /100%/.test(await page.locator('.rubric-preview').textContent()));
    await page.locator('.rubric-save').click();
    await page.waitForFunction(() => document.querySelector('.rc-tasks .task-list.waiting').dataset.count === '0');
    check('it leaves the waiting list', (await page.locator('.rc-tasks .task-list.waiting .task-row').count()) === 0);
    await row('maths').locator('summary').click();
    check('the subject now says it includes a task marked by a parent', /gemerk/.test(await row('maths').locator('.rc-parent-note').textContent()));
    check('the task is a topic with its own label', (await row('maths').locator('.rc-topic[data-topic^="task:"] .by-parent').count()) === 1);
    const mathsAfter = Number(await row('maths').getAttribute('data-percent'));
    check('the mark of the subject moved up with the full-mark task', mathsAfter > mathsBefore, `${mathsBefore} → ${mathsAfter}`);
    await app.shot('report-with-task');

    section('the task is done for the child');
    await page.locator('.topbar .back').click();
    await app.waitScreen('progress');
    await page.locator('.topbar .back').click();
    await app.waitScreen('parents');
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    await app.play('Toets', '2-3', 'normal');
    await page.locator(`[data-island="${island}"]`).click();
    await app.waitScreen('island');
    await page.waitForSelector('.offline-card');
    check('the card now shows the next task, open', (await page.locator('.offline-card').getAttribute('data-task')) !== taskId && (await page.locator('.offline-card').getAttribute('data-state')) === 'open');

    section('the parents’ area lists all open and marked tasks, with a filter by child and subject');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await page.locator('.topbar .back').click();
    await app.waitScreen('start').catch(() => undefined);
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.waitScreen('profiles');
    await openParents();
    await page.locator('[data-action="all-tasks"]').click();
    await app.waitScreen('tasks');
    const group = (g) => page.locator(`.task-group[data-group="${g}"]`);
    check('one task is marked', Number(await group('marked').getAttribute('data-count')) === 1);
    check('every subject has an open task for the child', Number(await group('open').getAttribute('data-count')) >= 10, await group('open').getAttribute('data-count'));
    check('there is a filter by child and by subject', (await page.locator('[data-filter="child"] [data-action="task-filter"]').count()) >= 2 && (await page.locator('[data-filter="subject"] [data-action="task-filter"]').count()) >= 10);
    await layout('the list of tasks');
    await app.shot('tasks-list');
    await page.locator('[data-filter="subject"] [data-value="science"]').click();
    const subjectsShown = await page.locator('.task-group[data-group="open"] .task-row').evaluateAll((els) => [...new Set(els.map((e) => e.dataset.subject))]);
    check('filtering by subject shows only that subject', subjectsShown.length === 1 && subjectsShown[0] === 'science', subjectsShown.join(','));
    check('and the marked maths task is gone from the list', Number(await group('marked').getAttribute('data-count')) === 0);
    await page.locator('[data-filter="subject"] [data-value=""]').click();
    await page.locator('[data-filter="child"] [data-action="task-filter"]').nth(1).click();
    check('filtering by child keeps the tasks of that child', (await page.locator('.task-row').evaluateAll((els) => [...new Set(els.map((e) => e.dataset.child))])).length <= 1);
    await page.locator('[data-filter="child"] [data-action="task-filter"]').first().click();
    await page.locator('.task-group[data-group="marked"] [data-action="mark-task"]').first().click();
    check('a marked task can be marked again from the list', (await page.locator('.rubric-row').count()) >= 3);

    section('nothing is missing, nothing went wrong');
    check('no voice clip is missing', (await app.hook('L.missing')).length === 0, (await app.hook('L.missing')).slice(0, 5).join(' | '));
    check('no errors in the browser', app.problems.length === 0, app.problems.slice(0, 4).join(' | '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${String(e.message).split('\n')[0]}`);
    await page.screenshot({ path: `build/shots/marks-stopped-${w}x${h}.png` }).catch(() => undefined);
  }
  console.log(`marks ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exit(failed ? 1 : 0);
})();
