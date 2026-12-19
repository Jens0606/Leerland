# Zoo checklist (mechanics reference vs. what Leerland has)

Source: the parent's reference spec of a popular zoo-tycoon game (mechanics only; all art, names and text are our own).
Status is taken from the code on release-7 (before batch 6). Have = built, Partial = simpler version, Missing = nothing yet.
Balancing numbers go in ONE config file (`src/zoo/zoo-config.ts`) so they can be tuned without touching logic.

## Build order
- 7a: config file, player levels + unlocks + species limits, animal XP/level, sex switch, equipment charges, tills with collect, hands-on care (clean, play, pet)
- 7b: breeding upgrade (centre, bad-luck bonus, fertility feed, level inheritance, rare colours), collector's album, family tree, pen expand/shrink
- 7c: rescue centre with care actions, themed houses (terrarium, aviary, aquarium), mixed pens, visitor centre
- 7d: quest chains with givers, achievements, login calendar, wheel, chests + keys, puzzle pieces, offline progress, zoo map
- 7e: staff hire periods + gardener, bulldozer, store in inventory, terrain painter, plant watering, neighbour zoos, mentor tasks, season pass

## 1 Animals
- Species, rarity, popularity: Have
- Baby/juvenile/adult/elderly (nobody dies): Have
- Naming animals: Have
- Animal level (XP) driving visitor draw: Have (7a)
- Rare colour variants: Have (7b)
- Sex switch button: Have (7a)
- Babies draw double visitors: Have (7a, `animal.babyVisitors` in the config)

## 2 Needs and care
- Fed meter, troughs, toys: Have
- Water/clean/play as separate needs with timers: Have (7a)
- Equipment charges (run out, refill/repair): Have (7a)
- Equipment upgrade levels: Have (7a, built on batch 6's shared track in `b7a-levels.ts`)
- Floating pins for needs: Have (7a: food, water, clean, play, low charges, coins)
- Hands-on cleaning and play: Have (7a; keepers do it by themselves in proportion to their level)
- Petting: Have (7a)

## 3 Pens
- Biomes, habitat matching, capacity: Have
- Expand one square at a time / shrink with refund: Have (7b)
- Decoration space limit, popularity per item: Have (7b)
- Path-connection warning: Partial (7b: a note in the pen card when the gate is cut off from the path)
- Move/rotate whole pen, wall levels and colours: batch 6
- Mixed-species pens: Partial (7c)

## 4 Breeding
- Pair, shelter, bond days, rest, caps: Have
- Level inheritance: Have (7b)
- Bad-luck bonus, fertility feed: Have (7b)
- Breeding centre building: Have (7b)
- Shelter level per species: Have (7b)
- Rare colour chance: Have (7b)
- Family tree: Have (7b)

## 5 Collections
- Collector's album, 1/2/3-star pages: Have (7b). Sticker book is separate and exists.

## 6 Visitors and money
- Gate fee, shops, happiness, thirst, litter, bins: Have
- Till per building, tap to collect, upgradeable storage: Have (7a, gate and every shop; events and petting-corner fees still go straight to the wallet)
- Shop count limits: Have (7a)
- Visitor cap from popularity: Partial (7a)

## 7 Buildings
- Many shops, building levels, rotation, entrance levels: batch 6
- Visitor centre (stats, animal overview, album): Partial (7b: a small Visitor Centre with the animal overview and the album; stats in 7c)
- Admin building (hire staff): Missing (7e)
- Clubhouse, transport station: Missing (7d/7e)

## 8 Staff
- Staff levels/training, keepers, rangers, guides, guards, photographer, mascot, vet: Have
- Hire for 7/30/90 days, single or team of 3: Missing (7e)
- Gardener: Missing (7e)

## 9 Layout tools
- Paths, move, rotate, sell: Have
- Store in inventory: Missing (7e)
- Bulldozer (move many): Missing (7e)
- Terrain painter: Missing (7e)
- Land plots: Partial (7e)
- Full-zoo overview map: Missing (7d)

## 10 Decorations
- Statues, lamps, beds, signs: Have
- Plants needing water: Missing (7e)
- Popularity per decoration: Have (7b)

## 11 Progression
- Star rating, grade goals, trophies: Have
- Player XP/levels with unlock gates: Have (7a)
- Per-species purchase limits rising with level: Have (7a)
- Achievements: Partial (7d)
- Quest log and chains with givers: Partial, guided missions only (7d)

## 12 Rewards and daily play
- Daily tasks and quiz, bonus day: Have
- Login calendar, wheel of fortune: Missing (7d)
- Chests (pick 4 of 8), keys: Missing (7d)
- Puzzle pieces and tickets: Missing (7d)
- Energy: Missing (7e)
- Seasonal events with event currency/shop: Partial (7d)

## 13 Special areas
- Rescue centre: Partial, one patient and no care actions (7c)
- Terrarium house: Missing (7c); Aquarium house: Partial (7c); Aviary: Partial (7c)
- Night safari: Have
- Heritage farm, polar park: Missing (7c)

## 14 Social and premium (no server)
- Friends/clubs: pretend neighbour zoos and computer-player contests (7e)
- Mentor/mastery tasks, season pass: Missing (7e)
- Offline progress: Missing (7d)
- Real-money diamonds, ads: skipped on purpose
