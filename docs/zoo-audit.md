# Zoo Manager: audit against the design brief (docs/zoo-design.md)

Status key: **done** = in the game and tested, **partial** = there but thin or not explained, **missing** = not in the game.
The first table is the state found at the start of the "finish the gameplay" pass (branch `claude/zoo-int`, commit 62302ba).
The "Now" column says what the finishing pass did about it (all implemented, with tests).

## Brief, line by line

| # | Brief item | Found | Now |
|---|---|---|---|
| 1 | Currency = dollars, paid by every finished activity (more for level/stars, anti-grinding); farm points separate | done (`dollarsFor`, `zooRound`) | done; simulated over 14 days (see Economy) |
| 2 | Parent test mode: free dollars | done (test tools line + "give a lot") | done; plus "open every star" (unlock all) |
| 3 | Land: small fenced plot + gate + path; buy blocks, no limit | done | done |
| 4 | Entrance price $0-100 with a value hint | done | done; hint also in the new price report |
| 5 | Visitors decide to enter from rating, animals, price vs value, cleanliness, facilities | done (`guestsPerDay`) | done; facilities now count against the mood too |
| 6 | Visitors: varied looks, kids, walk paths and open ground, look at exhibits, sit on benches | done | done |
| 7 | Needs: hunger, thirst, bladder, energy, happiness, money; pay, buy, leave litter, leave when unhappy/broke/tired | done | done |
| 8 | Thought bubbles | done | done |
| 9 | Visitor mood sits near 98, needs rarely matter | **broken balance** (mood averaged `happy`, which only went up) | retuned: the zoo's mood is the felt mood of the guests as they leave; no toilets/food/benches/bins is visibly unhappy within a day; a well-run zoo stays high |
| 10 | Fence types wire, wood, stone, glass, moat (+ mesh) | done (6 kinds) | done; moat and glass now have species rules |
| 11 | Habitat terrains incl. aquarium/ocean, aviary mesh, reptile house | **partial** (terrain only; aquarium, aviary and reptile house were attractions only) | real exhibit types: Aquarium (glass, sea water), Aviary (mesh), Reptile house (glass, dry ground); exhibit card names the type; species rules; one-tap exhibit blueprints in the build menu |
| 12 | Per species: terrain %, space, water, food, shelter, social, neighbours, temperature | done (temperature = arctic needs snow/ice via the ground fit) | done |
| 13 | Animal bars: hunger, health, happiness, habitat fit, space, social | done | done |
| 14 | Sick animals need a vet | **partial** (vet, clinic, manual call existed but nothing told the child) | full loop: sickness from neglect, "sick" bubble, a news line and a hint when no vet, vet walks to the exhibit, clinic heals faster, record of animals healed |
| 15 | Baby animals when a pair is happy; keep or send to another zoo for dollars | done (births at day end, `sellAnimal`) | done; births have their own sound, are counted in records and goals |
| 16 | Animal value (appeal x happiness) drives interest | done | done |
| 17 | Fun fact for every animal, af/en, read aloud on tap | done | done; "animal of the day" repeats it daily |
| 18 | Staff: keeper, vet, maintenance, cleaner, entertainer, guide, shop attendant; wages; strike never harsh | **partial** (guide, entertainer, attendant had weak, invisible effects) | each has a visible, counted effect (guide: more fun and a fact bubble; entertainer: cheers guests up and calms queues; attendant: faster, friendlier shops); the staff panel and card say what they did today |
| 19 | Guest facilities list (toilets ... car park) | done (78 things) | done |
| 20 | Show arena (animal shows) gives extra visitors | **partial** (an arena was a ride guests could use any time) | shows on a schedule (11:00, 14:00, 16:30), cast by show animals (seals, parrots, elephants, dolphins...), banner + fanfare, extra guests while it runs, crowd gathers in the arena |
| 21 | Paths: dirt, stone, brick, boardwalk, plaza; visitors only walk on paths + open ground | done | done |
| 22 | Decor and scenery | done | done |
| 23 | Zoo rating 1-5 stars from animals, happiness, guests, cleanliness, facilities, scenery | done | done; checklist for the next star |
| 24 | Goals that pay dollars | done (60 goals) | done; grouped, "next goal", stickers at big ones |
| 25 | Stickers (reuse the sticker mechanism) | **missing** | the zoo has its own sticker page in the sticker book; stars 2-5 and big goals give stickers |
| 26 | Day/night and seasons light | **partial** (night + a faint tint) | dusk/dawn glow, lamps, season names and gentle weather (petals, drizzle, leaves, snowflakes) - visuals only |
| 27 | Offline catch-up gentle, animals never die | done | replaced by the family's decision: zoo time is frozen while the child is away (no catch-up, no message); neglected animals get sad and sick but never die |
| 28 | Research/unlock by stars or by purchase | **partial** (worked, but nothing said what a star needs) | "What do I need for the next star?" checklist with the six rating parts, the points still missing and what the next star opens |
| 29 | 150+ species by continent/habitat | done (358) | done (art owned by another agent) |
| 30 | Prices: starter set in a couple of sessions, big zoo in weeks; visitor income rewarding but not dominant | **unchecked** | simulated: 14 days of 20 activities x ~100$; numbers below; prices tuned |
| 31 | UX: big targets, categories with pictures, cards, drag to build, undo, hints, tutorial | **partial** (undo only, hints only the first) | undo and redo that cannot cheat; guided missions (fence, animals, path + gate, toilet + food, price, keeper) with rewards |
| 32 | Read-aloud for names/fun facts, phrases listed by `npm run voice:list` | done | done; every new phrase is in `ZOO_SAY` (voice count below) |
| 33 | Home screen tile next to My Farm, dollars in the top bar | done | done |
| 34 | Saves per profile, migration safe | done (v1 `mend`) | v2: versioned, mended, size-capped, one rolling backup |
| 35 | Parents' report line | done (one line) | a zoo stats block in the parents' report |
| 36 | Zoo naming | **missing** | the child names the zoo and picks a logo (colour + animal) and a theme in the 'Name and logo' panel |
| 37 | Animal naming | **missing** | the child names any animal (card, selected label) |
| 38 | Animal of the day | **missing** | daily card, fun fact read aloud |
| 39 | Photo mode | **missing** | removed by decision (nothing left in code, texts or tests) |
| 40 | Stats and records | **partial** | records tab: best day, most guests at once, animals born, healed, fed, litter picked... |
| 41 | Sounds | **partial** (tap/star/win only) | a few cheap new sfx (coin, build, baby, show fanfare, camera) through the existing system |
| 42 | Large-zoo performance on a phone | **unchecked** | measured and capped (see Performance) |


