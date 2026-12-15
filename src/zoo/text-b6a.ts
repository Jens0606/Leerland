// Words of batch 6, part a: wall levels and colours, and moving a whole enclosure. All are shown and none is spoken (no new voice clips).
type Pair = { af: string; en: string };
const P = (af: string, en: string): Pair => ({ af, en });

export const B6A_UI = {
  // walls
  b6aWallTitle: P('Muur', 'Wall'),
  b6aWallLevel: P('Vlak {n}', 'Level {n}'),
  b6aWallNow: P('Muur: {name}', 'Wall: {name}'),
  b6aWallUp: P('Gradeer muur op na {name} · {cost}', 'Upgrade wall to {name} · {cost}'),
  b6aWallMax: P('Die sterkste muur! Niks meer om op te gradeer nie.', 'The strongest wall! Nothing left to upgrade.'),
  b6aWallStars: P('Nodig: {n} sterre', 'Needs {n} stars'),
  b6aWallMoney: P('Nog nie genoeg dollars nie.', 'Not enough dollars yet.'),
  b6aWallDone: P('Muur opgegradeer: {name}!', 'Wall upgraded: {name}!'),
  b6aWallSpecial: P('Hierdie hok het ’n spesiale muur (glas, net of grag). Dit word nie opgegradeer nie.', 'This pen has a special wall (glass, mesh or moat). It cannot be upgraded.'),
  b6aWallMixed: P('Party stukke van die muur is spesiaal en bly soos hulle is.', 'Some pieces of the wall are special and stay as they are.'),
  b6aWallNeedOk: P('Die muur is sterk genoeg vir hierdie diere.', 'The wall is strong enough for these animals.'),
  b6aWallNeedBad: P('Hierdie diere is veiliger met ’n muur van vlak {n} ({name}).', 'These animals are safer with a level {n} wall ({name}).'),
  b6aNeedStrong: P('Sterk muur (vlak {n})', 'Strong wall (level {n})'),
  b6aTipStrong: P('Gradeer die muur op in die hok se kaart.', 'Upgrade the wall on the pen card.'),
  b6aColour: P('Kleur van die muur', 'Wall colour'),
  b6aColourSet: P('Muur geverf: {name}.', 'Wall painted: {name}.'),
  b6aTiles: P('{n} muurstukke', '{n} wall pieces'),
  // moving a pen
  b6aMove: P('Skuif hok', 'Move pen'),
  b6aMoving: P('Skuif hok {n}', 'Moving pen {n}'),
  b6aMoveHint: P('Sleep die hok of tik waar dit moet kom. Groen: reg. Rooi: nie hier nie.', 'Drag the pen, or tap where it should go. Green: fine. Red: not here.'),
  b6aMoveDone: P('Hok geskuif!', 'Pen moved!'),
  b6aMoveBack: P('Die hok bly waar dit was.', 'The pen stays where it was.'),
  b6aMoveSame: P('Die hok is nog op dieselfde plek.', 'The pen is still in the same place.'),
  b6aWhyLand: P('Dit is nie jou grond nie.', 'That is not your land.'),
  b6aWhyPath: P('Daar is ’n pad. Maak dit eers toe of kies ’n ander plek.', 'There is a path there. Pick another place.'),
  b6aWhyTaken: P('Daar is al iets daar: ’n ding of ’n ander hok.', 'Something is already there: a thing or another pen.'),
  b6aWhyEntrance: P('Die ingang moet oop bly.', 'The entrance must stay free.'),
  b6aWhyOpen: P('Hierdie hok het nie sy eie muur aan alle kante nie en kan nie skuif nie.', 'This pen has no wall of its own on every side, so it cannot be moved.'),
  b6aWhyNothing: P('Daar is niks om te skuif nie.', 'There is nothing to move.'),
} satisfies Record<string, Pair>;
