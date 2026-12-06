// Every piece of text in the app, in Afrikaans and English.
//
// SAY holds what children see and hear: each entry is also a voice clip (see
// scripts/make-voice.py). UI holds text for grown-ups (the parents' area),
// which is shown but never spoken.

export type Lang = 'af' | 'en';
export const LANGS: Lang[] = ['af', 'en'];
export const LANG_NAME: Record<Lang, string> = { af: 'Afrikaans', en: 'English' };

type Pair = { af: string; en: string };
type Many = { af: string[]; en: string[] };

export const SAY = {
  whoPlays: { af: 'Wie speel vandag?', en: 'Who is playing today?' },
  chooseLevel: { af: 'Kies jou vlak.', en: 'Choose your level.' },
  age35: { af: 'Drie tot vyf jaar', en: 'Three to five years' },
  age68: { af: 'Ses tot agt jaar', en: 'Six to eight years' },
  age911: { af: 'Nege tot elf jaar', en: 'Nine to eleven years' },
  gentle: { af: 'Rustig', en: 'Gentle' },
  normal: { af: 'Net reg', en: 'Just right' },
  hard: { af: 'Uitdaging', en: 'Challenge' },
  play: { af: 'Speel!', en: 'Play!' },
  chooseIsland: { af: "Kies 'n eiland.", en: 'Choose an island.' },
  chooseGame: { af: "Kies 'n speletjie.", en: 'Choose a game.' },
  islandLetters: { af: 'Letter-eiland', en: 'Letter Island' },
  islandNumbers: { af: 'Syfer-eiland', en: 'Number Island' },
  islandThinking: { af: 'Dink-eiland', en: 'Thinking Island' },
  islandSoon: { af: 'Hierdie eiland word nog gebou.', en: 'This island is still being built.' },
  gameLetters: { af: 'Skryf letters', en: 'Write letters' },
  gameDigits: { af: 'Skryf syfers', en: 'Write numbers' },
  gameCount: { af: 'Tel saam', en: 'Count with me' },
  gameSums: { af: 'Somme', en: 'Sums' },
  gamePatterns: { af: 'Patrone', en: 'Patterns' },
  gameSounds: { af: 'Hoor die klank', en: 'Hear the sound' },
  gameFirst: { af: 'Eerste letter', en: 'First letter' },
  gameBuild: { af: 'Bou die woord', en: 'Build the word' },
  gameWrite: { af: 'Skryf die woord', en: 'Write the word' },
  gameCompare: { af: 'Meer of minder', en: 'More or less' },
  gamePlus: { af: 'Plus en minus', en: 'Plus and minus' },
  gameTables: { af: 'Maaltafels', en: 'Times tables' },
  gameFractions: { af: 'Breuke', en: 'Fractions' },
  gameClock: { af: 'Hoe laat is dit?', en: 'What time is it?' },
  gameMoney: { af: 'Geld', en: 'Money' },
  gameStories: { af: 'Woordsomme', en: 'Word sums' },
  gamePuzzles: { af: 'Getalraaisels', en: 'Number puzzles' },
  whichMore: { af: 'Watter kant het meer?', en: 'Which side has more?' },
  whichFewer: { af: 'Watter kant het minder?', en: 'Which side has fewer?' },
  whichBiggest: { af: 'Watter getal is die grootste?', en: 'Which number is the biggest?' },
  whichSmallest: { af: 'Watter getal is die kleinste?', en: 'Which number is the smallest?' },
  whichSign: { af: 'Watter teken pas hier?', en: 'Which sign fits here?' },
  isMoreThan: { af: 'is meer as', en: 'is more than' },
  isLessThan: { af: 'is minder as', en: 'is less than' },
  isEqualTo: { af: 'is gelyk aan', en: 'is equal to' },
  howManyTogether: { af: 'Hoeveel is dit saam?', en: 'How many is that altogether?' },
  howManyLeft: { af: 'Hoeveel bly oor?', en: 'How many are left?' },
  chooseTable: { af: "Kies 'n maaltafel.", en: 'Choose a times table.' },
  tableMix: { af: 'Deurmekaar', en: 'All mixed' },
  whichMissing: { af: 'Watter getal ontbreek?', en: 'Which number is missing?' },
  whichFraction: { af: 'Watter breuk is ingekleur?', en: 'Which fraction is coloured in?' },
  whichShows: { af: 'Watter prentjie wys', en: 'Which picture shows' },
  whichShowsFraction: { af: 'Watter prentjie wys hierdie breuk?', en: 'Which picture shows this fraction?' },
  howMuchIs: { af: 'Hoeveel is', en: 'How much is' },
  of: { af: 'van', en: 'of' },
  fractionBiggest: { af: 'Watter breuk is die grootste?', en: 'Which fraction is the biggest?' },
  fractionSmallest: { af: 'Watter breuk is die kleinste?', en: 'Which fraction is the smallest?' },
  fractionSame: { af: 'Watter breuk is net so groot?', en: 'Which fraction is just as big?' },
  whichClock: { af: 'Watter horlosie wys', en: 'Which clock shows' },
  whichClockTime: { af: 'Watter horlosie wys hierdie tyd?', en: 'Which clock shows this time?' },
  timeIn: { af: 'Hoe laat is dit oor', en: 'What time will it be in' },
  minutes: { af: 'minute', en: 'minutes' },
  minutesBetween: { af: 'Hoeveel minute gaan verby?', en: 'How many minutes go by?' },
  howMuchMoney: { af: 'Hoeveel geld is dit?', en: 'How much money is this?' },
  itCosts: { af: 'Dit kos', en: 'It costs' },
  rand: { af: 'rand', en: 'rand' },
  cents: { af: 'sent', en: 'cents' },
  payRight: { af: 'Betaal presies die regte bedrag.', en: 'Pay exactly the right amount.' },
  youPayWith: { af: 'Jy betaal met', en: 'You pay with' },
  howMuchChange: { af: 'Hoeveel kleingeld kry jy?', en: 'How much change do you get?' },
  costTogether: { af: 'Hoeveel kos dit saam?', en: 'How much do they cost together?' },
  whichTwoMake: { af: 'Watter twee maak saam', en: 'Which two together make' },
  whichTwoTimes: { af: 'Watter twee maal mekaar gee', en: 'Which two multiplied give' },
  pyramidRule: { af: 'Elke blok is die som van die twee onder hom.', en: 'Each brick is the sum of the two below it.' },
  machineRule: { af: 'Wat doen die masjien? Watter getal kom uit?', en: 'What does the machine do? Which number comes out?' },
  squareRule: { af: 'Elke ry, elke kolom en elke skuinslyn tel op tot dieselfde getal.', en: 'Every row, every column and every diagonal adds up to the same number.' },
  whichStartsSound: { af: 'Watter prentjie begin met die klank', en: 'Which picture starts with the sound' },
  whichStartsLetter: { af: 'Watter prentjie begin met hierdie letter?', en: 'Which picture starts with this letter?' },
  firstLetterOf: { af: 'Wat is die eerste letter van', en: 'What is the first letter of' },
  lastLetterOf: { af: 'Wat is die laaste letter van', en: 'What is the last letter of' },
  startsWith: { af: 'begin met', en: 'starts with' },
  endsWith: { af: 'eindig met', en: 'ends with' },
  chooseLetter: { af: "Kies 'n letter.", en: 'Choose a letter.' },
  chooseDigit: { af: "Kies 'n syfer.", en: 'Choose a number.' },
  traceLetter: { af: 'Trek die letter na.', en: 'Trace the letter.' },
  traceDigit: { af: 'Trek die syfer na.', en: 'Trace the number.' },
  startAtDot: { af: 'Begin by die groen kol.', en: 'Start at the green dot.' },
  writeLetter: { af: 'Skryf die letter self.', en: 'Write the letter yourself.' },
  writeDigit: { af: 'Skryf die syfer self.', en: 'Write the number yourself.' },
  watchFirst: { af: 'Kyk eers hoe dit gemaak word.', en: 'First watch how it is made.' },
  howMany: { af: 'Hoeveel is daar?', en: 'How many are there?' },
  whatNext: { af: 'Wat kom volgende?', en: 'What comes next?' },
  whatAnswer: { af: 'Wat is die antwoord?', en: 'What is the answer?' },
  theAnswerIs: { af: 'Die antwoord is', en: 'The answer is' },
  itIs: { af: 'Dit is', en: 'It is' },
  youDidIt: { af: 'Jy het dit gedoen!', en: 'You did it!' },
  stars1: { af: 'Een ster!', en: 'One star!' },
  stars2: { af: 'Twee sterre!', en: 'Two stars!' },
  stars3: { af: 'Drie sterre!', en: 'Three stars!' },
  newBest: { af: 'Nuwe rekord!', en: 'New record!' },
  timeUp: { af: 'Die tyd is om.', en: 'Time is up.' },
  again: { af: 'Weer', en: 'Again' },
  next: { af: 'Volgende', en: 'Next' },
  back: { af: 'Terug', en: 'Back' },
  done: { af: 'Klaar', en: 'Done' },
  plus: { af: 'plus', en: 'plus' },
  minus: { af: 'minus', en: 'minus' },
  times: { af: 'maal', en: 'times' },
  dividedBy: { af: 'gedeel deur', en: 'divided by' },
  // ----- My Farm -----
  farmTitle: { af: 'My Plaas', en: 'My Farm' },
  farmWelcome: {
    af: 'Welkom op jou plaas! Speel speletjies om sterre en water te verdien. Daarmee bou jy jou plaas.',
    en: 'Welcome to your farm! Play games to earn stars and water. With them you build your farm.',
  },
  farmTapField: { af: 'Tik op die akker om iets te plant.', en: 'Tap the field to plant something.' },
  farmWhatPlant: { af: 'Wat wil jy plant?', en: 'What do you want to plant?' },
  farmRipe: { af: 'Dit is ryp! Tik om te oes.', en: 'It is ripe! Tap to harvest.' },
  farmNoWater: { af: "Die water is op. Speel 'n speletjie om nog water te verdien.", en: 'The water is finished. Play a game to earn more water.' },
  farmNoStars: { af: "Jy het nie genoeg sterre nie. Speel 'n speletjie om sterre te verdien.", en: 'You do not have enough stars. Play a game to earn stars.' },
  farmLater: { af: 'Dit kom later, wanneer jou plaas gegroei het.', en: 'That comes later, when your farm has grown.' },
  farmHaveIt: { af: 'Jy het dit al.', en: 'You already have it.' },
  farmWhere: { af: 'Tik waar dit moet staan.', en: 'Tap where it should go.' },
  farmNoRoom: { af: 'Daar is nie plek nie. Koop eers meer grond.', en: 'There is no room. Buy more land first.' },
  farmHungry: { af: 'Hierdie dier is honger. Dit eet', en: 'This animal is hungry. It eats' },
  farmYum: { af: 'Lekker!', en: 'Yummy!' },
  farmShop: { af: 'Winkel', en: 'Shop' },
  farmJobs: { af: 'Take', en: 'Jobs' },
  farmOrders: { af: 'Bestellings', en: 'Orders' },
  farmKitchen: { af: 'Kombuis', en: 'Kitchen' },
  farmStore: { af: 'Stoor', en: 'Store' },
  farmAlbum: { af: 'Album', en: 'Album' },
  farmMove: { af: 'Skuif', en: 'Move' },
  farmLevel: { af: 'Vlak', en: 'Level' },
  catPlants: { af: 'Plante', en: 'Plants' },
  catAnimals: { af: 'Diere', en: 'Animals' },
  catBuildings: { af: 'Geboue', en: 'Buildings' },
  catFun: { af: 'Pret', en: 'Fun' },
  farmPutAwayThings: { af: 'Gebêre', en: 'Put away' },
  farmLevelUp: { af: 'Jou plaas het gegroei! Daar is nuwe goed in die winkel.', en: 'Your farm has grown! There are new things in the shop.' },
  farmNewLand: { af: 'Jou plaas is nou groter!', en: 'Your farm is bigger now!' },
  farmBuyLand: { af: 'Wil jy hierdie grond koop?', en: 'Do you want to buy this land?' },
  farmOrderDone: { af: 'Dankie! Die bestelling is afgelewer.', en: 'Thank you! The order has been delivered.' },
  farmOrderNeed: { af: 'Jy het nog nie alles vir hierdie bestelling nie.', en: 'You do not have everything for this order yet.' },
  farmJobDone: { af: 'Taak klaar! Hier is jou beloning.', en: 'Job done! Here is your reward.' },
  farmJobNotYet: { af: 'Hierdie taak is nog nie klaar nie.', en: 'This job is not finished yet.' },
  farmJobIsland: { af: 'Speel op', en: 'Play on' },
  farmJobStars: { af: 'Verdien sterre.', en: 'Earn stars.' },
  farmJobThree: { af: 'Kry drie sterre in een rondte.', en: 'Get three stars in one round.' },
  farmJobGames: { af: 'Speel verskillende speletjies.', en: 'Play different games.' },
  farmJobsHint: { af: 'Doen hierdie take in die speletjies. Jy kry water daarvoor.', en: 'Do these jobs in the games. You get water for them.' },
  farmNewMedal: { af: "Jy het 'n medalje gewen!", en: 'You have won a medal!' },
  farmBigger: { af: 'Bou groter', en: 'Build bigger' },
  farmPutAway: { af: 'Bêre', en: 'Put away' },
  farmMoveHint: { af: "Tik op iets, en dan op 'n oop plek.", en: 'Tap something, then tap an empty spot.' },
  farmCooked: { af: 'Dit is klaar!', en: 'It is ready!' },
  farmCookNeed: { af: 'Jy het nog nie alles hiervoor nie.', en: 'You do not have everything for this yet.' },
  farmPlay: { af: "Speel 'n speletjie", en: 'Play a game' },
  farmWaterEarned: { af: 'Water vir jou plaas!', en: 'Water for your farm!' },
  farmEmptyStore: { af: 'Jou stoor is nog leeg.', en: 'Your store is still empty.' },
  farmMedals: { af: 'Medaljes', en: 'Medals' },
  noteRain: { af: 'Gee na elke rondte ekstra water.', en: 'Gives extra water after every round.' },
  noteBarn: { af: 'Diere gee dubbeld.', en: 'Animals give double.' },
  noteSilo: { af: 'Elke oes gee een ekstra.', en: 'Every harvest gives one extra.' },
  noteOven: { af: 'Kook kos in die kombuis.', en: 'Cook food in the kitchen.' },
  noteTractor: { af: 'Oes en gee water met een tik.', en: 'Harvests and waters with one tap.' },
  notePet: { af: "'n Troeteldier wat van lekkernye hou.", en: 'A pet that loves a treat.' },

  // ----- Thinking Island -----
  gameFind: { af: 'Vind dit', en: 'Find it' },
  gameOdd: { af: 'Watter een pas nie?', en: 'Odd one out' },
  gameSort: { af: 'Sorteer', en: 'Sorting' },
  gameMemory: { af: 'Geheue', en: 'Memory' },
  gameShapes: { af: 'Vorms', en: 'Shapes' },
  gameMaze: { af: 'Doolhof', en: 'Maze' },
  gameLogic: { af: 'Dinkraaisels', en: 'Brain teasers' },
  gameRobot: { af: 'Programmeer die robot', en: 'Program the robot' },
  findWhere: { af: 'Waar is die', en: 'Where is the' },
  findShadow: { af: 'Wie se skaduwee is dit?', en: 'Whose shadow is this?' },
  findPart: { af: "Dit is 'n stukkie van 'n prentjie. Wat is dit?", en: 'This is a little piece of a picture. What is it?' },
  askAnimal: { af: "Watter een is 'n dier?", en: 'Which one is an animal?' },
  askFood: { af: 'Watter een kan jy eet?', en: 'Which one can you eat?' },
  askVehicle: { af: "Watter een is 'n voertuig?", en: 'Which one is a vehicle?' },
  askClothes: { af: 'Watter een trek jy aan?', en: 'Which one do you wear?' },
  askBody: { af: 'Watter een is deel van jou lyf?', en: 'Which one is part of your body?' },
  askToy: { af: 'Watter een is speelgoed?', en: 'Which one is a toy?' },
  askFruit: { af: "Watter een is 'n vrug?", en: 'Which one is a fruit?' },
  askFarm: { af: "Watter een bly op 'n plaas?", en: 'Which one lives on a farm?' },
  askWild: { af: "Watter een is 'n wilde dier?", en: 'Which one is a wild animal?' },
  askSea: { af: 'Watter een bly in die see?', en: 'Which one lives in the sea?' },
  askBird: { af: "Watter een is 'n voël?", en: 'Which one is a bird?' },
  askLand: { af: 'Watter een bly op land?', en: 'Which one lives on land?' },
  groupAnimals: { af: 'diere', en: 'animals' },
  groupFood: { af: 'kos', en: 'food' },
  groupOtherFood: { af: 'ander kos', en: 'other food' },
  groupVehicles: { af: 'voertuie', en: 'vehicles' },
  groupClothes: { af: 'klere', en: 'clothes' },
  groupBody: { af: 'die lyf', en: 'the body' },
  groupToys: { af: 'speelgoed', en: 'toys' },
  groupFruit: { af: 'vrugte', en: 'fruit' },
  groupFarm: { af: 'plaasdiere', en: 'farm animals' },
  groupWild: { af: 'wilde diere', en: 'wild animals' },
  groupSea: { af: 'seediere', en: 'sea animals' },
  groupBirds: { af: 'voëls', en: 'birds' },
  groupLand: { af: 'landdiere', en: 'land animals' },
  oddAsk: { af: 'Watter een pas nie by die ander nie?', en: 'Which one does not belong with the others?' },
  sortAsk: { af: 'Sit elkeen in die regte mandjie.', en: 'Put each one in the right basket.' },
  sortHow: { af: "Tik eers op 'n prentjie, en dan op die mandjie.", en: 'Tap a picture first, and then the basket.' },
  numEven: { af: 'ewe getalle', en: 'even numbers' },
  numOdd: { af: 'onewe getalle', en: 'odd numbers' },
  numSmall: { af: 'kleiner as 50', en: 'smaller than 50' },
  numBig: { af: 'groter as 50', en: 'bigger than 50' },
  numPrime: { af: 'priemgetalle', en: 'prime numbers' },
  numNotPrime: { af: 'nie priemgetalle nie', en: 'not prime numbers' },
  numInTable: { af: 'in die maaltafel van', en: 'in the times table of' },
  numOthers: { af: 'al die ander', en: 'all the others' },
  colourRed: { af: 'rooi', en: 'red' },
  colourBlue: { af: 'blou', en: 'blue' },
  colourYellow: { af: 'geel', en: 'yellow' },
  colourGreen: { af: 'groen', en: 'green' },
  colourPurple: { af: 'pers', en: 'purple' },
  colourOrange: { af: 'oranje', en: 'orange' },
  shapeCircle: { af: 'sirkel', en: 'circle' },
  shapeSquare: { af: 'vierkant', en: 'square' },
  shapeTriangle: { af: 'driehoek', en: 'triangle' },
  shapeStar: { af: 'ster', en: 'star' },
  shapeHeart: { af: 'hart', en: 'heart' },
  shapeRectangle: { af: 'reghoek', en: 'rectangle' },
  shapeOval: { af: 'ovaal', en: 'oval' },
  shapeDiamond: { af: 'ruit', en: 'diamond' },
  shapePentagon: { af: 'vyfhoek', en: 'pentagon' },
  shapeHexagon: { af: 'seshoek', en: 'hexagon' },
  shapeOctagon: { af: 'agthoek', en: 'octagon' },
  memoryPairs: { af: 'Soek twee wat dieselfde is.', en: 'Find two that are the same.' },
  memoryLook: { af: 'Kyk mooi na die prentjies. Tik die oog wanneer jy klaar is.', en: 'Look closely at the pictures. Tap the eye when you are ready.' },
  memoryGone: { af: 'Watter een is weg?', en: 'Which one is gone?' },
  shapeWhich: { af: 'Watter een is die', en: 'Which one is the' },
  shapeSame: { af: 'Watter een het dieselfde vorm?', en: 'Which one has the same shape?' },
  shapeBiggest: { af: 'Watter een is die grootste?', en: 'Which one is the biggest?' },
  shapeSmallest: { af: 'Watter een is die kleinste?', en: 'Which one is the smallest?' },
  posOn: { af: 'Watter prentjie wys die bal op die tafel?', en: 'Which picture shows the ball on the table?' },
  posUnder: { af: 'Watter prentjie wys die bal onder die tafel?', en: 'Which picture shows the ball under the table?' },
  posNext: { af: 'Watter prentjie wys die bal langs die tafel?', en: 'Which picture shows the ball next to the table?' },
  shapeCorners: { af: 'Hoeveel hoeke het hierdie vorm?', en: 'How many corners does this shape have?' },
  shapeTurned: { af: 'Watter een is dieselfde vorm, net gedraai?', en: 'Which one is the same shape, only turned?' },
  shapeFold: { af: 'Watter een kan jy presies in die helfte vou?', en: 'Which one can you fold exactly in half?' },
  shapeMirror: { af: 'Watter een is die spieëlbeeld?', en: 'Which one is the mirror image?' },
  shapeCubes: { af: 'Hoeveel blokkies is daar?', en: 'How many blocks are there?' },
  shapeArea: { af: 'Hoeveel blokkies is ingekleur?', en: 'How many squares are coloured in?' },
  shapeEdge: { af: 'Hoeveel blokkies lank is die rand rondom die vorm?', en: 'How many squares long is the edge around the shape?' },
  shapeQuarter: { af: "Watter een is die prentjie na 'n kwartdraai na regs?", en: 'Which one is the picture after a quarter turn to the right?' },
  mazeAsk: { af: 'Wys die pad deur die doolhof. Trek met jou vinger.', en: 'Show the way through the maze. Draw with your finger.' },
  mazeKey: { af: 'Tel eers die sleutel op.', en: 'Pick up the key first.' },
  logicMissing: { af: 'Watter een kort?', en: 'Which one is missing?' },
  logicOnce: { af: 'Elke prentjie kom net een keer in elke ry en elke kolom voor. Watter een kort?', en: 'Every picture comes only once in every row and every column. Which one is missing?' },
  logicSudoku: { af: 'Elke prentjie kom net een keer in elke ry, elke kolom en elke blok voor. Watter een kort?', en: 'Every picture comes only once in every row, every column and every block. Which one is missing?' },
  logicNumbers: { af: 'Elke getal kom net een keer in elke ry, elke kolom en elke blok voor. Watter getal kort?', en: 'Every number comes only once in every row, every column and every block. Which number is missing?' },
  logicHeaviest: { af: 'Watter een is die swaarste?', en: 'Which one is the heaviest?' },
  logicLightest: { af: 'Watter een is die ligste?', en: 'Which one is the lightest?' },
  robotAsk: { af: 'Stuur die robot na die ster. Tik die pyltjies, en dan die groen knoppie.', en: 'Send the robot to the star. Tap the arrows, and then the green button.' },
  robotKey: { af: 'Die robot moet eers die sleutel optel.', en: 'The robot must pick up the key first.' },
  robotTurn: { af: 'Hierdie robot loop vorentoe, en draai links of regs.', en: 'This robot walks forward, and turns left or right.' },
  robotCount: { af: "Tik op 'n pyltjie in jou program om dit meer kere te doen.", en: 'Tap an arrow in your program to do it more times.' },
  robotStuck: { af: 'Oeps, die robot het vasgeloop.', en: 'Oops, the robot got stuck.' },
  robotMissed: { af: 'Die robot is nog nie by die ster nie.', en: 'The robot is not at the star yet.' },

  // ----- play time -----
  timeSoon: { af: 'Nog twee minute, dan is die speeltyd om.', en: 'Two more minutes, then play time is over.' },
  timeOver: { af: 'Die speeltyd is verby vir vandag. Mooi gespeel! Sien jou môre.', en: 'Play time is over for today. Well played! See you tomorrow.' },
} satisfies Record<string, Pair>;

