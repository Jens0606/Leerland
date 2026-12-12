# My Zoo: audit against the design brief (docs/zoo-design.md)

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
| 27 | Offline catch-up gentle, animals never die | done | done; also tells the child what happened |
| 28 | Research/unlock by stars or by purchase | **partial** (worked, but nothing said what a star needs) | "What do I need for the next star?" checklist with the six rating parts, the points still missing and what the next star opens |
| 29 | 150+ species by continent/habitat | done (358) | done (art owned by another agent) |
| 30 | Prices: starter set in a couple of sessions, big zoo in weeks; visitor income rewarding but not dominant | **unchecked** | simulated: 14 days of 20 activities x ~100$; numbers below; prices tuned |
| 31 | UX: big targets, categories with pictures, cards, drag to build, undo, hints, tutorial | **partial** (undo only, hints only the first) | undo and redo that cannot cheat; guided missions (fence, animals, path + gate, toilet + food, price, keeper) with rewards |
| 32 | Read-aloud for names/fun facts, phrases listed by `npm run voice:list` | done | done; every new phrase is in `ZOO_SAY` (voice count below) |
| 33 | Home screen tile next to My Farm, dollars in the top bar | done | done |
| 34 | Saves per profile, migration safe | done (v1 `mend`) | v2: versioned, mended, size-capped, one rolling backup |
| 35 | Parents' report line | done (one line) | a zoo stats block in the parents' report |
| 36 | Zoo naming | **missing** | the child names the zoo (top bar, photo frame) |
| 37 | Animal naming | **missing** | the child names any animal (card, selected label) |
| 38 | Animal of the day | **missing** | daily card, fun fact read aloud |
| 39 | Photo mode | **missing** | frame + shutter + save/share (the farm has no screenshot facility, so this one is new) |
| 40 | Stats and records | **partial** | records tab: best day, most guests at once, animals born, healed, fed, litter picked... |
| 41 | Sounds | **partial** (tap/star/win only) | a few cheap new sfx (coin, build, baby, show fanfare, camera) through the existing system |
| 42 | Large-zoo performance on a phone | **unchecked** | measured and capped (see Performance) |

(Results of the pass are added below as they are measured.)
