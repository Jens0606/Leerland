// Deep course "science": coverage units for the CAPS Natural Sciences and Technology (Gr 4-6), written after the CAPS audit (docs/coverage/natural-sciences.md).
import { B, type Ask, type Page, type Unit } from './kit';

type P = [string, string];
type H = 1 | 2 | 3 | 4 | 5;
const q = (hard: H, qq: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  q: B(qq[0], qq[1]),
  a: B(a[0], a[1]),
  wrong: [B(w[0][0], w[0][1]), B(w[1][0], w[1][1]), B(w[2][0], w[2][1])],
  why: B(why[0], why[1]),
  hard,
  ...(pic ? { pic } : {}),
});
const pg = (title: P, text: P, o: { pic?: string; diagram?: Page['diagram']; fun?: P } = {}): Page => ({
  title: B(title[0], title[1]),
  text: B(text[0], text[1]),
  ...(o.pic ? { pic: o.pic } : {}),
  ...(o.diagram ? { diagram: o.diagram } : {}),
  ...(o.fun ? { fun: B(o.fun[0], o.fun[1]) } : {}),
});
const part = (id: string, x: number, y: number, n: P, i: P) => ({ id, x, y, name: B(n[0], n[1]), info: B(i[0], i[1]) });
const S = 'stroke="#333" stroke-width="2"';
const NST = 'Natural Sciences and Technology';

// ---------- 5: practising the investigations of the CAPS (skills, Gr 4-6) ----------
const pillarBars =
  `<line x1="40" y1="250" x2="385" y2="250" stroke="#333" stroke-width="3"/><line x1="40" y1="250" x2="40" y2="24" stroke="#333" stroke-width="3"/>` +
  [40, 80, 120, 160, 200].map((y) => `<line x1="40" y1="${250 - y}" x2="385" y2="${250 - y}" stroke="#dde3ea" stroke-width="1.5"/>`).join('') +
  [[8, '#a5d6a7'], [6, '#ffe082'], [5, '#90caf9'], [1, '#e0e0e0']].map(([v, c], i) => `<rect x="${62 + i * 82}" y="${250 - (v as number) * 25}" width="58" height="${(v as number) * 25}" fill="${c}" ${S}/>`).join('');

const beanPot = (x: number, soil: string, plant: string) => `<path d="M${x} 190 L${x + 6} 250 L${x + 66} 250 L${x + 72} 190 Z" fill="#d7845b" ${S} stroke-linejoin="round"/><rect x="${x + 2}" y="190" width="68" height="12" fill="${soil}" ${S}/>${plant}`;
const beanSvg =
  beanPot(30, '#6d4c41', `<path d="M66 190 C66 130 70 100 66 70" fill="none" stroke="#388e3c" stroke-width="7" stroke-linecap="round"/><ellipse cx="50" cy="100" rx="16" ry="9" fill="#66bb6a" ${S}/><ellipse cx="84" cy="82" rx="16" ry="9" fill="#66bb6a" ${S}/><ellipse cx="52" cy="140" rx="14" ry="8" fill="#66bb6a" ${S}/>`) +
  beanPot(165, '#6d4c41', `<path d="M201 190 C201 160 196 140 190 120" fill="none" stroke="#dcedc8" stroke-width="4" stroke-linecap="round"/><ellipse cx="184" cy="116" rx="9" ry="5" fill="#f0f4c3" ${S}/>`) +
  beanPot(300, '#e0c9a6', `<path d="M336 190 C336 175 336 165 332 158" fill="none" stroke="#a1887f" stroke-width="4" stroke-linecap="round"/><path d="M332 158 L322 168" stroke="#a1887f" stroke-width="3"/><ellipse cx="330" cy="156" rx="10" ry="5" fill="#c9b08a" ${S}/>`) +
  `<circle cx="64" cy="34" r="16" fill="#fff176" ${S}/><circle cx="334" cy="34" r="16" fill="#fff176" ${S}/><path d="M168 18 L232 18 L232 60 L168 60 Z" fill="#455a64" opacity="0.6" ${S}/>`;

