// Course "tech" (Technology), coverage units 33-: computing beyond the CAPS (computational thinking, logic, data representation).
import { B } from './kit';
import type { Ask, Both, Unit } from './kit';

type P = [string, string];
const W = (x: P): Both => B(x[0], x[1]);
/** A compact question: hardness, question, right answer, three wrong answers, why, optional picture. */
const A = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  q: W(q), a: W(a), wrong: [W(w[0]), W(w[1]), W(w[2])], why: W(why), hard, ...(pic ? { pic } : {}),
});
const S = 'stroke="#333" stroke-width="2"';

// ---------- diagram: decomposition tree ----------
const box = (x: number, y: number, w: number, h: number, fill: string) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="8" fill="${fill}" ${S}/>`;
const treeSvg =
  `<rect width="400" height="300" fill="#f3f8ff"/>` +
  `<path d="M200 66 V96 M70 96 H330 M70 96 V112 M200 96 V112 M330 96 V112 M70 152 V176 M40 176 H110 M40 176 V190 M110 176 V190 M330 152 V176 M300 176 H360 M300 176 V190 M360 176 V190" stroke="#546e7a" stroke-width="3" fill="none"/>` +
  box(200, 44, 150, 44, '#bbdefb') + box(70, 132, 100, 40, '#c8e6c9') + box(200, 132, 100, 40, '#c8e6c9') + box(330, 132, 100, 40, '#c8e6c9') +
  box(40, 212, 60, 38, '#fff9c4') + box(110, 212, 60, 38, '#fff9c4') + box(300, 212, 60, 38, '#fff9c4') + box(360, 212, 60, 38, '#fff9c4') +
  `<circle cx="200" cy="44" r="8" fill="#1565c0"/><circle cx="70" cy="132" r="6" fill="#2e7d32"/><circle cx="200" cy="132" r="6" fill="#2e7d32"/><circle cx="330" cy="132" r="6" fill="#2e7d32"/>`;

const unitThinking: Unit = {
  id: 'tech-computational-thinking',
  title: B('Dink soos ’n programmeerder: opbreek, patrone en abstraksie', 'Think like a programmer: decomposition, patterns and abstraction'),
  blurb: B('Vier gereedskap om enige probleem op te los, met of sonder ’n rekenaar.', 'Four tools to solve any problem, with or without a computer.'),
  pic: 'brain',
  ages: ['9-11'],
  pages: [
    {
      title: B('Vier gereedskap vir rekenaardenke', 'Four tools of computational thinking'),
      pic: 'puzzle-piece',
      text: B(
        'Rekenaardenke is ’n manier om probleme op te los wat ’n mens of ’n rekenaar kan volg. Dit het vier gereedskap. Ontbinding: breek ’n groot probleem in klein dele op. Patroonherkenning: sien wat herhaal of eenders is. Abstraksie: laat details weg wat nie saak maak nie en hou wat wel saak maak. Algoritme: skryf duidelike stappe in volgorde.\n\nJy het nie ’n rekenaar nodig om dit te gebruik nie. ’n Kok met ’n resep, ’n taxibestuurder wat ’n roete beplan en ’n ingenieur wat ’n brug ontwerp, gebruik dit almal.',
        'Computational thinking is a way of solving problems that a person or a computer can follow. It has four tools. Decomposition: break a big problem into small parts. Pattern recognition: spot what repeats or is alike. Abstraction: leave out details that do not matter and keep what does. Algorithm: write clear steps in order.\n\nYou do not need a computer to use them. A cook with a recipe, a taxi driver planning a route and an engineer designing a bridge all use them.'),
    },
    {
      title: B('Ontbinding: een groot probleem word klein', 'Decomposition: one big problem becomes small ones'),
      pic: 'abacus',
      text: B(
        'Kyk na die boom. Die groot probleem is “reël ’n skool-atletiekdag”. Dit word in dele opgebreek: perk, byeenkoms en veiligheid. Elke deel word weer in kleiner stappe opgebreek, soos “skryf ’n tydtabel” en “kry beamptes”.\n\nOntbinding het drie voordele: klein dele is makliker om te doen, ’n span kan die werk deel, en jy kan elke deel apart toets. As een deel misluk, hoef jy nie alles weer te doen nie. Programmeerders breek programme op in funksies.',
        'Look at the tree. The big problem is “organise a school athletics day”. It is broken into parts: venue, events and safety. Each part is broken into smaller steps again, like “write a timetable” and “find officials”.\n\nDecomposition has three advantages: small parts are easier to do, a team can share the work, and you can test each part separately. If one part fails, you need not redo everything. Programmers break programs into functions.'),
      diagram: {
        svg: treeSvg,
        parts: [
          { id: 'whole', x: 200, y: 44, name: B('Die hele probleem', 'The whole problem'), info: B('Een groot taak wat te veel is om in een slag te doen.', 'One big task that is too much to do in one go.') },
          { id: 'sub', x: 200, y: 132, name: B('Deelprobleem', 'Sub-problem'), info: B('’n Deel van die groot taak wat apart opgelos kan word.', 'A part of the big task that can be solved separately.') },
          { id: 'step', x: 40, y: 212, name: B('Klein stap', 'Small step'), info: B('’n Taak so klein dat een persoon dit in ’n kort tyd kan doen.', 'A task so small that one person can do it in a short time.') },
          { id: 'team', x: 330, y: 132, name: B('Deel vir ’n span', 'A part for a team'), info: B('Verskillende mense kan verskillende dele gelyktydig doen.', 'Different people can do different parts at the same time.') },
        ],
      },
    },
    {
      title: B('Patrone en reëls', 'Patterns and rules'),
      pic: 'repeat-button',
      text: B(
        'Soek patrone. In 3, 6, 9, 12 tel jy elke keer 3 by: dit is die reël, en die volgende getal is 15. As jy ’n patroon sien, kan jy ’n algemene reël skryf. ’n Reël wat altyd werk, is ’n veralgemening.\n\nIn ’n program word dieselfde stappe wat herhaal, ’n lus (loop), en stappe wat op baie plekke dieselfde is, ’n funksie met ’n naam. Patrone is in die natuur ook: die seshoeke in ’n heuningkoek en die spirale in ’n dennebol.',
        'Look for patterns. In 3, 6, 9, 12 you add 3 each time: that is the rule, and the next number is 15. When you see a pattern, you can write a general rule. A rule that always works is a generalisation.\n\nIn a program the same steps that repeat become a loop, and steps that are the same in many places become a function with a name. Patterns are in nature too: the hexagons in a honeycomb and the spirals in a pine cone.'),
    },
    {
      title: B('Abstraksie en algoritmes', 'Abstraction and algorithms'),
      pic: 'world-map',
      text: B(
        'Die roetekaart van ’n taxiswartlys wys stoppe en lyne, nie elke gebou nie: dit is abstraksie. Jy hou die inligting wat jy nodig het en laat die res weg. ’n Model is ’n vereenvoudigde weergawe van iets. Jy bestuur ’n motor sonder om te weet hoe die enjin werk: die stuurwiel is ’n eenvoudige koppelvlak.\n\nDaarna skryf jy die algoritme: stappe in volgorde. Toets dit met gevalle (insluitend ongewone), en soek foute (debugging). ’n Goeie algoritme is korrek, duidelik en doeltreffend.',
        'A taxi route map shows stops and lines, not every building: that is abstraction. You keep the information you need and leave out the rest. A model is a simplified version of something. You drive a car without knowing how the engine works: the steering wheel is a simple interface.\n\nThen you write the algorithm: steps in order. Test it with cases (including unusual ones) and look for mistakes (debugging). A good algorithm is correct, clear and efficient.'),
    },
  ],
  asks: [
    A(1, ['Watter gereedskap breek ’n groot probleem in klein dele op?', 'Which tool breaks a big problem into small parts?'], ['Ontbinding', 'Decomposition'], [['Abstraksie', 'Abstraction'], ['Algoritme', 'Algorithm'], ['Patroonherkenning', 'Pattern recognition']], ['Ontbinding is “breek op in dele”.', 'Decomposition is “break into parts”.']),
    A(1, ['Wat is ’n algoritme?', 'What is an algorithm?'], ['Duidelike stappe in volgorde', 'Clear steps in order'], [['’n Ewekansige lys van idees', 'A random list of ideas'], ['’n Rekenaar wat stappe volg', 'A computer that follows steps'], ['’n Prent van die eindresultaat', 'A picture of the final result']], ['’n Resep is ook ’n algoritme.', 'A recipe is also an algorithm.']),
    A(1, ['Wat beteken abstraksie?', 'What does abstraction mean?'], ['Hou wat saak maak en laat die res weg', 'Keep what matters and leave out the rest'], [['Meer detail by alles voeg en niks weglaat', 'Add more detail to everything and leave nothing out'], ['’n Program so vinnig as moontlik skryf', 'Write a program as quickly as possible'], ['’n Prent kopieer en groter maak', 'Copy a picture and make it bigger']], ['Abstraksie vereenvoudig.', 'Abstraction simplifies.']),
    A(1, ['’n Resep is ’n voorbeeld van …', 'A recipe is an example of …'], ['’n algoritme', 'an algorithm'], [['’n rekenaarvirus', 'a computer virus'], ['’n wagwoord', 'a password'], ['’n sleutelbord', 'a keyboard']], ['Stappe in volgorde.', 'Steps in order.']),

    A(2, ['Hoekom word “reël ’n sportdag” opgebreek in dele?', 'Why is “organise a sports day” broken into parts?'], ['Klein dele is makliker om te doen en te deel', 'Small parts are easier to do and share'], [['Dit maak die dag langer en die plan moeiliker om te volg', 'It makes the day longer and the plan harder to follow'], ['Net die onderwyser mag dan die besluite neem', 'Then only the teacher may take the decisions'], ['Dit verwyder enige behoefte aan ’n tydtabel', 'It removes any need for a timetable']], ['Dele kan deur ’n span gedeel word.', 'Parts can be shared by a team.']),
    A(2, ['Patroon: 3, 6, 9, 12, … Wat kom volgende?', 'Pattern: 3, 6, 9, 12, … What comes next?'], ['15', '15'], [['13', '13'], ['16', '16'], ['18', '18']], ['Elke keer plus 3.', 'Add 3 each time.']),
    A(2, ['Watter een is patroonherkenning?', 'Which one is pattern recognition?'], ['Sien dat elke ry sitplekke dieselfde lyk', 'Seeing that every row of seats looks the same'], [['Die kleur van ’n kaart weglaat as jy ’n pad beplan', 'Leaving out the colour of a map when planning a road'], ['Die stappe van ’n resep in volgorde skryf', 'Writing the steps of a recipe in order'], ['’n Projek in kleiner take vir ’n span verdeel', 'Splitting a project into smaller jobs for a team']], ['Patrone is dinge wat herhaal.', 'Patterns are things that repeat.']),
    A(2, ['Wat word herhalende stappe in ’n program?', 'What do repeating steps become in a program?'], ['’n Lus', 'A loop'], [['’n Wagwoord', 'A password'], ['’n Skerm', 'A screen'], ['’n Ligdraad', 'A light wire']], ['Lus = herhaal stappe.', 'Loop = repeat steps.']),
    A(2, ['Hoekom wys ’n taxi-roetekaart nie elke gebou nie?', 'Why does a taxi route map not show every building?'], ['Dit hou net wat jy nodig het (abstraksie)', 'It keeps only what you need (abstraction)'], [['Dit is te lank om dit te teken met die hand', 'It takes too long to draw by hand'], ['Geboue is nooit vir ’n roete belangrik nie, wat ook al gebeur', 'Buildings are never important for a route, whatever happens'], ['Dit is net ’n geheim van taxi-bestuurders', 'It is just a secret of taxi drivers']], ['Te veel detail maak ’n kaart onduidelik.', 'Too much detail makes a map unclear.']),
    A(2, ['Wat is debugging?', 'What is debugging?'], ['Foute in ’n program soek en regmaak', 'Finding and fixing program mistakes'], [['Die program na ’n nuwe rekenaar kopieer', 'Copying the program to a new computer'], ['’n Program mooier met kleure versier', 'Decorating a program with nicer colours'], ['Die skerm skoonmaak van insekte', 'Cleaning insects off the screen']], ['Toets en verbeter.', 'Test and improve.']),

    A(3, ['Waarom is ’n funksie nuttig as dieselfde stappe op baie plekke nodig is?', 'Why is a function useful when the same steps are needed in many places?'], ['Jy skryf dit een keer en gebruik die naam oral', 'You write it once and use its name everywhere'], [['Dit maak die program stadiger en moeiliker om te lees', 'It makes the program slower and harder to read'], ['Dit verander die stappe elke keer', 'It changes the steps each time'], ['Dit werk net vir getalle en nie vir woorde nie', 'It works only for numbers and not for words']], ['Hergebruik spaar tyd en foute.', 'Reuse saves time and mistakes.']),
    A(3, ['Watter reël pas by 2, 4, 8, 16, …?', 'Which rule fits 2, 4, 8, 16, …?'], ['Verdubbel elke keer', 'Double each time'], [['Tel elke keer 2 by, sodat dit 2, 4, 6, 8 is', 'Add 2 each time, so that it is 2, 4, 6, 8'], ['Trek elke keer 2 af soos in ’n aftelling', 'Subtract 2 each time like a countdown'], ['Maak elke getal 10 keer groter as die vorige een', 'Make each number 10 times bigger than the previous one']], ['2 × 2 = 4; 4 × 2 = 8; 8 × 2 = 16.', '2 × 2 = 4; 4 × 2 = 8; 8 × 2 = 16.']),
    A(3, ['’n Algoritme om ’n koppie tee te maak, mis die stap “kook die water”. Wat gebeur?', 'An algorithm for making a cup of tea misses the step “boil the water”. What happens?'], ['Die uitslag is verkeerd; ’n stap ontbreek', 'The result is wrong; a step is missing'], [['Niks nie, want tee maak homself', 'Nothing, because tea makes itself'], ['Die tee is beter as normaal', 'The tea is better than normal'], ['Die algoritme is nou korter en dus korrek', 'The algorithm is now shorter and therefore correct']], ['Elke stap tel.', 'Every step counts.']),
    A(3, ['Watter een is ’n goeie voorbeeld van abstraksie in ’n speletjie?', 'Which is a good example of abstraction in a game?'], ['’n Karakter as ’n eenvoudige prentjie', 'A character as a simple picture'], [['Elke haar van die karakter apart te teken', 'Drawing every hair of the character separately'], ['Die speletjie te laat loop sonder om enigiets te wys', 'Running the game without showing anything'], ['Al die reëls in een lang sin te skryf', 'Writing all the rules in one long sentence']], ['Eenvoudig genoeg om te speel.', 'Simple enough to play.']),
    A(3, ['By ontbinding toets jy elke deel apart. Wat is die voordeel?', 'In decomposition you test each part separately. What is the advantage?'], ['Jy vind gouer watter deel die fout het', 'You find out sooner which part has the fault'], [['Jy hoef dan nooit die hele ding te toets nie', 'Then you never need to test the whole thing'], ['Foute verdwyn vanself as jy dele skei', 'Faults disappear by themselves if you separate parts'], ['Dit maak die toets twee keer so lank sonder rede', 'It makes the test twice as long for no reason']], ['Klein toetse wys die presiese plek.', 'Small tests show the exact place.']),
    A(3, ['Wat is ’n veralgemening?', 'What is a generalisation?'], ['’n Reël wat vir al die gevalle werk', 'A rule that works for all the cases'], [['’n Reël wat net vir een geval werk', 'A rule that works for only one case'], ['’n Gok sonder enige bewyse', 'A guess without any proof'], ['’n Antwoord wat jy by ’n vriend gekry het', 'An answer that you got from a friend']], ['Patroon, dan reël vir almal.', 'Pattern, then a rule for all.']),

    A(4, ['’n Taak het 3 dele. Een persoon doen elke deel in 20 minute. Drie mense doen een deel elk gelyktydig. Hoeveel minute spaar die span?', 'A task has 3 parts. One person does each part in 20 minutes. Three people do one part each at the same time. How many minutes does the team save?'], ['40 minute', '40 minutes'], [['20 minute', '20 minutes'], ['60 minute', '60 minutes'], ['0 minute', '0 minutes']], ['Alleen: 3 × 20 = 60; span: 20; verskil 40.', 'Alone: 3 × 20 = 60; team: 20; difference 40.']),
    A(4, ['Patroon: 1, 4, 9, 16, … Wat is die volgende getal?', 'Pattern: 1, 4, 9, 16, … What is the next number?'], ['25', '25'], [['20', '20'], ['24', '24'], ['32', '32']], ['Kwadrate: 1×1, 2×2, 3×3, 4×4, 5×5 = 25.', 'Squares: 1×1, 2×2, 3×3, 4×4, 5×5 = 25.']),
    A(4, ['Jy beplan ’n roete van Bloemfontein na Kimberley. Watter inligting is die nodigste vir ’n abstrakte roetekaart?', 'You plan a route from Bloemfontein to Kimberley. Which information is most necessary for an abstract route map?'], ['Die paaie, stede en afstande', 'The roads, towns and distances'], [['Die kleure van elke huis langs die pad', 'The colour of every house along the road'], ['Wat elke persoon in die kar vir ontbyt geëet het', 'What each person in the car ate for breakfast'], ['Die name van elke voël in die veld', 'The name of every bird in the veld']], ['Net wat vir die roete saak maak.', 'Only what matters for the route.']),
    A(4, ['In ’n algoritme is stap 3 “as dit reën, bring ’n sambreel”. Watter soort stap is dit?', 'In an algorithm step 3 is “if it rains, bring an umbrella”. What kind of step is it?'], ['’n Besluit (voorwaarde)', 'A decision (condition)'], [['’n Lus wat stappe herhaal', 'A loop that repeats steps'], ['’n Veranderlike met ’n waarde', 'A variable with a value'], ['’n Kommentaar vir ander mense', 'A comment for other people']], ['As … dan … is ’n voorwaarde.', 'If … then … is a condition.']),
    A(4, ['Twee algoritmes los dieselfde probleem op. A neem 10 stappe, B neem 4. Albei is korrek. Watter is beter, en hoekom?', 'Two algorithms solve the same problem. A takes 10 steps, B takes 4. Both are correct. Which is better, and why?'], ['B, want dit is doeltreffender: minder stappe', 'B, because it is more efficient: fewer steps'], [['A, want meer stappe beteken altyd meer sorg', 'A, because more steps always means more care'], ['Albei ewe goed, want doeltreffendheid tel nie', 'Both equally good, because efficiency does not count'], ['Nie een nie, want korrek is nie genoeg nie', 'Neither, because correct is not enough']], ['Korrek én doeltreffend is die doel.', 'Correct and efficient is the goal.']),

    A(5, ['“Plant ’n boom” word opgebreek in 1) gat grawe, 2) boom insit, 3) water gee. Maar die gat is eers 2 cm diep gegrawe. Watter denkgereedskap vang die fout vroeg?', '“Plant a tree” is broken into 1) dig hole, 2) put tree in, 3) water. But the hole was dug only 2 cm deep. Which thinking tool catches the mistake early?'], ['Toets elke deel apart teen ’n duidelike spesifikasie', 'Test each part against a clear specification'], [['Die stappe in ’n ander volgorde skryf', 'Write the steps in another order'], ['Die probleem vergeet en iets anders probeer', 'Forget the problem and try something else'], ['Nog meer detail oor die kleur van die boom byvoeg', 'Add even more detail about the colour of the tree']], ['Elke deel het sy eie toets, bv. “gat is 40 cm diep”.', 'Each part has its own test, e.g. “hole is 40 cm deep”.']),
    A(5, ['Waarom kan te veel abstraksie ook ’n probleem wees?', 'Why can too much abstraction also be a problem?'], ['’n Belangrike detail weggelaat maak die kaart nutteloos', 'Leaving out key detail makes a map useless'], [['Abstraksie maak altyd alles ingewikkelder', 'Abstraction always makes everything more complicated'], ['Dit verander die regte ding self', 'It changes the real thing itself'], ['Dit kan net deur rekenaars gedoen word', 'It can only be done by computers']], ['Kies detail versigtig.', 'Choose details carefully.']),
    A(5, ['Algoritme: “Begin by 1. Herhaal 4 keer: tel 3 by.” Wat is die uitslag?', 'Algorithm: “Start at 1. Repeat 4 times: add 3.” What is the result?'], ['13', '13'], [['12', '12'], ['10', '10'], ['15', '15']], ['1 + 3 + 3 + 3 + 3 = 13.', '1 + 3 + 3 + 3 + 3 = 13.']),
  ],
};

// ---------- diagram: series (AND) and parallel (OR) switches ----------
const sw = (x1: number, x2: number, y: number) => `<circle cx="${x1}" cy="${y}" r="5" fill="#fff" ${S}/><line x1="${x1}" y1="${y}" x2="${x2 - 6}" y2="${y - 18}" stroke="#444" stroke-width="5" stroke-linecap="round"/><circle cx="${x2}" cy="${y}" r="5" fill="#fff" ${S}/>`;
const lampAt = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="20" fill="#fff59d" ${S}/><path d="M${x - 10} ${y + 10} V${y} L${x - 4} ${y - 8} L${x + 2} ${y} L${x + 8} ${y - 8} L${x + 10} ${y} V${y + 10}" fill="none" stroke="#e65100" stroke-width="2"/>`;
const batAt = (x: number, y: number) => `<rect x="${x - 14}" y="${y - 12}" width="28" height="24" rx="3" fill="#fdd835" ${S}/><path d="M${x - 14} ${y} H${x + 14}" stroke="#f9a825" stroke-width="4"/>`;
const logicSvg =
  `<rect width="400" height="300" fill="#fffde7"/>` +
  // AND (series): top loop
  `<path d="M30 40 H90 M130 40 H180 M220 40 H370 V120 H30 V40" stroke="#444" stroke-width="4" fill="none"/>` + sw(90, 130, 40) + sw(180, 220, 40) + lampAt(370, 80) + batAt(30, 80) +
  // OR (parallel): bottom loop
  `<path d="M30 170 H130 H180 M220 170 H270 H370 V270 H30 V170 M130 170 V205 H180 M220 205 H270 V170" stroke="#444" stroke-width="4" fill="none"/>` + sw(180, 220, 170) + sw(180, 220, 205) + lampAt(370, 220) + batAt(30, 220);

