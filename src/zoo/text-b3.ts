// Words of batch 3: babies and growing up, food and troughs, toys, the card album and the sound game. All of them are shown and none is spoken
// (no new voice clips), apart from the names of the three new things in the shop, which the shop reads like every other thing's name.
type Pair = { af: string; en: string };
const P = (af: string, en: string): Pair => ({ af, en });

export const B3_UI = {
  // growing up
  b3Baby: P('Baba', 'Baby'),
  b3Juvenile: P('Jonkie', 'Youngster'),
  b3Adult: P('Volwasse', 'Adult'),
  b3Elderly: P('Afgetree', 'Retired'),
  b3AgeDays: P('{n} dae oud', '{n} days old'),
  b3AgeDay1: P('1 dag oud', '1 day old'),
  b3NextIn: P('Volgende stadium oor {n} dae', 'Next stage in {n} days'),
  b3NextTomorrow: P('Volgende stadium môre', 'Next stage tomorrow'),
  b3RetiredNote: P('Afgetree: dit neem dit rustig en maak steeds gaste bly.', 'Retired: it takes it easy and still delights the guests.'),
  b3StagesTitle: P('Groot word', 'Growing up'),
  b3Retire: P('{name} het afgetree en geniet nou die rustige lewe.', '{name} has retired and now enjoys a quiet life.'),
  b3Grew: P('{name} is nou ’n {stage}!', '{name} is now a {stage}!'),
  // babies
  b3WatchTitle: P('Baba-kyk', 'Baby watch'),
  b3WatchReady: P('Daar kom ’n baba! Nog ongeveer {n} dae.', 'A baby is coming! About {n} more days.'),
  b3WatchSoon: P('Daar kom môre ’n baba!', 'A baby is coming tomorrow!'),
  b3WhyAdults: P('Twee volwasse diere van dieselfde soort is nodig.', 'It takes two grown-up animals of the same kind.'),
  b3WhyMood: P('Die volwassenes moet gesond, gelukkig en gevoed wees.', 'The grown-ups must be healthy, happy and fed.'),
  b3WhyRoom: P('Daar is meer plek nodig vir ’n baba.', 'There needs to be more room for a baby.'),
  b3WhyDen: P('Sit ’n skuilplek of ’n nes in die hok.', 'Put a shelter or a nest in the pen.'),
  b3WhyMixed: P('Roofdiere en prooi kan nie saam bly nie.', 'Predators and prey cannot live together.'),
  b3WhyRest: P('Die ouers rus ’n paar dae.', 'The parents are resting for a few days.'),
  b3WhyYoung: P('Hierdie hok het genoeg kleintjies; wag tot hulle groot is.', 'This pen has enough little ones; wait until they have grown.'),
  b3WhyFull: P('Die dieretuin het nou genoeg kleintjies.', 'The zoo has enough young animals for now.'),
  b3NameTitle: P('Noem die baba!', 'Name the baby!'),
  b3NameHelp: P('Kies ’n naam, of tik jou eie.', 'Pick a name, or type your own.'),
  b3NameLater: P('Later', 'Later'),
  b3NameMe: P('Noem my!', 'Name me!'),
  b3Named: P('{name} het ’n naam!', '{name} has a name!'),
  b3Move: P('Skuif na ’n ander hok', 'Move to another pen'),
  b3MoveTitle: P('Waarheen?', 'Where to?'),
  b3MoveDone: P('Verskuif!', 'Moved!'),
  b3MoveNone: P('Daar is nog nie ’n ander hok nie.', 'There is no other pen yet.'),
  b3MoveFull: P('Daardie hok is vol.', 'That pen is full.'),
  b3MoveGround: P('Die grond daar pas nie.', 'The ground there does not suit it.'),
  b3PenN: P('Hok {n}', 'Pen {n}'),
  // food
  b3FoodPick: P('Kies kos', 'Pick food'),
  b3FoodTitle: P('Wat moet dit eet?', 'What should it eat?'),
  b3FoodPlants: P('Plante en gras', 'Plants and grass'),
  b3FoodMeat: P('Vleis', 'Meat'),
  b3FoodFish: P('Vis', 'Fish'),
  b3FoodInsects: P('Insekte', 'Insects'),
  b3FoodNectar: P('Nektar en blomme', 'Nectar and flowers'),
  b3Yum: P('{name} is mal oor {food}! Dit is bly.', '{name} loves {food}! Happy animal.'),
  b3YumTrough: P('Die voerbak is vol {food}.', 'The trough is full of {food}.'),
  b3NoFood: P('{name} eet nie {food} nie. Dit is {noun}: probeer {right}.', '{name} does not eat {food}. It is {noun}: try {right}.'),
  b3NoFoodNobody: P('Niemand in hierdie hok eet {food} nie. Kyk wat hulle eet!', 'Nobody in this pen eats {food}. Check what they eat!'),
  b3Or: P('of', 'or'),
  b3NounMeat: P('’n vleisvreter', 'a meat-eater (carnivore)'),
  b3NounPlants: P('’n plantvreter', 'a plant-eater (herbivore)'),
  b3NounFish: P('’n visvreter', 'a fish-eater'),
  b3NounBoth: P('’n alleseter', 'an all-eater (omnivore)'),
  b3NounInsects: P('’n insekvreter', 'an insect-eater'),
  b3NounNectar: P('’n nektarvreter', 'a nectar-drinker'),
  b3Fed: P('Gevoed', 'Fed'),
  b3EatsLine: P('Eet: {food}', 'Eats: {food}'),
  b3Tasty: P('Het pas lekker geëet!', 'Just had a tasty meal!'),
  b3TroughNow: P('In die voerbak: {food}', 'In the trough: {food}'),
  b3TroughEmpty: P('Die voerbak is leeg. Kies kos!', 'The trough is empty. Pick food!'),
  b3TroughFill: P('Maak die voerbak vol', 'Fill the trough'),
  b3TroughKeeper: P('’n Oppasser maak dit weer vol wanneer dit laag is.', 'A keeper tops it up when it runs low.'),
  b3TroughNoKeeper: P('Huur ’n oppasser om dit vol te hou.', 'Hire a keeper to keep it full.'),
  b3TroughEaters: P('Eet hier: {list}', 'Eaten here: {list}'),
  b3NoTrough: P('Sit ’n voerbak in die hok: Speel en kos.', 'Put a food trough in the pen: Play and food.'),
  // toys
  b3Likes: P('Hou van', 'Likes'),
  b3LikedBy: P('Dol daarop: {list}', 'Loved by: {list}'),
  b3ToysHelp: P('Speelgoed maak diere gelukkiger, veral as dit by hulle soort pas. ’n Voerbak hou hulle kos lekker.', 'Toys make animals happier, especially when they suit the kind. A trough keeps their food tasty.'),
  b3ToyJoy: P('Speelgoed gee +{n} geluk', 'Toys give +{n} happiness'),
  // cards
  b3Cards: P('Kaarte', 'Cards'),
  b3CardsTitle: P('Dierekaarte', 'Animal cards'),
  b3CardsHelp: P('Kry ’n kaart vir elke soort dier wat jy het. Tik ’n kaart om die feite te lees.', 'Collect a card for every kind of animal you own. Tap a card to read the facts.'),
  b3CardsCount: P('{n} van {all} kaarte', '{n} of {all} cards'),
  b3CardLocked: P('Kry hierdie dier om sy kaart oop te maak.', 'Get this animal to unlock its card.'),
  b3CardNew: P('Nuut', 'New'),
  b3CardBack: P('Terug na die album', 'Back to the album'),
  b3CardMine: P('My kaarte', 'My cards'),
  b3CardAll: P('Almal', 'All'),
  b3CardNone: P('Nog geen kaarte nie. Koop ’n dier om die eerste een te kry!', 'No cards yet. Buy an animal to get the first one!'),
  b3CardRead: P('Lees voor', 'Read aloud'),
  // sounds
  b3SoundOpen: P('Wie maak die geluid?', 'Whose sound is it?'),
  b3SoundHelp: P('Luister na die geluid of lees dit, en kies die dier wat dit maak.', 'Listen to the sound or read it, and pick the animal that makes it.'),
  b3SoundPlay: P('Speel die geluid', 'Play the sound'),
  b3SoundRound: P('Vraag {n} van {all}', 'Question {n} of {all}'),
  b3SoundRight: P('Reg!', 'Right!'),
  b3SoundTry: P('Byna! Probeer weer.', 'Almost! Try again.'),
  b3SoundShown: P('Dit is die {name}.', 'It is the {name}.'),
  b3SoundDone: P('{n} van {all} reg! +{dollars}', '{n} of {all} right! +{dollars}'),
  b3SoundDoneNoPay: P('{n} van {all} reg!', '{n} of {all} right!'),
  b3SoundAgain: P('Nog ’n slag', 'Once more'),
  b3SoundClose: P('Klaar', 'Done'),
} satisfies Record<string, Pair>;

