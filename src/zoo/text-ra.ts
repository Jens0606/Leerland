// Words of the reworked zoo screen (shop drawer, pins, placement buttons, top bar). All of them are shown, none is spoken (so there are no new voice clips).
type Pair = { af: string; en: string };
const P = (af: string, en: string): Pair => ({ af, en });

export const RA_UI = {
  raShop: P('Winkel', 'Shop'),
  raNew: P('Nuut', 'New'),
  raOwned: P('{n}/{all} besit', 'Owned {n}/{all}'),
  raOwnedN: P('Jy het {n}', 'You have {n}'),
  raLevel: P('Vlak {n}', 'Level {n}'),
  raDragHelp: P('Sleep ’n kaartjie in die dieretuin of tik daarop.', 'Drag a card into the zoo, or tap it.'),
  raTabEnclosures: P('Hokke', 'Enclosures'),
  raTabBuildings: P('Geboue', 'Buildings'),
  raTabDecor: P('Versiering', 'Decorations'),
  raHappyGuests: P('Gelukkige gaste', 'Happy guests'),
  raLevelBar: P('Vlak en sterre', 'Level and stars'),
  raPinFood: P('Hierdie hok het kos nodig.', 'This pen needs food.'),
  raPinClean: P('Hierdie hok moet skoongemaak word.', 'This pen needs cleaning.'),
  raPinSick: P('’n Dier hier voel siek.', 'An animal here feels unwell.'),
  raConfirm: P('Plaas dit hier', 'Place it here'),
  raCancel: P('Kanselleer', 'Cancel'),
  raDropHere: P('Laat los waar jy dit wil hê.', 'Let go where you want it.'),
} satisfies Record<string, Pair>;
