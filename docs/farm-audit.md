# My Farm: audit and polish pass (branch `claude/farm-polish`, from `claude/release-9`)

How it was done: read `src/farm/*` and the tests, then played the farm in headless Chromium at 1280x800, 800x1100 (tablet
standing up) and 360x740 (phone), on a fresh farm and on the big fixture farm (level 20, nine plots, every animal,
four workers), looked at the screenshots, and measured frame time. Status key: **Done** = in the game and tested,
**Partial** = there but thin, **Not done** = found, left for the next round.

## Ranked list (impact vs effort)

| # | Finding | Impact | Effort | Status |
|---|---|---|---|---|
| 1 | The "needs" bubbles (ripe crop, thirsty plant, hungry animal, egg) were drawn on the canvas: 26 px, not buttons, shrank when zoomed out, and tapping one meant hitting the small animal or plant behind it | high | medium | **Done**: real buttons (48x56 px) over the picture, tap = do the thing, the most useful first (ripe, egg, seed, thirsty, hungry), fewer kinds when far away (at most 36), hidden when something is being placed or a panel is open; pinch and drag that start on a sign still move the picture |
| 2 | The farm did not look like the zoo (white bars, white round buttons, centred white pop-ups, in-flow mode bar that made the picture jump when something was placed) | high | medium | **Done**: wooden dock with cream buttons, orange level pill and blue water pill, cream/wood pills for materials and points, shop as a drawer from the right with wooden tabs (a sheet from the bottom on a phone), round green/red placement buttons floating over the dock (the picture no longer changes size), cream paper pop-ups |
| 3 | Top bar broke on a tablet standing up (title crushed behind the back button at 800 px) and on a phone (the five points cut off at 360 px) | high | low | **Done**: the bar may wrap, the title never does, the five wallet points show only the ones above zero below 56 rem, "Vlak" is hidden on a phone |
| 4 | First minute: the child hears "tap the tree or rock" but nothing says what the field and the hen are for | high | medium | **Done**: a ribbon of five pictures (plant, water, feed, egg, pick), the one to do now pulses together with its sign; tapping a picture moves the view to it. Derived from the farm itself (nothing stored, old farms show the right step), never shown after level 2. No spoken text |
| 5 | Nothing flew anywhere: harvesting only floated "+2" over the plant | medium | low | **Done**: the goods fly to the store button, a star to the level pill (Web Animations, nothing is drawn on the canvas; switched off for reduced motion); a coin sound on landing is **Not done** |
| 6 | Buildings were dead ends: one barn, one silo, one well, no way to make them better | medium | medium | **Done**: levels 1-5 for barn, silo, storehouse, warehouse, well, wind pump, dam; star pips and a "now -> next" row in a card that opens when the building is tapped; same rule as the workers (the farm must have grown: four levels per step after the building opened) |
| 7 | Workers: level shown as "Vlak 1" next to an unlabelled arrow button; the cost chip had no coin | low | low | **Done**: five star pips, the price in a chip, a locked button names the farm level needed |
| 8 | Far zoom performance: all ground tiles (8000 at the widest) are drawn one by one every frame; 23 fps in headless software rendering with a big farm | medium | medium | **Done**: below zoom 0.9 the ground of each plot is kept as a picture (half size below 0.5) |
| 9 | Pets (dog, cat, rabbit, horse...) can be fed again and again, each treat gives 3-16 farm points: a bottomless source of points, worse with better barns and silos | medium | low | **Done**: a pet is full for 45 s after a treat (a small sleepy sign shows), animals that make something are not held back; `feed(farm, id, now)` returns `full` |
| 10 | A device clock put forward and back left a plant "growing" for days | low | low | **Done**: `growing()` never reports more than the longest possible wait |
| 11 | The water chip said the jobs hint but did not go anywhere; water is the child's link to learning | medium | low | **Done**: it opens the jobs, which have the "play" button |
| 12 | Seed cards showed the water drops stacked in a tall blue column | low | low | **Done** (`.thirst` wraps in a row) |
| 13 | Shop cards did not say how many of a thing the farm already has | low | low | **Done** (small "x3" tag, not for fence and gate) |
| 14 | Store room panel: when the building card is on top, the materials row was squeezed flat | low | low | **Done** |
| 15 | Hands-on care by dragging (water by dragging the can, brush, pet with an animation) | medium | high | **Done in round 2** (see below) |
| 16 | Market stall with sale prices | medium | medium | **Not done on purpose**: selling goods for stars would turn water (learning reward) into stars at a better rate than the learning games pay; orders already turn goods into farm points. Needs a design decision |
| 17 | Daily farm tasks | medium | medium | **Done in round 2** |
| 18 | Phone: nine tools in the dock show as icons without names (names hidden under 40 rem), a six-year-old relies on the spoken name on tap | low | low | **Done in round 2** (names under the pictures, a strip that scrolls, 59x66 px buttons) |
| 19 | The grass/trees/animals are all drawn again every frame even when nothing moves | medium | high | **Done in round 2** in a simple form: a calm picture is drawn ten times a second instead of thirty (the soft swaying stays); drawing work 132 -> 38 ms per second at zoom 1.2 and 318 -> 101 ms per second at zoom 0.35 (headless, big farm) |
| 20 | Jobs never change until done (no variety by day), and a job for an island the child does not play is quietly swapped | low | medium | **Done in round 2**: a job of the day (deterministic from the date and the farm), as one more than the three ordinary jobs |
| 21 | Spoken names: every catalogue item and worker already has a voice clip; the new screens speak only phrases that already exist | n/a | n/a | checked |

