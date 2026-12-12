# Leerland — "Zoo Manager" (a Zoo Tycoon–style game)

Repo /home/user/leerland (Vite + strict TS, Capacitor, IndexedDB, no server, Afrikaans/English, kids 6–13).
Start your own worktree from branch `claude/release-4` (e.g. `git worktree add /tmp/wt-zoo-<part> -b claude/zoo-<part> claude/release-4`, `ln -s /home/user/leerland/node_modules`). Read how the FARM is built first: `src/farm/*` (iso.ts angled projection, scene.ts, view.ts, logic.ts, pens.ts, workers.ts, creatures.ts, catalogue.ts, paint.ts, art.ts), the farm route/menu in src/app.ts / src/ui, saves in src/db.ts, rewards in src/db.ts + src/testmode.ts (parent test mode must also allow free dollars), i18n in src/i18n.ts. Mirror their patterns; do not break the farm. Follow the repo's existing style, strict TS, tests in tests/*.test.ts (vitest) and tests/browser/*.cjs (playwright, see lib.cjs). All text Afrikaans + English. Names/ids stable once written.

## The player
A child is a zoo manager. They build the biggest, best zoo they can. Currency = **dollars ($)**, one kind only, earned by EVERY finished learning activity (all islands except drawing, same rule as farm points: more for higher level/stars, same anti-grinding). Farm points stay separate and unchanged; an activity pays both. Parent test mode: free dollars button like the farm's.