export type SayKey = keyof typeof SAY;

/** Phrases with several wordings; one is picked at random each time. */
export const SAY_MANY = {
  praise: {
    af: ['Mooi so!', 'Baie goed!', 'Uitstekend!', "Jy's 'n ster!", 'Wonderlik!', 'Knap gedaan!'],
    en: ['Well done!', 'Very good!', 'Excellent!', "You're a star!", 'Wonderful!', 'Great job!'],
  },
  tryAgain: {
    af: ['Amper! Probeer weer.', "Probeer nog 'n keer.", 'Kyk mooi en probeer weer.'],
    en: ['Almost! Try again.', 'Have another go.', 'Look closely and try again.'],
  },
} satisfies Record<string, Many>;

export type SayManyKey = keyof typeof SAY_MANY;

/** The animals a child can choose as their picture. `id` is a word id. */
export const AVATARS = ['lion', 'elephant', 'giraffe', 'zebra', 'rhino', 'hippo', 'leopard', 'monkey', 'penguin', 'flamingo', 'owl', 'tortoise'] as const;
export type Avatar = (typeof AVATARS)[number];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Hallo, Leeu!" – said when a child taps their animal. */
export function helloText(lang: Lang, animalName: string): string {
  return lang === 'af' ? `Hallo, ${cap(animalName)}!` : `Hello, ${cap(animalName)}!`;
}

