// Words of the friendly meerkat guide and of the Learning Bonus Day. They join ZOO_SAY / ZOO_UI (text.ts), so each is also a voice clip
// (except the test-tool label, which is for grown-ups).
type Pair = { af: string; en: string };
const P = (af: string, en: string): Pair => ({ af, en });

export const MK_SAY = {
  mkGuideName: P('Meerkat die gids', 'Meerkat the guide'),
  mkGuideOn: P('Gids aan', 'Guide on'),
  mkGuideOff: P('Gids af', 'Guide off'),
  mkGuideHelp: P('Die meerkat gee kort wenke terwyl jy speel.', 'The meerkat gives short tips while you play.'),
  // the hints (what the meerkat says)
  mkHello: P('Hallo! Ek is Meerkat, jou gids. Ek gee jou wenke.', 'Hi! I am Meerkat, your guide. I will give you tips.'),
  mkNoAnimals: P('Bou ’n heining en kry jou eerste dier!', 'Build a fence and get your first animal!'),
  mkNoPath: P('Gaste stap net op paaie. Lê ’n pad langs die hok, anders sien hulle niks nie!', 'Guests only walk on paths. Lay a path next to the pen, or they cannot see anything!'),
  mkNeedHome: P('Tik op die hok om te sien wat jou diere nog kort.', 'Tap the pen to see what your animals still need.'),
  mkNoToilet: P('Gaste het ’n toilet nodig. Bou een!', 'Guests need a toilet. Build one!'),
  mkNoFood: P('Gaste raak honger. Bou ’n kos-kraampie!', 'Guests get hungry. Build a food stall!'),
  mkHungry: P('’n Dier is honger. Tik op sy hok om dit te voer, of huur ’n oppasser.', 'An animal is hungry. Tap its enclosure to feed it, or hire a keeper.'),
  mkSad: P('’n Dier is hartseer. Gee dit meer plek, water of ’n maat.', 'An animal is sad. Give it more room, water or a friend.'),
  mkSick: P('’n Dier is siek. Huur ’n veearts!', 'An animal is sick. Hire a vet!'),
  mkLitter: P('Daar is rommel op die paaie. Huur ’n skoonmaker.', 'There is litter on the paths. Hire a cleaner.'),
  mkPricey: P('Die kaartjie is te duur. Maak dit goedkoper, dan kom meer gaste.', 'The ticket is too expensive. Make it cheaper and more guests will come.'),
  mkLowMoney: P('Jou dollars is min. Gaan leer op die eiland om meer te verdien!', 'You are low on dollars. Go and learn on the island to earn more!'),
  mkClosing: P('Die dieretuin maak gou toe. Die gaste gaan bietjie huis toe.', 'The zoo closes soon. The guests will go home.'),
  mkGoals: P('Kyk na die Doelwitte. Daar is een naby!', 'Look at Goals. One is very close!'),
  mkStars: P('Gelukkige diere, skoon paaie en baie om te sien gee meer sterre.', 'Happy animals, clean paths and lots to see give more stars.'),
  mkNothing: P('Niks meer om te doen nie? Gaan leer op die eiland en verdien dollars!', 'Nothing to do? Go and learn on the island to earn dollars!'),
  // the Learning Bonus Day
  mkBonusDay: P('Leer-Bonusdag!', 'Learning Bonus Day!'),
  mkBonusStart: P('Ekstra gaste kom kuier, want jy het so mooi geleer!', 'Extra guests are coming, because you learned so well!'),
  mkBonusEnd: P('Die bonusgaste was bly!', 'The bonus guests were happy!'),
  mkBonusBye: P('Die bonusgaste het huis toe gegaan.', 'The bonus guests went home.'),
} satisfies Record<string, Pair>;

export const MK_UI = {
  fbEvBonus: P('Leer-Bonusdag', 'Learning Bonus Day'),
} satisfies Record<string, Pair>;