const U5: Unit = {
  id: 'sci-investigation-practice',
  title: B('Oefen die ondersoeke van die klas', 'Practise the investigations of the classroom'),
  blurb: B('Stylpilare, boontjies en meer: beplan, meet en besluit of die toets regverdig was.', 'Paper pillars, beans and more: plan, measure and decide whether the test was fair.'),
  pic: 'bar-chart',
  ages: ['9-11'],
  caps: [{ grade: 4, term: 2, subject: NST, topic: 'Specific Aim 1: Doing science and technology (investigation skills)' }, { grade: 5, term: 4, subject: NST, topic: 'Specific Aim 1: Doing science and technology (investigation skills)' }, { grade: 6, term: 2, subject: NST, topic: 'Specific Aim 1: Doing science and technology (investigation skills)' }],
  pages: [
    pg(
      ['Beplan ’n regverdige toets', 'Plan a fair test'],
      [
        'Elke ondersoek begin met ’n vraag, bv. “Watter papierpilaar dra die meeste?” Dan maak jy ’n voorspelling met ’n rede.\n\nBeplan dan drie dinge:\n1. Die een ding wat jy verander (die vorm van die pilaar).\n2. Die ding wat jy meet (hoeveel boeke dit dra).\n3. Die dinge wat dieselfde moet bly (die grootte en soort papier, die boeke).\n\nAs jy meer as een ding verander, weet jy nie wat die verskil gemaak het nie. Herhaal die toets ’n paar keer om seker te maak.',
        'Every investigation starts with a question, e.g. “Which paper pillar carries the most?” Then you make a prediction with a reason.\n\nNext plan three things:\n1. The one thing you change (the shape of the pillar).\n2. The thing you measure (how many books it carries).\n3. The things that must stay the same (the size and kind of paper, the books).\n\nIf you change more than one thing, you will not know what made the difference. Repeat the test a few times to be sure.',
      ],
      { pic: 'clipboard' },
    ),
    pg(
      ['Voorbeeld: papierpilare', 'Example: paper pillars'],
      [
        'Vou drie ewe groot velle papier tot ronde, driehoekige en vierkantige holpilare. Plaas ’n boek bo-op, dan nog een, tot die pilaar buig. Tel die boeke.\n\nIn ’n voorbeeldtoets het die ronde pilaar 8 boeke gedra, die driehoekige 6 en die vierkantige 5. ’n Plat vel papier het net 1 boek gedra.\n\nDie staafgrafiek wys dit: die hoogste staaf is die sterkste pilaar. Die gevolgtrekking: in hierdie toets was die ronde pilaar die sterkste, en ’n hol vorm is baie sterker as ’n plat vel.',
        'Fold three equal sheets of paper into round, triangular and square hollow pillars. Place a book on top, then another, until the pillar bends. Count the books.\n\nIn an example test the round pillar carried 8 books, the triangular one 6 and the square one 5. A flat sheet of paper carried only 1 book.\n\nThe bar graph shows it: the tallest bar is the strongest pillar. The conclusion: in this test the round pillar was the strongest, and a hollow shape is much stronger than a flat sheet.',
      ],
      {
        diagram: {
          svg: pillarBars,
          parts: [
            part('round', 91, 72, ['Rond', 'Round'], ['8 boeke gedra.', 'Carried 8 books.']),
            part('tri', 173, 112, ['Driehoek', 'Triangle'], ['6 boeke gedra.', 'Carried 6 books.']),
            part('sq', 255, 128, ['Vierkant', 'Square'], ['5 boeke gedra.', 'Carried 5 books.']),
            part('flat', 337, 230, ['Plat vel', 'Flat sheet'], ['Net 1 boek.', 'Only 1 book.']),
          ],
        },
      },
    ),
    pg(
      ['Voorbeeld: boontjieplante', 'Example: bean plants'],
      [
        'Plant drie potte met boontjies in dieselfde grond. Pot A kry lig en water. Pot B kry water maar staan in ’n donker kas. Pot C kry lig maar geen water nie.\n\nOm die uitwerking van lig te toets, vergelyk jy A en B: net die lig verskil. Om die uitwerking van water te toets, vergelyk jy A en C: net die water verskil.\n\nMeet die plante elke twee dae met ’n liniaal en skryf die hoogte in ’n tabel. Na twee weke: A is groen en hoog, B is bleek en dun, C het skaars gegroei.',
        'Plant three pots with beans in the same soil. Pot A gets light and water. Pot B gets water but stands in a dark cupboard. Pot C gets light but no water.\n\nTo test the effect of light, compare A and B: only the light differs. To test the effect of water, compare A and C: only the water differs.\n\nMeasure the plants every two days with a ruler and write the height in a table. After two weeks: A is green and tall, B is pale and thin, C has hardly grown.',
      ],
      {
        diagram: {
          svg: beanSvg,
          parts: [
            part('a', 66, 150, ['Pot A', 'Pot A'], ['Lig en water: groen en gesond.', 'Light and water: green and healthy.']),
            part('b', 200, 150, ['Pot B', 'Pot B'], ['Water maar geen lig nie: bleek en dun.', 'Water but no light: pale and thin.']),
            part('c', 336, 170, ['Pot C', 'Pot C'], ['Lig maar geen water nie: skaars gegroei.', 'Light but no water: hardly grown.']),
            part('dark', 200, 38, ['Donker kas', 'Dark cupboard'], ['Die kas hou die lig uit.', 'The cupboard keeps the light out.']),
          ],
        },
      },
    ),
    pg(
      ['Lees die resultate', 'Reading the results'],
      [
        'Kyk na die tabel of grafiek: wat is die grootste, die kleinste, en hoe groot is die verskil? Soek ’n patroon.\n\nAs een meting baie anders is as die ander (20 s, 22 s, 40 s, 21 s), was daar waarskynlik ’n fout. Doen daardie meting weer. Die gemiddelde van drie metings (11, 12, 13) is (11 + 12 + 13) ÷ 3 = 12.\n\nTrek net ’n gevolgtrekking uit wat jou resultate werklik wys. As die plant in die donker bleek was, kan jy nie sê plante het nie lig nodig nie. Een toets bewys nie altyd alles nie.',
        'Look at the table or graph: which is the biggest, the smallest, and how big is the difference? Look for a pattern.\n\nIf one measurement is very different from the others (20 s, 22 s, 40 s, 21 s), there was probably a mistake. Repeat that measurement. The average of three measurements (11, 12, 13) is (11 + 12 + 13) ÷ 3 = 12.\n\nOnly draw a conclusion from what your results really show. If the plant in the dark was pale, you cannot say plants do not need light. One test does not always prove everything.',
      ],
      { pic: 'bar-chart' },
    ),
    pg(
      ['Evalueer en verbeter', 'Evaluate and improve'],
      [
        'Na die toets vra jy: was dit regverdig? Is daar iets wat ek kon verbeter? Gebruik meer herhalings, meet noukeuriger, of hou iets beter dieselfde.\n\nDieselfde planne werk vir die ander toetse van die jaar: grond wat water deurlaat (verander die grond, hou 100 ml water dieselfde), die kers onder ’n fles (verander die groottte van die fles), hoe vinnig suiker oplos (verander die temperatuur), ’n ballonvuurpyl (verander die ballongrootte).\n\nVertel dan aan ander wat jy gevind het, met ’n tabel of grafiek: dis die laaste stap van elke goeie ondersoek.',
        'After the test you ask: was it fair? Is there something I could improve? Use more repeats, measure more carefully, or keep something more the same.\n\nThe same plan works for the other tests of the year: soil that lets water through (change the soil, keep 100 ml of water the same), the candle under a jar (change the size of the jar), how fast sugar dissolves (change the temperature), a balloon rocket (change the size of the balloon).\n\nThen tell others what you found, with a table or graph: that is the last step of every good investigation.',
      ],
      { pic: 'speaking-head', fun: ['Wetenskaplikes herhaal toetse dikwels honderde kere voor hulle ’n resultaat glo.', 'Scientists often repeat tests hundreds of times before they believe a result.'] },
    ),
  ],
  asks: [
    q(1, ['Hoeveel dinge verander jy in ’n regverdige toets?', 'How many things do you change in a fair test?'], ['Een', 'One'], [['Twee', 'Two'], ['Almal', 'All of them'], ['Geen een nie', 'None']], ['Net een, dan weet jy wat die verskil gemaak het.', 'Only one, then you know what made the difference.']),
    q(1, ['Wat is ’n voorspelling?', 'What is a prediction?'], ['Wat jy dink gaan gebeur, met ’n rede', 'What you think will happen, with a reason'], [['Wat reeds gebeur het en wat jy gemeet het', 'What has already happened and was measured'], ['Die tabel met die resultate', 'The table of results'], ['Die naam van die toets', 'The name of the test']], ['Dis ’n bedagsame raaiskoot.', 'It is a thoughtful guess.']),
    q(1, ['Watter instrument meet tyd?', 'Which instrument measures time?'], ['’n Stophorlosie', 'A stopwatch'], [['’n Termometer', 'A thermometer'], ['’n Liniaal', 'A ruler'], ['’n Maatsilinder', 'A measuring cylinder']], ['Tyd meet ons in sekondes.', 'We measure time in seconds.']),
    q(1, ['Wat doen jy met die ander dinge in ’n regverdige toets?', 'What do you do with the other things in a fair test?'], ['Hou hulle dieselfde', 'Keep them the same'], [['Verander hulle ook', 'Change them too'], ['Vergeet daarvan', 'Forget about them'], ['Meet net die helfte', 'Measure only half of them']], ['Dan is die toets regverdig.', 'Then the test is fair.']),
    q(2, ['Papierpilare: wat verander jy?', 'Paper pillars: what do you change?'], ['Die vorm van die pilaar', 'The shape of the pillar'], [['Die aantal boeke wat dit dra', 'The number of books it carries'], ['Die grootte van die papier', 'The size of the paper'], ['Die tafel waarop dit staan', 'The table it stands on']], ['Die vorm is die veranderlike.', 'The shape is the variable.']),
    q(2, ['Papierpilare: wat meet jy?', 'Paper pillars: what do you measure?'], ['Hoeveel boeke die pilaar dra', 'How many books the pillar carries'], [['Hoe lank die papier is', 'How long the paper is'], ['Hoe lank die vel papier in cm is', 'How long the sheet of paper is in cm'], ['Die kleur van die papier', 'The colour of the paper']], ['Die sterkte word met boeke gemeet.', 'The strength is measured in books.']),
    q(2, ['Wat moet dieselfde bly in die papierpilaar-toets?', 'What must stay the same in the paper pillar test?'], ['Die grootte en soort papier en die boeke', 'The size and kind of paper and the books'], [['Die vorm van die pilare', 'The shape of the pillars'], ['Die vorm van die pilare wat jy besig is om te toets', 'The shape of the pillars you are testing'], ['Niks', 'Nothing']], ['Net die vorm verander.', 'Only the shape changes.']),
    q(2, ['Pot B staan in ’n donker kas. Watter ding verskil van pot A?', 'Pot B stands in a dark cupboard. What differs from pot A?'], ['Die hoeveelheid lig', 'The amount of light'], [['Die hoeveelheid water', 'The amount of water'], ['Die soort boontjie', 'The kind of bean'], ['Die soort grond', 'The kind of soil']], ['Net die lig verskil.', 'Only the light differs.']),
    q(2, ['In die staafgrafiek: watter pilaar het die hoogste staaf?', 'In the bar graph: which pillar has the tallest bar?'], ['Die ronde pilaar', 'The round pillar'], [['Die driehoekige pilaar', 'The triangular pillar'], ['Die vierkantige pilaar', 'The square pillar'], ['Die plat vel', 'The flat sheet']], ['Hy het 8 boeke gedra.', 'It carried 8 books.']),
    q(2, ['Hoekom herhaal jy ’n toets?', 'Why do you repeat a test?'], ['Om seker te maak dat die resultate betroubaar is', 'To make sure the results are reliable'], [['Om die hele toets baie langer te laat neem as nodig', 'To make the whole test take much longer'], ['Om die voorspelling te verander', 'To change the prediction'], ['Dit is net vir die pret', 'It is only for fun']], ['Een meting kan ’n fout wees.', 'One measurement can be a mistake.']),
    q(3, ['Die ronde pilaar het 8 boeke gedra en die vierkantige 5. Hoeveel meer?', 'The round pillar carried 8 books and the square one 5. How many more?'], ['3', '3'], [['13', '13'], ['5', '5'], ['8', '8']], ['8 − 5 = 3.', '8 − 5 = 3.']),
    q(3, ['Watter gevolgtrekking pas by die resultate (rond 8, driehoek 6, vierkant 5, plat 1)?', 'Which conclusion fits the results (round 8, triangle 6, square 5, flat 1)?'], ['Die ronde pilaar het in hierdie toets die meeste gedra', 'The round pillar carried the most in this test'], [['Plat papier is die sterkste van al die vorms wat getoets is', 'Flat paper is the strongest of all the shapes tested'], ['Vierkante pilare kan nie boeke dra nie', 'Square pillars cannot carry books'], ['Alle pilare dra ewe veel', 'All pillars carry the same']], ['Die gevolgtrekking volg die data.', 'The conclusion follows the data.']),
    q(3, ['Die ronde pilaar is van ’n A4-vel gemaak en die vierkantige van ’n halwe vel. Wat is verkeerd?', 'The round pillar is made from an A4 sheet and the square one from half a sheet. What is wrong?'], ['Die papiergrootte verskil, dus is die toets onregverdig', 'The paper size differs, so the test is unfair'], [['Niks, dis ’n goeie en regverdige toets soos dit nou daar uitsien', 'Nothing, it is a good and fair test as it stands'], ['Vierkante pilare mag nie gebruik word nie', 'Square pillars may not be used'], ['Die boeke moes ligter gewees het', 'The books should have been lighter']], ['Net die vorm moet verskil.', 'Only the shape must differ.']),
    q(3, ['Watter twee potte moet jy vergelyk om die uitwerking van water te toets? (A: lig en water; B: geen lig, water; C: lig, geen water)', 'Which two pots must you compare to test the effect of water? (A: light and water; B: no light, water; C: light, no water)'], ['A en C', 'A and C'], [['A en B', 'A and B'], ['B en C', 'B and C'], ['Net A', 'Only A']], ['Net die water verskil tussen A en C.', 'Only the water differs between A and C.']),
    q(3, ['Drie metings is 11 s, 12 s en 13 s. Wat is die gemiddelde?', 'Three measurements are 11 s, 12 s and 13 s. What is the average?'], ['12 s', '12 s'], [['36 s', '36 s'], ['13 s', '13 s'], ['2 s', '2 s']], ['(11 + 12 + 13) ÷ 3 = 12.', '(11 + 12 + 13) ÷ 3 = 12.']),
    q(3, ['Watter grafiek is die beste om te wys hoeveel boeke elke vorm gedra het?', 'Which graph is best to show how many books each shape carried?'], ['’n Staafgrafiek', 'A bar graph'], [['’n Prentegrafiek met net een prent', 'A picture graph with only one picture'], ['’n Kaart van Suid-Afrika', 'A map of South Africa'], ['Geen grafiek is geskik nie', 'No graph is suitable']], ['Staafgrafieke vergelyk kategorieë.', 'Bar graphs compare categories.']),
    q(4, ['Tye: 20 s, 22 s, 40 s, 21 s. Watter meting is waarskynlik ’n fout?', 'Times: 20 s, 22 s, 40 s, 21 s. Which measurement is probably a mistake?'], ['40 s', '40 s'], [['20 s', '20 s'], ['22 s', '22 s'], ['21 s', '21 s']], ['Dit verskil baie van die ander.', 'It differs greatly from the others.']),
    q(4, ['Jy gooi 100 ml water op sand en 200 ml op klei. Wat is verkeerd?', 'You pour 100 ml of water on sand and 200 ml on clay. What is wrong?'], ['Die hoeveelheid water verskil, dus is dit onregverdig', 'The amount of water differs, so it is unfair'], [['Klei mag in geen toets ooit nat gemaak word nie, glad nie', 'Clay is not allowed to be wetted in any test at all'], ['Sand het nie water nodig nie', 'Sand does not need water'], ['Niks, meer water is beter', 'Nothing, more water is better']], ['Die water moet dieselfde wees.', 'The water must be the same.']),
    q(4, ['Watter een is ’n goeie hipotese?', 'Which one is a good hypothesis?'], ['Warm water los suiker vinniger op as koue water', 'Warm water dissolves sugar faster than cold water'], [['Suiker smaak baie soet in ’n koppie warm tee by die huis', 'Sugar tastes very sweet in a cup of hot tea at home'], ['Water is nat', 'Water is wet'], ['Ek hou van tee', 'I like tea']], ['’n Hipotese is toetsbaar.', 'A hypothesis can be tested.']),
    q(4, ['’n Groot ballon laat ’n vuurpyl 3 m ver reis en ’n klein een 1 m. Wat is die gevolgtrekking as net die ballongrootte verskil het?', 'A big balloon sends a rocket 3 m and a small one 1 m. What is the conclusion if only the balloon size differed?'], ['Die groter ballon het die vuurpyl verder laat gaan', 'The bigger balloon made the rocket go further'], [['Klein ballonne vlieg verder', 'Small balloons fly further'], ['Ballonne het geen invloed op hoe ver ’n vuurpyl gaan nie', 'Balloons have no influence on how far a rocket goes'], ['Die lyn was te lank', 'The string was too long']], ['Meer lug gee meer stukrag.', 'More air gives more push.']),
    q(4, ['Plant A het langer gegroei as B, maar A het ook meer water gekry. Waarom kan jy nie sê dis weens lig nie?', 'Plant A grew taller than B, but A also got more water. Why can you not say it is because of light?'], ['Twee dinge het verskil, lig en water', 'Two things differed, light and water'], [['Water het niks met groei te doen nie', 'Water has nothing at all to do with growth'], ['Lig kan nie gemeet word nie', 'Light cannot be measured'], ['Plant B is nie ’n regte plant nie', 'Plant B is not a real plant']], ['Verander net een ding.', 'Change only one thing.']),
    q(5, ['Tye om suiker op te los: koud sonder roer 120 s; koud met roer 70 s; warm sonder roer 60 s; warm met roer 35 s. Watter twee toetse wys die uitwerking van temperatuur alleen?', 'Times to dissolve sugar: cold, no stirring 120 s; cold, stirring 70 s; warm, no stirring 60 s; warm, stirring 35 s. Which two tests show the effect of temperature alone?'], ['Koud sonder roer en warm sonder roer', 'Cold no stirring and warm no stirring'], [['Koud sonder roer en dan warm met roer', 'Cold no stirring and warm with stirring'], ['Koud met roer en warm sonder roer', 'Cold stirring and warm no stirring'], ['Warm sonder roer en warm met roer', 'Warm no stirring and warm stirring']], ['Net die temperatuur verskil in daardie paar.', 'Only the temperature differs in that pair.']),
    q(5, ['’n Leerder toets elke pilaarvorm net een keer. Hoe kan hy die toets verbeter?', 'A learner tests each pillar shape only once. How can he improve the test?'], ['Elke vorm drie keer toets en die gemiddelde neem', 'Test each shape three times and take the average'], [['Toets net die sterkste vorm, want die res maak nie saak nie', 'Test only the strongest shape, as the others do not matter'], ['Die papier groter maak vir een vorm', 'Make the paper bigger for one shape'], ['Die toets laat vaar', 'Abandon the test']], ['Herhalings maak resultate betroubaarder.', 'Repeats make results more reliable.']),
    q(5, ['Die plant in die donker was bleek en dun. ’n Leerder sê: “Plante het nie lig nodig nie.” Wat is verkeerd?', 'The plant in the dark was pale and thin. A learner says: “Plants do not need light.” What is wrong?'], ['Die gevolgtrekking strook nie met die resultate nie', 'The conclusion does not match the results'], [['Niks, hy is reg', 'Nothing, he is right'], ['Bleek plante is gesonder as groen plante, so dis nie ’n probleem nie', 'Pale plants are healthier than green plants are'], ['Donker laat plante vinniger groei', 'Dark makes plants grow faster']], ['Die plant sonder lig het swak gegroei.', 'The plant without light grew poorly.']),
  ],
};