// ----- the words of the sounds (what the call looks like written down) -----
export const SOUND_WORD: Record<string, Pair> = {
  roar: P('Brul!', 'Roar!'), growl: P('Grr!', 'Growl!'), meow: P('Miaau!', 'Meow!'), bark: P('Blaf!', 'Woof!'), howl: P('Oehoe-oe!', 'Aaa-ooo!'),
  trumpet: P('Toeoet!', 'Toot!'), moo: P('Moe!', 'Moo!'), bleat: P('Blêr!', 'Baa!'), neigh: P('Runnik!', 'Neigh!'), grunt: P('Snork!', 'Grunt!'),
  chirp: P('Tjirp!', 'Tweet!'), hoot: P('Oehoe!', 'Hoo-hoo!'), screech: P('Gil!', 'Screech!'), squawk: P('Kraak!', 'Squawk!'), quack: P('Kwaak!', 'Quack!'),
  honk: P('Toet!', 'Honk!'), bray: P('Ie-aa!', 'Hee-haw!'), hiss: P('Ssssss!', 'Hissss!'), ribbit: P('Kwa-kwa!', 'Ribbit!'), splash: P('Plons!', 'Splash!'),
  whistle: P('Fluit-fluit!', 'Whistle-click!'), whalesong: P('Oooo-oeee!', 'Ooo-eee!'), chatter: P('Babbel-babbel!', 'Chatter!'), squeak: P('Piep!', 'Squeak!'),
  buzz: P('Zzzzz!', 'Buzz!'), oink: P('Knor!', 'Oink!'), snuffle: P('Snuif-snuif!', 'Snuffle!'), laugh: P('Ha-ha-ha!', 'Ha-ha-ha!'),
};