const unitLogic: Unit = {
  id: 'tech-logic',
  title: B('Logika: EN, OF en NIE', 'Logic: AND, OR and NOT'),
  blurb: B('Waar of onwaar? Hoe besluit ’n rekenaar, en wat het skakelaars daarmee te doen?', 'True or false? How does a computer decide, and what do switches have to do with it?'),
  pic: 'light-bulb',
  ages: ['9-11'],
  pages: [
    {
      title: B('Waar of onwaar', 'True or false'),
      pic: 'check-mark-button',
      text: B(
        'Rekenaars neem besluite met stellings wat óf waar óf onwaar is. “Dit reën” is waar of onwaar. “5 > 3” is waar. “5 < 3” is onwaar. Sulke stellings heet Boolese waardes (na George Boole). Hulle het net twee moontlikhede, soos ’n skakelaar wat aan of af is.\n\nIn ’n program gebruik ons dit in “as … dan … anders …”. As die stelling waar is, volg een stel stappe; anders ’n ander stel.',
        'Computers make decisions using statements that are either true or false. “It is raining” is true or false. “5 > 3” is true. “5 < 3” is false. Such statements are called Boolean values (after George Boole). They have only two possibilities, like a switch that is on or off.\n\nIn a program we use them in “if … then … else …”. If the statement is true, one set of steps follows; otherwise another set.'),
    },
    {
      title: B('EN, OF en NIE', 'AND, OR and NOT'),
      pic: 'link',
      text: B(
        'Met EN (AND) is ’n stelling slegs waar as albei dele waar is: “dit is Saterdag EN dit reën”. Met OF (OR) is dit waar as ten minste een deel waar is: “dit is Saterdag OF Sondag”. Met NIE (NOT) draai die waarheid om: NIE waar = onwaar.\n\nSkryf ’n waarheidstabel: lys alle moontlikhede en die uitslag. EN gee net waar by (waar, waar). OF gee onwaar net by (onwaar, onwaar). Jy kan ook kombineer, soos “as dit NIE reën NIE EN die son skyn”.',
        'With AND, a statement is true only if both parts are true: “it is Saturday AND it is raining”. With OR, it is true if at least one part is true: “it is Saturday OR Sunday”. With NOT, the truth flips: NOT true = false.\n\nWrite a truth table: list all possibilities and the result. AND gives true only for (true, true). OR gives false only for (false, false). Combinations can be used too, like “if NOT raining AND the sun shines”.'),
    },
    {
      title: B('Skakelaars is logika', 'Switches are logic'),
      pic: 'electric-plug',
      text: B(
        'Kyk na die stroombane. Twee skakelaars in serie (die een ná die ander) werk soos EN: die lamp brand net as albei toe is. Twee skakelaars in parallel (langs mekaar) werk soos OF: die lamp brand as ten minste een toe is.\n\nRekenaars gebruik miljarde klein skakelaars (transistors) wat as hekke werk: ’n EN-hek, ’n OF-hek en ’n NIE-hek. Uit hulle bou jy opteller-stroombane en uiteindelik ’n hele rekenaar. Elke besluit in ’n program word uiteindelik deur sulke hekke geneem.',
        'Look at the circuits. Two switches in series (one after the other) work like AND: the lamp burns only if both are closed. Two switches in parallel (side by side) work like OR: the lamp burns if at least one is closed.\n\nComputers use billions of tiny switches (transistors) that work as gates: an AND gate, an OR gate and a NOT gate. From them you build adding circuits and in the end a whole computer. Every decision in a program is finally made by such gates.'),
      diagram: {
        svg: logicSvg,
        parts: [
          { id: 'sw1', x: 110, y: 28, name: B('Skakelaar 1 (serie)', 'Switch 1 (series)'), info: B('Een van twee skakelaars in ’n ry: albei moet toe wees.', 'One of two switches in a row: both must be closed.') },
          { id: 'lamp1', x: 370, y: 80, name: B('Lamp (EN)', 'Lamp (AND)'), info: B('Brand net as albei skakelaars toe is.', 'Burns only if both switches are closed.') },
          { id: 'sw2', x: 200, y: 160, name: B('Skakelaar A (parallel)', 'Switch A (parallel)'), info: B('Een van twee skakelaars langs mekaar: een is genoeg.', 'One of two switches side by side: one is enough.') },
          { id: 'lamp2', x: 370, y: 220, name: B('Lamp (OF)', 'Lamp (OR)'), info: B('Brand as ten minste een skakelaar toe is.', 'Burns if at least one switch is closed.') },
        ],
      },
    },
    {
      title: B('Logika in programme en soektogte', 'Logic in programs and searches'),
      pic: 'magnifying-glass-tilted-left',
      text: B(
        'Logika is oral. ’n Alarm: “as die deur oop is EN dit is nag, lui die sirene”. ’n Geut-lig: “as dit donker is OF jy die knoppie druk, brand die lig”. ’n Soekenjin: “resepte EN pap NIE kaas” soek bladsye met albei woorde, maar sonder “kaas”.\n\nWees versigtig met gewone taal. “Slaaibord of gebakte aartappels” kan beteken die een of die ander, maar by ’n restaurant beteken dit gewoonlik net een. In ’n program moet jy presies wees: skryf EN, OF en NIE en toets die gevalle.',
        'Logic is everywhere. An alarm: “if the door is open AND it is night, sound the siren”. A gutter light: “if it is dark OR you press the button, the light burns”. A search engine: “recipes AND pap NOT cheese” looks for pages with both words, but without “cheese”.\n\nBe careful with everyday language. “Salad or baked potatoes” can mean one or the other, but at a restaurant it usually means only one. In a program you must be exact: write AND, OR and NOT and test the cases.'),
    },
  ],
  asks: [
    A(1, ['Wat is ’n Boolese waarde?', 'What is a Boolean value?'], ['Waar of onwaar, niks anders', 'True or false, nothing else'], [['Enige getal tussen 0 en 100', 'Any number between 0 and 100'], ['’n Woord in ’n sin', 'A word in a sentence'], ['’n Kleur van ’n skakelaar', 'A colour of a switch']], ['Net twee moontlikhede.', 'Only two possibilities.']),
    A(1, ['Wanneer is “A EN B” waar?', 'When is “A AND B” true?'], ['Net as albei dele waar is', 'Only if both parts are true'], [['As een van hulle waar is', 'If one of them is true'], ['As geen een waar is nie', 'If none of them is true'], ['Altyd, ongeag A en B', 'Always, whatever A and B are']], ['EN vra albei.', 'AND asks for both.']),
    A(1, ['Wanneer is “A OF B” onwaar?', 'When is “A OR B” false?'], ['Net as albei onwaar is', 'Only if both are false'], [['As een van hulle waar is', 'If one of them is true'], ['As albei waar is', 'If both are true'], ['Nooit, dit is altyd waar', 'Never, it is always true']], ['OF vra net een.', 'OR asks for only one.']),
    A(1, ['Wat doen NIE?', 'What does NOT do?'], ['Dit draai waar na onwaar en andersom', 'It turns true into false and the other way round'], [['Dit maak alles in die stelling waar', 'It makes everything in the statement true'], ['Dit maak alles in die stelling onwaar', 'It makes everything in the statement false'], ['Dit tel al die getalle in die stelling bymekaar', 'It adds all the numbers in the statement together']], ['NIE keer die waarheid om.', 'NOT flips the truth.']),

    A(2, ['“Dit is Saterdag EN dit reën.” Dit is Saterdag, maar dit reën nie. Is die stelling waar?', '“It is Saturday AND it is raining.” It is Saturday, but it is not raining. Is the statement true?'], ['Nee, die stelling is onwaar', 'No, the statement is false'], [['Ja, want een deel is waar', 'Yes, because one part is true'], ['Ja, want Saterdag is genoeg', 'Yes, because Saturday is enough'], ['Dit kan nie bepaal word nie', 'It cannot be decided']], ['EN vra albei dele.', 'AND asks for both parts.']),
    A(2, ['“Dit is Saterdag OF Sondag.” Dit is Sondag. Is dit waar?', '“It is Saturday OR Sunday.” It is Sunday. Is it true?'], ['Ja, die stelling is waar', 'Yes, the statement is true'], [['Nee, want dit is nie Saterdag nie', 'No, because it is not Saturday'], ['Nee, want OF vra albei', 'No, because OR asks for both'], ['Dit kan nie bepaal word nie', 'It cannot be decided']], ['Een deel is genoeg by OF.', 'One part is enough with OR.']),
    A(2, ['Twee skakelaars in serie en ’n lamp: wanneer brand die lamp?', 'Two switches in series with a lamp: when does the lamp burn?'], ['As albei toe is', 'When both are closed'], [['As ten minste een skakelaar toe is', 'When at least one switch is closed'], ['As albei oop is', 'When both are open'], ['Nooit, dit werk nie', 'Never, it does not work']], ['Serie werk soos EN.', 'Series works like AND.']),
    A(2, ['Twee skakelaars in parallel: wanneer brand die lamp?', 'Two switches in parallel: when does the lamp burn?'], ['As ten minste een toe is', 'When at least one is closed'], [['Net as albei skakelaars toe is', 'Only when both switches are closed'], ['Net as albei skakelaars oop is', 'Only when both switches are open'], ['Nooit nie, die lamp is stukkend', 'Never, the lamp is broken']], ['Parallel werk soos OF.', 'Parallel works like OR.']),
    A(2, ['Watter hek werk soos twee skakelaars in serie?', 'Which gate works like two switches in series?'], ['Die EN-hek', 'The AND gate'], [['Die OF-hek', 'The OR gate'], ['Die NIE-hek', 'The NOT gate'], ['Geen hek nie', 'No gate']], ['Serie = EN.', 'Series = AND.']),
    A(2, ['Wat is ’n transistor?', 'What is a transistor?'], ['’n Klein elektroniese skakelaar', 'A tiny electronic switch'], [['’n Soort sleutelbord vir tikwerk', 'A kind of keyboard for typing'], ['’n Program wat foute in tekste soek', 'A program that looks for mistakes in texts'], ['’n Stuk draad wat net warm word', 'A piece of wire that only gets warm']], ['Miljarde transistors is in ’n rekenaar.', 'Billions of transistors are in a computer.']),

    A(3, ['“As dit nag is EN die deur oop is, lui die sirene.” Dit is nag en die deur is toe. Lui die sirene?', '“If it is night AND the door is open, the siren sounds.” It is night and the door is closed. Does the siren sound?'], ['Nee', 'No'], [['Ja, want dit is nag', 'Yes, because it is night'], ['Ja, want een deel is waar', 'Yes, because one part is true'], ['Net as jy ’n skakelaar druk', 'Only if you press a switch']], ['EN vra albei.', 'AND asks for both.']),
    A(3, ['“Die lig brand as dit donker is OF die knoppie gedruk is.” Dit is lig en die knoppie is nie gedruk nie. Brand die lig?', '“The light burns if it is dark OR the button is pressed.” It is light and the button is not pressed. Does the light burn?'], ['Nee', 'No'], [['Ja, want OF is altyd waar', 'Yes, because OR is always true'], ['Ja, want dit is lig', 'Yes, because it is light'], ['Net in die aand', 'Only in the evening']], ['Albei dele is onwaar.', 'Both parts are false.']),
    A(3, ['Wat is NIE (onwaar)?', 'What is NOT (false)?'], ['Waar', 'True'], [['Onwaar', 'False'], ['Nul', 'Zero'], ['Niks', 'Nothing']], ['NIE keer die waarheid om.', 'NOT flips the truth.']),
    A(3, ['Hoeveel rye het ’n waarheidstabel vir twee stellings A en B?', 'How many rows does a truth table for two statements A and B have?'], ['4', '4'], [['2', '2'], ['3', '3'], ['8', '8']], ['A en B het 2 × 2 = 4 kombinasies.', 'A and B have 2 × 2 = 4 combinations.']),
    A(3, ['In ’n soekenjin: “resepte EN pap NIE kaas”. Watter bladsy word gevind?', 'In a search engine: “recipes AND pap NOT cheese”. Which page is found?'], ['“Resepte” en “pap”, maar nie “kaas” nie', '“Recipes” and “pap”, but not “cheese”'], [['Een met net die woord “kaas” op die bladsy', 'One with only the word “cheese” on the page'], ['Een met “pap” en “kaas” saam op die bladsy', 'One with “pap” and “cheese” together on the page'], ['Een sonder enige van die drie woorde daarop', 'One without any of the three words on it']], ['EN en NIE sny die soektog.', 'AND and NOT narrow the search.']),
    A(3, ['Watter stelling is waar? “5 > 3 EN 2 > 4”', 'Which is true? “5 > 3 AND 2 > 4”'], ['Dit is onwaar, want 2 > 4 is onwaar', 'It is false, because 2 > 4 is false'], [['Dit is waar, want 5 > 3 is waar', 'It is true, because 5 > 3 is true'], ['Dit is waar, want EN is altyd waar', 'It is true, because AND is always true'], ['Dit is onwaar, want 5 > 3 is onwaar', 'It is false, because 5 > 3 is false']], ['EN vra albei dele waar.', 'AND needs both parts true.']),

    A(4, ['“Waar OF onwaar” en “waar EN onwaar”. Wat is die uitslae?', '“True OR false” and “true AND false”. What are the results?'], ['Waar en onwaar', 'True and false'], [['Onwaar en waar', 'False and true'], ['Albei waar', 'Both true'], ['Albei onwaar', 'Both false']], ['OF: een genoeg = waar; EN: albei nodig = onwaar.', 'OR: one is enough = true; AND: both needed = false.']),
    A(4, ['“NIE waar” EN “waar OF onwaar”. Wat is die uitslag?', '“NOT true” AND “true OR false”. What is the result?'], ['Onwaar', 'False'], [['Waar', 'True'], ['Nul', 'Zero'], ['Dit kan nie bepaal word nie', 'It cannot be decided']], ['NIE waar = onwaar; onwaar EN waar = onwaar.', 'NOT true = false; false AND true = false.']),
    A(4, ['Hoe bou jy ’n stroombaan waar ’n lamp brand as óf skakelaar A óf B toe is?', 'How do you build a circuit where a lamp burns if either switch A or B is closed?'], ['Plaas A en B parallel', 'Place A and B in parallel'], [['Plaas A en B in serie', 'Place A and B in series'], ['Gebruik net een draad sonder skakelaars', 'Use just one wire without switches'], ['Plaas die lamp tussen die twee batterye', 'Place the lamp between the two batteries']], ['Parallel is OF.', 'Parallel is OR.']),
    A(4, ['Hoeveel van die 4 gevalle gee “waar” by A EN B?', 'How many of the 4 cases give “true” for A AND B?'], ['1', '1'], [['2', '2'], ['3', '3'], ['4', '4']], ['Net (waar, waar).', 'Only (true, true).']),
    A(4, ['Hoeveel van die 4 gevalle gee “waar” by A OF B?', 'How many of the 4 cases give “true” for A OR B?'], ['3', '3'], [['1', '1'], ['2', '2'], ['4', '4']], ['Almal behalwe (onwaar, onwaar).', 'All except (false, false).']),

    A(5, ['Die reël “as nie reën nie EN die son skyn” word getoets op: (reën=ja, son=ja), (ja, nee), (nee, ja), (nee, nee). In watter gevalle is dit waar?', 'The rule “if NOT raining AND the sun shines” is tested on: (rain=yes, sun=yes), (yes, no), (no, yes), (no, no). In which cases is it true?'], ['Net in (nee, ja)', 'Only in (no, yes)'], [['In (ja, ja) en (nee, ja)', 'In (yes, yes) and (no, yes)'], ['In (nee, nee) en (nee, ja)', 'In (no, no) and (no, yes)'], ['In al vier gevalle', 'In all four cases']], ['Dit moet NIE reën nie én die son moet skyn.', 'It must be NOT raining and the sun must shine.']),
    A(5, ['“Of slaai of aartappels” by ’n restaurant beteken gewoonlik net een. Hoe verskil dit van OF in logika?', '“Either salad or potatoes” at a restaurant usually means only one. How does this differ from OR in logic?'], ['Logika-OF is ook waar as albei waar is', 'Logical OR is also true if both are true'], [['Logika-OF is onwaar as albei waar is, soos by ’n restaurant', 'Logical OR is false if both are true, like at a restaurant'], ['Daar is geen verskil tussen die twee nie', 'There is no difference between the two'], ['Logika-OF werk net met getalle en nie met woorde nie', 'Logical OR works only with numbers and not with words']], ['Daagliks gebruik ons “of” anders as logika.', 'Daily we use “or” differently than logic does.']),
    A(5, ['’n Alarm moet lui as die deur oop is EN die alarm aan is. ’n Skakelaar “alarm aan” is nie gedruk nie. Wat is die uitkoms as die deur oop is?', 'An alarm must sound if the door is open AND the alarm is on. The “alarm on” switch has not been pressed. What is the outcome if the door is open?'], ['Dit lui nie, want ’n deel is onwaar nie', 'It does not sound, because one part is false'], [['Dit lui, want die deur is oop en dit is genoeg', 'It sounds, because the door is open and that is enough'], ['Dit lui net partykeer ewekansig, sonder rede', 'It sounds only sometimes at random, for no reason'], ['Die alarm breek en dit lui nooit weer nie', 'The alarm breaks and never sounds again']], ['EN vereis albei voorwaardes.', 'AND requires both conditions.']),
  ],
};

// =====================================================================
export const UNITS_TECH33: Unit[] = [unitThinking, unitLogic];