// ---------- 6: circuits, switches and circuit diagrams (Gr 5 T3, Gr 6 T3) ----------
const circuit = (x0: number, y0: number, w: number, h: number, open: boolean, lit: boolean) => {
  const mx = x0 + w / 2, my = y0 + h / 2;
  const wire = (d: string) => `<path d="${d}" fill="none" stroke="#333" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  return (
    wire(`M${x0} ${my - 12} L${x0} ${y0} L${mx - 24} ${y0}`) + wire(`M${mx + 24} ${y0} L${x0 + w} ${y0} L${x0 + w} ${my - 22}`) +
    wire(`M${x0 + w} ${my + 22} L${x0 + w} ${y0 + h} L${x0} ${y0 + h} L${x0} ${my + 12}`) +
    `<line x1="${x0 - 14}" y1="${my - 12}" x2="${x0 + 14}" y2="${my - 12}" stroke="#333" stroke-width="3"/><line x1="${x0 - 8}" y1="${my + 12}" x2="${x0 + 8}" y2="${my + 12}" stroke="#333" stroke-width="8"/>` +
    `<circle cx="${mx - 24}" cy="${y0}" r="4" fill="#333"/><circle cx="${mx + 24}" cy="${y0}" r="4" fill="#333"/>` +
    (open ? `<line x1="${mx - 24}" y1="${y0}" x2="${mx + 18}" y2="${y0 - 26}" stroke="#333" stroke-width="4" stroke-linecap="round"/>` : `<line x1="${mx - 24}" y1="${y0}" x2="${mx + 24}" y2="${y0}" stroke="#333" stroke-width="4"/>`) +
    (lit ? [[-34, 0], [34, 0], [0, -34], [-24, -24], [24, -24]].map(([dx, dy]) => `<line x1="${x0 + w + dx * 0.75}" y1="${my + dy * 0.75}" x2="${x0 + w + dx * 1.1}" y2="${my + dy * 1.1}" stroke="#f9a825" stroke-width="4" stroke-linecap="round"/>`).join('') : '') +
    `<circle cx="${x0 + w}" cy="${my}" r="20" fill="${lit ? '#fff176' : '#eceff1'}" ${S}/><path d="M${x0 + w - 14} ${my - 14} L${x0 + w + 14} ${my + 14} M${x0 + w + 14} ${my - 14} L${x0 + w - 14} ${my + 14}" stroke="#333" stroke-width="3"/>`
  );
};
const symbolsSvg = circuit(80, 80, 230, 140, false, true);
const openClosedSvg = circuit(50, 100, 110, 110, true, false) + circuit(250, 100, 110, 110, false, true);

const U6: Unit = {
  id: 'sci-circuit-diagrams',
  title: B('Stroombane, skakelaars en simbole', 'Circuits, switches and circuit diagrams'),
  blurb: B('Hoe teken en lees jy ’n stroombaan, en wanneer brand die gloeilamp?', 'How do you draw and read a circuit, and when does the bulb light?'),
  pic: 'light-bulb',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 3, subject: NST, topic: 'Energy and Change: Energy and electricity (cell, circuit)' }, { grade: 6, term: 3, subject: NST, topic: 'Energy and Change: Electric circuits' }],
  pages: [
    pg(
      ['Sel, battery en stroombaan', 'Cell, battery and circuit'],
      [
        '’N Stroombaan is ’n stelsel wat elektriese energie van die energiebron na ’n toestel dra. Dit het drie dinge nodig: ’n energiebron, geleiers (drade) en ’n toestel (soos ’n gloeilamp) wat die elektriese energie in nuttige energie verander.\n\nDie energiebron is gewoonlik ’n sel. ’n Sel stoor chemiese energie en kan dit as elektriese energie vrystel. As twee of meer selle aanmekaar gekoppel is, is dit ’n battery. Wanneer die gestoorde energie opgebruik is, is die sel pap.',
        'A circuit is a system that carries electrical energy from the energy source to a device. It needs three things: an energy source, conductors (wires) and a device (such as a bulb) that changes the electrical energy into useful energy.\n\nThe energy source is usually a cell. A cell stores chemical energy and can release it as electrical energy. If two or more cells are joined together, it is a battery. When the stored energy has been used up, the cell is flat.',
      ],
      { pic: 'battery', fun: ['’N Torch se “batterye” bestaan eintlik uit een of meer selle.', 'The “batteries” in a torch are really one or more cells.'] },
    ),
    pg(
      ['Toestelle verander energie', 'Devices change energy'],
      [
        'Die toestel in ’n stroombaan verander elektriese energie na ’n ander vorm:\n• ’n gloeilamp gee lig (en bietjie hitte)\n• ’n sirene of zoemer gee klank\n• ’n motor gee beweging\n• ’n verwarmer gee hitte.\n\nDie stroom het ’n volledige, ononderbroke pad nodig: van die sel deur die drade en toestel en terug na die sel. As daar ’n gaping of ’n los draad is, vloei daar geen stroom nie en werk die toestel nie.',
        'The device in a circuit changes electrical energy into another form:\n• a bulb gives light (and a little heat)\n• a siren or buzzer gives sound\n• a motor gives movement\n• a heater gives heat.\n\nThe current needs a complete, unbroken path: from the cell through the wires and device and back to the cell. If there is a gap or a loose wire, no current flows and the device does not work.',
      ],
      { pic: 'bell' },
    ),
    pg(
      ['Simbole in ’n stroombaandiagram', 'Symbols in a circuit diagram'],
      [
        'Om ’n stroombaan te teken, gebruik ons simbole en reguit drade:\n• sel: ’n lang dun streep en ’n kort dik streep\n• battery: twee of meer sel-simbole agter mekaar\n• gloeilamp: ’n sirkel met ’n kruis\n• skakelaar: ’n onderbreking in die draad met ’n beweegbare arm\n• draad: ’n reguit lyn.\n\nDie diagram wys ’n sel, ’n toe skakelaar en ’n gloeilamp in een lus. Dit lyk soos ’n reghoek.',
        'To draw a circuit, we use symbols and straight wires:\n• cell: a long thin line and a short thick line\n• battery: two or more cell symbols one after the other\n• bulb: a circle with a cross\n• switch: a break in the wire with a movable arm\n• wire: a straight line.\n\nThe diagram shows a cell, a closed switch and a bulb in one loop. It looks like a rectangle.',
      ],
      {
        diagram: {
          svg: symbolsSvg,
          parts: [
            part('cell', 80, 150, ['Sel', 'Cell'], ['Die lang streep is die positiewe kant, die kort dik streep die negatiewe.', 'The long line is the positive side, the short thick line the negative.']),
            part('switch', 195, 80, ['Skakelaar (toe)', 'Switch (closed)'], ['’n Toe skakelaar maak die lus volledig.', 'A closed switch completes the loop.']),
            part('bulb', 310, 150, ['Gloeilamp', 'Bulb'], ['’n Sirkel met ’n kruis; dit gee lig.', 'A circle with a cross; it gives light.']),
            part('wire', 195, 220, ['Draad', 'Wire'], ['Reguit lyne wys die geleiers.', 'Straight lines show the conductors.']),
          ],
        },
      },
    ),
    pg(
      ['Oop en toe skakelaar', 'Open and closed switch'],
      [
        '’N Skakelaar kan die stroombaan oop of toe maak. In ’n toe skakelaar raak die arm die ander kontak: die lus is volledig en die stroom vloei, so die lamp brand. In ’n oop skakelaar is daar ’n gaping: die lus is gebreek, geen stroom vloei nie en die lamp bly af.\n\nIn ’n flitslig skuif jy die skakelaar vorentoe om die stroombaan toe te maak. In ’n klokkie druk jy die knoppie: so word die stroombaan net toe solank jy druk.\n\nAs jy ’n stroombaan lees, volg die draad met jou vinger: kom jy volledig terug na die sel, dan werk dit.',
        'A switch can open or close the circuit. In a closed switch the arm touches the other contact: the loop is complete and current flows, so the bulb lights. In an open switch there is a gap: the loop is broken, no current flows and the bulb stays off.\n\nIn a torch you slide the switch forward to close the circuit. In a doorbell you press the button: the circuit is only closed as long as you press.\n\nWhen you read a circuit, follow the wire with your finger: if you get all the way back to the cell, it works.',
      ],
      {
        diagram: {
          svg: openClosedSvg,
          parts: [
            part('open', 105, 100, ['Oop skakelaar', 'Open switch'], ['Die arm is opgelig: ’n gaping, geen stroom.', 'The arm is raised: a gap, no current.']),
            part('dark', 160, 155, ['Lamp af', 'Bulb off'], ['Geen stroom nie, dus geen lig.', 'No current, so no light.']),
            part('closed', 305, 100, ['Toe skakelaar', 'Closed switch'], ['Die arm raak die kontak: volledige lus.', 'The arm touches the contact: complete loop.']),
            part('lit', 360, 155, ['Lamp aan', 'Bulb on'], ['Stroom vloei, dus lig.', 'Current flows, so light.']),
          ],
        },
      },
    ),
    pg(
      ['Stroombane in die lewe', 'Circuits in everyday life'],
      [
        'Stroombane werk in speelgoed, flitsligte, hekke, alarms en robotte (verkeersligte). In ’n alarm sluit ’n deursensor die stroombaan: die sirene lui.\n\nBly veilig: eksperimenteer net met selle en batterye, nooit met die 230 V-stopcontact in die muur nie. Dit kan jou doodmaak.\n\nOm ’n stroombaan reg te stel wat nie werk nie, vra: Is daar ’n gaping? Is ’n draad los? Is die skakelaar toe? Is die sel pap?',
        'Circuits work in toys, torches, gates, alarms and robots (traffic lights). In an alarm a door sensor closes the circuit: the siren sounds.\n\nStay safe: experiment only with cells and batteries, never with the 230 V wall socket. It can kill you.\n\nTo fix a circuit that does not work, ask: Is there a gap? Is a wire loose? Is the switch closed? Is the cell flat?',
      ],
      { pic: 'police-car-light' },
    ),
  ],
  asks: [
    q(1, ['Wat stoor ’n sel?', 'What does a cell store?'], ['Chemiese energie', 'Chemical energy'], [['Klankenergie in sy metaal', 'Sound energy in its metal'], ['Ligenergie in sy glas', 'Light energy in its glass'], ['Hitte-energie', 'Heat energy']], ['Die sel verander dit in elektriese energie.', 'The cell changes it into electrical energy.']),
    q(1, ['Wat is ’n battery?', 'What is a battery?'], ['Twee of meer selle saam', 'Two or more cells together'], [['’n Enkele gloeilamp met drade', 'A single bulb with wires'], ['’n Skakelaar in ’n kas', 'A switch inside a box'], ['’n Draad om elektrisiteit te dra', 'A wire to carry electricity']], ['Battery = bondel selle.', 'Battery = bunch of cells.']),
    q(1, ['Watter deel van ’n stroombaan gee die energie?', 'Which part of a circuit supplies the energy?'], ['Die sel of battery', 'The cell or battery'], [['Die draad wat om die lamp loop', 'The wire that runs round the lamp'], ['Die skakelaar', 'The switch'], ['Die kaal ruimte tussen die drade', 'The bare space between the wires']], ['Dit is die energiebron.', 'It is the energy source.']),
    q(1, ['Wat doen ’n toe skakelaar?', 'What does a closed switch do?'], ['Dit maak die stroombaan volledig', 'It completes the circuit'], [['Dit breek die stroombaan op ’n veilige plek', 'It breaks the circuit at a safe place'], ['Dit maak drade warm', 'It makes wires hot'], ['Dit verander die lamp se kleur dadelik', 'It changes the bulb’s colour immediately']], ['Dan kan stroom vloei.', 'Then current can flow.']),
    q(2, ['Watter toestel verander elektriese energie in klank?', 'Which device changes electrical energy into sound?'], ['’n Sirene', 'A siren'], [['’n Lamp', 'A bulb'], ['’n Motor op ’n speelgoedmotor', 'A motor on a toy car'], ['’n Verwarmer in ’n huis', 'A heater in a house']], ['’n Sirene of zoemer gee klank.', 'A siren or buzzer gives sound.']),
    q(2, ['Watter toestel verander elektriese energie in beweging?', 'Which device changes electrical energy into movement?'], ['’n Motor', 'A motor'], [['’n Lamp', 'A lamp'], ['’n Sirene in ’n alarm', 'A siren in an alarm'], ['’n Verwarmer in ’n kamer', 'A heater in a room']], ['Die motor draai.', 'The motor turns.']),
    q(2, ['Wat moet waar wees sodat die gloeilamp brand?', 'What must be true for the bulb to light?'], ['Die stroombaan is ’n volledige, ononderbroke lus', 'The circuit is a complete, unbroken loop'], [['Die draad moet so lank as moontlik wees', 'The wire must be as long as possible'], ['Die sel moet buite die stroombaan lê', 'The cell must lie outside the circuit'], ['Die skakelaar moet in die middel van die lamp wees', 'The switch must be in the middle of the bulb']], ['Stroom het ’n volledige pad nodig.', 'Current needs a complete path.']),
    q(2, ['Wat is die simbool vir ’n gloeilamp in ’n diagram?', 'What is the symbol for a bulb in a diagram?'], ['’n Sirkel met ’n kruis', 'A circle with a cross'], [['’n Vierkant met ’n kolletjie', 'A square with a dot'], ['’n Vierkant met ’n kol', 'Two straight lines of equal length'], ['’n Driehoek met ’n pyltjie', 'A triangle with a little arrow']], ['Dis die standaardsimbool.', 'It is the standard symbol.']),
    q(2, ['Wanneer is ’n skakelaar oop?', 'When is a switch open?'], ['Wanneer daar ’n gaping is en geen stroom vloei nie', 'When there is a gap and no current flows'], [['Wanneer die gloeilamp kleiner word', 'When the bulb becomes smaller'], ['Wanneer die sel vol energie is', 'When the cell is full of energy'], ['Wanneer die draad warm word en die stroom weer begin vloei', 'When the wire gets warm and the current starts to flow again']], ['Oop = gaping.', 'Open = gap.']),
    q(2, ['Hoekom het drade ’n koperkern?', 'Why do wires have a copper core?'], ['Koper is ’n goeie geleier van elektrisiteit', 'Copper is a good conductor of electricity'], [['Koper is ’n goeie isolator teen elektrisiteit', 'Copper is a good insulator against electricity'], ['Koper is ’n goeie isolator', 'Copper is a good insulator'], ['Koper gee die draad ’n helder kleur vir mooi', 'Copper gives the wire a bright colour for looks']], ['Geleiers laat stroom deur.', 'Conductors let current through.']),
    q(3, ['’n Stroombaan het ’n sel, ’n toe skakelaar en ’n gloeilamp. Sal die lamp brand?', 'A circuit has a cell, a closed switch and a bulb. Will the bulb light?'], ['Ja, die lus is volledig', 'Yes, the loop is complete'], [['Nee, dit werk nie', 'No, it will not work'], ['Nee, want daar is net een sel in die lus', 'No, because there is only one cell in the loop'], ['Net as die lamp groot genoeg is om te vloei', 'Only if the bulb is big enough to flow']], ['Alles is gekoppel in ’n lus.', 'Everything is connected in a loop.']),
    q(3, ['Dieselfde stroombaan, maar die skakelaar is oop. Wat gebeur met die lamp?', 'The same circuit, but the switch is open. What happens to the bulb?'], ['Dit brand nie, want die lus is gebreek', 'It does not light, because the loop is broken'], [['Dit brand dowwer maar steeds helder genoeg', 'It lights more dimly but still brightly enough'], ['Dit brand sterker, want die skakelaar is oop', 'It lights brighter, because the switch is open'], ['Dit raak warm sonder lig', 'It starts to get hot but gives no light']], ['Geen stroom vloei deur ’n gaping nie.', 'No current flows through a gap.']),
    q(3, ['’n Draad het van die sel losgekom. Wat gebeur?', 'A wire has come loose from the cell. What happens?'], ['Die stroombaan is gebreek, en die lamp brand nie', 'The circuit is broken, and the bulb does not light'], [['Die lamp brand net sterker, want die draad is los', 'The bulb just lights brighter, because the wire is loose'], ['Die lamp brand, want die sel gee op sy eie stroom', 'The bulb lights, because the cell gives current on its own'], ['Die sel word groter en gee meer energie', 'The cell grows bigger and gives more energy']], ['’n Los draad maak ’n gaping.', 'A loose wire makes a gap.']),
    q(3, ['Wat sal die gaping in ’n stroombaan sluit en die lamp laat brand?', 'What will close a gap in a circuit and make the bulb light?'], ['’n Stuk koperdraad', 'A piece of copper wire'], [['’n Stuk plastiek van ’n bottel', 'A piece of plastic from a bottle'], ['’n Stuk droë hout van ’n tak', 'A piece of dry wood from a branch'], ['’n Rubberband', 'A rubber band']], ['Net ’n geleier sluit die lus.', 'Only a conductor closes the loop.']),
    q(3, ['In ’n alarmstroombaan lui ’n sirene. Wat is die uitset?', 'In an alarm circuit a siren sounds. What is the output?'], ['Klank', 'Sound'], [['Lig', 'Light'], ['Beweging van die draad', 'Movement of the wire'], ['Hitte van die skakelaar', 'Heat from the switch']], ['Die sirene verander elektriese energie in klank.', 'The siren changes electrical energy into sound.']),
    q(3, ['Volg die energie in ’n flitslig.', 'Follow the energy in a torch.'], ['Chemiese energie in die sel → elektriese energie → lig (en bietjie hitte)', 'Chemical energy in the cell → electrical energy → light (and some heat)'], [['Ligenergie uit die kamer → chemiese energie wat in die sel gestoor word → klank uit die lamp', 'Light energy from the room → chemical energy stored in the cell → sound from the bulb'], ['Hitte in die draad → elektriese energie → ’n skaduwee', 'Heat in the wire → electrical energy → a shadow'], ['Klank → die sel → beweging van die lamp', 'Sound → the cell → movement of the bulb']], ['Die sel is die bron; die lamp die uitset.', 'The cell is the source; the bulb is the output.']),
    q(4, ['’n Leerder teken ’n lus met ’n gloeilamp en ’n skakelaar maar sonder sel. Hoekom werk dit nie?', 'A learner draws a loop with a bulb and a switch but no cell. Why will it not work?'], ['Daar is geen energiebron nie', 'There is no energy source'], [['Die lamp moes aan die buitekant van die lus wees', 'The bulb should have been outside the loop'], ['Skakelaars mag nie', 'Switches are not allowed'], ['Die lus moet drie kante hê en nie vier nie', 'The loop must have three sides and not four']], ['’n Stroombaan het ’n bron nodig.', 'A circuit needs a source.']),
    q(4, ['Watter stroombaan laat ’n klokkie lui terwyl jy die knoppie druk?', 'Which circuit makes a doorbell ring while you press the button?'], ['Die knoppie maak die lus net toe solank jy druk', 'The button closes the loop only while you press'], [['Die knoppie maak die lus oop solank jy druk', 'The button opens the loop while you press'], ['Die klokkie het geen sel nodig nie omdat dit self die hele dag lui', 'The bell needs no cell because it rings by itself all day'], ['Die knoppie verander die sel in ’n draad', 'The button turns the cell into a wire']], ['’n Drukknoppie is ’n tydelike skakelaar.', 'A push button is a temporary switch.']),
    q(4, ['’n Speelgoedlamp brand al is die skakelaar af. Wat kan die fout wees?', 'A toy lamp lights even though the switch is off. What could the fault be?'], ['’n Draad loop om die skakelaar en sluit die lus', 'A wire runs around the switch and completes the loop'], [['Die sel is te vol energie vir die klein lamp om te kan hanteer', 'The cell is too full of energy for the little lamp to cope with'], ['Die lamp is te groot vir die stroombaan', 'The bulb is too big for the circuit'], ['Die skakelaar is gebreek in die middel', 'The switch is broken in the middle']], ['Die lus is nog volledig.', 'The loop is still complete.']),
    q(4, ['Hoe lyk ’n battery van twee selle in ’n diagram?', 'What does a battery of two cells look like in a diagram?'], ['Twee sel-simbole agter mekaar', 'Two cell symbols one after the other'], [['Een sirkel met twee kruise daarin', 'One circle with two crosses in it'], ['Twee gloeilampe langs mekaar in ’n lus', 'Two bulbs next to each other in a loop'], ['’n Reguit lyn met ’n arm', 'A straight line with an arm']], ['Elke sel is ’n lang en ’n kort streep.', 'Each cell is a long and a short line.']),
    q(4, ['In ’n flitslig skuif jy die skakelaar en die lig gaan aan. Wat het binne gebeur?', 'In a torch you slide the switch and the light comes on. What happened inside?'], ['Die skakelaar het die stroombaan toegemaak', 'The switch closed the circuit'], [['Die skakelaar het die sel vol gemaak', 'The switch filled the cell'], ['Die skakelaar het die lig uit die sel gehaal', 'The switch took the light out of the cell'], ['Die skakelaar het die draad korter gemaak', 'The switch made the wire shorter']], ['Toe skakelaar = volledige lus.', 'Closed switch = complete loop.']),
    q(5, ['’n Lus het twee skakelaars agter mekaar en ’n lamp. Wanneer brand die lamp?', 'A loop has two switches one after the other and a bulb. When does the bulb light?'], ['Net as albei skakelaars toe is', 'Only when both switches are closed'], [['As enigeen van die twee toe is', 'When either one of the two is closed'], ['Net as albei skakelaars oop is', 'Only when both switches are open'], ['Altyd, want ’n skakelaar maak nie saak nie', 'Always, because a switch does not matter']], ['Albei gapings moet toe wees.', 'Both gaps must be closed.']),
    q(5, ['’n Spyker in die gaping laat die lamp brand. Wat wys dit?', 'A nail placed in the gap makes the bulb light. What does this show?'], ['Die spyker is ’n geleier', 'The nail is a conductor'], [['Die spyker is ’n isolator wat stroom stop', 'The nail is an insulator that stops current'], ['Die spyker is ’n sel wat energie gee', 'The nail is a cell that gives energy'], ['Die spyker is water', 'The nail is water']], ['Dit het die lus gesluit.', 'It closed the loop.']),
    q(5, ['Hoekom word ’n sel “pap”?', 'Why does a cell go “flat”?'], ['Die gestoorde chemiese energie is opgebruik', 'The stored chemical energy has been used up'], [['Die sel verloor al sy drade en kontakte', 'The cell loses all its wires and contacts'], ['Die sel verander stadig in ’n skakelaar wat oop bly', 'The cell slowly turns into a switch that stays open'], ['Die energie word na die lug toe gepomp', 'The energy is pumped away into the air']], ['Energie word omskep en nie gemaak nie.', 'Energy is changed, not made.']),
  ],
};

// ---------- 7: using electricity wisely (Gr 5 T3, Gr 6 T3) ----------
const labelSvg =
  `<rect x="60" y="40" width="280" height="220" rx="16" fill="#eceff1" ${S}/>` +
  `<rect x="84" y="62" width="150" height="22" rx="4" fill="#90a4ae"/>` +
  [[110, 'Voltage'], [150, 'Frequency'], [190, 'Power']].map(([y]) => `<rect x="84" y="${y}" width="80" height="16" rx="3" fill="#b0bec5"/><rect x="190" y="${y}" width="110" height="16" rx="3" fill="#cfd8dc"/>`).join('') +
  `<rect x="190" y="190" width="110" height="16" rx="3" fill="#ffcc80"/><circle cx="296" cy="64" r="14" fill="#fff59d" ${S}/><path d="M290 64 L296 56 L302 64 L296 72Z" fill="#f9a825"/><rect x="84" y="226" width="216" height="10" rx="3" fill="#cfd8dc"/>`;

const U7: Unit = {
  id: 'sci-wise-electricity',
  title: B('Elektrisiteit verstandig gebruik', 'Using electricity wisely'),
  blurb: B('Hoekom kos dit geld, wat sê die watt-etiket en hoe spaar ons?', 'Why does it cost money, what does the watt label say and how do we save?'),
  pic: 'electric-plug',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 3, subject: NST, topic: 'Energy and Change: Mains electricity' }, { grade: 5, term: 3, subject: NST, topic: 'Energy and Change: Energy and electricity (mains, safety)' }],
  pages: [
    pg(
      ['Elektrisiteit is duur', 'Electricity is expensive'],
      [
        'Elektrisiteit lyk gratis as jy ’n skakelaar aansit, maar baie dinge moes eers gebeur: myne wat steenkool uitgrawe, treine en trokke wat dit vervoer, kragstasies wat dit verbrand, hoogspanningslyne en onderstasies, en laastens drade in jou huis. Al daardie dinge kos geld om te bou en te onderhou.\n\nDaarom betaal jy vir elektrisiteit: hoe meer jy gebruik, hoe meer betaal jy, en hoe meer steenkool word verbrand. Verbranding gee ook koolstofdioksied en rook.',
        'Electricity seems free when you switch something on, but many things had to happen first: mines digging coal, trains and trucks carrying it, power stations burning it, high-voltage lines and substations, and finally the wires in your house. All of those cost money to build and maintain.\n\nThat is why you pay for electricity: the more you use, the more you pay, and the more coal is burned. Burning also gives carbon dioxide and smoke.',
      ],
      { pic: 'high-voltage' },
    ),
    pg(
      ['Lees die watt-etiket', 'Read the watt label'],
      [
        'Elke toestel het ’n etiket met syfers. Die belangrikste is die drywing in watt (W): hoeveel energie die toestel elke sekonde gebruik. Hoe groter die getal, hoe vinniger gebruik dit energie.\n\nVoorbeelde: ’n kitsketel meer as 2 000 W, ’n strykyster ongeveer 1 000 W, ’n televisie omtrent 100 W, ’n LED-lamp 10 W, ’n radio omtrent 15 W. Toestelle wat hitte maak (ketel, stoof, geiser, verwarmer, strykyster) gebruik die meeste.\n\nDie etiket wys ook die spanning (230 V in Suid-Afrika). Jy hoef nie te bereken nie: vergelyk net die watt-getalle.',
        'Every appliance has a label with numbers. The most important is the power in watts (W): how much energy the appliance uses every second. The bigger the number, the faster it uses energy.\n\nExamples: a kettle more than 2 000 W, an iron about 1 000 W, a television about 100 W, an LED lamp 10 W, a radio about 15 W. Appliances that make heat (kettle, stove, geyser, heater, iron) use the most.\n\nThe label also shows the voltage (230 V in South Africa). You do not have to calculate: just compare the watt numbers.',
      ],
      {
        diagram: {
          svg: labelSvg,
          parts: [
            part('model', 160, 73, ['Modelnaam', 'Model name'], ['Wys watter toestel dit is.', 'Shows which appliance it is.']),
            part('volt', 240, 118, ['Spanning', 'Voltage'], ['230 V is die spanning van die muurprop in Suid-Afrika.', '230 V is the voltage of the wall socket in South Africa.']),
            part('freq', 240, 158, ['Frekwensie', 'Frequency'], ['50 Hz is hoe vinnig die wisselstroom wissel.', '50 Hz is how fast the alternating current changes.']),
            part('power', 245, 198, ['Drywing in watt', 'Power in watts'], ['Hoe groter die W-getal, hoe vinniger gebruik die toestel energie.', 'The bigger the W number, the faster the appliance uses energy.']),
          ],
        },
        fun: ['’n Kitsketel gebruik in een minuut ongeveer soveel energie as ’n LED-lamp in drie uur.', 'A kettle uses about as much energy in one minute as an LED lamp does in three hours.'],
      },
    ),
    pg(
      ['Maniere om te spaar', 'Ways to save'],
      [
        'Hier is maniere om elektrisiteit te spaar:\n• Skakel ligte, TV’s en toestelle af as niemand hulle gebruik nie.\n• Gebruik LED- of energiespaarlampe in plaas van ou gloeilampe: dieselfde lig, ’n tiende van die energie.\n• ’n Sonkrag-waterverwarmer verhit water met die son. ’n Geiser met ’n deken en ’n tydskakelaar verloor minder hitte.\n• Kook met ’n deksel op die pot, en droog wasgoed op die lyn.\n• Trek laaiers uit die muur as jy klaar is.\n\nKlein dingetjies tel op: as elke huis ’n bietjie spaar, hoef minder steenkool verbrand te word.',
        'Here are ways to save electricity:\n• Switch off lights, TVs and appliances when nobody is using them.\n• Use LED or energy-saving bulbs instead of old bulbs: the same light for a tenth of the energy.\n• A solar water heater heats water with the Sun. A geyser with a blanket and a timer loses less heat.\n• Cook with a lid on the pot, and dry washing on the line.\n• Unplug chargers when you are done.\n\nSmall things add up: if every house saves a little, less coal has to be burned.',
      ],
      { pic: 'light-bulb' },
    ),
    pg(
      ['Waar kom meer krag vandaan?', 'Where does more power come from?'],
      [
        'Die meeste van ons elektrisiteit kom van steenkoolkragstasies. Steenkool is ’n nie-hernubare bron: dit sal opraak, en dit besoedel.\n\nHernubare bronne raak nie op nie: die son (sonpanele en sonwaterverwarmers), wind (windgenerators) en vloeiende water (hidro-elektries, soos die Gariepdam). Die Noord-Kaap het baie son; die Oos- en Wes-Kaap het baie wind.\n\nSpoor jou televisie terug: TV ← kragstasie ← steenkool ← plante ← die Son. ’n Sonpaneel gebruik die Son direk, sonder om steenkool te brand.',
        'Most of our electricity comes from coal power stations. Coal is a non-renewable source: it will run out, and it pollutes.\n\nRenewable sources do not run out: the Sun (solar panels and solar water heaters), wind (wind generators) and flowing water (hydro-electric, such as the Gariep Dam). The Northern Cape has lots of sun; the Eastern and Western Cape have lots of wind.\n\nTrace your television back: TV ← power station ← coal ← plants ← the Sun. A solar panel uses the Sun directly, without burning coal.',
      ],
      { pic: 'wind-face' },
    ),
    pg(
      ['Wees veilig, hou by die reëls', 'Be safe, follow the rules'],
      [
        'Onwettige elektriese aansluitings is gevaarlik. Hulle kan ’n brand begin, mense doodmaak en veroorsaak dikwels dat die krag vir die hele buurt uitgaan.\n\nSteek nie te veel toestelle in een multiprop nie: die drade kan oorverhit. Moenie met nat hande aan toestelle raak nie. Laat net ’n elektrisiën die bedrading herstel.\n\nBetaal vir die krag wat jy gebruik en bly weg van kraglyne. Dan is dit veilig vir jou en vir almal.',
        'Illegal electrical connections are dangerous. They can start a fire, kill people and often make the power go off for the whole neighbourhood.\n\nDo not plug too many appliances into one multi-plug: the wires can overheat. Do not touch appliances with wet hands. Only an electrician should repair the wiring.\n\nPay for the power you use and stay away from power lines. Then it is safe for you and for everyone.',
      ],
      { pic: 'warning' },
    ),
  ],
  asks: [
    q(1, ['Wat is die eenheid van drywing?', 'What is the unit of power?'], ['Watt (W)', 'Watt (W)'], [['Graad Celsius (°C)', 'Degree Celsius (°C)'], ['Kilogram (kg)', 'Kilogram (kg)'], ['Uur (h)', 'Hour (h)']], ['Die etiket wys watt.', 'The label shows watts.']),
    q(1, ['Waarvoor betaal jy op ’n elektrisiteitsrekening?', 'What do you pay for on an electricity bill?'], ['Die elektrisiteit wat jy gebruik het', 'The electricity that you used'], [['Die kleur van die drade in die huis', 'The colour of the wires'], ['Die gewig van die kragstasie se steenkool', 'The weight of the power station’s coal'], ['Die aantal skakelaars in die huis', 'The number of switches in the house']], ['Hoe meer jy gebruik, hoe meer betaal jy.', 'The more you use, the more you pay.']),
    q(1, ['Watter bron van elektrisiteit raak op?', 'Which source of electricity runs out?'], ['Steenkool', 'Coal'], [['Die son', 'Sun'], ['Wind wat die windgenerator laat draai', 'Wind that turns the wind generator'], ['Water wat deur ’n hidrokragstasie vloei', 'Water flowing through a hydro power station']], ['Steenkool is nie-hernubaar.', 'Coal is non-renewable.']),
    q(1, ['Wat is ’n hernubare bron?', 'What is a renewable source?'], ['Een wat nie opraak nie, soos die son of wind', 'One that does not run out, such as the Sun or wind'], [['Een wat net in myne gevind word', 'One that is only found in mines'], ['Een wat net in diep myne gevind word en nooit bo die grond nie', 'One that is only found in deep mines and never on the surface of the Earth'], ['Een wat ons met gas moet vul', 'One that we have to fill with gas']], ['Dit hernu homself.', 'It renews itself.']),
    q(2, ['Watter toestel gebruik gewoonlik die meeste drywing?', 'Which appliance usually uses the most power?'], ['’n Kitsketel van meer as 2 000 W', 'A kettle of more than 2 000 W'], [['’n Radio van ongeveer 15 W in die kamer', 'A radio of about 15 W in the room'], ['’n LED-lamp van 10 W by die bed', 'A radio of about 15 W'], ['’n Selfoonlaaier van ’n paar watt', 'A phone charger of a few watts']], ['Toestelle wat hitte maak, gebruik die meeste.', 'Appliances that make heat use the most.']),
    q(2, ['Watter een is ’n manier om elektrisiteit te spaar?', 'Which one is a way to save electricity?'], ['Droog wasgoed op ’n lyn in die son', 'Dry washing on a line in the sun'], [['Laat al die ligte aan in leë kamers', 'Leave all the lights on in empty rooms'], ['Laat die geiser heeldag by ’n hoë stand', 'Leave the geyser at a high setting all day'], ['Laat laaiers in die muur', 'Leave chargers in the wall']], ['Die son droog sonder krag.', 'The Sun dries without electricity.']),
    q(2, ['Hoeveel energie het ’n LED-lamp nodig in vergelyking met ’n ou gloeilamp vir dieselfde lig?', 'How much energy does an LED lamp need compared with an old bulb for the same light?'], ['Ongeveer ’n tiende', 'About a tenth'], [['Ongeveer tien keer meer as die ou lamp', 'About ten times more than the old lamp'], ['Presies dieselfde as die ou lamp', 'Exactly the same as the old lamp'], ['Glad geen', 'None at all']], ['LED’s is baie doeltreffend.', 'LEDs are very efficient.']),
    q(2, ['Wat doen ’n sonkrag-waterverwarmer?', 'What does a solar water heater do?'], ['Dit verhit water met die son, sonder om steenkool te brand', 'It heats water using the Sun, without burning coal'], [['Dit maak elektrisiteit uit die water se geluid', 'It makes electricity from the sound of the water'], ['Dit verkoel water met die wind in die nag', 'It cools water with the wind during the night'], ['Dit suiwer die water deur dit deur sand en houtskool te filtreer', 'It purifies the water by filtering it through sand and charcoal']], ['Die son verhit die water direk.', 'The Sun heats the water directly.']),
    q(2, ['Hoekom is onwettige elektriese aansluitings gevaarlik?', 'Why are illegal electrical connections dangerous?'], ['Hulle kan brande begin en mense doodmaak', 'They can start fires and kill people'], [['Hulle maak die elektrisiteit goedkoper vir almal', 'They make electricity cheaper for everyone'], ['Hulle verander die spanning na 5 V in die huis', 'They change the voltage to 5 V in the house'], ['Hulle maak die drade swaarder om te dra', 'They make the wires heavier to carry']], ['Dit is onveilig en onwettig.', 'It is unsafe and illegal.']),
    q(2, ['Waar kom meer krag vandaan in die Noord-Kaap, waar daar baie sonskyn is?', 'Where can more power come from in the Northern Cape, where there is a lot of sunshine?'], ['Sonpanele', 'Solar panels'], [['Steenkoolmyne in die woestyn', 'Coal mines in the desert'], ['Windplase', 'Wind farms'], ['Hidrokragstasies op die duine', 'Hydro stations on the dunes']], ['Sonpanele gebruik sonlig.', 'Solar panels use sunlight.']),
    q(3, ['’n Radio is 15 W en ’n kitsketel 2 000 W. Wat sê dit?', 'A radio is 15 W and a kettle 2 000 W. What does this tell us?'], ['Die ketel gebruik energie baie vinniger as die radio', 'The kettle uses energy much faster than the radio'], [['Die radio is sterker as die ketel omdat dit klank maak', 'The radio is stronger than the kettle because it makes sound'], ['Albei gebruik ewe veel energie elke sekonde', 'Both use the same amount of energy every second'], ['Die ketel is goedkoper om te gebruik as die radio', 'The kettle is cheaper to use than the radio']], ['Meer watt = vinniger energieverbruik.', 'More watts = faster energy use.']),
    q(3, ['Volg die energie van ’n televisie terug.', 'Trace the energy of a television back.'], ['TV ← kragstasie ← steenkool ← plante ← die Son', 'TV ← power station ← coal ← plants ← the Sun'], [['TV ← die Son ← steenkool ← kragstasie ← plante', 'TV ← the Sun ← coal ← power station ← plants'], ['TV ← plante ← kragstasie ← wind ← steenkool', 'TV ← plants ← power station ← wind ← coal'], ['TV ← batterye ← die maan ← steenkool ← die see', 'TV ← batteries ← the Moon ← coal ← the sea']], ['Alle energie begin by die Son.', 'All energy begins at the Sun.']),
    q(3, ['Wat is die spanning van ’n Suid-Afrikaanse muurprop?', 'What is the voltage of a South African wall socket?'], ['230 V', '230 V'], [['9 V', '9 V'], ['12 V soos ’n motorbattery', '12 V like a car battery'], ['2 000 V soos ’n kitsketel se drywing', '2 000 V like a kettle’s power']], ['Dis lewensgevaarlik.', 'It is life-threatening.']),
    q(3, ['Hoekom word steenkoolkrag as ’n probleem vir die lug gesien?', 'Why is coal power seen as a problem for the air?'], ['Dit gee koolstofdioksied en rook as dit brand', 'It gives carbon dioxide and smoke when it burns'], [['Dit maak die lug vol suurstof en te skoon', 'It makes the air full of oxygen and too clean'], ['Dit gee waterdamp wat nooit reën vorm nie', 'It gives off water vapour that never forms rain'], ['Dit gee net lig en geen ander stowwe of gasse nie', 'It gives only light and no other substances']], ['Verbranding besoedel.', 'Burning pollutes.']),
    q(3, ['Wat kan gebeur as jy te veel toestelle in een multiprop steek?', 'What can happen if you plug too many appliances into one multi-plug?'], ['Die drade kan oorverhit en ’n brand veroorsaak', 'The wires can overheat and cause a fire'], [['Die toestelle gebruik minder krag in totaal', 'The appliances use less power in total'], ['Die multiprop word ’n sel wat energie stoor', 'The multi-plug becomes a cell that stores energy'], ['Die stroom loop agteruit terug na die kragstasie toe', 'The current runs backwards to the power station']], ['Meer stroom deur dieselfde drade verhit hulle.', 'More current through the same wires heats them.']),
    q(3, ['Wat help om geiser-elektrisiteit te spaar?', 'What helps to save geyser electricity?'], ['’n Geiserdeken en ’n tydskakelaar', 'A geyser blanket and a timer'], [['’n Groter geiser wat altyd op volle krag werk', 'A bigger geyser that always runs at full power'], ['’n Kraan wat die hele dag aan bly', 'A tap that stays on all day'], ['’n Ketel wat langs die geiser aangesit word', 'A kettle that is switched on next to the geyser']], ['Die deken hou hitte in.', 'The blanket keeps the heat in.']),
    q(4, ['Ouma het ’n 100 W-gloeilamp en ’n 10 W-LED. Beide brand 5 uur. Watter een kos meer?', 'Gran has a 100 W bulb and a 10 W LED. Both burn for 5 hours. Which costs more?'], ['Die 100 W-gloeilamp', 'The 100 W bulb'], [['Die 10 W-LED, want dit is nuwer', 'The 10 W LED, because it is newer'], ['Dieselfde', 'The same'], ['Dit kan nie gesê word nie', 'It cannot be told']], ['Meer W oor dieselfde tyd = meer energie.', 'More W over the same time = more energy.']),
    q(4, ['Watter besluit spaar die meeste koolstofdioksied?', 'Which decision saves the most carbon dioxide?'], ['Ligte afskakel en ’n sonwaterverwarmer gebruik', 'Switching lights off and using a solar water heater'], [['Meer toestelle in standby laat', 'Leaving more appliances on standby'], ['’n Tweede groot yskas aanskakel net om koeldrank koud te hou', 'Switching on a second big fridge just for keeping cooldrink cold'], ['Elke aand die oond vir die hitte aanlaat', 'Leaving the oven on every night for the warmth']], ['Minder krag = minder steenkool.', 'Less power = less coal.']),
    q(4, ['Hoekom word ’n sonpaneel hernubaar genoem?', 'Why is a solar panel called renewable?'], ['Die son skyn elke dag weer en raak nie op nie', 'The Sun shines again every day and does not run out'], [['Die paneel word elke dag in ’n kragstasie vernuwe', 'The panel is renewed every day in a power station'], ['Dit gebruik steenkool wat vinnig weer groei', 'It uses coal that quickly grows again'], ['Dit bêre die son in ’n bottel vir later', 'It uses coal that grows back again in just a few days']], ['Die bron hernu homself.', 'The source renews itself.']),
    q(4, ['’n Familie se rekening is te hoog. Watter toestelle moet hulle eerste nagaan?', 'A family’s bill is too high. Which appliances should they check first?'], ['Dié wat hitte maak: geiser, stoof en verwarmer', 'The ones that make heat: geyser, stove and heater'], [['Die selfoonlaaier en die klein radio in die kombuis', 'The phone charger and the little radio in the kitchen'], ['Die LED-lampe in die gang', 'The LED lamps in the passage'], ['Die klein wekkerradio langs die bed', 'The small clock radio next to the bed']], ['Hitte-toestelle gebruik die meeste drywing.', 'Heating appliances use the most power.']),
    q(4, ['Hoekom is dit minder tevrede as net een huis spaar, maar groot as ’n hele dorp spaar?', 'Why does it matter little if one house saves, but a lot if a whole town saves?'], ['Die klein besparings tel op en minder steenkool word verbrand', 'The small savings add up and less coal is burned'], [['’n Dorp gebruik nooit enige elektrisiteit nie, daarom maak dit nie saak nie', 'A town never uses electricity'], ['Besparings verander na hernubare krag deur die draad', 'Savings turn into renewable power in the wire'], ['Een huis se krag is genoeg vir die hele land', 'One house’s power is enough for the whole country']], ['Baie klein dinge maak ’n groot verskil.', 'Many small things make a big difference.']),
    q(5, ['’n 2 000 W-ketel loop 3 minute en ’n 10 W-LED brand 3 uur lank. Watter een gebruik waarskynlik die meeste energie?', 'A 2 000 W kettle runs for 3 minutes and a 10 W LED burns for 3 hours. Which probably uses more energy?'], ['Die ketel: sy drywing is 200 keer groter, maar sy tyd net 60 keer korter', 'The kettle: its power is 200 times bigger, but its time only 60 times shorter'], [['Die LED, want drie uur is baie, baie langer as drie minute se ketelgebruik', 'The LED, because three hours is much, much longer than three minutes of kettle use'], ['Albei presies dieselfde, want watt maak glad nie saak as jy energie vergelyk nie', 'Both exactly the same, because watts do not matter at all when you compare energy'], ['Geen een nie, want albei is af', 'Neither, because both are off']], ['Energie hang van drywing én tyd af.', 'Energy depends on both power and time.']),
    q(5, ['Wat gebeur met die bedrag steenkool wat verbrand word as ’n stad die helfte van sy ligte uitskakel?', 'What happens to the amount of coal burned if a city switches off half its lights?'], ['Minder steenkool word verbrand', 'Less coal is burned'], [['Meer steenkool word verbrand', 'More coal is burned'], ['Dieselfde steenkool word verbrand, want die ligte maak nie saak nie', 'The same coal is burned, because lights do not matter'], ['Die steenkool word elke aand in die dorp opgestapel', 'The coal is piled up in the town every night']], ['Minder vraag, minder opwekking.', 'Less demand, less generation.']),
    q(5, ['Wat is die beste rede om aan te voer vir ’n sonpaneel eerder as ’n steenkoolkragstasie?', 'What is the best reason to give for a solar panel rather than a coal power station?'], ['Dit gebruik ’n hernubare bron en maak nie rook en koolstofdioksied nie', 'It uses a renewable source and makes no smoke or carbon dioxide'], [['Dit werk altyd, ook in die nag, en het nooit ’n son, wind of water nodig nie', 'It always works at night and never needs a sun or any wind or water at all'], ['Dit gebruik minder drade as enige ander toestel', 'It uses fewer wires than any other appliance'], ['Dit is groter en maak daarom meer lawaai', 'It is bigger and therefore makes more noise']], ['Hernubaar en skoner.', 'Renewable and cleaner.']),
  ],
};

export const UNITS_SCIENCE31: Unit[] = [U5, U6, U7];
