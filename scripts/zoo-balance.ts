// A bot plays the zoo for 14 days the way a child might (it lays a row of path along the pens, joined to the gate's path): learning pays ACT dollars at once (20 activities a day,
// about 100 dollars each), and what has been earned is spent on exhibits, animals, facilities and staff.
// Run: npx vite-node scripts/zoo-balance.ts [activities=20] [dollarsEach=100] [days=14]
import { buildPlan, buyAnimal, buyLand, hire, landForSale, place, paint, setPrice } from '../src/zoo/actions';
import { ENTRANCE } from '../src/zoo/layout';
import { PLANS, PLAN, ITEM } from '../src/zoo/catalogue';
import { SPECIES } from '../src/zoo/data';
import { costsPerDay } from '../src/zoo/economy';
import { analyse, fastForward, DAY_SECONDS } from '../src/zoo/sim';
import { newZoo } from '../src/zoo/state';
import { summarise } from '../src/zoo/mood';
import { speciesOf } from '../src/zoo/data';
import { GOAL } from '../src/zoo/goals';
import { checkMissions } from '../src/zoo/missions';

const [acts = '20', each = '100', days = '14'] = process.argv.slice(2);
const zoo = newZoo(12345, 0);
zoo.welcomed = true;
const rows: string[] = [];
const habitatPlans = ['paddock', 'savanna', 'forest', 'wetland', 'desert', 'jungle', 'polar', 'rocks', 'aviary', 'reptile', 'aquarium', 'moat'];
const built: Array<{ plan: string; bx: number; by: number }> = [];
let nextPlan = 0;

const habitatOf = (planId: string) => speciesOf(PLAN.get(planId)!.sample)!.habitat;
const owned = new Set<string>();

function pathRow(): void {
  const xs = Math.max(...zoo.land.map((k) => Number(k.split(',')[0]))) * 12 + 11;
  const tiles: Array<[number, number]> = [];
  for (let x = 0; x <= xs; x++) tiles.push([x, 8]);
  paint(zoo, { type: 'path', kind: 'stone' }, tiles);
}

// (guests only walk on paths: things go in the row next to the path row, so each has a front on the path)
function placeNear(kind: string): boolean {
  const xs = Math.max(...zoo.land.map((k) => Number(k.split(',')[0]))) * 12 + 11;
  for (const y of [9]) for (let x = 0; x <= xs; x++) {
    // (not on the starter path that comes up from the gate: a thing that blocks takes the path away under it, and the guests are cut off)
    const w = ITEM.get(kind)?.w ?? 1;
    if (x <= ENTRANCE.x && x + w > ENTRANCE.x) continue;
    if (place(zoo, kind, x, y).ok) return true;
  }
  return false;
}
const countTag = (tag: string) => zoo.items.filter((i) => ITEM.get(i.kind)?.tag === tag).length;

function stock(plan: string, bx: number, by: number): void {
  const hab = habitatOf(plan);
  const x0 = bx * 12 + 1, y0 = by * 12 + 1;
  const n = zoo.animals.filter((a) => a.x >= x0 && a.x < x0 + 9 && a.y >= y0 && a.y < y0 + 7).length;
  if (n >= 5) return;
  const mine = new Set(zoo.animals.map((a) => a.sp));
  const list = SPECIES.filter((s) => s.habitat === hab && s.stars <= Math.max(zoo.stars, zoo.bestStars) && !s.predator && s.price <= zoo.dollars - 150).sort((a, b) => Number(mine.has(a.id)) - Number(mine.has(b.id)) || b.appeal / b.price - a.appeal / a.price || a.price - b.price);
  const sp = list[0];
  if (!sp) return;
  for (let i = 0; i < 40; i++) {
    const r = buyAnimal(zoo, sp.id, x0 + 2 + (i % 5), y0 + 1 + (Math.floor(i / 5) % 4));
    if (r.ok) { owned.add(sp.id); return; }
    if (!r.ok && (r.why === 'money')) return;
  }
}

