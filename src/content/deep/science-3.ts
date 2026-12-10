// Deep course "science": units 14-24 (CAPS: investigations, materials, metals, magnets, sound, energy transfer,
// fuels and fire safety, elastic energy, conductors, power stations, separating mixtures).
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
const arrow = (x1: number, y1: number, x2: number, y2: number, c: string) => {
  const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
  const bx = x2 - ux * 16, by = y2 - uy * 16;
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="6"/><polygon points="${x2},${y2} ${bx - uy * 11},${by + ux * 11} ${bx + uy * 11},${by - ux * 11}" fill="${c}" ${S} stroke-linejoin="round"/>`;
};

// ---------- Unit 14: investigation skills ----------
const barSvg =
  `<line x1="50" y1="250" x2="380" y2="250" stroke="#333" stroke-width="3"/><line x1="50" y1="250" x2="50" y2="25" stroke="#333" stroke-width="3"/>` +
  [210, 170, 130, 90, 50].map((y) => `<line x1="50" y1="${y}" x2="380" y2="${y}" stroke="#dde3ea" stroke-width="1.5"/>`).join('') +
  `<rect x="75" y="210" width="50" height="40" fill="#bbdefb" ${S}/><rect x="145" y="130" width="50" height="120" fill="#a5d6a7" ${S}/>` +
  `<rect x="215" y="50" width="50" height="200" fill="#ffe082" ${S}/><rect x="285" y="170" width="50" height="80" fill="#ffab91" ${S}/>`;

const U14: Unit = {
  id: 'sci-investigation',
  title: B('Ondersoek soos ’n wetenskaplike', 'Investigate like a scientist'),
  blurb: B('Regverdige toetse, meting en grafieke: hoe vind jy die waarheid uit?', 'Fair tests, measuring and graphs: how do you find out the truth?'),
  pic: 'magnifying-glass-tilted-left',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Waarneem en meet', 'Observe and measure'],
      [
        '’n Wetenskaplike begin deur mooi waar te neem: kyk, voel, luister. Dan meet sy, want getalle is eerliker as woorde soos “groot” of “warm”.\n\nLengte meet ons met ’n liniaal of meetlint (cm of m). Tyd meet ons met ’n stophorlosie (s). Temperatuur meet ons met ’n termometer in grade Celsius (°C). Vloeistof meet ons met ’n maatsilinder of spuit in milliliter (ml).',
        'A scientist starts by observing carefully: look, feel, listen. Then she measures, because numbers are more honest than words like “big” or “hot”.\n\nWe measure length with a ruler or tape measure (cm or m). We measure time with a stopwatch (s). We measure temperature with a thermometer in degrees Celsius (°C). We measure liquid with a measuring cylinder or syringe in millilitres (ml).',
      ],
      { pic: 'thermometer', fun: ['Water vries by 0 °C en kook by 100 °C: so is die Celsius-skaal gemaak.', 'Water freezes at 0 °C and boils at 100 °C: that is how the Celsius scale was made.'] },
    ),
    pg(
      ['Skale lees', 'Reading scales'],
      [
        'Kyk eers hoeveel eenhede tussen twee genommerde merke lê. As daar 10 streepies tussen 20 en 30 is, is elke streepie 1 °C. As daar 5 streepies tussen 0 en 10 is, is elke streepie 2.\n\nLees ’n maatsilinder met jou oog op gelyke hoogte as die water. Die water se oppervlak krom effens; lees by die onderkant van die kromming. Skryf altyd die eenheid by die getal.',
        'First work out how many units lie between two numbered marks. If there are 10 marks between 20 and 30, each mark is 1 °C. If there are 5 marks between 0 and 10, each mark is 2.\n\nRead a measuring cylinder with your eye level with the water. The water surface curves a little; read at the bottom of the curve. Always write the unit after the number.',
      ],
      { pic: 'straight-ruler' },
    ),
    pg(
      ['Die regverdige toets', 'The fair test'],
      [
        'Hoe weet jy dat iets werklik ’n verskil maak? Jy doen ’n regverdige toets: jy verander net een ding (die veranderlike wat jy toets) en hou alles anders dieselfde. Dan meet jy wat gebeur.\n\nVoorbeeld: los suiker vinniger op in warm water? Verander die temperatuur. Hou dieselfde: 5 ml suiker, 125 ml water, dieselfde roer. Meet die tyd.\n\nAs jy twee dinge verander, weet jy nie watter een die verskil gemaak het nie.',
        'How do you know that something really makes a difference? You do a fair test: you change only one thing (the variable you are testing) and keep everything else the same. Then you measure what happens.\n\nExample: does sugar dissolve faster in warm water? Change the temperature. Keep the same: 5 ml of sugar, 125 ml of water, the same stirring. Measure the time.\n\nIf you change two things, you cannot tell which one made the difference.',
      ],
      { pic: 'balance-scale' },
    ),
    pg(
      ['Tabelle en staafgrafieke', 'Tables and bar graphs'],
      [
        'Skryf resultate in ’n tabel: dit hou alles netjies en maklik om te vergelyk. ’n Staafgrafiek wys dieselfde getalle as staafies: hoe hoër die staaf, hoe groter die waarde.\n\nHierdie grafiek wys hoe hoog boontjieplante na 10 dae geword het toe hulle elke dag 0, 10, 20 of 30 ml water gekry het. Wat sien jy? Plante sonder water het die kortste gebly; die derde staaf is die hoogste.',
        'Write results in a table: it keeps everything neat and easy to compare. A bar graph shows the same numbers as bars: the taller the bar, the bigger the value.\n\nThis graph shows how tall bean plants were after 10 days when they got 0, 10, 20 or 30 ml of water every day. What do you see? Plants with no water stayed shortest; the third plant is the tallest.',
      ],
      {
        diagram: {
          svg: barSvg,
          parts: [
            part('b0', 100, 205, ['0 ml water', '0 ml water'], ['Hoogte 4 cm: sonder water groei die plant amper nie.', 'Height 4 cm: with no water the plant hardly grows.']),
            part('b10', 170, 125, ['10 ml water', '10 ml water'], ['Hoogte 9 cm.', 'Height 9 cm.']),
            part('b20', 240, 45, ['20 ml water', '20 ml water'], ['Hoogte 12 cm: die hoogste plant.', 'Height 12 cm: the tallest plant.']),
            part('b30', 310, 165, ['30 ml water', '30 ml water'], ['Hoogte 7 cm: te veel water was nie beter nie.', 'Height 7 cm: too much water was not better.']),
            part('axis', 50, 25, ['Die loodregte as', 'The vertical axis'], ['Hier lees ons die hoogte in cm.', 'Here we read the height in cm.']),
          ],
        },
        fun: ['Wetenskaplikes herhaal ’n toets dikwels baie keer om seker te maak.', 'Scientists often repeat a test many times to be sure.'],
      },
    ),
    pg(
      ['Voorspel, herhaal, besluit', 'Predict, repeat, decide'],
      [
        '’n Voorspelling is wat jy dink gaan gebeur, met ’n rede. Toets dit dan! Sê wat jy gevind het, en gebruik net wat jou resultate werklik wys.\n\nHerhaal ’n meting twee of drie keer. As een getal baie anders as die ander is, was daar waarskynlik ’n fout. Met meer as een meting kan jy ’n gemiddelde neem.\n\nOm te sê “dit werk altyd” is gevaarlik: jou toets wys net wat in daardie toets gebeur het.',
        'A prediction is what you think will happen, with a reason. Then test it! Say what you found, using only what your results really show.\n\nRepeat a measurement two or three times. If one number is very different from the others, there was probably a mistake. With more than one measurement you can take an average.\n\nSaying “it always works” is risky: your test only shows what happened in that test.',
      ],
      { pic: 'bar-chart' },
    ),
  ],
  asks: [
    q(1, ['Watter instrument meet temperatuur?', 'Which instrument measures temperature?'], ['’n Termometer', 'A thermometer'], [['’n Liniaal', 'A ruler'], ['’n Stophorlosie', 'A stopwatch'], ['’n Maatsilinder', 'A measuring cylinder']], ['’n Termometer wys hoe warm of koud iets is.', 'A thermometer shows how hot or cold something is.']),
    q(1, ['In watter eenheid meet ons temperatuur?', 'In what unit do we measure temperature?'], ['Grade Celsius (°C)', 'Degrees Celsius (°C)'], [['Milliliter', 'Millilitres'], ['Sentimeter', 'Centimetres'], ['Sekondes', 'Seconds']], ['°C is die eenheid van die Celsius-skaal.', '°C is the unit of the Celsius scale.']),
    q(1, ['Wat meet jy met ’n maatsilinder?', 'What do you measure with a measuring cylinder?'], ['Die volume vloeistof in ml', 'The volume of liquid in ml'], [['Die lengte van ’n tou', 'The length of a rope'], ['Hoe lank iets neem', 'How long something takes'], ['Die temperatuur van water', 'The temperature of water']], ['’n Maatsilinder het ’n skaal in milliliter.', 'A measuring cylinder has a scale in millilitres.'], 'test-tube'),
    q(1, ['In ’n regverdige toets verander jy …', 'In a fair test you change …'], ['net een ding', 'only one thing'], [['alles', 'everything'], ['niks nie', 'nothing'], ['soveel as moontlik', 'as many things as possible']], ['Anders weet jy nie wat die verskil gemaak het nie.', 'Otherwise you do not know what made the difference.']),
    q(2, ['Watter instrument gebruik jy om te meet hoe lank ’n speelgoedmotor neem om ’n helling af te rol?', 'Which instrument do you use to measure how long a toy car takes to roll down a slope?'], ['’n Stophorlosie', 'A stopwatch'], [['’n Termometer', 'A thermometer'], ['’n Spuit', 'A syringe'], ['’n Meetlint', 'A tape measure']], ['Tyd meet jy met ’n stophorlosie.', 'You measure time with a stopwatch.']),
    q(2, ['In ’n staafgrafiek beteken die hoogste staaf …', 'In a bar graph the tallest bar means …'], ['die grootste waarde', 'the biggest value'], [['die eerste toets wat gedoen is', 'the first test that was done'], ['die mooiste resultaat', 'the nicest result'], ['’n fout in die meting', 'a mistake in the measuring']], ['Die hoogte van ’n staaf wys die grootte van die waarde.', 'The height of a bar shows the size of the value.']),
    q(2, ['Hoekom skryf ons resultate in ’n tabel?', 'Why do we write results in a table?'], ['Dit hou die getalle netjies en maak vergelyking maklik', 'It keeps the numbers neat and makes comparing easy'], [['Dit maak die resultate beter', 'It makes the results better'], ['Dit verander die uitslag van die toets', 'It changes the outcome of the test'], ['Dit is net om die bladsy vol te maak', 'It is just to fill the page']], ['’n Tabel orden die data.', 'A table organises the data.']),
    q(2, ['Wat is ’n voorspelling?', 'What is a prediction?'], ['Wat jy dink gaan gebeur, met ’n rede', 'What you think will happen, with a reason'], [['Wat reeds gebeur het', 'What has already happened'], ['’n Raaiskoot sonder rede', 'A guess with no reason'], ['Die antwoord wat die onderwyser wil hoor', 'The answer the teacher wants to hear']], ['Ons toets die voorspelling om te sien of dit reg was.', 'We test the prediction to see if it was right.']),
    q(2, ['Waarom meet ons ’n ding soms drie keer?', 'Why do we sometimes measure something three times?'], ['Om te kyk of die resultaat dieselfde bly en om foute raak te sien', 'To check that the result stays the same and to spot mistakes'], [['Omdat een meting nooit mag nie', 'Because one measurement is never allowed'], ['Om die toets langer te maak', 'To make the test longer'], ['Om die getalle groter te kry', 'To get bigger numbers']], ['Herhaling maak die resultate betroubaarder.', 'Repeating makes results more reliable.']),
    q(2, ['Waar moet jou oog wees as jy ’n maatsilinder lees?', 'Where should your eye be when you read a measuring cylinder?'], ['Op gelyke hoogte as die watervlak', 'Level with the water surface'], [['Bo-op die silinder', 'Above the top of the cylinder'], ['Onder die silinder', 'Below the cylinder'], ['Dit maak nie saak nie', 'It does not matter']], ['Anders lyk die vlak hoër of laer as wat dit is.', 'Otherwise the level looks higher or lower than it is.']),
    q(3, ['Thandi toets of saadjies in son of skadu langer groei. Wat verander sy?', 'Thandi tests whether seedlings grow taller in sun or shade. What does she change?'], ['Die hoeveelheid lig', 'The amount of light'], [['Die hoeveelheid water', 'The amount of water'], ['Die soort saad', 'The kind of seed'], ['Die soort grond', 'The kind of soil']], ['Die ding wat jy toets, is die een wat jy verander.', 'The thing you are testing is the one you change.']),
    q(3, ['In dieselfde toets meet Thandi na twee weke …', 'In the same test Thandi measures, after two weeks, …'], ['die hoogte van die saailinge', 'the height of the seedlings'], [['die hoeveelheid lig', 'the amount of light'], ['die soort grond', 'the kind of soil'], ['die hoeveelheid water wat sy gegee het', 'the amount of water she gave']], ['Die hoogte is die resultaat wat sy meet.', 'The height is the result she measures.']),
    q(3, ['Sipho toets watter suiker vinniger oplos. Hy gebruik 5 ml in 100 ml koue water en 10 ml in 200 ml warm water. Wat is verkeerd?', 'Sipho tests which sugar dissolves faster. He uses 5 ml in 100 ml of cold water and 10 ml in 200 ml of warm water. What is wrong?'], ['Hy het meer as een ding verander', 'He changed more than one thing'], [['Hy het te veel suiker gebruik', 'He used too much sugar'], ['Hy moes net koue water gebruik het', 'He should have used only cold water'], ['Niks, dis ’n goeie toets', 'Nothing, it is a good test']], ['Hoeveelheid en temperatuur verskil, so jy weet nie wat die verskil maak nie.', 'The amounts and the temperature differ, so you cannot tell what makes the difference.']),
    q(3, ['Die plant was Dinsdag 8 cm, Woensdag 11 cm en Donderdag 15 cm. Hoeveel het dit tussen Dinsdag en Donderdag gegroei?', 'The plant was 8 cm on Tuesday, 11 cm on Wednesday and 15 cm on Thursday. How much did it grow between Tuesday and Thursday?'], ['7 cm', '7 cm'], [['4 cm', '4 cm'], ['15 cm', '15 cm'], ['34 cm', '34 cm']], ['15 − 8 = 7 cm.', '15 − 8 = 7 cm.']),
    q(3, ['Hoekom gebruik ons gelyke hoeveelhede (soos 125 ml water) in elke beker van ’n toets?', 'Why do we use equal amounts (such as 125 ml of water) in every cup of a test?'], ['Sodat net die ding wat ons verander die resultaat kan beïnvloed', 'So that only the thing we change can affect the result'], [['Sodat al die bekers dieselfde kleur het', 'So that all the cups have the same colour'], ['Sodat die toets vinniger klaar is', 'So that the test finishes sooner'], ['Dit maak nie saak nie', 'It does not matter']], ['Dis wat “regverdig” beteken.', 'That is what “fair” means.']),
    q(3, ['’n Termometer het 10 streepies tussen 20 en 30. Die vloeistof is by die vierde streepie bokant 20. Wat is die temperatuur?', 'A thermometer has 10 marks between 20 and 30. The liquid is at the fourth mark above 20. What is the temperature?'], ['24 °C', '24 °C'], [['23 °C', '23 °C'], ['40 °C', '40 °C'], ['2,4 °C', '2.4 °C']], ['Elke streepie is 1 °C: 20 + 4 = 24.', 'Each mark is 1 °C: 20 + 4 = 24.']),
    q(4, ['Suiker los op in 60 s (20 °C), 35 s (40 °C) en 20 s (60 °C). Watter patroon wys die tabel?', 'Sugar dissolves in 60 s (20 °C), 35 s (40 °C) and 20 s (60 °C). What pattern does the table show?'], ['Hoe warmer die water, hoe korter die tyd', 'The warmer the water, the shorter the time'], [['Hoe warmer die water, hoe langer die tyd', 'The warmer the water, the longer the time'], ['Die temperatuur maak nie ’n verskil nie', 'Temperature makes no difference'], ['Die tyd is altyd 20 s', 'The time is always 20 s']], ['Die tyd daal van 60 na 35 na 20 s soos die temperatuur styg.', 'The time falls from 60 to 35 to 20 s as temperature rises.']),
    q(4, ['Gebruik dieselfde tabel (60 s, 35 s, 20 s by 20, 40 en 60 °C). Wat sal jy voorspel vir water van 80 °C?', 'Use the same table (60 s, 35 s, 20 s at 20, 40 and 60 °C). What would you predict for water at 80 °C?'], ['Minder as 20 s', 'Less than 20 s'], [['Meer as 60 s', 'More than 60 s'], ['Presies 35 s', 'Exactly 35 s'], ['Die suiker sal glad nie oplos nie', 'The sugar will not dissolve at all']], ['Die patroon wys korter tye by hoër temperature.', 'The pattern shows shorter times at higher temperatures.']),
    q(4, ['’n Maatsilinder het ’n skaal met 5 streepies tussen elke 10 ml. Die water staan 3 streepies bo die 100 ml-merk. Hoeveel water is daar?', 'A measuring cylinder has a scale with 5 marks between every 10 ml. The water stands 3 marks above the 100 ml mark. How much water is there?'], ['106 ml', '106 ml'], [['103 ml', '103 ml'], ['130 ml', '130 ml'], ['115 ml', '115 ml']], ['5 streepies per 10 ml beteken 2 ml per streepie: 100 + 6 = 106.', '5 marks per 10 ml means 2 ml per mark: 100 + 6 = 106.']),
    q(4, ['Drie meetings van ’n potlood se lengte is 14,2 cm, 14,3 cm en 17,9 cm. Wat is die beste stap?', 'Three measurements of a pencil’s length are 14.2 cm, 14.3 cm and 17.9 cm. What is the best step?'], ['Die 17,9 cm weer meet, want dit is waarskynlik ’n fout', 'Measure the 17.9 cm again, because it is probably a mistake'], [['Die drie getalle bymekaar tel', 'Add the three numbers together'], ['Net die grootste getal gebruik', 'Use only the biggest number'], ['Die toets weggooi en nie weer probeer nie', 'Throw the test away and not try again']], ['Een getal wat baie verskil, moet nagegaan word.', 'One number that differs a lot should be checked.']),
    q(4, ['’n Leerder wil weet of die kleur van ’n beker beïnvloed hoe vinnig warm water afkoel. Watter opstelling is regverdig?', 'A learner wants to know if the colour of a cup affects how fast hot water cools. Which set-up is fair?'], ['Twee dieselfde bekers in verskillende kleure met dieselfde hoeveelheid water van dieselfde temperatuur', 'Two identical cups in different colours with the same amount of water at the same temperature'], [['’n Swart plastiekbeker en ’n wit blikbeker met verskillende hoeveelhede water', 'A black plastic cup and a white tin cup with different amounts of water'], ['Een swart beker met warm water en een wit beker met koue water', 'One black cup with hot water and one white cup with cold water'], ['Twee wit bekers van verskillende groottes', 'Two white cups of different sizes']], ['Net die kleur verskil; alles anders is dieselfde.', 'Only the colour differs; everything else is the same.']),
    q(5, ['Saailinge kry 2, 4, 6 of 8 uur son per dag. Hoogtes na twee weke: 5, 9, 13 en 13 cm. Wat sê die resultate?', 'Seedlings get 2, 4, 6 or 8 hours of sun a day. Heights after two weeks: 5, 9, 13 and 13 cm. What do the results say?'], ['Meer son het gehelp tot 6 uur, daarna nie meer nie', 'More sun helped up to 6 hours, but not beyond that'], [['Meer son maak altyd plante hoër', 'More sun always makes plants taller'], ['Son maak geen verskil nie', 'Sun makes no difference'], ['Plante groei beste in 2 uur son', 'Plants grow best in 2 hours of sun']], ['Die hoogte het van 2 na 6 uur gestyg, maar 8 uur het niks bygevoeg nie.', 'Height rose from 2 to 6 hours, but 8 hours added nothing.']),
    q(5, ['Sipho gee kunsmis aan plante op die sonnige vensterbank en geen kunsmis aan plante in ’n donker kas. Die kunsmisplante groei hoër. Hoekom kan hy nie sê kunsmis was die rede nie?', 'Sipho gives fertiliser to plants on the sunny windowsill and none to plants in a dark cupboard. The fertiliser plants grow taller. Why can he not say fertiliser was the reason?'], ['Lig én kunsmis het verskil, so hy weet nie watter een gehelp het nie', 'Light and fertiliser both differed, so he does not know which one helped'], [['Plante groei nooit hoër met kunsmis nie', 'Plants never grow taller with fertiliser'], ['Hy het nie genoeg plante gemeet nie', 'He did not measure enough plants'], ['Kunsmis werk net in die donker', 'Fertiliser only works in the dark']], ['’n Regverdige toets verander net een ding.', 'A fair test changes only one thing.']),
    q(5, ['’n Leerder toets watter papierhanddoek die meeste water opsuig. Watter plan is die beste?', 'A learner tests which paper towel soaks up the most water. Which plan is best?'], ['Plan A: elke stukkie is ewe groot en word vir 10 s in dieselfde hoeveelheid water gehou', 'Plan A: every piece is the same size and is held for 10 s in the same amount of water'], [['Plan B: elke stukkie het ’n ander grootte, so die verskil is makliker om te sien', 'Plan B: every piece has a different size, so the difference is easier to see'], ['Plan C: een stukkie word ’n minuut gelaat, die ander 10 s', 'Plan C: one piece is left a minute, the others 10 s'], ['Plan D: net een soort handdoek word vir al die toetse gebruik', 'Plan D: only one kind of towel is used for all the tests']], ['Net die soort handdoek verander; grootte, tyd en water bly dieselfde.', 'Only the kind of towel changes; size, time and water stay the same.']),
  ],
};