## Details

### Bugs and layout

* 800x1100: `My Plaas` wrapped to two lines under the back button, the speaker button overlapped the level chip.
* 360x740: the wallet badges (star, plant, animal, building, decoration) were cut off at the right edge, nothing could be seen of the last three.
* 1280x800: everything fits, but the bars were white with white buttons: the only screen that did not look like the rest of the family after the zoo restyle.
* Placement: the mode bar sat in the page flow, so the picture shrank by 90 px and jumped when something was picked up and jumped back when it was put down. Now it floats over the dock and the dock keeps its room.
* The seed picker showed drops in a column (missing style for `.thirst`).
* Touch targets: the canvas bubbles (26 px); `.mat-chip` 40 px, `.farm-chip` 43 px; zoom buttons 43 px on a phone. Pins, chips and the new buttons are 44 px or more; the existing browser test already fails any button under 40 px.

### Things a six-year-old cannot do without reading

* Everything that wants something now has a picture sign (the thing itself, a drop with the number of waterings, the food an animal wants with a "?", a seedling). Nothing needs reading.
* The first steps ribbon is pictures only; the shop cards show prices as numbers next to the right kind of point (plant, animal, building, decoration), and "Vlak N" locks.
* Still needs reading: orders/kitchen rows are pictures and numbers (good); the job text ("Speel op Kunste") has a speaker button (good).

### Economy and exploits (checked in code and with the 40-year simulation `tests/farm-long.test.ts`)

* The farm can never create stars: stars only come from the learning games. Water comes from rounds (2 + stars + rain) and jobs. So nothing the farm does can pay for itself; there is no infinite-stars loop.
* Water is the limit: a carrot field costs 2 water for 2-3 carrots; the slowest plant (pineapple, level 22) needs six waterings, 4.6 minutes apart; one round gives 2-5 water. A child who plays ten minutes (about 5 rounds) has about 20 water, which is about three corn fields. Gentle, no deadlock.
* No softlock found: with no water there is the "play a game" panel; with full storage workers stop ("package" sign) and the child can cook, deliver or build a store; nothing dies; an animal with no food shows the food it wants.
* Found: pets were a points sink (item 9). Fixed with a 45 s "full" timer. With building levels the goods per water rise (silo 1-5, barn 1-5), which is the intended reward for upgrading, and pets can no longer turn them straight into points.
* Level pacing is steady (30 + 19 per level, 15,249 points to level 40).

### Time away, old saves

* Plants grow by wall-clock timestamps (`until`), so crops keep growing while the app is closed and show up ripe with a sign. Woodcutters and miners catch up for up to six hours; herders and gardeners do not (they need water and food).
* Save format unchanged: `v: 2`; the new `lvl` on a building is optional and missing means level 1; `until` on a pet is optional. `mend()` keeps both. A test loads a save with levels, and the barn that is put away still counts as before.
* The step ribbon needs no stored state.

