// Written words on the farm that are not spoken (so they need no voice clip): the names of the care tools, the card of the
// daily tasks, and the line for the parents' report. They join the rest in i18n.ts (UI).
type Pair = { af: string; en: string };
const P = (af: string, en: string): Pair => ({ af, en });

export const FARM_UI = {
  farmCareCan: P('Gieter: sleep dit oor plante wat dors is', 'Watering can: drag it over thirsty plants'),
  farmCareBrush: P('Borsel: vryf dit oor ’n dier', 'Brush: rub it over an animal'),
  farmCareOn: P('In jou hand. Vryf oor die plaas, tik weer om dit neer te sit.', 'In your hand. Rub over the farm, tap again to put it down.'),
  farmCareHold: P('Hou ’n dier vas om dit te streel', 'Hold an animal to pet it'),
  farmDailyTitle: P('Plaastake vandag', 'Farm tasks today'),
  farmDailyTool: P('Vandag', 'Today'),
  farmDailyHint: P('Drie klein take, elke dag nuut. Jy kry water of hout as jy klaar is.', 'Three small tasks, new every day. You get water or wood when you finish.'),
  farmDailyAll: P('Al drie klaar: bonus!', 'All three done: bonus!'),
  farmDailyDone: P('Klaar!', 'Done!'),
  farmJobToday: P('Vandag se taak', 'Job of the day'),
  reportFarm: P('Plaas', 'Farm'),
  reportFarmLine: P('Vlak {level}; {water} water met leer verdien; {tasks} plaastake klaar ({days} dae met al drie)', 'Level {level}; {water} water earned by learning; {tasks} farm tasks done ({days} days with all three)'),
  reportFarmNone: P('Nog nie begin nie', 'Not started yet'),
  // the animal's checklist, the pen card and the ready pen
  farmNeedFood: P('Kos', 'Food'),
  farmNeedHome: P('Kampie', 'Pen'),
  farmNeedRoom: P('Plek', 'Room'),
  farmNeedCollect: P('Vat af', 'Collect'),
  farmNeedBrush: P('Borsel', 'Brush'),
  farmFix: P('Maak reg', 'Fix it'),
  farmFoodFrom: P('Kom van', 'Comes from'),
  farmInStore: P('in die stoor', 'in the store'),
  farmPenTiles: P('{n} oop blokkies', '{n} open squares'),
  farmNoPenNeeded: P('Het nie ’n kampie nodig nie', 'Does not need a pen'),
  farmReadyPen: P('Bou ’n kampie wat pas', 'Build a ready pen'),
  farmPlaceIt: P('Sit neer', 'Place it'),
  farmNoSpacePen: P('Daar is nie oop grond vir ’n kampie nie. Skuif goed, of koop grond.', 'There is no open ground for a pen. Move things, or buy land.'),
  farmPenCard: P('Kampie', 'Pen'),
  farmPenEmpty: P('Nog geen diere hier nie', 'No animals here yet'),
  farmMoveTogether: P('Skuif saam', 'Move together'),
  farmUndo: P('Terug', 'Undo'),
  farmHintTick: P('Goed so! Tik op die groen regmerkie.', 'Good! Tap the green tick.'),
  farmHintNoFit: P('Dit pas nie hier nie. Tik op ’n oop plek.', 'It does not fit here. Tap an open spot.'),
  farmHintMore: P('Tik op nog goed, of op die groen regmerkie.', 'Tap more things, or the green tick.'),
  farmHintHold: P('Wenk: hou iets vas en sleep dit.', 'Tip: hold something and drag it.'),
  farmFitAll: P('Wys alles', 'Show all'),
} satisfies Record<string, Pair>;
