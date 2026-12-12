// Words for opening hours and the night zoo, events, the new staff, the guests' sentences' card, and the
// conservation centre. They join ZOO_SAY / ZOO_UI (text.ts), so each child-facing one is also a voice clip.
// (The sentences the guests say are in talk.ts, the true facts about animals in rescue.ts.)
type Pair = { af: string; en: string };
const P = (af: string, en: string): Pair => ({ af, en });

export const FB_SAY = {
  // opening hours
  fbHoursTitle: P('Openingstye', 'Opening hours'),
  fbHoursHelp: P('Gaste kom in die oggend en gaan huis toe wanneer die dieretuin toemaak. Die diere word altyd versorg.', 'Guests come in the morning and go home when the zoo closes. The animals are always looked after.'),
  fbOpens: P('Maak oop', 'Opens'),
  fbCloses: P('Maak toe', 'Closes'),
  fbOpenTag: P('Oop tot', 'Open until'),
  fbClosedTag: P('Toe, oop om', 'Closed, opens at'),
  fbNightTag: P('Nag-dieretuin oop', 'Night Zoo open'),
  fbHoursOpenToast: P('Die dieretuin is oop!', 'The zoo is open!'),
  fbHoursClosedToast: P('Die dieretuin is toe. Die gaste gaan huis toe.', 'The zoo is closed. The guests are going home.'),
  fbNightOpenToast: P('Die Nag-dieretuin is oop!', 'The Night Zoo is open!'),
  fbShiftWorks: P('Werk', 'Works'),
  fbShiftAlways: P('Werk heeldag: die diere kry altyd sorg.', 'Works all day: the animals are always cared for.'),
  fbShiftHome: P('Is huis toe tot die dieretuin weer oopmaak.', 'Has gone home until the zoo opens again.'),
  // the night zoo
  fbNightTitle: P('Nag-dieretuin', 'Night Zoo'),
  fbNightHelp: P('Na toemaaktyd kan gaste in die donker kom kyk, met lampe langs die paaie. Nagdiere is wakker en die ander slaap.', 'After closing time guests can visit in the dark, with lamps along the paths. Night animals are awake and the others sleep.'),
  fbNightOn: P('Nag-dieretuin aan', 'Night Zoo on'),
  fbNightOff: P('Nag-dieretuin af', 'Night Zoo off'),
  fbNightTicket: P('Nagkaartjie', 'Night ticket'),
  fbNightNeedBuilding: P('Bou eers die Nag-dieretuin (onder Pret).', 'First build the Night Zoo (under Fun).'),
  fbNightNeedLamps: P('Sit meer lamppale langs die paaie.', 'Put more lamp posts along the paths.'),
  fbNightNeedTime: P('Maak vroeër toe, sodat daar tyd vir die nag is.', 'Close earlier, so there is time for the night.'),
  fbNightReady: P('Alles is reg vir die nag!', 'Everything is ready for the night!'),
  fbAboutNight: P('Die Nag-dieretuin laat gaste ná toemaaktyd in die donker kom kyk. Hulle betaal ’n nagkaartjie.', 'The Night Zoo lets guests come and look in the dark after closing time. They pay a night ticket.'),
  // events
  fbBabyNameIt: P('Gee hom ’n naam!', 'Give it a name!'),
  fbBabyBonus: P('Babageskenk', 'Baby bonus'),
  fbHolidayChristmas: P('Geseënde Kersfees! Die dieretuin is versier.', 'Merry Christmas! The zoo is decorated.'),
  fbHolidayEaster: P('Geseënde Paasfees! Soek die paaseiers en tik op hulle.', 'Happy Easter! Find the Easter eggs and tap them.'),
  fbHolidayHeritage: P('Gelukkige Erfenisdag! Braai en vlae!', 'Happy Heritage Day! Braai and flags!'),
  fbHolidayNewyear: P('Gelukkige nuwe jaar! Kyk na die vuurwerke!', 'Happy New Year! Look at the fireworks!'),
  fbEggsHidden: P('Paaieiers is weggesteek!', 'Easter eggs are hidden!'),
  fbEggFound: P('Paaiei gevind!', 'Egg found!'),
  fbEggsAll: P('Al die eiers is gevind! Wonderlik!', 'All the eggs are found! Wonderful!'),
  fbTripArrive: P('Die skoolbus het aangekom! Twintig kinders en hul juffrou kom kyk na die diere.', 'The school bus has arrived! Twenty children and their teacher have come to see the animals.'),
  fbTripFact: P('Die juffrou vertel die klas:', 'The teacher tells the class:'),
  fbTripHappy: P('Die kinders het dit geniet! Die juffrou los ’n fooitjie.', 'The children loved it! The teacher leaves a tip.'),
  fbTripBye: P('Die skoolbus is weg. Dankie vir die besoek!', 'The school bus has left. Thanks for having us!'),
  // the new staff
  fbStaffDidSecurity: P('gaste gekalmeer', 'guests calmed'),
  fbStaffDidPhotographer: P('foto’s geneem', 'photos taken'),
  fbStaffDidMascot: P('gaste opgevrolik', 'guests cheered up'),
  fbStaffDidTours: P('toere gegee', 'tours given'),
  fbTour: P('Het jy geweet?', 'Did you know?'),
  // what a guest says
  fbSays: P('Sê', 'Says'),
  fbHearAgain: P('Hoor weer', 'Hear again'),
  // the conservation centre
  fbRescueTitle: P('Reddingsdier', 'Rescued animal'),
  fbRescueOffer: P('Iemand het ’n beseerde dier gevind. Kan jy dit versorg?', 'Someone found a hurt animal. Can you look after it?'),
  fbRescueArrived: P('’n Beseerde dier soek hulp by die bewaringsentrum!', 'A hurt animal needs help at the conservation centre!'),
  fbRescueTake: P('Neem dit in', 'Take it in'),
  fbRescueLater: P('Nie nou nie', 'Not now'),
  fbRescueCare: P('Gee sorg', 'Give care'),
  fbRescueRest: P('Laat dit bietjie rus', 'Let it rest a little'),
  fbRescueMeter: P('Beter word', 'Getting better'),
  fbRescueVet: P('Die veearts help om gouer beter te word.', 'The vet helps it to get better faster.'),
  fbRescueNoVet: P('’n Veearts maak dit baie vinniger.', 'A vet makes it much faster.'),
  fbRescueWell: P('is weer gesond! Tyd om dit vry te laat.', 'is well again! Time to set it free.'),
  fbRescueRelease: P('Laat vry in die wild', 'Release to the wild'),
  fbRescueReleased: P('is vry in die wild!', 'is free in the wild!'),
  fbRescueNone: P('Geen dier word nou versorg nie. Soms word ’n beseerde dier gebring.', 'No animal is being cared for now. Sometimes a hurt animal is brought in.'),
  fbRescueNurse: P('Versorg', 'Nurse'),
  fbAboutCentre: P('Die dierehospitaal en bewaringsentrum versorg beseerde diere van die wild. Daarna laat jy hulle vry.', 'The animal hospital and conservation centre nurses hurt wild animals. Then you set them free.'),
  // the sticker and goals
  fbGoalRelease1: P('Laat ’n gered dier vry', 'Set a rescued animal free'),
  fbGoalRelease5: P('Laat 5 gered diere vry', 'Set 5 rescued animals free'),
  fbGoalTrip: P('Ontvang ’n skoolbus vol kinders', 'Welcome a school bus full of children'),
  fbGoalNight: P('Maak die Nag-dieretuin oop', 'Open the Night Zoo'),
  fbGoalTours: P('Gee 10 toere met ’n gids', 'Give 10 tours with a guide'),
} satisfies Record<string, Pair>;

/** Words for grown-ups (the test tools): shown, never spoken. */
export const FB_UI = {
  testZooEvents: P('Probeer ’n geleentheid in die dieretuin', 'Try an event in the zoo'),
  fbEvChristmas: P('Kersfees', 'Christmas'),
  fbEvEaster: P('Paasfees', 'Easter'),
  fbEvHeritage: P('Erfenisdag', 'Heritage Day'),
  fbEvNewyear: P('Nuwejaar', 'New Year'),
  fbEvTrip: P('Skooluitstappie', 'School trip'),
  fbEvBaby: P('Babadier', 'Baby animal'),
  fbEvRescue: P('Reddingsdier', 'Rescued animal'),
  fbEvNone: P('Terug na die datum', 'Back to the date'),
} satisfies Record<string, Pair>;