// ----- the words of the card facts -----
export const FACT_DIET: Record<string, Pair> = {
  meat: P('Wat dit eet: vleis (’n vleisvreter).', 'What it eats: meat (a carnivore).'),
  plants: P('Wat dit eet: plante (’n plantvreter).', 'What it eats: plants (a herbivore).'),
  fish: P('Wat dit eet: vis (’n visvreter).', 'What it eats: fish (a fish-eater).'),
  both: P('Wat dit eet: plante en vleis (’n alleseter).', 'What it eats: plants and meat (an omnivore).'),
  insects: P('Wat dit eet: insekte (’n insekvreter).', 'What it eats: insects (an insect-eater).'),
  nectar: P('Wat dit eet: nektar uit blomme.', 'What it eats: nectar from flowers.'),
};
export const FACT_HOME = P('Waar dit woon: {cont} ({hab}).', 'Where it lives: {cont} ({hab}).');
export const FACT_EXTINCT = P('Dit is uitgesterf: daar is niks meer van oor in die lewe nie.', 'It is extinct: there are none alive today.');
export const FACT_BABY = P('’n Baba word ’n {w} genoem.', 'A baby is called a {w}.');
export const FACT_GROUP = P('’n Groep word ’n {w} genoem.', 'A group is called a {w}.');
export const CONT_NAME: Record<string, Pair> = {
  africa: P('Afrika', 'Africa'), asia: P('Asië', 'Asia'), europe: P('Europa', 'Europe'), 'north-america': P('Noord-Amerika', 'North America'), 'south-america': P('Suid-Amerika', 'South America'),
  oceania: P('Oseanië', 'Oceania'), antarctica: P('Antarktika', 'Antarctica'), arctic: P('die Noordpoolgebied', 'the Arctic'), ocean: P('die oseane', 'the oceans'), world: P('die hele wêreld', 'all over the world'),
};
export const HAB_NAME: Record<string, Pair> = {
  savanna: P('savanne', 'savanna'), forest: P('woud', 'forest'), jungle: P('oerwoud', 'jungle'), desert: P('woestyn', 'desert'), arctic: P('ys en sneeu', 'ice and snow'), ocean: P('see', 'sea'),
  wetland: P('vleiland', 'wetland'), grass: P('grasveld', 'grassland'), rock: P('rotse en berge', 'rocks and mountains'), aviary: P('bome en lug', 'treetops and sky'), reptile: P('warm plekke', 'warm places'), farm: P('plaas', 'farm'),
};
export const GROUP_NAME: Record<string, Pair> = {
  africa: P('Afrika', 'Africa'), asia: P('Asië', 'Asia'), europe: P('Europa', 'Europe'), oceania: P('Oseanië', 'Oceania'), americas: P('Amerika', 'The Americas'), polar: P('Pole', 'Polar'),
  ocean: P('Oseaan', 'Ocean'), birds: P('Voëls', 'Birds'), reptiles: P('Reptiele', 'Reptiles'), prehistoric: P('Voor die mens', 'Long ago'),
};
