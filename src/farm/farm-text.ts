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
} satisfies Record<string, Pair>;