## Results

### Visitor mood (item 9)

Probe: one block, 3 zebras, price $5, three zoo days, `scratch` probe (the same checks live in `tests/zoo-mood.test.ts`).

| Zoo | Felt mood of guests | Guests/day |
|---|---|---|
| nothing (no toilets, food, benches, bins) | about 48-58 (they leave angry, toilet complaints on top) | 10-14 |
| small (toilet, burger and drinks stall, bench, bin) | 70-76 | 12-15 |
| full (keeper, cleaner, fountain, more benches and bins) | 70-75 | 14-21 |
| great (more stalls, two cleaners) | 79-84 | 13-16 |

Before: 84 for the bare zoo and 90 for the zoo mood (the brief's "98"). Guests per day are the same as before for the small
zoo (about 14); the bare zoo gets fewer because unhappy guests do not tell friends (guest rate multiplier on the mood).

### Economy over 14 days (`npx vite-node scripts/zoo-balance.ts [activities] [dollars each] [days]`)

A greedy bot plays like a child with a full wallet: learning pays at once (20 activities a day at about $100 each = $2000 a day,
and also 10 and 6 activities), and everything earned is spent on a plan (enclosure), animals, toilets and stalls, benches and
bins, keepers and cleaners, and more land; the gate price is set to 85 % of what the zoo is worth.

Decision (the family): learning is the main income, visitors are a bonus. Target: at 6, 10 and 20 activities a day the dollars
learned are at least 1.5 times the gate + stall + ride money, while a zoo still earns something noticeable.

What the earlier run showed: guest money (13300 to 15400 in 14 days) was about the same as the learning money at 6 a day, and goals
paid another 6700 to 10700. Knobs moved (each a constant in one place):

* `GOAL_SCALE` 0.5 -> 0.35 (`goals.ts`): goals are a reward, not a wage;
* `WORTH_KNEE` kept (`economy.ts`: above $12 an extra dollar of worth counts a third);
* new `GATE_SCALE` 0.4 (`economy.ts`): the gate worth is scaled after the knee, so the price a visitor accepts is lower;
* `FEE_SCALE` 0.75 -> 0.3 (`catalogue.ts`): stall and ride fees;
* new `POCKET_SCALE` 0.45 (`guests.ts`): how much money a guest brings;
* `START_PRICE` 5 -> 2 (`state.ts`), the price steps are now 0, 1, 2, 3, 5, 8, 12, 20, 50, 100, because a small zoo is worth about 3.8;
* selling back pays 70 % (`SELL_BACK` 0.7, was 0.5).

After (14 days, same bot, same seed, $100 an activity; ratio = learned / guest money):

| Activities a day | Learned | Guest money (gate + stalls) | Ratio | Goals paid | Stars | Kinds / animals |
|---|---|---|---|---|---|---|
| 20 | $28000 | $6337 | 4.4 : 1 | $6050 | 4 | 42 / 50 |
| 10 | $14000 | $5458 | 2.6 : 1 | $4760 | 4 | 28 / 40 |
| 6 | $8400 | $5452 | 1.54 : 1 | $3010 | 4 | 27 / 30 |

Working: 8400 / 5452 = 1.54, 14000 / 5458 = 2.57, 28000 / 6337 = 4.42, so all three pass 1.5. A zoo still earns about $390 to
$450 a day from its visitors (5452 / 14 = 389, 6337 / 14 = 453), noticeable next to a learning day of $600 to $2000. Visitors are
a bonus that grows slowly with the zoo and does not grow with more learning. Before the change the ratio was 8400 / 13300 = 0.63 at 6 a day.

The day-by-day table for 6 activities a day is printed by the script; the old 10-a-day table below is from the earlier tuning and is
kept only as the shape of a run.

```
bot: 10 activities x $100 a day = $1000 a day, 14 days
day  earned  cash  stars  kinds animals blocks guests gate$ shops$ costs  mood  next-aim
  1   1000   1461    2     5      5     2     17  1433    187    34    56 ladybird $50 worth 13.2 price 11 litter1
  2   1000   1672    3    10     10     3     31  1315    725    40    61 ladybird $50 worth 15.2 price 12 litter2
  3   1000   1664    3    15     15     4     33  1366    905    89    67 ladybird $50 worth 16.8 price 14 
  4   1000   2583    4    20     20     5     40  2138   1102    94    69 ladybird $50 worth 18.3 price 15 
  5   1000   3374    4    23     25     5     35  2434   1128   134    63 ladybird $50 worth 18.9 price 16 
  6   1000   1701    4    27     31     6     44  1201   1266   146    60 ladybird $50 worth 19.4 price 16 thirst3,hunge
  7   1000   1879    4    27     31     7     44  1214   1360   146    56 ladybird $50 worth 19.5 price 16 
  8   1000   1151    4    30     35     7     40   935   1121   187    58 ladybird $50 worth 19.7 price 17 thirst2,hunge
  9   1000   1599    4    31     38     7     37   898   1096   201    50 ladybird $50 worth 20 price 17 
 10   1000   4274    4    31     39     7     41  1675   1126   204    49 ladybird $50 worth 20 price 17 thirst2,hunger1
 11   1000   3656    4    35     45     8     46  3444   1260   219    49 ladybird $50 worth 20.3 price 17 thirst2,hunge
 12   1000   2266    4    39     51     9     49  2099   1248   250    41 ladybird $50 worth 20.6 price 17 thirst3,hunge
 13   1000   4107    4    39     51     9     39   841   1091   250    45 ladybird $50 worth 20.6 price 18 hunger1
 14   1000   1517    4    39     53    10     38  1056   1006   252    39 ladybird $50 worth 20.7 price 18 
end: stars 4 (best 4), kinds 39, animals 53, learned $14000, guest money $14621, goals 36 (paid $9180)
```

("cash" is what is left after the bot has spent the day; it never piles up: there is always a cheaper animal, a new plan, a block of
land - priced from $500 and rising 32 % per block to $8000 - or a locked star item to research. Of the 358 species the bot owns at most 60
after two weeks; the five-star items need five stars, which need about 82 rating points.)

The missions chain (`missions.ts`) costs roughly $700 to follow (estimated by hand) and pays $530 back (20 + 40 + 60 + 40 + 80 + 30 + 50 + 60 + 150); the zoo starts with $600.

### Meerkat guide and Learning Bonus Day (branch `claude/zoo-mk`)

- Guide: `src/zoo/guide.ts` (pure hint choice), `src/zoo/art/guide.ts` (the meerkat, drawn in code), `zoo.extra.guide` (default on, saved, mended). One hint per two minutes of play at normal speed (`GUIDE_GAP`, about 190 game minutes, counted in zoo time, so a paused zoo or a child who is away gets none), never the same twice in a row, read aloud; tapping the meerkat or its bubble repeats it. Switch: price panel ("Guide on/off"). Phrases: 24 new per language (`text-mk.ts`).
- Bonus day: three finished activities on one real day, or the daily challenge (`zooRound` gets the game id), set `extra.learnN`; the next time the zoo is open that real day 20 extra guests come once (`startBonus` in events.ts). Money: gate fee at most $4 each (max $80) plus $1 tip for each guest that leaves happy (max $20): at most $100, about one ordinary day of guests, against about $300 for the three activities that earned it, so learning stays the main income. Goal "Have a Learning Bonus Day" (and 5), sticker for the first. Test tool: "Learning Bonus Day" button.

### Performance (item 42)

* Simulation (node, `scratch/perf.ts`, not committed): 200 animals, 406 tiles of buildings, 153 guests, 8 extra blocks: 1.25 ms per
  0.1 s step, `analyse` 0.4 ms (cached by `zoo.rev`), the layout is rebuilt only when something is built.
* Drawing (playwright, headless Chromium with software rendering, `tests/browser/zoo.cjs`, "a big zoo on this screen"): 176 animals, 80-107 guests,
  9 enclosures: 20-25 ms a picture at 1280x800 and 360x740 (the browser has no GPU, a phone has one).
  Guests drawn are capped (90 drawn in full, the rest as dots), animals and things outside the screen are skipped, the far-out view skips details.
* `tests/zoo-finish.test.ts` also steps a big zoo and fails when a step takes more than 40 ms.

### Voice

`npm run -s voice:list`: af 8854 and en 9196 phrases at the end of the family decisions batch (earlier: af 8794, en 9134). Every text the zoo shows is in `ZOO_SAY`
(so it is a clip) or in `ZOO_UI` (parents' words, never spoken); the plan names and descriptions are added in `zooCatalogueNames`.
`tests/browser/zoo.cjs` checks that nothing the zoo said is missing from the list.

### Tests

* `npx tsc --noEmit`: clean. `npx vitest run`: all green (including the new `tests/zoo-finish.test.ts`, 20 tests: save safety and mending, exhibit kinds
  and species rules, plans (every plan builds and undoes in one step; too small; locked; no money), undo/redo guards, shows, sickness and the vet, missions,
  the star plan, animal of the day and weather, stickers, big zoo; and a new test for the zoo test tools in `tests/testmode.test.ts`).
* `tests/browser/zoo.cjs`: 187 checks at 1280x800 and at 360x740, all passing (new sections: plans and aquarium, star panel, naming, missions,
  records and animal of the day, photo mode, big zoo).
* `tests/browser/farm.cjs` 1280x800: 216 of 217: the one failure is "no errors or warnings in the browser" and is the missing voice pack in the
  preview ("the af voice could not be loaded", the server answers the clip index with the page); it does not come from the zoo.
* `tests/browser/check.cjs` 1280x800: 121 checks, then it stops at a different game each time with a timeout (`waitForFunction`, voice again). The
  same happens on an untouched build of `claude/zoo-int` (checked), so it was not caused by this branch.
* Pictures: `tests/browser/zoo-play.cjs` at both sizes, looked at; fixed along the way: the name chip text was cut, the next-goals rows did not line up,
  the rain was too faint.

### People only walk on paths

Guests and staff used to cross open grass (a step on grass cost 2.6, a step on a path 1). Now only paths, the gate tile and (staff) enclosure gates
are walkable; see `docs/zoo-design.md`, "Walking". What it did to the economy, same bot (it now lays a path row along the pens and keeps
the things next to it, off the starter path), 20 activities a day, 14 days, seed 12345:

| | Before | After |
|---|---|---|
| Learned | $28000 | $28000 |
| Guest money (gate + stalls) | $5781 | $5349 |
| Stars / kinds / animals | 4 / 43 / 49 | 4 / 43 / 48 |
| Goals paid | $5450 | $5480 |
| Mood (day 14) | 58 | 41 |

Working: 28000 / 5349 = 5.2 : 1 (was 4.8 : 1), still above the 1.5 target. The mood is lower in the later days because the bot builds
a lot of things in rows and some stand a few tiles from the path row; a child will do better or worse by hand. Money from guests is about
8 % lower, the learning side is untouched.

A lesson from the bot: a thing that blocks, placed on a path, takes the path away under it (existing rule). Placed on the starter path, it cut the
whole zoo off from the gate and every guest was lost (mood 30, shops down by half). The bot now keeps off the starter path; for a child the hints
(`unreachable`, the meerkat, the "lost" complaints) say so. It would be kinder to forbid placing a solid thing on a path: left as it is.

### Not verified

* Paths-only walking: a real child laying paths by hand (diagonal-only paths are not joined on purpose; whether children find that fair is not known).

* Real phone: touch feel, the camera share sheet (`navigator.share` with a file) and long-press save were only tested for the code path and the
  picture, not on a device; the share sheet is not available in headless Chromium.
* Sound: the new effects were not heard, only that they are played (the sfx log).
* The balance bot is a bot: real children will be slower and sloppier; the knobs (`GOAL_SCALE`, `WORTH_KNEE`, `GATE_SCALE`, `FEE_SCALE`, `POCKET_SCALE`) are meant to be moved after watching a child play.
* The wording of the new af texts was not read by a mother-tongue speaker.
* Audio: the voice pack is absent in preview, so tap-to-hear and the fun-fact reading were checked as "a known clip is requested", not heard.
* The sfx `camera` effect is no longer used (left in `src/sfx.ts` to avoid a conflict with another branch).
* Zoo-born babies still sell back at 45 % (`BABY_SELL`); everything bought sells back at 70 %.