### Learning integration

* The link is water: each finished round pays 2 + stars (+ rain from the well, wind pump and dam), shown on the results screen as a droplet button that goes to the farm; jobs ("play on Maths", "three stars", "different games") pay water and points. The farm itself only said this in one panel when the water was already empty. Now the water chip goes to the jobs and the thirsty signs say how many drops are needed, so the reason to go and play is always one tap away.
* Not done: a parent-facing line saying how much farm water learning brought this week (the parents' report has a zoo block, not a farm one).

### Performance

Headless Chromium with software rendering, 1280x800, big farm: 35 fps at zoom 1.2 and 0.6, 23 fps at zoom 0.35 (full-width view of nine plots and the wilderness). The ground was most of that (each visible tile is a path fill: about 8000 at the widest zoom). After the plot cache: 60 fps at zoom 1.2 and 0.6 and about 48 fps at zoom 0.35 (the same machine and farm); the signs are DOM buttons moved with `transform` and rebuilt only when something changes (at most 36).

## What changed in the code

* `src/farm/farm-polish.css` (new): the zoo-family look, drawer, pins, steps, fly, pips.
* `src/farm/pins.ts`, `firststeps.ts`, `fly.ts`, `blevels.ts`, `upgrade-building.ts` (new, pure where possible, all unit-tested).
* `src/farm/view.ts`: pins layer, steps ribbon, building card, fly, drawer markup unchanged (CSS only).
* `src/farm/scene.ts`: the item bubbles are gone from the canvas; ground cache.
* `src/farm/logic.ts`: `lvl`, `bonusOf`, `rain` and `storeRoom` read the building levels; `growing` is capped; `feed` has the pet timer.
* Tests: `tests/farm-polish.test.ts`, `tests/browser/farm-polish.cjs`.


## Round 2 (branch `claude/farm-polish`, after the audit)

* **Hands-on care** (`care.ts`, `view.ts`, `farm-polish.css`): a tray with a watering can and a brush. Drag a tool out of the tray over the farm (the can pours a stream of drops when it is over a thirsty plant and waters each plant it passes, once per stroke; the brush must be rubbed to and fro over an animal: only passing over it is not a brushing), or tap the tool to pick it up (the finger then works with it on the picture; tap it again to put it down). Food: drag the food from a hungry animal's sign onto an animal (the same as tapping the animal). A hold of half a second on an animal pets it (hearts, no points). All the tap shortcuts are as before. Mouse and touch events both tested (1280x800 and 360x740).
* **Economy of the new things**: watering costs the same water and the same plant stage as before; feeding is `feed()` as before (the pet is full for 45 s); picking and collecting are the old functions. The only new payment is the brush: 1 farm point for the first brushing of an animal in ten minutes, at most 12 paid brushings per real day over all animals (`BRUSH_DAY_MAX`), so at most 12 points a day. The brush rest and the day count are optional fields (`Placed.brushed`, `Farm.life`).
* **Daily tasks** (`daily.ts`): three a day from seven (water 5 plants, collect 3 goods from animals, brush 2, feed 3, pick 4, play 2 rounds, chop 8), from different groups, only those the farm can do, same date and farm give the same tasks; each pays 1-3 water or 2-3 wood/stone once, all three pay a bonus once (3 water, 4 wood); measured from the start of the day with counters of the child's own hands (`stats.watered`, `fed`, `brushed`, `picked`, `eggs`, `chopped`; workers and the tractor do not count). Card from the dock ("Vandag") and shown once on opening; saved as `Farm.daily` (optional) and `Farm.life`.
* **Job of the day** (`logic.ts`): one deterministic job per date, as a fourth job (so nothing the child began is taken away); once claimed it does not come again that day; an unfinished one of an earlier day stays as an ordinary job as long as there are fewer than three, else it is let go (the list never grows).
* **Parents' report**: one line, "Farm: level, water earned by learning, farm tasks done (days with all three)". Water by learning counts from this update on (`Farm.life.learned`).
* **Test switches**: `localStorage['leerland-day']` = 20270105 sets the day for the farm; `leerland-draw` = `always` draws every frame.