function spend(): void {
  const an = analyse(zoo, true);
  const per = Math.max(an.perDay, 10);
  for (let guard = 0; guard < 60; guard++) {
    const an2 = analyse(zoo, true);
    const wants: Array<() => boolean> = [];
    const exCount = built.length;
    if (countTag('toilet') < Math.ceil(per / 22)) wants.push(() => placeNear('toilets'));
    if (countTag('food') + countTag('snack') + countTag('drink') < Math.ceil(per / 14) && zoo.animals.length >= 3) wants.push(() => placeNear(['stall-burger', 'stall-drinks', 'stall-icecream'][(countTag('food') + countTag('snack') + countTag('drink')) % 3]));
    if (countTag('bench') < Math.ceil(per / 20)) wants.push(() => placeNear('bench'));
    if (countTag('bin') < Math.ceil(per / 15)) wants.push(() => placeNear('bin'));
    if (zoo.staff.filter((s) => s.kind === 'keeper').length < Math.ceil(exCount / 2) && zoo.animals.length > 2) wants.push(() => hire(zoo, 'keeper').ok);
    if (zoo.staff.filter((s) => s.kind === 'cleaner').length < Math.floor(per / 30) && zoo.animals.length > 4) wants.push(() => hire(zoo, 'cleaner').ok);
    for (const b of built) wants.push(() => { const before = zoo.animals.length; stock(b.plan, b.bx, b.by); return zoo.animals.length > before; });
    // a new exhibit when all are stocked
    const full = built.every((b) => { const x0 = b.bx * 12 + 1, y0 = b.by * 12 + 1; return zoo.animals.filter((a) => a.x >= x0 && a.x < x0 + 9 && a.y >= y0 && a.y < y0 + 7).length >= 4; });
    if (full || built.length === 0) wants.push(() => {
      const plan = habitatPlans[nextPlan % habitatPlans.length];
      const def = PLAN.get(plan)!;
      if (def.stars > Math.max(zoo.stars, zoo.bestStars)) { nextPlan++; return true; }
      if (built.length >= zoo.land.length) {
        const s = landForSale(zoo).sort((a, b) => a.bx - b.bx || a.by - b.by).find((l) => l.by === 0 && l.bx >= 0);
        if (!s || !buyLand(zoo, s.bx, s.by).ok) return false;
        pathRow();
      }
      const bx = built.length;
      const r = buildPlan(zoo, plan, { x: bx * 12 + 1, y: 1 }, { x: bx * 12 + 9, y: 7 });
      if (!r.ok) { if (process.env.DBG) console.log('plan failed', plan, r.why, bx); return false; }
      built.push({ plan, bx, by: 0 });
      nextPlan++;
      return true;
    });
    let did = false;
    for (const w of wants) { if (w()) { did = true; break; } }
    void an2;
    if (!did) break;
  }
  const an3 = analyse(zoo, true);
  setPrice(zoo, Math.max(1, Math.round(an3.worth * 0.85)));
}

pathRow();
const nAct = Number(acts), dEach = Number(each);
console.log(`bot: ${nAct} activities x $${dEach} a day = $${nAct * dEach} a day, ${days} days`);
console.log('day  earned  cash  stars  kinds animals blocks guests gate$ shops$ costs  mood  next-aim');
for (let d = 1; d <= Number(days); d++) {
  zoo.dollars += nAct * dEach;
  zoo.stats.learned += nAct * dEach;
  checkMissions(zoo, analyse(zoo, true));
  spend();
  const cashBefore = zoo.dollars;
  const g0 = zoo.stats.guestsTotal;
  const gm0 = zoo.stats.guestMoney;
  const day0 = zoo.day;
  let safety = 0;
  while (zoo.day === day0 && safety++ < 4) fastForward(zoo, DAY_SECONDS / 2);
  const an = analyse(zoo, true);
  const aim = SPECIES.filter((s) => !owned.has(s.id) && s.stars <= Math.max(zoo.stars, zoo.bestStars)).sort((a, b) => a.price - b.price)[0];
  const ms = summarise(zoo);
  console.log([String(d).padStart(3), String(nAct * dEach).padStart(6), String(Math.round(zoo.dollars)).padStart(6), String(zoo.stars).padStart(4), String(new Set(zoo.animals.map((a) => a.sp)).size).padStart(5), String(zoo.animals.length).padStart(6), String(zoo.land.length).padStart(5), String(zoo.stats.guestsTotal - g0).padStart(6), String(Math.round(zoo.dollars - cashBefore)).padStart(5), String(Math.round(zoo.stats.guestMoney - gm0)).padStart(6), String(costsPerDay(zoo).total).padStart(5), String(Math.round(zoo.mood)).padStart(5), aim ? `${aim.id} $${aim.price}` : '-', `worth ${an.worth} price ${zoo.price} ${ms.complaints.slice(0, 3).map((c) => c.need + c.count).join(',')}`].join(' '));
  rows.push('');
  void an; void ms; void PLANS;
}
console.log(`end: stars ${zoo.stars} (best ${zoo.bestStars}), kinds ${new Set(zoo.animals.map((a) => a.sp)).size}, animals ${zoo.animals.length}, learned $${zoo.stats.learned}, guest money $${Math.round(zoo.stats.guestMoney)}, goals ${zoo.goals.length} (paid $${zoo.goals.reduce((n, g) => n + (GOAL.get(g)?.dollars ?? 0), 0)})`);