// ----- Text for grown-ups (shown, never spoken) -----

export const UI = {
  welcomeTitle: { af: 'Welkom by Leerland', en: 'Welcome to Leerland' },
  welcomeText: {
    af: "Hierdie eerste stappe is vir 'n ouer. Kies eers die taal.",
    en: 'These first steps are for a parent. First choose the language.',
  },
  privacyNote: {
    af: 'Geen advertensies, geen rekeninge. Alles bly op hierdie toestel.',
    en: 'No adverts, no accounts. Everything stays on this device.',
  },
  continue: { af: 'Gaan voort', en: 'Continue' },
  pinSetTitle: { af: 'Kies jou ouer-PIN', en: 'Choose your parent PIN' },
  pinSetText: {
    af: "Vier syfers wat net jy ken. Dit sluit die ouerhoekie. Skryf dit iewers neer: as jy dit vergeet, moet die app weer geïnstalleer word en begin almal van voor af.",
    en: 'Four digits only you know. It locks the parents’ area. Write it down somewhere: if you forget it, the app has to be installed again and everyone starts from the beginning.',
  },
  pinRepeat: { af: 'Tik die PIN weer in', en: 'Enter the PIN again' },
  pinMismatch: { af: 'Die twee PINs verskil. Probeer weer.', en: 'The two PINs differ. Try again.' },
  pinEnter: { af: 'Ouer-PIN', en: 'Parent PIN' },
  pinWrong: { af: 'Verkeerde PIN.', en: 'Wrong PIN.' },
  pinWait: { af: 'Te veel pogings. Wag {n} sekondes.', en: 'Too many tries. Wait {n} seconds.' },
  cancel: { af: 'Kanselleer', en: 'Cancel' },
  parents: { af: 'Ouers', en: 'Parents' },
  parentsArea: { af: 'Ouerhoekie', en: 'Parents’ area' },
  profiles: { af: 'Kinders', en: 'Children' },
  addChild: { af: 'Voeg kind by', en: 'Add a child' },
  newChild: { af: 'Nuwe kind', en: 'New child' },
  editChild: { af: 'Verander', en: 'Edit' },
  firstName: { af: 'Voornaam', en: 'First name' },
  firstNameHint: {
    af: 'Die naam bly net op hierdie toestel.',
    en: 'The name stays on this device only.',
  },
  chooseAnimal: { af: "Kies 'n dier", en: 'Choose an animal' },
  chooseColour: { af: "Kies 'n kleur", en: 'Choose a colour' },
  save: { af: 'Stoor', en: 'Save' },
  remove: { af: 'Verwyder', en: 'Remove' },
  removeAsk: {
    af: 'Verwyder {name} en al die sterre en vordering? Dit kan nie teruggekry word nie.',
    en: 'Remove {name} and all stars and progress? This cannot be undone.',
  },
  removeYes: { af: 'Ja, verwyder', en: 'Yes, remove' },
  noChildren: { af: 'Daar is nog geen kinders nie.', en: 'There are no children yet.' },
  sound: { af: 'Klank', en: 'Sound' },
  soundVoice: { af: 'Stem', en: 'Voice' },
  soundEffects: { af: 'Klankeffekte', en: 'Sound effects' },
  language: { af: 'Taal', en: 'Language' },
  languageHint: {
    af: 'Vir al die kinders. Elke kind kan dit self weer verander met die AF/EN-knoppie; die app onthou dit per kind.',
    en: 'For all children. Each child can change it again with the AF/EN button; the app remembers it for each child.',
  },
  timers: { af: 'Horlosie by “Uitdaging”', en: 'Clock on “Challenge”' },
  timersHint: {
    af: 'Speletjies teen die horlosie, met ’n telling om te klop. Nooit by drie tot vyf jaar nie.',
    en: 'Games against the clock, with a score to beat. Never for three to five years.',
  },
  changePin: { af: 'Verander PIN', en: 'Change PIN' },
  pinChanged: { af: 'Die PIN is verander.', en: 'The PIN has been changed.' },
  about: { af: 'Oor Leerland', en: 'About Leerland' },
  version: { af: 'Weergawe', en: 'Version' },
  appKind: { af: 'Android-app', en: 'Android app' },
  webKind: { af: 'webwerf', en: 'website' },
  aboutPrivacy: {
    af: 'Leerland het geen advertensies, geen rekeninge en hou niks dop nie. Name, sterre en vordering word net op hierdie toestel gestoor. Die app vra net twee keer per dag vir GitHub of daar ’n nuwer weergawe is; niks oor jou kinders word gestuur nie.',
    en: 'Leerland has no adverts, no accounts and no tracking. Names, stars and progress are stored on this device only. The app only asks GitHub about twice a day whether a newer version exists; nothing about your children is sent.',
  },
  credits: {
    af: 'Prente: Noto Emoji (Google, Apache 2.0). Lettertipe: Andika (SIL, OFL). Stemme: Piper.',
    en: 'Pictures: Noto Emoji (Google, Apache 2.0). Font: Andika (SIL, OFL). Voices: Piper.',
  },
  updateTitle: { af: 'ʼn Nuwer weergawe is gereed ({v}).', en: 'A newer version is ready ({v}).' },
  updateText: {
    af: 'Jy het {v}. Tik “Kry die opdatering”, maak die afgelaaide lêer oop en tik “Update”. Alle kinders, sterre en vordering bly.',
    en: 'You have {v}. Tap “Get the update”, open the downloaded file and tap “Update”. All children, stars and progress are kept.',
  },
  updateGet: { af: 'Kry die opdatering', en: 'Get the update' },
  updateNone: { af: 'Jy het die nuutste weergawe.', en: 'You have the newest version.' },
  getApp: { af: 'Kry die Android-app', en: 'Get the Android app' },
  starsTotal: { af: 'sterre', en: 'stars' },
  close: { af: 'Maak toe', en: 'Close' },
  best: { af: 'Beste', en: 'Best' },
  score: { af: 'Telling', en: 'Score' },
  // ----- the parents' progress view, play time and music -----
  soundMusic: { af: 'Musiek', en: 'Music' },
  soundMusicHint: {
    af: 'Sagte musiek op die kaart en op die plaas. Nooit binne ’n speletjie nie.',
    en: 'Soft music on the map and on the farm. Never inside a game.',
  },
  progress: { af: 'Vordering', en: 'Progress' },
  playTime: { af: 'Speeltyd', en: 'Play time' },
  today: { af: 'Vandag', en: 'Today' },
  timeLeft: { af: 'nog {t} oor', en: '{t} left' },
  timeDone: { af: 'tyd is om', en: 'time is up' },
  last7: { af: 'Die afgelope sewe dae (minute per dag)', en: 'The last seven days (minutes a day)' },
  limitDay: { af: 'Perk per dag', en: 'Limit per day' },
  noLimit: { af: 'Geen', en: 'None' },
  limitHint: {
    af: 'Twee minute voor die einde hoor die kind dat die tyd amper om is. ’n Rondte wat reeds begin is, mag klaargemaak word. Die tyd tel in die speletjies en op die plaas, nie hier in die ouerhoekie nie.',
    en: 'Two minutes before the end the child is told that time is nearly up. A round that has already started may be finished. Time counts in the games and on the farm, not here in the parents’ area.',
  },
  limitFreeToday: { af: 'Vir vandag is die perk opgehef.', en: 'The limit has been lifted for today.' },
  limitBonusToday: { af: 'Vandag ekstra toegelaat: {t}.', en: 'Extra allowed today: {t}.' },
  moreTime: { af: 'Meer tyd vandag?', en: 'More time today?' },
  plusMinutes: { af: '+{n} minute', en: '+{n} minutes' },
  freeToday: { af: 'Geen perk vandag', en: 'No limit today' },
  summary: { af: 'In ’n neutedop', en: 'At a glance' },
  roundsPlayed: { af: 'Rondtes gespeel', en: 'Rounds played' },
  timeInGames: { af: 'Tyd in rondtes', en: 'Time in rounds' },
  daysPlayed: { af: 'Dae gespeel', en: 'Days played' },
  starsEarned: { af: 'Sterre verdien', en: 'Stars earned' },
  goesWell: { af: 'Gaan goed', en: 'Going well' },
  needsPractice: { af: 'Kan nog oefen', en: 'Could use practice' },
  moodNew: { af: 'pas begin', en: 'just started' },
  moodWell: { af: 'gaan goed', en: 'going well' },
  moodSteady: { af: 'op dreef', en: 'coming along' },
  moodPractice: { af: 'oefen nog', en: 'needs practice' },
  stepNow: { af: 'stap {n} ({a}–{b})', en: 'step {n} ({a}–{b})' },
  roundsOne: { af: '1 rondte', en: '1 round' },
  roundsN: { af: '{n} rondtes', en: '{n} rounds' },
  rightFirst: { af: '{n}% reg met die eerste probeerslag', en: '{n}% right at the first try' },
  itemsDone: { af: '{n} verskillende', en: '{n} different' },
  agoToday: { af: 'vandag', en: 'today' },
  agoYesterday: { af: 'gister', en: 'yesterday' },
  agoDays: { af: '{n} dae gelede', en: '{n} days ago' },
  nothingYet: { af: 'Nog geen rondtes gespeel nie.', en: 'No rounds played yet.' },
  progressNote: {
    af: '“Stap” is hoe moeilik die speletjie tans is, binne die stappe van die kind se ouderdomsvlak. Die app skuif dit self op of af na elke rondte. “Gaan goed” en “oefen nog” kyk na die laaste vyf rondtes.',
    en: '“Step” is how hard the game is at the moment, within the steps of the child’s age level. The app moves it up or down by itself after every round. “Going well” and “needs practice” look at the last five rounds.',
  },
} satisfies Record<string, Pair>;

export type UiKey = keyof typeof UI;

// ----- The current language -----

let current: Lang = 'af';
const listeners = new Set<(lang: Lang) => void>();

export function lang(): Lang {
  return current;
}

export function setLang(l: Lang): void {
  if (l === current) return;
  current = l;
  if (typeof document !== 'undefined') document.documentElement.lang = l;
  for (const fn of listeners) fn(l);
}

export function onLangChange(fn: (lang: Lang) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Child-facing text in the current language. */
export function t(key: SayKey, l: Lang = current): string {
  return SAY[key][l];
}

/** Grown-up text in the current language, with {placeholders} filled in. */
export function ui(key: UiKey, vars?: Record<string, string | number>, l: Lang = current): string {
  let s: string = UI[key][l];
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}
