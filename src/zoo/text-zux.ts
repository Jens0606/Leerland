// Words of the zoo ux batch: the fence card (make a pen bigger or smaller, change the fence of the whole pen), the animal's fact button and its food card.
// All of them are shown and none is spoken, except the sentence "The lion eats meat." (eatsay.ts) and the animals' facts (facts/), which are in the voice list.
type Pair = { af: string; en: string };
const P = (af: string, en: string): Pair => ({ af, en });

export const ZUX_UI = {
  // the fence card and its buttons
  zuxFence: P('Heining', 'Fence'),
  zuxFenceTitle: P('Heining en grootte', 'Fence and size'),
  zuxFenceAbout: P('Maak die hok groter of kleiner, of kies ’n ander heining vir die hele hok.', 'Make the pen bigger or smaller, or pick a different fence for the whole pen.'),
  zuxBigger: P('Groter', 'Bigger'),
  zuxSmaller: P('Kleiner', 'Smaller'),
  zuxSize: P('Hok: {w} × {h} blokkies', 'Pen: {w} × {h} tiles'),
  zuxNow: P('Nou', 'Now'),
  zuxType: P('Soort heining', 'Fence type'),
  zuxTypeBuy: P('Kies · {money}', 'Choose · {money}'),
  zuxTypeBack: P('Kies · kry {money} terug', 'Choose · get {money} back'),
  zuxTypeFree: P('Kies', 'Choose'),
  zuxWeaker: P('Let op: ’n swakker heining kan diere onveilig maak.', 'Careful: a weaker fence can make animals unsafe.'),
  zuxNoWall: P('Hierdie hok het nie ’n heining wat jy kan verander nie.', 'This pen has no fence that you can change.'),
  zuxDetails: P('Diere', 'Animals'),
  // growing and shrinking on the map
  zuxFitGrow: P('Kies ’n kant om ’n ry by te bou. Groen is nuwe grond.', 'Pick a side to add a row. Green is new ground.'),
  zuxFitShrink: P('Kies ’n kant om ’n ry weg te neem. Groen is wat jy teruggee.', 'Pick a side to take a row away. Green is what you give back.'),
  zuxFitStay: P('Diere en goed bly waar hulle is.', 'Animals and things stay where they are.'),
  zuxFitCost: P('{money}', '{money}'),
  zuxFitGain: P('+{money} terug', '+{money} back'),
  zuxFitSide: P('{arrow} {what}', '{arrow} {what}'),
  zuxFitBlocked: P('Kan nie: {why}', 'Cannot: {why}'),
  zuxFitDo: P('Doen dit', 'Do it'),
  // the fact button on an animal card
  zuxFact: P('Feit', 'Fact'),
  zuxFactAgain: P('Sê die feit weer, of tik weer vir die volgende een', 'Say the fact again, or tap again for the next one'),
  // the food card
  zuxFeedTitle: P('Kos vir {name}', 'Food for {name}'),
  zuxFeedHelp: P('Tik op ’n kos om dit in die voerbak te sit.', 'Tap a food to put it in the trough.'),
  zuxFeedHelpHand: P('Daar is geen voerbak nie. Tik op ’n kos om dit uit jou hand te gee.', 'There is no trough. Tap a food to give it by hand.'),
  zuxHungry: P('Honger!', 'Hungry!'),
  zuxOkFed: P('Nie honger nie', 'Not hungry'),
  zuxFull: P('Vol!', 'Full!'),
  zuxInTrough: P('In die voerbak: {n}%', 'In the trough: {n}%'),
  zuxNotInTrough: P('Nie in die voerbak nie', 'Not in the trough'),
  zuxNoTrough: P('Geen voerbak nie', 'No trough'),
  zuxFilled: P('Die voerbak is vol {food}. Die diere sal gou eet.', 'The trough is full of {food}. The animals will eat soon.'),
  zuxHandWait: P('Wag ’n bietjie voor die volgende happie.', 'Wait a little before the next bite.'),
  zuxHandEnough: P('Genoeg happies vir vandag.', 'Enough bites for today.'),
  zuxPlaceTrough: P('Sit ’n voerbak neer', 'Place a trough'),
  zuxPlaceHint: P('’n Voerbak hou kos vir al die diere in die hok.', 'A trough keeps food for all the animals in the pen.'),
  zuxTroughs: P('Voerbakke in die hok: {n}', 'Troughs in this pen: {n}'),
  // the two rows of filters above the animals (build menu and animal book)
  zuxKind: P('Soort', 'Kind'),
  zuxLives: P('Woon in', 'Lives in'),
  zuxKindMammals: P('Landsoogdiere', 'Land mammals'),
  zuxKindBirds: P('Voëls', 'Birds'),
  zuxKindReptiles: P('Reptiele en paddas', 'Reptiles and frogs'),
  zuxKindOcean: P('Seediere', 'Sea animals'),
  zuxKindPrehistoric: P('Uitgestorwe diere', 'Extinct animals'),
  zuxSpaceN: P('Neem plek: {n}', 'Takes space: {n}'),
  zuxSpaceFree: P('Neem geen plek', 'Takes no space'),
  zuxPlanSize: P('Minstens {n} by {n} blokkies', 'At least {n} by {n} blocks'),
  zuxPlanFor: P('Goed vir: {name}', 'Good for: {name}'),
  zuxUpkeep: P('Kos {n} per dag om te hou', 'Costs {n} a day to keep'),
} as const satisfies Record<string, Pair>;