## Rules modelled on Zoo Tycoon (research from memory of Zoo Tycoon 1/2: Complete Collection)
- Land: start with a small fenced plot with an entrance gate and a path; buy more land in blocks (like the farm), no limit.
- Entrance price set by the child (slider/steps $0–$100). Visitors decide to enter from: zoo rating/appeal, number+variety of happy animals, price vs value, cleanliness, facilities. Too high price → fewer visitors. Show a simple "value" hint.
- Visitors (free-roaming, drawn as small people of varied colours/ages incl. kids, walking along paths and across open ground between paths; may stand and look at exhibits, sit on benches): have hunger, thirst, bladder, energy (tired → bench), happiness, money. They pay entrance, buy food/drink/souvenirs from shops, use toilets, feed animals? (optional), leave litter, leave when unhappy/broke/tired. Show thought bubbles ("hungry", "toilet!", "love the lions").
- Exhibits: fenced enclosures (fence types: wire, wood, stone, glass, moat) with habitat terrain (grass, savanna, forest, jungle, desert, snow/tundra, rock, wetland/mud, water, aquarium/ocean, bird aviary mesh, reptile house), size, water, shelter, shade/trees/rocks/toys/decor ("enrichment"). Each species needs: right terrain %, minimum space per animal, water, food, shelter, social group size, compatible neighbours (predators not with prey), temperature comfort (e.g. polar needs snow). Animal happiness bars: hunger, health, happiness, habitat fit, space, social; sick animals need a vet; baby animals born when a pair is happy (offspring adds value; can keep or "send to another zoo" for dollars).
- Animal value: each exhibit's appeal (rarity, cuteness, size) × happiness drives visitor interest. Fun fact for every animal (af/en) shown when tapping — educational (matches CAPS animals/habitats).
- Staff: zookeeper (feeds, cleans), vet (heals), maintenance worker (litter, repairs), janitor/cleaner, entertainer/mascot? , guide, shop attendant; hire at a wage per day; they walk around the zoo doing the jobs automatically. Show a staff list with wages; wages vs income: the zoo can go broke, but never punish harshly (kids): if dollars hit zero, staff go on strike gently / the child is told and nothing is lost.
- Guest facilities: toilets, benches, picnic tables, food stalls (burgers, ice cream, drinks, popcorn, pizza, pancakes), souvenir shops (plush, caps, postcards), playground, carousel, train ride, ferris wheel, first-aid, information kiosk, trash bins, drinking fountains, ATM/none, restaurant, cafe, rest areas, lamp posts, fountains, flower beds, statues, ponds, hedges, picnic lawn, show arena (animal shows: seals, parrots, elephants — gives extra visitors), gift/pet shop, safari jeep/monorail (optional), maps signposts, car park.
- Paths: types (dirt, stone, brick, wood boardwalk), visitors only walk on paths + plazas; build/erase tools; a path network must connect the entrance to each facility/exhibit viewing spot.
- Decor and scenery for exhibits and zoo: trees (many kinds), bushes, rocks, logs, waterfalls, pools, ponds, mud pits, sand, ice, cliffs, shelters/dens, caves, climbing frames, toys (balls, ropes, tyre swings), feeding stations, scratch posts, perches, nests, aquarium plants/coral/shipwreck.
- Zoo rating (stars 1–5, like Zoo Tycoon's rating): from animal count/variety, animal happiness, guest happiness, cleanliness, facilities coverage, scenery. Milestones/goals ("Reach 3 stars", "Own 10 species", "100 guests in one day") that pay dollars, plus stickers (reuse the existing sticker mechanism if easy).
- Day/night and seasons light; game time passes (real-time while open, offline catch-up like farm crops but capped/gentle — animals never die; if neglected they just become sad/sick and recover when cared for).
- Research/unlock: species/facilities unlocked by zoo rating stars or by purchase; many unlocks so there is always something to aim for.
- Animals (target 150+ species, grouped by continent/habitat): African savanna (lion, elephant, giraffe, zebra, rhino, hippo, cheetah, hyena, warthog, wildebeest, meerkat, ostrich, ...), Asian (tiger, panda, red panda, orangutan, Asian elephant, snow leopard, komodo, peacock, ...), Australia (kangaroo, koala, emu, wombat, platypus, Tasmanian devil ...), Americas (jaguar, llama, bison, bald eagle, capybara, sloth, toucan, macaw, anteater...), Arctic/Antarctic (polar bear, penguins of several kinds, seal, walrus, arctic fox, reindeer...), Oceans/aquarium (dolphin, shark, turtle, clownfish, jellyfish, octopus, seahorse, manta ray, ...), reptiles/amphibians/insects (crocodile, snakes, chameleon, tortoise, frogs, butterflies...), farm/petting zoo (goat, sheep, rabbit, alpaca...), birds (flamingo, parrots, owls, penguins, eagles...), plus South African highlights (Big Five, springbok, meerkat, African penguin, aardvark, pangolin, wild dog, honey badger, kudu, nyala, ...). No extinct/fantasy animals needed (maybe a late "dinosaur/fossil" bonus not required).
- Prices: animals $ purchase (cheap small → expensive rare), upkeep per day small; facilities and decor cost; wages. Balance so a child earning ~50–300$ per activity can buy the starter set in a couple of sessions and a big zoo in weeks. Visitor income should feel rewarding but dollars from learning remain the main driver (no passive explosion).
- UX for a 6–13 year old on a tablet: big touch targets, build menu with categories + pictures, tap an animal/visitor/building for a card (name, needs, fun fact, bars), drag to pan, pinch/buttons to zoom, tap-and-drag to lay path/fence, undo, clear help hints, gentle tutorial for first visit, read-aloud via the existing voice system for names/fun facts (clip text collected by the voice pipeline: see src/voice/*, scripts; keep new phrases listable by `npm run voice:list`).
- Home screen: new tile/route "Zoo Manager" next to "My Farm" (read how My Farm is reached, both from the map/island screen and the start screen). Shows dollars in the top bar of the zoo (and in the profile bar).
- Everything must work offline; saves per profile in IndexedDB (new store/field, migrate safely, old saves untouched). Parents' report: add a line for zoo (stars, species, guests) if the report card code allows it.

## Interfaces agreed between the parallel parts (put in `src/zoo/types.ts`; the core agent owns that file, others import it)
```ts
export type Habitat = 'savanna'|'forest'|'jungle'|'desert'|'arctic'|'ocean'|'wetland'|'grass'|'rock'|'aviary'|'reptile'|'farm';
export type Diet = 'meat'|'plants'|'fish'|'both'|'insects'|'nectar';
export interface Species {
  id: string;               // stable kebab id e.g. 'african-lion'
  af: string; en: string;   // names
  habitat: Habitat;
  group: 'africa'|'asia'|'oceania'|'americas'|'polar'|'ocean'|'birds'|'reptiles'|'farm'|'insects';
  size: 1|2|3|4;            // 1 tiny .. 4 huge: drawn size and space per animal
  space: number;            // tiles needed per animal
  social: [number, number]; // min and ideal group size
  diet: Diet;
  predator: boolean;        // never kept with prey
  price: number;            // $
  upkeep: number;           // $ per day
  appeal: number;           // 1..10
  stars: 0|1|2|3|4|5;       // zoo rating needed to unlock
  needsWater: boolean;
  colours: [string,string]; // body colour, accent (for the code-drawn sprite)
  shape: string;            // sprite family: 'cat','bigcat','bear','hoofed','tall','elephant','rhino','hippo','primate','bird','bigbird','waterbird','penguin','reptile','snake','croc','turtle','fish','shark','dolphin','seal','rodent','marsupial','bat','frog','insect','sloth','camel','pig','dog','otter','ape' ...
  funAf: string; funEn: string; // one fun fact, 1–2 short sentences, true
  caps?: string;            // optional link to the CAPS animals/habitats topic
}
```
Code-drawn sprites only (canvas/SVG in code like the farm creatures, see src/farm/creatures.ts and paint.ts): no image files; each `shape` family has a drawing function parameterised by colours and size, with walking/idle animation frames like the farm's.

## How the zoo is drawn (graphics polish)
- `src/zoo/gfx-ground.ts`: the ground is baked in chunks of 512 x 256 picture pixels (at most four a frame), then only stamped. Each ground type melts into its neighbour with soft uneven bands (a rank decides which one bleeds), paths get a kerb and a soft shade on the grass beside them, water is smooth with a lighter shallows band, wet sand on the shore and foam on top (the water tiles themselves are the only ground drawn live: a ripple or two and a glint each). Grass has tufts, flowers, mushrooms, pebbles; big soft patches of lighter and darker colour run across chunk edges. Beyond the fence a mottled meadow reaches 14 tiles out, with the odd pond. Far chunks (zoom < 0.55) are made without the fine details at 0.75 resolution; zoomed-in chunks at 2x.
- `src/zoo/gfx.ts`: the graphics level (**normal** / **light**, the sparkle button under the zoom buttons, saved on the device; light turns off particles, cast shadows, sway, rim light, lamp pools and the vignette), the sun (`sunAt`: where shadows fall by time of day), the colour of the light (`lightAt`, multiplied over the picture: warm at dusk, blue at night), soft ambient occlusion under things, shadow blobs under creatures, cast shadows of things (a dark copy of the cached picture sheared along the ground, made once per stretch of the day), outline + rim light baked into every cached animal and guest picture, and the particles (dust on dry ground, sparkles on a purchase, hearts over happy animals, confetti over babies, steam over food stalls, splashes at fountains and where an animal drinks).
- `src/zoo/render.ts` keeps the order: ground, walls, litter, fences, things, creatures (depth sorted), particles, thoughts, selection, then the light. Creatures are spread a little where they crowd each other (display only), animals drink at water, nap in the shade at noon and play near toys, guests and animals are drawn from small caches of frames (a whole cycle of steps in 12 or 10 pictures).
- Buttons are grouped in the dock: four big builders, small editors and managers, and the gold "learn" button; on phones and tablets (under 72rem wide) the dock is two rows.
