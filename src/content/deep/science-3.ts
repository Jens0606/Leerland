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

// ---------- Unit 15: properties of materials ----------
const matSvg =
  `<polygon points="15,100 60,45 105,100" fill="#f2d49b" ${S}/>` + `<rect x="282" y="62" width="40" height="38" rx="6" fill="#b3e5fc" ${S}/><rect x="294" y="36" width="16" height="28" fill="#b3e5fc" ${S}/>` +
  `<rect x="30" y="125" width="65" height="42" rx="4" fill="#bc8f5a" ${S}/><ellipse cx="30" cy="146" rx="9" ry="21" fill="#e0b985" ${S}/><ellipse cx="30" cy="146" rx="3" ry="9" fill="none" stroke="#8d6e3c" stroke-width="2"/>` +
  `<rect x="282" y="122" width="44" height="54" fill="#fff" ${S}/><line x1="290" y1="140" x2="318" y2="140" stroke="#999" stroke-width="2"/><line x1="290" y1="152" x2="318" y2="152" stroke="#999" stroke-width="2"/><line x1="290" y1="164" x2="308" y2="164" stroke="#999" stroke-width="2"/>` +
  `<ellipse cx="60" cy="252" rx="42" ry="26" fill="#c97b4a" ${S}/>` + `<path d="M270 228 L330 228 L324 238 Q332 262 316 276 L284 276 Q268 262 276 238 Z" fill="#e8956a" ${S} stroke-linejoin="round"/>` +
  arrow(120, 80, 235, 80, '#90a4ae') + arrow(120, 150, 235, 150, '#90a4ae') + arrow(120, 252, 235, 252, '#90a4ae');

const U15: Unit = {
  id: 'sci-materials',
  title: B('Eienskappe van materiale', 'Properties of materials'),
  blurb: B('Hoekom is ’n reënjas waterdig en ’n handdoek nie?', 'Why is a raincoat waterproof and a towel not?'),
  pic: 'brick',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Eienskappe', 'Properties'],
      [
        'Alles om jou is van ’n materiaal gemaak: hout, glas, plastiek, staal, wol. Hoe ’n materiaal lyk en optree, noem ons sy eienskappe.\n\nHard of sag. Styf of buigbaar. Sterk of swak. Lig of swaar (vir dieselfde grootte). Waterdig (laat nie water deur nie) of absorberend (suig water op). Deursigtig (jy kan deurkyk) of ondeursigtig. Bros materiale breek maklik in stukke in plaas van te buig, soos glas.',
        'Everything around you is made of some material: wood, glass, plastic, steel, wool. How a material looks and behaves is called its properties.\n\nHard or soft. Stiff or flexible. Strong or weak. Light or heavy (for the same size). Waterproof (does not let water through) or absorbent (soaks up water). Transparent (you can see through) or opaque. Brittle materials break into pieces instead of bending, like glass.',
      ],
      { pic: 'brick' },
    ),
    pg(
      ['Die regte materiaal vir die werk', 'The right material for the job'],
      [
        'Ingenieurs en ontwerpers kies materiale volgens hul eienskappe. ’n Reënjas moet waterdig en buigbaar wees. ’n Handdoek moet absorberend wees. ’n Venster moet deursigtig wees, daarom gebruik ons glas. ’n Fietshelm se dop moet hard en sterk wees.\n\nKyk altyd na watter eienskappe die werk nodig het, en kies dan die materiaal wat die meeste daarvan het. Soms moet ’n mens ’n kompromie maak: staal is sterk, maar swaar.',
        'Engineers and designers choose materials by their properties. A raincoat must be waterproof and flexible. A towel must be absorbent. A window must be transparent, which is why we use glass. A helmet’s shell must be hard and strong.\n\nAlways ask which properties the job needs, then choose the material that has most of them. Sometimes you must compromise: steel is strong, but heavy.',
      ],
      { pic: 'coat' },
    ),
    pg(
      ['Van rou materiaal tot produk', 'From raw material to product'],
      [
        'Rou materiale kom uit die natuur: sand, klei, bome, skape se wol, steenkool en olie. Prosessering verander hulle in nuwe materiale.\n\nSand word verhit en word glas. Klei word gebak en word keramiek: kleipotte en bakstene. Hout word tot pulp gemaak en word papier. Wol word gespin en geweef tot materiaal. Olie word plastiek en verf.\n\nGeprosesseerde materiale het ander eienskappe as die rou materiaal waaruit hulle gemaak is.',
        'Raw materials come from nature: sand, clay, trees, sheep’s wool, coal and oil. Processing changes them into new materials.\n\nSand is heated and becomes glass. Clay is baked and becomes ceramics: clay pots and bricks. Wood is made into pulp and becomes paper. Wool is spun and woven into cloth. Oil becomes plastic and paint.\n\nProcessed materials have different properties from the raw material they were made from.',
      ],
      {
        diagram: {
          svg: matSvg,
          parts: [
            part('sand', 60, 80, ['Sand', 'Sand'], ['Rou materiaal. Dit is bros korrels wat nie ’n vorm hou nie.', 'Raw material: loose grains that do not hold a shape.']),
            part('glass', 302, 85, ['Glas', 'Glass'], ['Sand wat verhit is: hard, waterdig en deursigtig, maar bros.', 'Heated sand: hard, waterproof and transparent, but brittle.']),
            part('wood', 62, 146, ['Hout', 'Wood'], ['Rou materiaal van bome.', 'Raw material from trees.']),
            part('paper', 304, 152, ['Papier', 'Paper'], ['Hout is tot pulp gemaak en in velle gedruk: lig, buigbaar en absorberend.', 'Wood made into pulp and pressed into sheets: light, flexible and absorbent.']),
            part('clay', 60, 252, ['Klei', 'Clay'], ['Rou materiaal: sag en nat as dit uit die grond kom.', 'Raw material: soft and wet when it comes out of the ground.']),
            part('pot', 300, 255, ['Kleipot', 'Clay pot'], ['Gebak tot keramiek: hard en sterk, maar bros.', 'Baked into ceramic: hard and strong, but brittle.']),
          ],
        },
      },
    ),
    pg(
      ['Mensgemaakte materiale', 'Man-made materials'],
      [
        'Plastiek en verf word uit olie gemaak, en olie is ’n rou materiaal wat miljoene jare gelede ontstaan het. Nylon, ook uit olie gemaak, is sterk en lig en maak sakke en toue.\n\nLeer kom van diere se vel. Katoen kom van ’n plant en word tot hemde gespin. Elke materiaal is gekies omdat dit goed is vir ’n bepaalde gebruik.\n\nWaterdigte materiale kan van absorberende materiale gemaak word: ’n wasbedekking op katoen hou reën uit.',
        'Plastic and paint are made from oil, and oil is a raw material that formed millions of years ago. Nylon, also made from oil, is strong and light and is used for bags and ropes.\n\nLeather comes from animal skin. Cotton comes from a plant and is spun into shirts. Each material is chosen because it is good for a particular use.\n\nWaterproof materials can be made from absorbent ones: a coating of wax on cotton keeps rain out.',
      ],
      { pic: 'oil-drum' },
    ),
    pg(
      ['Toets materiale', 'Testing materials'],
      [
        'Hoe vergelyk ons materiale? Met regverdige toetse.\n\nHardheid: krap met ’n muntstuk; die een wat die minste krap, is die hardste. Waterdigtheid: laat 5 ml water op elke materiaal val en meet hoeveel deurkom. Sterkte: hang gewigte aan identiese stroke tot hulle breek.\n\nHou grootte, hoeveelhede en tyd dieselfde en verander net die materiaal.',
        'How do we compare materials? With fair tests.\n\nHardness: scratch with a coin; the one that scratches least is the hardest. Waterproofing: drop 5 ml of water on each material and measure how much comes through. Strength: hang weights from identical strips until they break.\n\nKeep size, amounts and time the same and change only the material.',
      ],
      { pic: 'magnifying-glass-tilted-left', fun: ['Diamant, wat Kimberley bekend gemaak het, is die hardste natuurlike materiaal.', 'Diamond, which made Kimberley famous, is the hardest natural material.'] },
    ),
  ],
  asks: [
    q(1, ['Watter eienskap het ’n materiaal wat nie water deurlaat nie?', 'Which property does a material have that does not let water through?'], ['Waterdig', 'Waterproof'], [['Absorberend', 'Absorbent'], ['Buigbaar', 'Flexible'], ['Deursigtig', 'Transparent']], ['Waterdig beteken water kom nie deur nie.', 'Waterproof means water does not get through.']),
    q(1, ['Watter eienskap het ’n materiaal wat maklik buig sonder om te breek?', 'Which property does a material have that bends easily without breaking?'], ['Buigbaar', 'Flexible'], [['Styf', 'Stiff'], ['Hard', 'Hard'], ['Swaar', 'Heavy']], ['Buigbaar is die teenoorgestelde van styf.', 'Flexible is the opposite of stiff.']),
    q(1, ['Sand is die rou materiaal vir …', 'Sand is the raw material for …'], ['glas', 'glass'], [['papier', 'paper'], ['plastiek', 'plastic'], ['leer', 'leather']], ['Sand wat verhit word, word glas.', 'Sand that is heated becomes glass.'], 'hourglass-not-done'),
    q(1, ['Watter produk word van klei gemaak?', 'Which product is made from clay?'], ['’n Baksteen', 'A brick'], [['’n Glasbottel', 'A glass bottle'], ['’n Plastieksak', 'A plastic bag'], ['’n Papierbord', 'A paper plate']], ['Klei wat gebak is, word keramiek.', 'Clay that has been baked becomes ceramic.'], 'brick'),
    q(2, ['Hoekom is ’n reënjas van waterdigte materiaal gemaak?', 'Why is a raincoat made of waterproof material?'], ['Sodat reën nie deurkom nie', 'So that rain does not get through'], [['Sodat dit swaar is', 'So that it is heavy'], ['Sodat dit water opsuig', 'So that it soaks up water'], ['Sodat dit hard en styf is', 'So that it is hard and stiff']], ['Die jas moet jou droog hou.', 'The coat must keep you dry.']),
    q(2, ['Hoekom is ’n handdoek van absorberende materiaal gemaak?', 'Why is a towel made of absorbent material?'], ['Dit moet water opsuig', 'It has to soak up water'], [['Dit moet reën keer', 'It has to keep rain out'], ['Dit moet deursigtig wees', 'It has to be transparent'], ['Dit moet styf bly', 'It has to stay stiff']], ['Absorberend beteken dit suig vloeistof op.', 'Absorbent means it soaks up liquid.']),
    q(2, ['Watter een is ’n geprosesseerde materiaal?', 'Which one is a processed material?'], ['Papier', 'Paper'], [['’n Stuk hout', 'A piece of wood'], ['’n Hoop sand', 'A pile of sand'], ['’n Klont klei uit ’n rivierbedding', 'A lump of clay from a riverbed']], ['Papier word van houtpulp gemaak.', 'Paper is made from wood pulp.']),
    q(2, ['Gelyke blokke van hout, yster, polistireen en glas: watter een is die ligste?', 'Equal-sized blocks of wood, iron, polystyrene and glass: which one is lightest?'], ['Polistireen', 'Polystyrene'], [['Yster', 'Iron'], ['Glas', 'Glass'], ['Hout', 'Wood']], ['Polistireen is bykans lug in plastiek en is baie lig.', 'Polystyrene is mostly air trapped in plastic and is very light.']),
    q(2, ['Wol van skape word gespin en geweef tot …', 'Wool from sheep is spun and woven into …'], ['materiaal (tekstiel)', 'cloth (textile)'], [['glas', 'glass'], ['papier', 'paper'], ['plastiek', 'plastic']], ['Tekstiele is geweefde of gebreide vesels.', 'Textiles are woven or knitted fibres.']),
    q(2, ['Hoekom word vensters van glas gemaak?', 'Why are windows made of glass?'], ['Glas is deursigtig en waterdig', 'Glass is transparent and waterproof'], [['Glas buig maklik', 'Glass bends easily'], ['Glas is baie lig', 'Glass is very light'], ['Glas suig water op', 'Glass soaks up water']], ['Jy kan deur glas kyk en reën kom nie deur nie.', 'You can see through glass and rain does not come through.']),
    q(3, ['Watter eienskappe is die belangrikste vir ’n fietshelm se dop?', 'Which properties matter most for a bicycle helmet’s shell?'], ['Hard en sterk', 'Hard and strong'], [['Sag en absorberend', 'Soft and absorbent'], ['Buigbaar en swak', 'Flexible and weak'], ['Deursigtig en bros', 'Transparent and brittle']], ['Die dop moet die kop teen stote beskerm.', 'The shell must protect the head from knocks.']),
    q(3, ['Hoekom is ’n papieremmer nie ’n goeie idee nie?', 'Why is a paper bucket not a good idea?'], ['Papier suig water op en word swak wanneer dit nat is', 'Paper soaks up water and becomes weak when it is wet'], [['Papier is te hard', 'Paper is too hard'], ['Papier is te swaar', 'Paper is too heavy'], ['Papier is deursigtig', 'Paper is transparent']], ['Die emmer sou deurweek en skeur.', 'The bucket would soak through and tear.']),
    q(3, ['Watter een is beide buigbaar en waterdig?', 'Which one is both flexible and waterproof?'], ['’n Plastieksak', 'A plastic bag'], [['’n Kleibaksteen', 'A clay brick'], ['’n Katoenhanddoek', 'A cotton towel'], ['’n Glasvenster', 'A glass window']], ['Glas is waterdig, maar nie buigbaar nie; ’n handdoek is buigbaar, maar absorberend.', 'Glass is waterproof but not flexible; a towel is flexible but absorbent.']),
    q(3, ['Watter eienskappe moet ’n visnet-tou hê?', 'Which properties must a fishing-net rope have?'], ['Sterk en buigbaar', 'Strong and flexible'], [['Bros en hard', 'Brittle and hard'], ['Styf en swaar', 'Stiff and heavy'], ['Absorberend en swak', 'Absorbent and weak']], ['Dit moet vis hou sonder om te breek, en dit moet kan knoop.', 'It must hold fish without breaking, and it must be able to be tied.']),
    q(3, ['Watter paar is rou materiaal na produk?', 'Which pair is raw material to product?'], ['Olie → plastiek', 'Oil → plastic'], [['Sand → papier', 'Sand → paper'], ['Hout → glas', 'Wood → glass'], ['Klei → leer', 'Clay → leather']], ['Plastiek en verf word uit olie gemaak.', 'Plastic and paint are made from oil.']),
    q(3, ['Hoekom word plastiek eerder as glas vir ’n peuter se drinkbottel gebruik?', 'Why is plastic rather than glass used for a toddler’s bottle?'], ['Dit breek nie as dit val nie', 'It does not break when it is dropped'], [['Dit is deursigtiger as glas', 'It is more transparent than glass'], ['Dit suig die melk op', 'It soaks up the milk'], ['Dit is harder as glas', 'It is harder than glass']], ['Glas is bros en versplinter.', 'Glass is brittle and shatters.']),
    q(4, ['Jy krap vier materiale met ’n muntstuk. Kryt krap maklik, hout effens, plastiek ’n bietjie en glas glad nie. Watter een is die hardste?', 'You scratch four materials with a coin. Chalk scratches easily, wood slightly, plastic a little and glass not at all. Which is the hardest?'], ['Glas', 'Glass'], [['Kryt', 'Chalk'], ['Hout', 'Wood'], ['Plastiek', 'Plastic']], ['Die materiaal wat die minste krap, is die hardste.', 'The material that scratches least is the hardest.']),
    q(4, ['Vier materiale suig uit 10 ml water die volgende op: A 8 ml, B 1 ml, C 0 ml, D 5 ml. Watter een is die beste vir ’n teedoek?', 'Four materials soak up the following from 10 ml of water: A 8 ml, B 1 ml, C 0 ml, D 5 ml. Which is best for a tea towel?'], ['A', 'A'], [['B', 'B'], ['C', 'C'], ['D', 'D']], ['’n Teedoek moet die meeste water opsuig.', 'A tea towel should soak up the most water.']),
    q(4, ['Nylon: sterk, lig, waterdig. Katoen: sterk, lig, absorberend. Staal: baie sterk, swaar. Leer: sterk, buigbaar, redelik swaar. Wat is die beste vir ’n skooltas?', 'Nylon: strong, light, waterproof. Cotton: strong, light, absorbent. Steel: very strong, heavy. Leather: strong, flexible, fairly heavy. What is best for a school bag?'], ['Nylon', 'Nylon'], [['Katoen', 'Cotton'], ['Staal', 'Steel'], ['Leer', 'Leather']], ['Dit het die meeste van die nodige eienskappe: sterk, lig en waterdig.', 'It has most of the needed properties: strong, light and waterproof.']),
    q(4, ['P: waterdig, buigbaar, deursigtig. Q: waterdig, styf, deursigtig. R: absorberend, buigbaar, ondeursigtig. S: waterdig, buigbaar, ondeursigtig. Watter een is ’n helder plastiekvel?', 'P: waterproof, flexible, transparent. Q: waterproof, stiff, transparent. R: absorbent, flexible, opaque. S: waterproof, flexible, opaque. Which one is a clear plastic sheet?'], ['P', 'P'], [['Q', 'Q'], ['R', 'R'], ['S', 'S']], ['Dit is waterdig, buigbaar en deursigtig. Q is soos glas, R soos katoen, S soos rubber.', 'It is waterproof, flexible and transparent. Q is like glass, R like cotton, S like rubber.']),
    q(4, ['Wat wys dat swaar nie altyd sterk beteken nie?', 'What shows that heavy does not always mean strong?'], ['’n Swaar klont nat klei kan maklik platgedruk word', 'A heavy lump of wet clay can be squashed easily'], [['’n Staalbalk is swaar en sterk', 'A steel beam is heavy and strong'], ['’n Baksteen is swaar en hard', 'A brick is heavy and hard'], ['’n Veer is lig en swak', 'A feather is light and weak']], ['Klei is swaar, maar swak en sag.', 'Clay is heavy, but weak and soft.']),
    q(5, ['Katoen is absorberend, maar ’n katoenseil met ’n laag was hou reën uit. Wat doen die was?', 'Cotton is absorbent, but a cotton tarpaulin with a layer of wax keeps rain out. What does the wax do?'], ['Dit maak die oppervlak waterdig sodat water nie kan intrek nie', 'It makes the surface waterproof so water cannot soak in'], [['Dit maak die katoen deursigtig', 'It makes the cotton transparent'], ['Dit laat die katoen meer water opsuig', 'It makes the cotton soak up more water'], ['Dit verander die katoen in plastiek', 'It turns the cotton into plastic']], ['Die was blokkeer die gaatjies tussen die vesels.', 'The wax blocks the gaps between the fibres.']),
    q(5, ['’n Leerder sê: “Plastiek is ’n rou materiaal, want dit is oral.” Wat is die fout?', 'A learner says: “Plastic is a raw material, because it is everywhere.” What is the mistake?'], ['Plastiek word uit olie gemaak, dus is dit geprosesseer', 'Plastic is made from oil, so it is processed'], [['Plastiek is glad nie ’n materiaal nie', 'Plastic is not a material at all'], ['Plastiek groei aan bome', 'Plastic grows on trees'], ['Plastiek is net sand wat verhit is', 'Plastic is just sand that has been heated']], ['Rou materiale kom direk uit die natuur; plastiek word gemaak.', 'Raw materials come straight from nature; plastic is made.']),
    q(5, ['Jy gooi 50 ml water op drie materiale. X: 40 ml kom deur. Y: 0 ml kom deur en die water bly bo-op. Z: 0 ml kom deur, maar die materiaal is nat en swaarder. Watter een is die waterdigste?', 'You pour 50 ml of water on three materials. X: 40 ml comes through. Y: 0 ml comes through and the water stays on top. Z: 0 ml comes through, but the material is wet and heavier. Which is the most waterproof?'], ['Y', 'Y'], [['X', 'X'], ['Z', 'Z'], ['Y en Z is ewe waterdig', 'Y and Z are equally waterproof']], ['Z het die water opgesuig; dit is absorberend, nie waterdig nie.', 'Z soaked up the water; it is absorbent, not waterproof.']),
  ],
};

// ---------- Unit 16: metals and non-metals ----------
const metalSvg =
  `<rect x="38" y="78" width="84" height="46" rx="8" fill="#b0bec5" ${S}/><rect x="34" y="70" width="92" height="12" rx="5" fill="#cfd8dc" ${S}/><rect x="20" y="88" width="18" height="8" rx="3" fill="#90a4ae" ${S}/><rect x="122" y="88" width="18" height="8" rx="3" fill="#90a4ae" ${S}/>` +
  `<ellipse cx="200" cy="92" rx="38" ry="22" fill="none" stroke="#c2682a" stroke-width="7"/><ellipse cx="200" cy="92" rx="26" ry="14" fill="none" stroke="#e08a4a" stroke-width="7"/><ellipse cx="200" cy="92" rx="12" ry="6" fill="none" stroke="#c2682a" stroke-width="6"/>` +
  `<circle cx="320" cy="92" r="32" fill="#ffd54f" ${S}/><circle cx="320" cy="92" r="22" fill="none" stroke="#c9a227" stroke-width="3"/>` +
  `<rect x="35" y="205" width="90" height="22" rx="4" fill="#f5f5f5" ${S}/>` +
  `<polygon points="290,250 305,205 345,200 365,235 345,262 305,265" fill="#bdbdbd" ${S} stroke-linejoin="round"/>` +
  `<rect x="150" y="200" width="100" height="10" rx="3" fill="#8d6e63" ${S}/><rect x="188" y="200" width="62" height="10" rx="3" fill="#c0562a" ${S}/><rect x="140" y="194" width="14" height="22" rx="3" fill="#90a4ae" ${S}/>`;

const U16: Unit = {
  id: 'sci-metals',
  title: B('Metale en nie-metale', 'Metals and non-metals'),
  blurb: B('Waarom roes ’n spyker, maar nie ’n goue ring nie?', 'Why does a nail rust but a gold ring does not?'),
  pic: 'nut-and-bolt',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Eienskappe van metale', 'Properties of metals'],
      [
        'Metale soos yster, koper, aluminium en goud het dinge in gemeen. Hulle is blink as hulle skoon is, hard en sterk. Hulle is smeebaar: jy kan hulle met ’n hamer in ’n plaat slaan sonder dat hulle breek. Hulle is ook rekbaar: jy kan hulle tot dun draad trek.\n\nMetale smelt eers by hoë temperature, en hulle gelei hitte en elektrisiteit goed. Daarom het ’n pot ’n metaalbodem.',
        'Metals such as iron, copper, aluminium and gold have things in common. They are shiny when clean, hard and strong. They are malleable: you can hammer them into a sheet without breaking them. They are ductile: you can draw them out into thin wire.\n\nMetals melt only at high temperatures, and they conduct heat and electricity well. That is why a pot has a metal base.',
      ],
      { pic: 'nut-and-bolt' },
    ),
    pg(
      ['Nie-metale', 'Non-metals'],
      [
        'Vaste nie-metale, soos kryt, klip, sand en steenkool, lyk gewoonlik dof. Hulle is bros: as jy hulle met ’n hamer slaan, breek hulle in stukke, in plaas daarvan om van vorm te verander.\n\nHulle gelei hitte swak. Dis hoekom ’n houtlepel nie warm word as jy die sop roer nie, maar ’n metaallepel wel.\n\nNie alles wat blink is, is ’n metaal nie: glas en blink plastiek is ook nie-metale.',
        'Solid non-metals, such as chalk, stone, sand and coal, usually look dull. They are brittle: if you hit them with a hammer they break into pieces instead of changing shape.\n\nThey conduct heat poorly. That is why a wooden spoon does not get hot when you stir soup, but a metal spoon does.\n\nNot everything shiny is a metal: glass and shiny plastic are non-metals too.',
      ],
      { pic: 'rock' },
    ),
    pg(
      ['Metale uit die grond', 'Metals from the ground'],
      [
        'Metale kom uit erts: rots wat die metaal bevat. Mense myn die erts, en verhit dit dan om die metaal uit te kry.\n\nSuid-Afrika is ryk aan erts. Ysterertsmyne is in die Noord-Kaap by Sishen, platina word naby Rustenburg gemyn, goud kom van die Witwatersrand en koper van Phalaborwa. Die suiwer metale word dan verder geprosesseer, byvoorbeeld tot staal.\n\nStaal is hoofsaaklik yster met ’n bietjie koolstof.',
        'Metals come from ore: rock that contains the metal. People mine the ore, and then heat it to get the metal out.\n\nSouth Africa is rich in ore. Iron ore is mined in the Northern Cape at Sishen, platinum near Rustenburg, gold on the Witwatersrand and copper at Phalaborwa. The metals are processed further into things like steel.\n\nSteel is mostly iron with a little carbon.',
      ],
      {
        diagram: {
          svg: metalSvg,
          parts: [
            part('pot', 80, 100, ['Metaalpot', 'Metal pot'], ['Metaal gelei hitte goed en smelt nie op ’n stoof nie.', 'Metal conducts heat well and does not melt on a stove.']),
            part('wire', 200, 92, ['Koperdraad', 'Copper wire'], ['Koper is rekbaar (kan tot draad getrek word) en gelei elektrisiteit baie goed.', 'Copper is ductile (can be drawn into wire) and conducts electricity very well.']),
            part('coin', 320, 92, ['Muntstuk', 'Coin'], ['Metale is hard en dra goed, so munte hou lank.', 'Metals are hard-wearing, so coins last a long time.']),
            part('chalk', 80, 216, ['Kryt', 'Chalk'], ['’n Vaste nie-metaal: dof en bros; dit breek maklik.', 'A solid non-metal: dull and brittle; it breaks easily.']),
            part('nail', 200, 205, ['Spyker met roes', 'Nail with rust'], ['Yster roes as dit nat word. Die rooibruin deel is roes.', 'Iron rusts when it gets wet. The red-brown part is rust.']),
            part('stone', 328, 233, ['Klip', 'Stone'], ['’n Nie-metaal: dof en bros.', 'A non-metal: dull and brittle.']),
          ],
        },
      },
    ),
    pg(
      ['Roes en verkleuring', 'Rust and tarnish'],
      [
        'Net yster (en staal, wat yster bevat) roes. Roes is die rooibruin, skilferige laag wat vorm wanneer yster in aanraking met water en lug is. ’n Spyker in ’n droë pot roes nie; ’n natte een wel.\n\nAndere metale roes nie. Aluminium en goud bly mooi. Silwer loop swart aan en koper loop met die tyd groen aan, maar dit is nie roes nie; dit is verkleuring.\n\nOm roes te keer, hou water weg met verf, olie of ’n sinklaag (gegalvaniseerde dakplate).',
        'Only iron (and steel, which contains iron) rusts. Rust is the red-brown flaky layer that forms when iron is in contact with water and air. A nail in a dry jar does not rust; a wet one does.\n\nOther metals do not rust. Aluminium and gold stay nice. Silver turns black and copper slowly turns green, but that is not rust; it is tarnish.\n\nTo stop rust, keep water away with paint, oil or a layer of zinc (galvanised roofing).',
      ],
      { pic: 'nail-polish', fun: ['Roes is yster wat met suurstof verbind het, so ’n roeste stuk staalwol is ’n bietjie swaarder as voorheen.', 'Rust is iron that has joined with oxygen, so a rusty piece of steel wool is slightly heavier than before.'] },
    ),
    pg(
      ['Waarom word elke metaal gekies?', 'Why each metal is chosen'],
      [
        'Ons kies ’n metaal vir sy eienskappe. Staal is sterk, so dit gaan in brûe, motors en geboue. Koper is rekbaar en gelei elektrisiteit, daarom is dit draad. Aluminium is lig en roes nie, so dit word vir blikkies, vliegtuie en vensterrame gebruik. Goud is blink en roes nie, daarom word dit vir juweliersware gebruik.\n\nMunte, gesmede meubels, potte en gegalvaniseerde dakplate is ook van metaal. Elke gebruik pas by die eienskappe.',
        'We choose a metal for its properties. Steel is strong, so it goes into bridges, cars and buildings. Copper is ductile and conducts electricity, which is why it is used for wire. Aluminium is light and does not rust, so it is used for cans, aeroplanes and window frames. Gold is shiny and does not rust, which is why it is used for jewellery.\n\nCoins, wrought-iron furniture, pots and galvanised roof sheets are also made of metal. Each use fits the properties.',
      ],
      { pic: 'ring' },
    ),
  ],
  asks: [
    q(1, ['Watter beskrywing pas by die meeste metale?', 'Which description fits most metals?'], ['Blink, hard en sterk', 'Shiny, hard and strong'], [['Dof en bros', 'Dull and brittle'], ['Sag en kruimelrig', 'Soft and crumbly'], ['Deursigtig en bros', 'Transparent and brittle']], ['Dit is die tipiese eienskappe van metale.', 'These are the typical properties of metals.']),
    q(1, ['Watter een is ’n vaste nie-metaal?', 'Which one is a solid non-metal?'], ['Kryt', 'Chalk'], [['Koper', 'Copper'], ['Aluminium', 'Aluminium'], ['Yster', 'Iron']], ['Kryt is dof en bros.', 'Chalk is dull and brittle.']),
    q(1, ['Wat beteken “smeebaar”?', 'What does “malleable” mean?'], ['Dit kan met ’n hamer in vorm geslaan word sonder om te breek', 'It can be hammered into shape without breaking'], [['Dit kan tot dun draad getrek word', 'It can be drawn out into thin wire'], ['Dit smelt by lae temperature', 'It melts at low temperatures'], ['Dit word met die tyd rooibruin', 'It turns red-brown over time']], ['Smeebaar is ’n metaal wat in plate geslaan kan word.', 'Malleable describes a metal that can be beaten into sheets.']),
    q(1, ['Watter metaal roes?', 'Which metal rusts?'], ['Yster', 'Iron'], [['Koper', 'Copper'], ['Goud', 'Gold'], ['Aluminium', 'Aluminium']], ['Net yster en staal roes.', 'Only iron and steel rust.']),
    q(2, ['Wat beteken “rekbaar” (ductile) vir ’n metaal?', 'What does “ductile” mean for a metal?'], ['Dit kan tot dun draad getrek word', 'It can be drawn out into thin wire'], [['Dit kan nie gebuig word nie', 'It cannot be bent'], ['Dit breek in stukke as jy dit slaan', 'It breaks into pieces when you hit it'], ['Dit is deursigtig', 'It is transparent']], ['Koper is rekbaar en word daarom draad.', 'Copper is ductile and so becomes wire.']),
    q(2, ['Wat het ’n yster-spyker nodig om te roes?', 'What does an iron nail need in order to rust?'], ['Water en lug', 'Water and air'], [['Olie en hitte', 'Oil and heat'], ['Net droë lug', 'Only dry air'], ['Verf en water', 'Paint and water']], ['Yster roes waar dit nat is en lug kan bykom.', 'Iron rusts where it is wet and air can reach it.']),
    q(2, ['Hoekom is ’n pot se bodem van metaal?', 'Why is a pot’s base made of metal?'], ['Metale gelei hitte goed en smelt nie maklik nie', 'Metals conduct heat well and do not melt easily'], [['Metale is deursigtig', 'Metals are transparent'], ['Metale is bros', 'Metals are brittle'], ['Metale hou hitte uit die kos', 'Metals keep heat away from the food']], ['Hitte gaan vinnig deur metaal tot in die kos.', 'Heat passes quickly through metal into the food.']),
    q(2, ['Hoe kry mense metale uit die grond?', 'How do people get metals out of the ground?'], ['Hulle myn erts en verhit dit', 'They mine ore and heat it'], [['Hulle kweek dit soos plante', 'They grow them like plants'], ['Hulle maak dit uit olie', 'They make them from oil'], ['Hulle vang dit in riviere met nette', 'They catch them in rivers with nets']], ['Erts is rots wat die metaal bevat.', 'Ore is rock that contains the metal.']),
    q(2, ['Hoekom is elektriese drade van koper gemaak?', 'Why are electric wires made of copper?'], ['Koper is rekbaar en gelei elektrisiteit goed', 'Copper is ductile and conducts electricity well'], [['Koper is bros', 'Copper is brittle'], ['Koper is die ligste metaal', 'Copper is the lightest metal'], ['Koper roes nie en is dus goedkoop', 'Copper does not rust and so is cheap']], ['Draad moet dun getrek kan word en stroom deurlaat.', 'Wire must be able to be drawn thin and carry current.']),
    q(2, ['Watter een is NIE ’n metaal nie?', 'Which one is NOT a metal?'], ['Sand', 'Sand'], [['Goud', 'Gold'], ['Platina', 'Platinum'], ['Aluminium', 'Aluminium']], ['Sand is gebreekte rots, ’n nie-metaal.', 'Sand is broken rock, a non-metal.']),
    q(3, ['Hoekom help dit om ’n yster-hek te verf?', 'Why does painting an iron gate help?'], ['Die verf hou water en lug van die yster af', 'The paint keeps water and air away from the iron'], [['Die verf maak die yster sterker', 'The paint makes the iron stronger'], ['Die verf verander yster in staal', 'The paint turns iron into steel'], ['Die verf maak die yster ligter', 'The paint makes the iron lighter']], ['Sonder water en lug kan yster nie roes nie.', 'Without water and air, iron cannot rust.']),
    q(3, ['’n Dak is van aluminium gemaak. Sal dit roes?', 'A roof is made of aluminium sheets. Will it rust?'], ['Nee, net yster en staal roes', 'No, only iron and steel rust'], [['Ja, alle metale roes', 'Yes, all metals rust'], ['Ja, as dit reën', 'Yes, if it rains'], ['Ja, na ’n jaar altyd', 'Yes, always after a year']], ['Aluminium bevat nie yster nie.', 'Aluminium does not contain iron.']),
    q(3, ['Hoekom is goud goed vir juweliersware?', 'Why is gold good for jewellery?'], ['Dit is blink en roes nie', 'It is shiny and does not rust'], [['Dit is bros en dof', 'It is brittle and dull'], ['Dit roes mooi in rooibruin', 'It rusts into a nice red-brown'], ['Dit is die goedkoopste metaal', 'It is the cheapest metal']], ['Goud bly blink vir baie jare.', 'Gold stays shiny for many years.']),
    q(3, ['Jy slaan ’n stuk kryt en ’n stuk koper met ’n hamer. Wat gebeur?', 'You hit a piece of chalk and a piece of copper with a hammer. What happens?'], ['Die kryt breek in stukke; die koper verander van vorm', 'The chalk breaks into pieces; the copper changes shape'], [['Albei breek in stukke', 'Both break into pieces'], ['Die kryt verander van vorm; die koper breek', 'The chalk changes shape; the copper breaks'], ['Niks gebeur met albei nie', 'Nothing happens to either']], ['Kryt is bros; koper is smeebaar.', 'Chalk is brittle; copper is malleable.']),
    q(3, ['’n Silwer ring raak donker en dof. Wat noem ons dit?', 'A silver ring turns dark and dull. What do we call this?'], ['Verkleuring (tarnish)', 'Tarnishing'], [['Roes', 'Rusting'], ['Smelting', 'Melting'], ['Oplossing', 'Dissolving']], ['Net yster roes; silwer loop aan.', 'Only iron rusts; silver tarnishes.']),
    q(3, ['Hoekom word ’n metaallepel in warm sop warm, maar ’n houtlepel nie?', 'Why does a metal spoon get hot in hot soup, but a wooden spoon does not?'], ['Metaal gelei hitte goed; hout gelei dit swak', 'Metal conducts heat well; wood conducts it poorly'], [['Hout is dikker as metaal', 'Wood is thicker than metal'], ['Metaal is bros', 'Metal is brittle'], ['Hout is harder as metaal', 'Wood is harder than metal']], ['Hitte beweeg maklik deur metale.', 'Heat moves easily through metals.']),
    q(4, ['Spyker A is in ’n droë houer, B in kraanwater, C in kraanwater met ’n laag olie bo-op. Watter twee moet jy vergelyk om uit te vind of water nodig is om te roes?', 'Nail A is in a dry jar, B in tap water, C in tap water with a layer of oil on top. Which two should you compare to find out whether water is needed for rusting?'], ['A en B', 'A and B'], [['B en C', 'B and C'], ['A en C', 'A and C'], ['Al drie saam', 'All three together']], ['A en B verskil net in water; by A en C verskil albei water en olie.', 'A and B differ only in water; A and C differ in both water and oil.']),
    q(4, ['’n Voorwerp is blink, voel koud, kreukel in ’n hamer maar breek nie, en een punt word gou warm as die ander punt in ’n vlam is. Wat is dit heel waarskynlik?', 'An object is shiny, feels cold, dents under a hammer but does not break, and one end gets hot quickly when the other end is in a flame. What is it most likely?'], ['’n Metaal', 'A metal'], [['Glas', 'Glass'], ['Blink plastiek', 'Shiny plastic'], ['Kryt', 'Chalk']], ['Smeebaar en gelei hitte: dis ’n metaal.', 'Malleable and conducts heat: it is a metal.']),
    q(4, ['’n Leerder laat ’n yster-spyker, ’n aluminiumblikkie, ’n koperpyp en ’n goue ring ’n maand buite in die reën. Watter sal roes?', 'A learner leaves an iron nail, an aluminium can, a copper pipe and a gold ring outside in the rain for a month. Which one will rust?'], ['Net die yster-spyker', 'Only the iron nail'], [['Die spyker en die koperpyp', 'The nail and the copper pipe'], ['Al vier', 'All four'], ['Die blikkie en die ring', 'The can and the ring']], ['Koper kan groen loop aan, maar dit is nie roes nie.', 'Copper may turn green, but that is not rust.']),
    q(4, ['’n Pot is van metaal, maar sy handvatsel is dikwels van plastiek of hout. Hoekom?', 'A pot is made of metal, but its handle is often made of plastic or wood. Why?'], ['Plastiek en hout gelei hitte swak, so jy brand nie jou hand nie', 'Plastic and wood conduct heat poorly, so you do not burn your hand'], [['Plastiek en hout is sterker as metaal', 'Plastic and wood are stronger than metal'], ['Metaal is te lig vir ’n handvatsel', 'Metal is too light for a handle'], ['Metaal roes altyd by die handvatsel', 'Metal always rusts at the handle']], ['’n Metaalhandvatsel sou vinnig warm word.', 'A metal handle would quickly get hot.']),
    q(4, ['Duikers vind ’n goue muntstuk en ’n ystergeskut op die seebodem van ’n skeepswrak. Die munt is blink; die geskut is rooibruin en skilferig. Hoekom?', 'Divers find a gold coin and an iron cannon on the seabed at a shipwreck. The coin is shiny; the cannon is red-brown and flaky. Why?'], ['Goud roes nie; yster roes in water', 'Gold does not rust; iron rusts in water'], [['Die munt is jonger as die geskut', 'The coin is younger than the cannon'], ['Alle metale roes, maar goud roes stadiger', 'All metals rust, but gold rusts more slowly'], ['Die see maak net yster blink', 'The sea only makes iron shiny']], ['Yster roes; goud nie.', 'Iron rusts; gold does not.']),
    q(5, ['Voorwerp X is blink, kan tot ’n plaat geslaan word en gelei hitte. In die reën word dit rooibruin en skilferig. Watter metaal is dit waarskynlik?', 'Object X is shiny, can be hammered into a sheet and conducts heat. In the rain it turns red-brown and flaky. Which metal is it probably?'], ['Yster', 'Iron'], [['Goud', 'Gold'], ['Aluminium', 'Aluminium'], ['Koper', 'Copper']], ['Rooibruin, skilferige roes vorm net op yster.', 'Red-brown flaky rust forms only on iron.']),
    q(5, ['’n Koperdak word oor die jare groen. ’n Leerder sê dit is roes. Wat is reg?', 'A copper roof turns green over the years. A learner says it is rust. What is correct?'], ['Dit is verkleuring van koper, nie roes nie, want net yster roes', 'It is tarnish on copper, not rust, because only iron rusts'], [['Dit is roes, want koper roes in die reën', 'It is rust, because copper rusts in the rain'], ['Dit is skimmel van die dak se verf', 'It is mould from the roof’s paint'], ['Dit gebeur net as die dak met yster gemeng is', 'It only happens if the roof is mixed with iron']], ['Koper reageer stadig met lug en vorm ’n groen laag.', 'Copper reacts slowly with air to form a green layer.']),
    q(5, ['’n Stuk staalwol wat 20 g weeg, word ’n week lank nat gelaat en roes. Sal dit ligter of swaarder wees?', 'A piece of steel wool of 20 g is left wet for a week and rusts. Will it be lighter or heavier?'], ['Effens swaarder, omdat suurstof by die yster aangesluit het', 'Slightly heavier, because oxygen has joined the iron'], [['Ligter, omdat roes die yster opeet', 'Lighter, because rust eats the iron away'], ['Presies 20 g, want niks kan bykom nie', 'Exactly 20 g, because nothing can be added'], ['Baie ligter, want water verdamp', 'Much lighter, because water evaporates']], ['Roes is yster verbind met suurstof, so dit het meer massa as die yster alleen.', 'Rust is iron combined with oxygen, so it has more mass than the iron alone.']),
  ],
};

// ---------- Unit 17: magnets ----------
const magSvg =
  `<g fill="none" stroke="#7e57c2" stroke-width="3" stroke-linecap="round">` +
  `<path d="M120 135 C90 60 310 60 280 135"/><path d="M110 140 C50 20 350 20 290 140"/><path d="M120 165 C90 240 310 240 280 165"/><path d="M110 160 C50 280 350 280 290 160"/></g>` +
  `<rect x="120" y="125" width="80" height="50" fill="#ef5350" ${S}/><rect x="200" y="125" width="80" height="50" fill="#42a5f5" ${S}/>` +
  `<circle cx="340" cy="250" r="38" fill="#fff" ${S}/><polygon points="340,218 332,250 348,250" fill="#ef5350" ${S}/><polygon points="340,282 332,250 348,250" fill="#90a4ae" ${S}/>` +
  `<g stroke="#555" stroke-width="3" stroke-linecap="round"><line x1="40" y1="215" x2="52" y2="205"/><line x1="62" y1="238" x2="74" y2="244"/><line x1="30" y1="255" x2="44" y2="258"/><line x1="78" y1="270" x2="86" y2="282"/></g>`;

const U17: Unit = {
  id: 'sci-magnets',
  title: B('Magnete', 'Magnets'),
  blurb: B('Die onsigbare krag wat ’n kompas na die noorde wys.', 'The invisible force that makes a compass point north.'),
  pic: 'magnet',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Wat trek ’n magneet aan?', 'What does a magnet attract?'],
      [
        '’n Magneet trek sekere voorwerpe sonder aanraking aan. Dit trek yster en staal aan, en ook nikkel en kobalt. ’n Papierknip en ’n spyker van staal spring na ’n magneet toe.\n\nKoper, aluminium, goud, plastiek, hout, glas en papier word nie aangetrek nie. Dus is nie alle metale magneties nie!\n\nDie magnetiese krag werk deur papier, water en hout. Hou ’n magneet onder ’n bord en beweeg ’n knip bo-op.',
        'A magnet pulls on certain objects without touching them. It attracts iron and steel, and also nickel and cobalt. A steel paper clip and a steel nail jump towards a magnet.\n\nCopper, aluminium, gold, plastic, wood, glass and paper are not attracted. So not all metals are magnetic!\n\nThe magnetic force works through paper, water and wood. Hold a magnet under a plate and move a clip on top.',
      ],
      { pic: 'magnet' },
    ),
    pg(
      ['Pole', 'Poles'],
      [
        'Elke magneet het twee pole: ’n noordpool en ’n suidpool. Die krag is aan die punte (pole) die sterkste.\n\nTwee verskillende pole (N en S) trek mekaar aan. Twee dieselfde pole (N en N, of S en S) stoot mekaar af. Probeer dit met twee staafmagnete: jy sal die stoot voel!\n\nSny jy ’n magneet in twee, het jy twee kleiner magnete, elk met ’n eie noord- en suidpool. Jy kan nie ’n pool op sy eie kry nie.',
        'Every magnet has two poles: a north pole and a south pole. The force is strongest at the ends (poles).\n\nTwo different poles (N and S) attract each other. Two of the same pole (N and N, or S and S) repel each other. Try it with two bar magnets: you will feel the push!\n\nIf you cut a magnet in two, you get two smaller magnets, each with its own north and south pole. You cannot get a pole on its own.',
      ],
      { pic: 'red-circle' },
    ),
    pg(
      ['Die magneetveld', 'The magnetic field'],
      [
        'Die ruimte rondom ’n magneet waar sy krag werk, is sy magneetveld. Ons kan dit sien as ons ystervylsel op ’n papier strooi wat bo ’n magneet lê: die korreltjies rangskik hulle in boë van een pool na die ander.\n\nDie boë lê die digste by die pole, waar die krag die sterkste is. Verder weg word die krag swakker, en op ’n afstand voel ’n voorwerp niks nie.\n\nHoe nader jy ’n magneet aan ’n knip bring, hoe sterker is die trek.',
        'The space around a magnet where its force works is its magnetic field. We can see it if we sprinkle iron filings on a sheet of paper lying above a magnet: the grains arrange themselves in arcs from one pole to the other.\n\nThe arcs are closest together at the poles, where the force is strongest. Further away the force gets weaker, and at a distance an object feels nothing.\n\nThe closer you bring a magnet to a clip, the stronger the pull.',
      ],
      {
        diagram: {
          svg: magSvg,
          parts: [
            part('n', 160, 150, ['Noordpool (N)', 'North pole (N)'], ['Die rooi punt. Dit stoot ’n ander noordpool af en trek ’n suidpool aan.', 'The red end. It repels another north pole and attracts a south pole.']),
            part('s', 240, 150, ['Suidpool (S)', 'South pole (S)'], ['Die blou punt. Dit trek ’n noordpool aan.', 'The blue end. It attracts a north pole.']),
            part('field', 200, 62, ['Magneetveldlyn', 'Field line'], ['Die boë wys die rigting van die krag, van N na S.', 'The arcs show the direction of the force, from N to S.']),
            part('filings', 55, 235, ['Ystervylsel', 'Iron filings'], ['Klein ystersnippers wat in die magneetveld in boë rangskik.', 'Tiny iron slivers that line up in arcs in the magnetic field.']),
            part('compass', 340, 250, ['Kompas', 'Compass'], ['’n Klein magneetnaald wat in ’n magneetveld draai.', 'A small magnetic needle that turns in a magnetic field.']),
          ],
        },
      },
    ),
    pg(
      ['Kompas en die Aarde', 'Compass and the Earth'],
      [
        '’n Kompas is ’n klein magneet wat vry kan draai. Sy naald wys altyd noord (die einde wat noord wys, word die noordsoekende pool genoem). Wandelaars in die Drakensberg gebruik ’n kompas saam met ’n kaart.\n\nDit is omdat die Aarde self soos ’n reuse-magneet werk, met ’n magneetveld wat van die suide na die noorde loop. Die naald lyn homself met hierdie veld.\n\nBring jy ’n ander magneet of ’n staalvoorwerp naby ’n kompas, draai die naald verkeerd.',
        'A compass is a small magnet that can turn freely. Its needle always points north (the end that points north is called the north-seeking pole). Hikers in the Drakensberg use a compass together with a map.\n\nThis is because the Earth itself acts like a giant magnet, with a magnetic field that runs from south to north. The needle lines itself up with this field.\n\nIf you bring another magnet or a steel object near a compass, the needle turns the wrong way.',
      ],
      { pic: 'compass', fun: ['Die Aarde se magneetveld beskerm ons teen deeltjies wat van die Son af kom.', 'The Earth’s magnetic field shields us from particles coming from the Sun.'] },
    ),
    pg(
      ['Gebruike en toetse', 'Uses and tests'],
      [
        'Magnete hou koelkasdeure toe, lig skrootmetaal met groot krane en skei staalblikkies van aluminiumblikkies by ’n herwinningsaanleg. Hulle is in luidsprekers en motors.\n\nOm ’n spyker te magnetiseer, vryf jy dit baie keer in een rigting met ’n magneet. ’n Magneet verloor sy krag as dit verhit word of baie keer val.\n\nOm die sterkte te toets: tel hoeveel knippe dit optel, of meet op watter afstand dit ’n knip aantrek. Hou alles anders dieselfde.',
        'Magnets hold fridge doors shut, lift scrap metal with big cranes and separate steel cans from aluminium cans at a recycling plant. They are inside loudspeakers and motors.\n\nTo magnetise a nail, rub it many times in one direction with a magnet. A magnet loses its strength if it is heated or dropped many times.\n\nTo test strength: count how many clips it lifts, or measure the distance at which it pulls a clip. Keep everything else the same.',
      ],
      { pic: 'recycling-symbol' },
    ),
  ],
  asks: [
    q(1, ['Watter voorwerp sal ’n magneet optel?', 'Which object will a magnet pick up?'], ['’n Staalpapierknip', 'A steel paper clip'], [['’n Plastiekliniaal', 'A plastic ruler'], ['’n Houtpotlood', 'A wooden pencil'], ['’n Koperdraad', 'A copper wire']], ['Staal en yster word aangetrek.', 'Steel and iron are attracted.'], 'paperclip'),
    q(1, ['Hoe heet die twee punte van ’n magneet?', 'What are the two ends of a magnet called?'], ['Die noordpool en die suidpool', 'The north pole and the south pole'], [['Die voor- en agterkant', 'The front and the back'], ['Die plus- en minuspool', 'The plus and minus pole'], ['Die warm en koue pool', 'The hot and cold pole']], ['Elke magneet het ’n N- en ’n S-pool.', 'Every magnet has an N pole and an S pole.']),
    q(1, ['Wat gebeur as twee dieselfde pole bymekaar kom?', 'What happens when two of the same pole come together?'], ['Hulle stoot mekaar af', 'They repel each other'], [['Hulle trek mekaar aan', 'They attract each other'], ['Hulle word onsigbaar', 'They become invisible'], ['Niks gebeur nie', 'Nothing happens']], ['Dieselfde pole stoot af.', 'Like poles repel.']),
    q(1, ['Wat gebeur as ’n noordpool en ’n suidpool bymekaar kom?', 'What happens when a north pole and a south pole come together?'], ['Hulle trek mekaar aan', 'They attract each other'], [['Hulle stoot mekaar af', 'They repel each other'], ['Hulle smelt saam', 'They melt together'], ['Hulle draai om', 'They turn around']], ['Verskillende pole trek aan.', 'Unlike poles attract.']),
    q(2, ['Waar is ’n staafmagneet die sterkste?', 'Where is a bar magnet the strongest?'], ['By sy pole (die punte)', 'At its poles (the ends)'], [['In die middel', 'In the middle'], ['Dit is oral ewe sterk', 'It is equally strong everywhere'], ['Net aan die bokant', 'Only on the top']], ['Die meeste ystervylsel klou by die punte.', 'Most iron filings cling to the ends.']),
    q(2, ['Watter voorwerp sal ’n magneet NIE aantrek nie?', 'Which object will a magnet NOT attract?'], ['Aluminiumfoelie', 'Aluminium foil'], [['’n Staalspyker', 'A steel nail'], ['’n Ysterskroef', 'An iron screw'], ['’n Staalpen', 'A steel pin']], ['Aluminium is ’n metaal, maar nie magneties nie.', 'Aluminium is a metal, but not magnetic.']),
    q(2, ['Wat is ’n kompasnaald?', 'What is a compass needle?'], ['’n Klein magneet wat vry kan draai', 'A small magnet that can turn freely'], [['’n Stukkie aluminium', 'A piece of aluminium'], ['’n Spyker wat in die grond steek', 'A nail stuck in the ground'], ['’n Pyltjie wat na die Son wys', 'A little arrow pointing at the Sun']], ['Dit lyn homself met die Aarde se magneetveld.', 'It lines itself up with the Earth’s magnetic field.']),
    q(2, ['Werk die krag van ’n magneet deur ’n vel papier?', 'Does a magnet’s force work through a sheet of paper?'], ['Ja, dit werk deur papier', 'Yes, it works through paper'], [['Nee, papier blokkeer dit heeltemal', 'No, paper blocks it completely'], ['Net as die papier nat is', 'Only if the paper is wet'], ['Net as die papier swart is', 'Only if the paper is black']], ['Die magneetveld gaan deur baie materiale.', 'The magnetic field passes through many materials.']),
    q(2, ['Watter stelling is waar?', 'Which statement is true?'], ['Aluminium en koper is metale, maar word nie deur ’n magneet aangetrek nie', 'Aluminium and copper are metals, but are not attracted by a magnet'], [['Alle metale word deur ’n magneet aangetrek', 'All metals are attracted by a magnet'], ['Net yster word aangetrek; geen ander metaal nie', 'Only iron is attracted; no other metal'], ['Plastiek word sterk deur ’n magneet aangetrek', 'Plastic is strongly attracted by a magnet']], ['Nikkel en kobalt word wel aangetrek.', 'Nickel and cobalt are attracted too.']),
    q(2, ['Wat kan ’n magneet se krag verswak?', 'What can weaken a magnet?'], ['Verhitting of baie keer laat val', 'Heating, or dropping it many times'], [['Om dit in die skadu te hou', 'Keeping it in the shade'], ['Om dit saam met papier te bêre', 'Storing it with paper'], ['Om dit met ’n kompas te meet', 'Measuring it with a compass']], ['Dit mors die ordelike rangskikking van die magnetiese deeltjies.', 'It disturbs the orderly arrangement of the magnetic particles.']),
    q(3, ['Die noordpool van magneet A word teenoor die noordpool van magneet B gehou. Wat gebeur?', 'The north pole of magnet A is held facing the north pole of magnet B. What happens?'], ['Hulle stoot mekaar weg', 'They push each other away'], [['Hulle trek vas teen mekaar', 'They pull together and stick'], ['A draai om en trek B aan', 'A turns round and attracts B'], ['Niks, want magnete werk net met staal', 'Nothing, because magnets work only with steel']], ['N en N is dieselfde pole.', 'N and N are the same pole.']),
    q(3, ['Hoe skei ’n herwinningsaanleg staalblikkies van aluminiumblikkies?', 'How does a recycling plant separate steel cans from aluminium cans?'], ['Met ’n magneet wat die staalblikkies optel', 'With a magnet that picks up the steel cans'], [['Met ’n magneet wat die aluminium optel', 'With a magnet that picks up the aluminium'], ['Deur hulle in water te gooi', 'By throwing them in water'], ['Dit kan nie gedoen word nie', 'It cannot be done']], ['Staal is magneties; aluminium nie.', 'Steel is magnetic; aluminium is not.']),
    q(3, ['Jy sny ’n staafmagneet in die middel in twee. Wat het jy dan?', 'You cut a bar magnet in half across the middle. What do you have then?'], ['Twee kleiner magnete, elk met ’n N- en ’n S-pool', 'Two smaller magnets, each with an N and an S pole'], [['’n Noordpool-stuk en ’n suidpool-stuk', 'A piece with only a north pole and a piece with only a south pole'], ['Twee stukke wat nie magneet is nie', 'Two pieces that are not magnets'], ['’n Sterker magneet en ’n swakker een', 'One stronger magnet and one weaker one']], ['Elke stuk kry weer albei pole.', 'Each piece gets both poles again.']),
    q(3, ['’n Spyker pik knippe op nadat dit baie keer in een rigting met ’n magneet gevryf is. Wat het gebeur?', 'A nail picks up clips after being rubbed many times in one direction with a magnet. What has happened?'], ['Die spyker het self ’n magneet geword', 'The nail has become a magnet itself'], [['Die spyker het gesmelt', 'The nail has melted'], ['Die knippe is plakkerig', 'The clips are sticky'], ['Die spyker het in aluminium verander', 'The nail has turned into aluminium']], ['Die vryf rig die magnetiese deeltjies in die yster in een rigting.', 'The rubbing lines up the magnetic particles in the iron in one direction.']),
    q(3, ['Waarvoor gebruik ’n wandelaar ’n kompas?', 'What does a hiker use a compass for?'], ['Om te sien waar noord is', 'To see where north is'], [['Om te meet hoe vinnig sy loop', 'To measure how fast she walks'], ['Om die temperatuur te lees', 'To read the temperature'], ['Om water te vind', 'To find water']], ['Die naald wys na noord.', 'The needle points north.']),
    q(3, ['’n Magneet tel by 0, 1, 2 en 3 cm afstand 12, 7, 3 en 0 knippe op. Wat wys dit?', 'A magnet picks up 12, 7, 3 and 0 clips at distances of 0, 1, 2 and 3 cm. What does this show?'], ['Die krag word swakker soos die afstand toeneem', 'The force gets weaker as the distance increases'], [['Die krag word sterker met afstand', 'The force gets stronger with distance'], ['Die krag bly dieselfde', 'The force stays the same'], ['Die magneet werk net by 3 cm', 'The magnet only works at 3 cm']], ['Hoe verder weg, hoe minder knippe.', 'The further away, the fewer clips.']),
    q(4, ['Dieselfde magneet tel 7 knippe by 1 cm en 3 by 2 cm op. Wat sal jy by 1,5 cm verwag?', 'The same magnet lifts 7 clips at 1 cm and 3 at 2 cm. What would you expect at 1.5 cm?'], ['Tussen 3 en 7 knippe', 'Between 3 and 7 clips'], [['Meer as 7 knippe', 'More than 7 clips'], ['Minder as 3 knippe', 'Fewer than 3 clips'], ['Presies 0 knippe', 'Exactly 0 clips']], ['1,5 cm lê tussen 1 en 2 cm.', '1.5 cm lies between 1 and 2 cm.']),
    q(4, ['Jy vergelyk die sterkte van twee magnete deur te kyk hoeveel knippe elkeen optel. Wat moet dieselfde bly?', 'You compare the strength of two magnets by counting how many clips each lifts. What must stay the same?'], ['Die soort knippe en die afstand van die magneet', 'The type of clips and the distance of the magnet'], [['Die kleur van die magnete', 'The colour of the magnets'], ['Die aantal knippe wat optel', 'The number of clips that are lifted'], ['Die sterkte van die magnete', 'The strength of the magnets']], ['Net die magneet verander in ’n regverdige toets.', 'Only the magnet changes in a fair test.']),
    q(4, ['’n Leerder toets agt voorwerpe met ’n magneet: ’n ysterspyker, koperdraad, ’n staalpapierknip, ’n aluminiumblikkie, ’n houtlepel, ’n staalpen, ’n plastiekkam en ’n goue ketting. Hoeveel word aangetrek?', 'A learner tests eight objects with a magnet: an iron nail, copper wire, a steel paper clip, an aluminium can, a wooden spoon, a steel pin, a plastic comb and a gold chain. How many are attracted?'], ['3', '3'], [['2', '2'], ['4', '4'], ['8', '8']], ['Net die spyker, die knip en die pen bevat yster of staal.', 'Only the nail, the clip and the pin contain iron or steel.']),
    q(4, ['Bring jy die noordpool van ’n staafmagneet naby ’n kompas, watter punt van die naald swaai na die magneet toe?', 'If you bring the north pole of a bar magnet near a compass, which end of the needle swings towards the magnet?'], ['Die punt wat gewoonlik suid wys', 'The end that normally points south'], [['Die punt wat gewoonlik noord wys', 'The end that normally points north'], ['Albei punte', 'Both ends'], ['Geen een nie', 'Neither end']], ['Die noordpool trek ’n suidpool aan en stoot ’n noordpool af.', 'A north pole attracts a south pole and repels a north pole.']),
    q(4, ['Staafmagneet X se noordpool trek punt 1 van magneet Y aan. Punt 1 van Y stoot punt 1 van Z af. Wat gebeur tussen X se noordpool en punt 1 van Z?', 'Bar magnet X’s north pole attracts end 1 of magnet Y. End 1 of Y repels end 1 of Z. What happens between X’s north pole and end 1 of Z?'], ['Hulle trek mekaar aan', 'They attract each other'], [['Hulle stoot mekaar af', 'They repel each other'], ['Niks, hulle is te ver', 'Nothing, they are too far'], ['Dit hang van die kleur af', 'It depends on the colour']], ['Y1 is S, so Z1 is ook S, en N trek S aan.', 'Y1 is S, so Z1 is also S, and N attracts S.']),
    q(5, ['Twee ringmagnete is op ’n potlood gestapel en die boonste een sweef. Wat laat dit sak?', 'Two ring magnets are stacked on a pencil and the top one floats. What would make it sink?'], ['Dit omdraai sodat verskillende pole mekaar teëkom', 'Turning it over so that unlike poles face each other'], [['Dit sterker maak met ’n tweede ring', 'Making it stronger with a second ring'], ['Die potlood warm maak', 'Warming the pencil'], ['Dit inwrywe met papier', 'Rubbing it with paper']], ['Dieselfde pole stoot af en laat dit sweef; verskillende pole trek aan.', 'Like poles repel and make it float; unlike poles attract.']),
    q(5, ['’n Wandelaar se kompas wys ooswaarts toe sy dit langs ’n staalwaterbottel hou. Wat is die waarskynlikste rede?', 'A hiker’s compass points east when she holds it next to a steel water bottle. What is the most likely reason?'], ['Die staal trek die naald na hom toe', 'The steel pulls the needle towards it'], [['Die Aarde se magneetveld het skielik gekeer', 'The Earth’s magnetic field has suddenly turned'], ['Water in die bottel wys oos', 'The water in the bottle points east'], ['Die naald is stukkend', 'The needle is broken']], ['Die naald draai na die dinge in sy omgewing wat magneties is.', 'The needle turns towards magnetic things near it.']),
    q(5, ['’n Kompasnaald se noordwysende punt word na die Aarde se noordelike streek getrek. Verskillende pole trek aan. Watter soort magnetiese pool is naby die geografiese noordpool?', 'A compass needle’s north-pointing end is attracted to the Earth’s northern region. Unlike poles attract. What kind of magnetic pole is near the geographic North Pole?'], ['’n Magnetiese suidpool', 'A magnetic south pole'], [['’n Magnetiese noordpool', 'A magnetic north pole'], ['Geen pool nie', 'No pole at all'], ['Albei soorte pole saam', 'Both kinds of pole together']], ['Die naald se N-punt word getrek, dus moet daar ’n S-pool wees.', 'The needle’s N end is attracted, so there must be an S pole.']),
  ],
};

// ---------- Unit 18: sound and vibrations ----------
const soundSvg =
  `<rect x="20" y="78" width="110" height="34" fill="#d7c4a3" ${S}/><rect x="40" y="62" width="80" height="16" fill="#8d6e63" ${S}/>` +
  `<line x1="120" y1="70" x2="335" y2="38" stroke="#90a4ae" stroke-width="4" stroke-dasharray="8 6"/><line x1="120" y1="70" x2="335" y2="102" stroke="#90a4ae" stroke-width="4" stroke-dasharray="8 6"/>` +
  `<polygon points="120,65 335,65 335,75 120,75" fill="#ffe082" ${S}/>` +
  `<rect x="20" y="208" width="110" height="34" fill="#d7c4a3" ${S}/><rect x="40" y="192" width="80" height="16" fill="#8d6e63" ${S}/>` +
  `<line x1="120" y1="200" x2="200" y2="170" stroke="#90a4ae" stroke-width="4" stroke-dasharray="8 6"/><line x1="120" y1="200" x2="200" y2="232" stroke="#90a4ae" stroke-width="4" stroke-dasharray="8 6"/>` +
  `<polygon points="120,195 200,195 200,205 120,205" fill="#ffab91" ${S}/>` +
  `<path d="M350 80 Q362 70 350 60 M362 85 Q382 70 362 52" fill="none" stroke="#42a5f5" stroke-width="3" stroke-linecap="round"/><path d="M232 205 Q244 195 232 185 M244 210 Q264 195 244 177" fill="none" stroke="#42a5f5" stroke-width="3" stroke-linecap="round"/>`;

const U18: Unit = {
  id: 'sci-sound',
  title: B('Klank en vibrasies', 'Sound and vibrations'),
  blurb: B('Hoe kan ’n liniaal op ’n lessenaar ’n lied speel?', 'How can a ruler on a desk play a tune?'),
  pic: 'musical-note',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Klank kom van vibrasies', 'Sound comes from vibrations'],
      [
        'Elke klank word deur iets gemaak wat vibreer, dit is vinnig heen en weer beweeg. ’n Gitaarsnaar vibreer as jy dit pluk. ’n Drom se vel vibreer as jy dit slaan. Jou stembande vibreer as jy praat: raak aan jou keel en voel dit.\n\nAs die vibrasie stop, stop die klank ook. Hou jy ’n gitaarsnaar vas, is dit stil.',
        'Every sound is made by something that is vibrating, which means moving quickly back and forth. A guitar string vibrates when you pluck it. A drum skin vibrates when you hit it. Your vocal cords vibrate when you talk: touch your throat and feel it.\n\nWhen the vibration stops, the sound stops too. If you hold a guitar string still, it is silent.',
      ],
      { pic: 'guitar' },
    ),
    pg(
      ['Hoe klank reis', 'How sound travels'],
      [
        'Die vibrerende voorwerp stoot teen die lug (of water of vaste stof) rondom hom. Daardie deeltjies stoot teen die volgende, en so reis die vibrasie in alle rigtings as ’n klankgolf, tot dit jou oor bereik.\n\nKlank reis deur lug, water en vaste stowwe soos hout en metaal. Dit reis vinniger deur water as deur lug, en nog vinniger deur vaste stowwe. In lug is dit omtrent 340 m per sekonde.\n\nIn die ruimte is daar bykans geen lug nie, dus kan klank nie daar reis nie.',
        'The vibrating object pushes against the air (or water or solid) around it. Those particles push the next ones, and so the vibration travels in all directions as a sound wave, until it reaches your ear.\n\nSound travels through air, water and solids such as wood and metal. It travels faster through water than air, and faster still through solids. In air it is about 340 m per second.\n\nIn space there is almost no air, so sound cannot travel there.',
      ],
      { pic: 'ear', fun: ['Omdat die ruimte leeg is, hoor ruimtevaarders mekaar net oor die radio.', 'Because space is empty, astronauts can only hear each other over the radio.'] },
    ),
    pg(
      ['Volume en toonhoogte', 'Volume and pitch'],
      [
        'Volume is hoe hard of sag ’n klank is. Dit hang af van hoe groot die vibrasie is: ’n groter swaai, soos wanneer jy ’n snaar harder pluk, gee harder klank.\n\nToonhoogte is hoe hoog of laag die noot is. Dit hang af van hoe vinnig dit vibreer: vinnig = hoog, stadig = laag. ’n Lang, dik of los snaar vibreer stadig (laag). ’n Kort, dun, stywe snaar vibreer vinnig (hoog).\n\nDie liniaal op die tafelrand wys dit: ’n lang uitsteeksel gee ’n lae noot.',
        'Volume is how loud or soft a sound is. It depends on how big the vibration is: a bigger swing, like when you pluck a string harder, gives a louder sound.\n\nPitch is how high or low the note is. It depends on how fast the vibration is: fast = high, slow = low. A long, thick or loose string vibrates slowly (low). A short, thin, tight string vibrates quickly (high).\n\nThe ruler on the edge of the table shows it: a long overhang gives a low note.',
      ],
      {
        diagram: {
          svg: soundSvg,
          parts: [
            part('clamp', 80, 70, ['Vasgeklem', 'Clamped end'], ['Die liniaal word met ’n boek op die tafel vasgehou.', 'The ruler is held on the table with a book.']),
            part('long', 330, 70, ['Lang liniaal', 'Long overhang'], ['Stadige vibrasies: ’n lae noot.', 'Slow vibrations: a low note.']),
            part('swing', 335, 38, ['Groot swaai', 'Big swing'], ['Hoe groter die swaai, hoe harder die klank.', 'The bigger the swing, the louder the sound.']),
            part('short', 200, 200, ['Kort liniaal', 'Short overhang'], ['Vinnige vibrasies: ’n hoë noot.', 'Fast vibrations: a high note.']),
          ],
        },
      },
    ),
    pg(
      ['Ons ore en geraasbesoedeling', 'Our ears and noise pollution'],
      [
        'Klankgolwe laat die trommelvlies in jou oor vibreer, en jou brein verstaan dit as klank. Harde klanke kan hierdie fyn dele beskadig. Klankvlak word in desibel (dB) gemeet; langdurige geluid bo omtrent 85 dB kan jou gehoor skade doen.\n\nGeraasbesoedeling is te veel lawaai in ’n omgewing: verkeer, hard musiek, fabrieke. Beskerm jou ore: draai die volume af, dra oorproppe by konserte, en moenie hard naby jou ore lawaai maak nie.\n\nHoorapparate maak klanke harder vir mense wat swak hoor.',
        'Sound waves make the eardrum in your ear vibrate, and your brain understands this as sound. Loud sounds can damage these delicate parts. Loudness is measured in decibels (dB); long exposure to noise above about 85 dB can harm your hearing.\n\nNoise pollution is too much noise in an area: traffic, loud music, factories. Protect your ears: turn the volume down, wear ear plugs at concerts, and do not make loud noises close to ears.\n\nHearing aids make sounds louder for people who hear poorly.',
      ],
      { pic: 'headphone', fun: ['Vuvuzelas by sokkerwedstryde is hard genoeg om gehoor te beskadig.', 'Vuvuzelas at football matches are loud enough to damage hearing.'] },
    ),
    pg(
      ['Eggo’s', 'Echoes'],
      [
        'Klank weerkaats van harde, gladde oppervlaktes soos ’n rotswand. ’n Eggo is klank wat teruggekaats het en wat jy ’n oomblik later weer hoor. In die Blyderivierkloof kan jy dit probeer.\n\nSagte dinge, soos gordyne en matte, absorbeer klank, so daar is minder eggo. ’n Leë saal met harde mure het ’n sterk eggo; ’n vol saal minder.\n\nDonderstorm: lig kom amper dadelik aan, maar klank neem ongeveer 3 sekondes per kilometer. Tel die sekondes tussen die weerligstraal en die donderslag en deel by 3 om die afstand in km te kry.',
        'Sound bounces off hard, smooth surfaces such as a rock wall. An echo is sound that has bounced back and that you hear a moment later. In the Blyde River Canyon you can try it.\n\nSoft things, such as curtains and carpets, absorb sound and make fewer echoes. An empty hall with hard walls has a strong echo; a full hall has less.\n\nThunder: light arrives almost at once, but sound takes about 3 seconds per kilometre. Count the seconds between a flash of lightning and the thunder and divide by 3 to get the distance in km.',
      ],
      { pic: 'cloud-with-lightning' },
    ),
  ],
  asks: [
    q(1, ['Wat maak klank?', 'What makes sound?'], ['Iets wat vibreer', 'Something that vibrates'], [['Iets wat stil staan', 'Something standing still'], ['Iets wat warm word', 'Something getting warm'], ['Iets wat blink', 'Something shining']], ['Klank kom van vibrasies.', 'Sound comes from vibrations.']),
    q(1, ['Hoe hard of sag ’n klank is, noem ons sy …', 'How loud or soft a sound is, is called its …'], ['volume', 'volume'], [['toonhoogte', 'pitch'], ['spoed', 'speed'], ['eggo', 'echo']], ['Volume gaan oor hard en sag.', 'Volume is about loud and soft.']),
    q(1, ['Hoe hoog of laag ’n noot is, noem ons sy …', 'How high or low a note is, is called its …'], ['toonhoogte', 'pitch'], [['volume', 'volume'], ['stem', 'voice'], ['kleur', 'colour']], ['Toonhoogte gaan oor hoog en laag.', 'Pitch is about high and low.']),
    q(1, ['Watter een vibreer wanneer dit klank maak?', 'Which one vibrates when it makes sound?'], ['’n Gepluk gitaarsnaar', 'A plucked guitar string'], [['’n Gesnoeide plant', 'A pruned plant'], ['’n Stil klip', 'A still stone'], ['’n Plastiekbord', 'A plastic plate']], ['Die snaar beweeg vinnig heen en weer.', 'The string moves quickly back and forth.'], 'guitar'),
    q(2, ['Deur watter stowwe kan klank reis?', 'Through which materials can sound travel?'], ['Lug, water en metaal', 'Air, water and metal'], [['Net lug', 'Only air'], ['Net lug en water', 'Only air and water'], ['Net vaste stowwe', 'Only solids']], ['Klank reis deur gasse, vloeistowwe en vaste stowwe.', 'Sound travels through gases, liquids and solids.']),
    q(2, ['Hoekom kan klank nie in die ruimte reis nie?', 'Why can sound not travel in space?'], ['Daar is amper geen lug nie', 'There is almost no air'], [['Dis daar te warm', 'It is too hot there'], ['Dis daar te helder', 'It is too bright there'], ['Klank is te swak', 'Sound is too weak']], ['Klank het deeltjies nodig om te reis.', 'Sound needs particles to travel.']),
    q(2, ['Wat is ’n eggo?', 'What is an echo?'], ['Klank wat van ’n harde oppervlak teruggekaats het', 'Sound that has bounced back from a hard surface'], [['’n Baie harde klank', 'A very loud sound'], ['’n Klank van ’n gitaar', 'A sound from a guitar'], ['’n Klank wat in water gemaak is', 'A sound made in water']], ['Jy hoor dit ’n oomblik na die oorspronklike klank.', 'You hear it a moment after the original sound.']),
    q(2, ['Hoekom gee ’n lang liniaal wat oor die tafelrand uitsteek ’n lae noot?', 'Why does a long ruler sticking out over the table edge give a low note?'], ['Dit vibreer stadiger', 'It vibrates more slowly'], [['Dit vibreer vinniger', 'It vibrates faster'], ['Dit is swaarder', 'It is heavier'], ['Dit vibreer glad nie', 'It does not vibrate at all']], ['Stadige vibrasies gee ’n lae toonhoogte.', 'Slow vibrations give a low pitch.']),
    q(2, ['Hoe kan jy jou ore by ’n hard konsert beskerm?', 'How can you protect your ears at a loud concert?'], ['Oorproppe dra', 'Wear ear plugs'], [['Nader aan die luidsprekers staan', 'Stand closer to the loudspeakers'], ['Jou oë toemaak', 'Close your eyes'], ['Harder skree', 'Shout louder']], ['Oorproppe verminder die volume wat jou ore bereik.', 'Ear plugs reduce the volume that reaches your ears.']),
    q(2, ['Wat doen ’n hoorapparaat?', 'What does a hearing aid do?'], ['Dit maak klanke harder vir iemand wat swak hoor', 'It makes sounds louder for someone who hears poorly'], [['Dit keer alle klank', 'It blocks all sound'], ['Dit maak klank vinniger', 'It makes sound faster'], ['Dit maak klank hoër in toonhoogte', 'It makes sound higher in pitch']], ['Dit versterk die klankgolwe.', 'It strengthens the sound waves.']),
    q(3, ['Jy pluk ’n gitaarsnaar harder. Wat verander?', 'You pluck a guitar string harder. What changes?'], ['Die klank word harder; die noot bly dieselfde', 'The sound is louder; the note stays the same'], [['Die noot word hoër; die volume bly dieselfde', 'The note gets higher; the volume stays the same'], ['Die noot word laer', 'The note gets lower'], ['Niks verander', 'Nothing changes']], ['Groter swaai gee harder klank, nie ’n ander toonhoogte nie.', 'A bigger swing gives a louder sound, not a different pitch.']),
    q(3, ['Jy maak die liniaal se uitsteeksel korter. Wat hoor jy?', 'You make the ruler’s overhang shorter. What do you hear?'], ['’n Hoër noot', 'A higher note'], [['’n Laer noot', 'A lower note'], ['Dieselfde noot', 'The same note'], ['Geen klank nie', 'No sound']], ['Korter dele vibreer vinniger.', 'Shorter parts vibrate faster.']),
    q(3, ['Watter een is ’n voorbeeld van geraasbesoedeling in ’n woonbuurt?', 'Which one is an example of noise pollution in a neighbourhood?'], ['Baie harde musiek uit ’n kar elke aand in ’n woonstraat', 'Very loud music from a car every evening in a residential street'], [['’n Voël wat saans fluit', 'A bird whistling in the evening'], ['Sag gesels by ’n bakkery', 'Soft chatting at a bakery'], ['Blaar van wind in gras', 'Wind rustling in grass']], ['Dit is té veel lawaai wat mense pla en hul gehoor kan skaad.', 'It is too much noise that disturbs people and can harm hearing.']),
    q(3, ['Hoekom voel jy iets in jou keel as jy praat?', 'Why do you feel something in your throat when you speak?'], ['Jou stembande vibreer', 'Your vocal cords vibrate'], [['Jou keel word warm', 'Your throat gets warm'], ['Lug verander in vloeistof', 'Air turns into liquid'], ['Jou keel swel', 'Your throat swells']], ['Stembande maak klank deur te vibreer.', 'Vocal cords make sound by vibrating.']),
    q(3, ['Deur watter een reis klank die vinnigste?', 'Through which one does sound travel fastest?'], ['’n Staalspoorlyn', 'A steel railway line'], [['Lug', 'Air'], ['Water', 'Water'], ['’n Vakuum', 'A vacuum']], ['Klank reis die vinnigste deur vaste stowwe.', 'Sound travels fastest through solids.']),
    q(3, ['Wat gebeur met die lug wanneer ’n drom geslaan word?', 'What happens to the air when a drum is hit?'], ['Die lugdeeltjies stoot teen mekaar en gee die vibrasie aan tot by jou oor', 'The air particles push against each other and pass the vibration on to your ear'], [['Die lug vloei van die drom na jou oor', 'The air flows from the drum to your ear'], ['Die lug verdwyn', 'The air disappears'], ['Die lug word koud en swaar', 'The air becomes cold and heavy']], ['Die vibrasie reis, die lug self nie.', 'The vibration travels, not the air itself.']),
    q(4, ['Jy sien weerlig en 6 sekondes later hoor jy donder. Hoe ver is die weer omtrent?', 'You see lightning and hear thunder 6 seconds later. About how far away is the storm?'], ['2 km', '2 km'], [['200 m', '200 m'], ['6 km', '6 km'], ['20 km', '20 km']], ['6 ÷ 3 = 2 km (of 6 × 340 m ≈ 2000 m).', '6 ÷ 3 = 2 km (or 6 × 340 m ≈ 2000 m).']),
    q(4, ['Jy maak ’n liniaal se uitsteeksel van 10 cm tot 25 cm langer. Wat verander?', 'You make a ruler’s overhang longer, from 10 cm to 25 cm. What changes?'], ['Die vibrasies word stadiger en die noot laer', 'The vibrations get slower and the note lower'], [['Die vibrasies word vinniger en die noot hoër', 'The vibrations get faster and the note higher'], ['Die klank hou op', 'The sound stops'], ['Die noot bly dieselfde, net harder', 'The note stays the same, only louder']], ['Langer deel = stadiger vibrasie = laer toonhoogte.', 'Longer part = slower vibration = lower pitch.']),
    q(4, ['Twee ruimtevaarders is op ’n ruimtewandeling. Hulle kan mekaar nie met hul stemme hoor nie. Hoe praat hulle?', 'Two astronauts are on a spacewalk. They cannot hear each other with their voices. How do they talk?'], ['Met radio’s in hul helms', 'With radios in their helmets'], [['Hulle skree harder', 'They shout louder'], ['Deur teen mekaar se pakke te klop', 'By knocking on each other’s suits in the empty space'], ['Hulle praat net harder deur die lug in die ruimte', 'They talk through the same air in space']], ['Radio-golwe reis deur die ruimte; klank nie.', 'Radio waves travel through space; sound does not.']),
    q(4, ['Hoekom is ’n leë saal met harde mure eggoer as ’n vol saal met gordyne?', 'Why is an empty hall with hard walls more echoey than a full hall with curtains?'], ['Harde mure weerkaats klank; sagte dinge absorbeer dit', 'Hard walls reflect sound; soft things absorb it'], [['Sagte dinge maak klank harder', 'Soft things make sound louder'], ['Mense maak die lug dikker', 'People make the air thicker'], ['Gordyne verander klank in lig', 'Curtains turn sound into light']], ['Weerkaatsing gee eggo’s; absorpsie demp dit.', 'Reflection gives echoes; absorption dampens them.']),
    q(4, ['Watter klankvlak kan jou gehoor oor ’n lang tyd beskadig?', 'Which loudness level could damage your hearing over a long time?'], ['95 dB', '95 dB'], [['40 dB', '40 dB'], ['55 dB', '55 dB'], ['70 dB', '70 dB']], ['Bo omtrent 85 dB word gevaarlik.', 'Above about 85 dB becomes dangerous.']),
    q(5, ['Jy skree na ’n kranse en hoor die eggo 2 sekondes later. Klank doen 340 m per sekonde. Hoe ver is die kranse?', 'You shout at a cliff and hear the echo 2 seconds later. Sound travels 340 m per second. How far away is the cliff?'], ['340 m', '340 m'], [['680 m', '680 m'], ['170 m', '170 m'], ['34 m', '34 m']], ['Klank reis heen en terug: 2 s × 340 = 680 m, so die kranse is 340 m ver.', 'Sound travels there and back: 2 s × 340 = 680 m, so the cliff is 340 m away.']),
    q(5, ['Watter snaar gee die hoogste noot?', 'Which string gives the highest note?'], ['’n Dun, stywe snaar', 'A thin, tight string'], [['’n Dik, stywe snaar', 'A thick, tight string'], ['’n Dun, los snaar', 'A thin, loose string'], ['’n Dik, los snaar', 'A thick, loose string']], ['Dun en styf vibreer die vinnigste.', 'Thin and tight vibrates the fastest.']),
    q(5, ['’n Klokkie lui in ’n glaspot. Lug word uit die pot gepomp. Wat verwag jy?', 'A bell rings inside a glass jar. Air is pumped out of the jar. What do you expect?'], ['Die klank word al sagter, tot dit amper nie meer te hoor is nie', 'The sound gets softer and softer, until it can hardly be heard'], [['Die klank word harder', 'The sound gets louder'], ['Die klank word hoër', 'The sound gets higher'], ['Die klank bly dieselfde', 'The sound stays the same']], ['Met minder lug is daar minder deeltjies om die vibrasie te dra.', 'With less air there are fewer particles to carry the vibration.']),
  ],
};

// ---------- Unit 19: energy transfer, input and output ----------
const chainSvg =
  `<circle cx="62" cy="62" r="30" fill="#ffd54f" ${S}/>` +
  [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="${62 + 38 * Math.cos((a * Math.PI) / 180)}" y1="${62 + 38 * Math.sin((a * Math.PI) / 180)}" x2="${62 + 52 * Math.cos((a * Math.PI) / 180)}" y2="${62 + 52 * Math.sin((a * Math.PI) / 180)}" stroke="#f9a825" stroke-width="5" stroke-linecap="round"/>`).join('') +
  `<rect x="0" y="262" width="400" height="38" fill="#a1887f" ${S}/>` +
  `<path d="M200 262 L200 160" stroke="#43a047" stroke-width="7" fill="none"/><path d="M200 220 Q160 215 150 185 Q185 190 200 220Z" fill="#81c784" ${S}/><path d="M200 195 Q240 190 250 160 Q215 165 200 195Z" fill="#81c784" ${S}/><path d="M200 165 Q190 135 200 120 Q212 138 200 165Z" fill="#fdd835" ${S}/>` +
  `<circle cx="335" cy="170" r="17" fill="#ffcc80" ${S}/><path d="M335 187 L335 232 M335 200 L308 222 M335 200 L362 222 M335 232 L316 262 M335 232 L354 262" stroke="#333" stroke-width="6" stroke-linecap="round" fill="none"/>` +
  arrow(110, 100, 170, 140, '#fbc02d') + arrow(250, 190, 305, 195, '#66bb6a');

const U19: Unit = {
  id: 'sci-energy-transfer',
  title: B('Energie-oordrag: inset en uitset', 'Energy transfer: input and output'),
  blurb: B('Van die Son na jou bord kos, en van ’n batterij na ’n flits.', 'From the Sun to your plate of food, and from a battery to a torch.'),
  pic: 'electric-plug',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Energie vir alles', 'Energy for everything'],
      [
        'Ons het energie nodig om te loop, te leer, te kook en te bou. Energie is in vorme: beweging, hitte, lig en klank, en dit kan gestoor word in kos, hout, steenkool, petrol en batterye.\n\nEnergie-oordrag beteken dat energie van een plek na ’n ander beweeg, of van een vorm na ’n ander verander. Wanneer ’n stoof elektriese energie in hitte verander, is dit ’n oordrag.',
        'We need energy to walk, learn, cook and build. Energy comes in forms: movement, heat, light and sound, and it can be stored in food, wood, coal, petrol and batteries.\n\nEnergy transfer means energy moves from one place to another, or changes from one form to another. When a stove changes electrical energy into heat, that is a transfer.',
      ],
      { pic: 'high-voltage' },
    ),
    pg(
      ['Van die Son na jou', 'From the Sun to you'],
      [
        'Byna al ons energie kom van die Son. Plante vang sonlig en gebruik dit om kos (soos mielies) te maak; die energie word as chemiese energie in die plant gestoor. ’n Persoon eet die mielies en gebruik die energie om te beweeg en warm te bly.\n\nDit is ’n energie-ketting: Son → plant → mens. In die Krugerwildtuin: Son → gras → sebra → leeu.\n\nTelkens gaan sommige energie as hitte verlore.',
        'Almost all our energy comes from the Sun. Plants capture sunlight and use it to make food (such as maize); the energy is stored as chemical energy in the plant. A person eats the maize and uses the energy to move and stay warm.\n\nThis is an energy chain: Sun → plant → person. In the Kruger National Park: Sun → grass → zebra → lion.\n\nAt each step some energy is lost as heat.',
      ],
      {
        diagram: {
          svg: chainSvg,
          parts: [
            part('sun', 62, 62, ['Die Son', 'The Sun'], ['Die bron van byna alle energie op Aarde.', 'The source of almost all energy on Earth.']),
            part('plant', 200, 190, ['Mielieplant', 'Maize plant'], ['Vang sonlig en stoor die energie as chemiese energie in kos.', 'Captures sunlight and stores the energy as chemical energy in food.']),
            part('person', 335, 175, ['Mens', 'Person'], ['Eet die mielies en verander die gestoorde energie in beweging en hitte.', 'Eats the maize and changes the stored energy into movement and heat.']),
            part('a1', 140, 120, ['Sonlig', 'Sunlight'], ['Ligenergie wat na die plant gaan.', 'Light energy moving to the plant.']),
            part('a2', 280, 192, ['Kos', 'Food'], ['Gestoorde chemiese energie word aan die mens oorgedra.', 'Stored chemical energy is passed to the person.']),
          ],
        },
      },
    ),
    pg(
      ['Inset en uitset', 'Input and output'],
      [
        'Elke toestel het ’n inset (die energie wat ingaan) en ’n uitset (die energie wat uitkom).\n\nWaterkoker: elektriese energie in → hitte uit. Flits: chemiese energie in die battery → ligenergie. Radio: elektrisiteit → klank. Strykyster: elektrisiteit → hitte. Waaier: elektrisiteit → beweging. Motor: chemiese energie in petrol → beweging, met hitte en klank. Fiets: jou kos se energie → beweging.\n\nDie nuttige uitset is wat die toestel moet doen.',
        'Every device has an input (the energy going in) and an output (the energy coming out).\n\nKettle: electrical energy in → heat out. Torch: chemical energy in the battery → light energy. Radio: electricity → sound. Iron: electricity → heat. Fan: electricity → movement. Car: chemical energy in petrol → movement, with heat and sound. Bicycle: your food’s energy → movement.\n\nThe useful output is what the device is meant to do.',
      ],
      { pic: 'flashlight' },
    ),
    pg(
      ['Nuttig en vermors', 'Useful and wasted'],
      [
        'Nie alle uitset is nuttig nie. ’n Gloeilamp gee lig (nuttig) maar word ook warm (vermors). ’n Motor beweeg (nuttig) maar die enjin word warm en maak lawaai (vermors).\n\nEnergie raak nooit weg nie: die totale hoeveelheid bly dieselfde. Gaan daar 100 J in en kom daar 10 J lig uit, het die ander 90 J as hitte weggegaan.\n\nHoe minder vermors, hoe beter, want ons betaal vir die energie wat ons inset.',
        'Not all output is useful. A light bulb gives light (useful) but also gets warm (wasted). A car moves (useful) but the engine heats up and makes noise (wasted).\n\nEnergy is never lost: the total amount stays the same. If 100 J goes in and 10 J of light comes out, the other 90 J went off as heat.\n\nThe less wasted, the better, because we pay for the energy we put in.',
      ],
      { pic: 'light-bulb', fun: ['’n Ou gloeilamp verander net omtrent 5 uit elke 100 J in lig; ’n LED-lamp baie meer.', 'An old-style bulb changes only about 5 out of every 100 J into light; an LED lamp much more.'] },
    ),
    pg(
      ['Gestoorde energie', 'Stored energy'],
      [
        'Gestoorde energie wag om gebruik te word. Dit is in kos, hout, steenkool, petrol, paraffien, aardgas en batterye gestoor as chemiese energie. Dit is losgelaat wanneer ons kos verteer of brandstof brand.\n\nWanneer jy jou hande teen mekaar vryf, word bewegingsenergie hitte deur wrywing. Ligenergie in ’n sonpaneel word elektriese energie. Elke keer verander die vorm, maar die energie bly.',
        'Stored energy is waiting to be used. It is stored as chemical energy in food, wood, coal, petrol, paraffin, natural gas and batteries. It is released when we digest food or burn fuel.\n\nWhen you rub your hands together, movement energy becomes heat through friction. Light energy in a solar panel becomes electrical energy. Each time the form changes, but the energy stays.',
      ],
      { pic: 'battery' },
    ),
  ],
  asks: [
    q(1, ['Waar kom die energie in kos oorspronklik vandaan?', 'Where does the energy in food originally come from?'], ['Die Son', 'The Sun'], [['Die Maan', 'The Moon'], ['Die wind', 'The wind'], ['Die grond alleen', 'The soil alone']], ['Plante vang sonlig; diere eet plante.', 'Plants capture sunlight; animals eat plants.']),
    q(1, ['’n Elektriese stoofplaat verander elektriese energie in …', 'An electric stove plate changes electrical energy into …'], ['hitte', 'heat'], [['klank', 'sound'], ['beweging', 'movement'], ['kos', 'food']], ['Die plaat word warm.', 'The plate gets hot.']),
    q(1, ['In watter een is chemiese energie gestoor?', 'In which one is chemical energy stored?'], ['Kos', 'Food'], [['’n Lig wat skyn', 'A light shining'], ['’n Gesproke woord', 'A spoken word'], ['’n Rollende bal', 'A rolling ball']], ['Kos, brandstof en batterye stoor chemiese energie.', 'Food, fuel and batteries store chemical energy.']),
    q(1, ['Wat is die inset van ’n radio wat in die muur ingeprop is?', 'What is the input of a radio plugged into the wall?'], ['Elektriese energie', 'Electrical energy'], [['Ligenergie', 'Light energy'], ['Bewegingsenergie', 'Movement energy'], ['Klankenergie', 'Sound energy']], ['Dit werk op elektrisiteit.', 'It runs on electricity.']),
    q(2, ['’n Waterkoker verander elektriese energie in …', 'A kettle changes electrical energy into …'], ['hitte', 'heat'], [['lig', 'light'], ['klank', 'sound'], ['beweging', 'movement']], ['Die waterkoker verhit water.', 'The kettle heats water.']),
    q(2, ['Wat is die nuttige uitset van ’n radio?', 'What is the useful output of a radio?'], ['Klank', 'Sound'], [['Hitte', 'Heat'], ['Lig', 'Light'], ['Beweging', 'Movement']], ['Jy gebruik ’n radio om te luister.', 'You use a radio to listen.']),
    q(2, ['Watter energie-ketting is korrek?', 'Which energy chain is correct?'], ['Son → mielieplant → mens', 'Sun → maize plant → person'], [['Mens → mielieplant → Son', 'Person → maize plant → Sun'], ['Mielieplant → Son → mens', 'Maize plant → Sun → person'], ['Son → mens → mielieplant', 'Sun → person → maize plant']], ['Die energie loop van die Son na plante en dan na die mens.', 'The energy flows from the Sun to plants and then to the person.']),
    q(2, ['Wat is die nuttige uitset van ’n waaier?', 'What is the useful output of a fan?'], ['Beweging van lug', 'Movement of air'], [['Lig', 'Light'], ['Kos', 'Food'], ['Verf', 'Paint']], ['Die waaier laat lug beweeg.', 'The fan makes the air move.']),
    q(2, ['Waar kry ’n fietsryer energie om te trap?', 'Where does a cyclist get the energy to pedal?'], ['Uit die kos wat hy geëet het', 'From the food he has eaten'], [['Uit die fiets se bande', 'From the bike’s tyres'], ['Uit die pad', 'From the road'], ['Uit sy klere', 'From his clothes']], ['Kos is chemiese energie.', 'Food is chemical energy.']),
    q(2, ['Watter een het gestoorde chemiese energie?', 'Which one has stored chemical energy?'], ['’n Stuk steenkool', 'A lump of coal'], [['’n Straal sonlig', 'A ray of sunlight'], ['Die klank van ’n drom', 'The sound of a drum'], ['Die hitte van ’n stoofplaat', 'The heat from a stove plate']], ['Steenkool is ’n brandstof.', 'Coal is a fuel.']),
    q(3, ['Watter toestel verander elektriese energie in lig én hitte?', 'Which device changes electrical energy into both light and heat?'], ['’n Gloeilamp', 'A light bulb'], [['’n Radio', 'A radio'], ['’n Waaier', 'A fan'], ['’n Waterkoker', 'A kettle']], ['’n Gloeilamp lig op, maar word ook warm.', 'A light bulb lights up, but also gets warm.']),
    q(3, ['’n Flits se gloeilampie word warm. Is die hitte nuttige uitset?', 'A torch’s bulb gets warm. Is the heat useful output?'], ['Nee, dit is vermorste energie; die doel is lig', 'No, it is wasted energy; the purpose is light'], [['Ja, dit is die enigste uitset', 'Yes, it is the only output'], ['Ja, want hitte is altyd nuttig', 'Yes, because heat is always useful'], ['Nee, want dit is eintlik klank', 'No, because it is really sound']], ['Die flits moet lig gee, nie hitte nie.', 'The torch is meant to give light, not heat.']),
    q(3, ['Watter ketting wys die energieveranderinge in ’n flits?', 'Which chain shows the energy changes in a torch?'], ['Chemiese (battery) → elektriese → lig', 'Chemical (battery) → electrical → light'], [['Lig → elektriese → chemiese', 'Light → electrical → chemical'], ['Klank → hitte → lig', 'Sound → heat → light'], ['Beweging → klank → chemiese', 'Movement → sound → chemical']], ['Die battery gee stroom, en die lampie maak lig.', 'The battery gives current and the bulb makes light.']),
    q(3, ['Wat beteken energie-oordrag?', 'What does energy transfer mean?'], ['Energie beweeg van een plek of vorm na ’n ander', 'Energy moves from one place or form to another'], [['Energie verdwyn', 'Energy disappears'], ['Energie word nuut gemaak', 'Energy is newly made'], ['Energie hou op bestaan as dit warm word', 'Energy stops existing when it gets warm']], ['Die energie bly, maar verander.', 'The energy stays, but changes.']),
    q(3, ['’n Motor verbrand petrol. Watter uitset is nuttig?', 'A car burns petrol. Which output is useful?'], ['Beweging', 'Movement'], [['Hitte van die enjin', 'Heat from the engine'], ['Klank van die enjin', 'Sound from the engine'], ['Roetwolk', 'A cloud of smoke']], ['Ons wil by ons bestemming kom.', 'We want to get to our destination.']),
    q(3, ['Jy vryf jou hande teen mekaar en hulle word warm. Watter energieverandering is dit?', 'You rub your hands together and they get warm. Which energy change is this?'], ['Beweging → hitte', 'Movement → heat'], [['Hitte → beweging', 'Heat → movement'], ['Lig → klank', 'Light → sound'], ['Klank → lig', 'Sound → light']], ['Wrywing verander bewegingsenergie in hitte.', 'Friction changes movement energy into heat.']),
    q(4, ['Waarom kan ons sê steenkool se energie kom van die Son af?', 'Why can we say the energy in coal comes from the Sun?'], ['Dit is gevorm uit plante wat lank gelede sonlig opgevang het', 'It formed from plants that captured sunlight long ago'], [['Steenkool is soos ’n klein sonnetjie', 'Coal is like a little sun'], ['Die Son maak steenkool met hitte', 'The Sun makes coal with heat'], ['Steenkool het niks met die Son te doen nie', 'Coal has nothing to do with the Sun']], ['Plante het die Son se energie gestoor.', 'Plants stored the Sun’s energy.']),
    q(4, ['Hoekom word ’n fietsryer warm?', 'Why does a cyclist get warm?'], ['Sommige van die voedselenergie word hitte', 'Some of the food energy becomes heat'], [['Die fiets gee hitte aan die ryer', 'The bicycle gives heat to the rider'], ['Beweging skep nuwe energie', 'Movement creates new energy'], ['Die pad word warm en verhit die ryer', 'The road gets hot and heats the rider']], ['Nie alle energie word beweging nie; ’n deel word hitte.', 'Not all the energy becomes movement; some becomes heat.']),
    q(4, ['’n Gloeilamp kry 100 J en gee 5 J lig. Waarheen gaan die ander 95 J?', 'A bulb receives 100 J and gives 5 J of light. Where does the other 95 J go?'], ['Dit word as hitte weggegee', 'It is given off as heat'], [['Dit verdwyn', 'It disappears'], ['Dit word in die lamp gestoor vir later', 'It is stored in the bulb for later'], ['Dit verander in elektrisiteit terug', 'It changes back into electricity']], ['Energie gaan nie verlore nie.', 'Energy is not lost.']),
    q(4, ['’n Haardroër kry 1000 J. Uitset: 700 J hitte, 250 J beweging, die res klank. Hoeveel J is klank?', 'A hairdryer receives 1000 J. Output: 700 J heat, 250 J movement, the rest sound. How many J is sound?'], ['50 J', '50 J'], [['100 J', '100 J'], ['250 J', '250 J'], ['950 J', '950 J']], ['1000 − 700 − 250 = 50 J.', '1000 − 700 − 250 = 50 J.']),
    q(4, ['’n Waterkoker kry 2000 J en 1800 J verhit die water. Wat gebeur met die ander 200 J?', 'A kettle receives 2000 J and 1800 J heats the water. What happens to the other 200 J?'], ['Dit gaan na die omgewing, hoofsaaklik as hitte', 'It goes to the surroundings, mainly as heat'], [['Dit raak vernietig', 'It is destroyed'], ['Dit word verander in water', 'It is turned into water'], ['Dit gaan terug in die muurprop', 'It goes back into the wall plug']], ['Die kokerwande word warm en verwarm die lug.', 'The kettle’s walls get warm and warm the air.']),
    q(5, ['Waarom kan die Krugerwildtuin baie meer sebras as leeus onderhou?', 'Why can the Kruger National Park support many more zebras than lions?'], ['By elke skakel gaan energie as hitte verlore, so daar is minder energie vir diere hoër in die ketting', 'At each link energy is lost as heat, so there is less energy for animals higher up the chain'], [['Leeus eet baie minder as sebras', 'Lions eat much less than zebras'], ['Sebras kry energie uit die Maan', 'Zebras get energy from the Moon'], ['Leeus se energie word altyd verhoog', 'Lions’ energy is always increased']], ['Energie wat as hitte verlore is, kan nie weer eet word nie.', 'Energy lost as heat cannot be eaten again.']),
    q(5, ['Lamp A gebruik 100 J om 10 J lig te gee. Lamp B gebruik 25 J vir dieselfde 10 J lig. Watter een is goedkoper om te gebruik?', 'Lamp A uses 100 J to give 10 J of light. Lamp B uses 25 J for the same 10 J of light. Which one is cheaper to run?'], ['Lamp B, want dit mors minder energie', 'Lamp B, because it wastes less energy'], [['Lamp A, want dit gebruik meer energie', 'Lamp A, because it uses more energy'], ['Albei ewe veel, want die lig is dieselfde', 'Both the same, because the light is the same'], ['Dit hang van die kleur af', 'It depends on the colour']], ['B mors 15 J; A mors 90 J.', 'B wastes 15 J; A wastes 90 J.']),
    q(5, ['’n Sonpaneel op ’n dak verskaf krag aan ’n waterkoker. Watter ketting wys wat gebeur?', 'A solar panel on a roof powers a kettle. Which chain shows what happens?'], ['Lig → elektriese energie → hitte in die water', 'Light → electrical energy → heat in the water'], [['Hitte → lig → elektriese energie', 'Heat → light → electrical energy'], ['Elektriese energie → lig → klank', 'Electrical energy → light → sound'], ['Klank → elektriese energie → water', 'Sound → electrical energy → water']], ['Die paneel verander lig in elektrisiteit, en die koker verander dit in hitte.', 'The panel changes light into electricity, and the kettle changes it into heat.']),
  ],
};

// ---------- Unit 20: fuels and fire safety ----------
const fireSvg =
  `<polygon points="200,28 345,255 55,255" fill="#fff3e0" stroke="none"/>` +
  `<line x1="200" y1="28" x2="55" y2="255" stroke="#8d6e3c" stroke-width="12" stroke-linecap="round"/>` +
  `<line x1="200" y1="28" x2="345" y2="255" stroke="#e53935" stroke-width="12" stroke-linecap="round"/>` +
  `<line x1="55" y1="255" x2="345" y2="255" stroke="#42a5f5" stroke-width="12" stroke-linecap="round"/>` +
  `<path d="M200 220 C165 195 175 160 195 135 C196 155 210 160 215 150 C240 175 235 205 200 220 Z" fill="#ff9800" ${S}/><path d="M200 218 C185 205 190 190 200 178 C212 192 214 207 200 218 Z" fill="#ffe082" stroke="none"/>`;
const jarSvg =
  `<rect x="0" y="252" width="400" height="48" fill="#d7c4a3" ${S}/>` +
  [[70, 30, 110, 130], [200, 150, 250, 90], [335, 290, 390, 30]].map(([c, x1, x2, top]) => `<rect x="${x1}" y="${top}" width="${x2 - x1}" height="${252 - top}" fill="#e3f2fd" fill-opacity="0.7" ${S}/><rect x="${c - 5}" y="${222}" width="10" height="30" fill="#fff8e1" ${S}/><path d="M${c} 208 C${c - 7} 216 ${c - 5} 222 ${c} 222 C${c + 5} 222 ${c + 7} 216 ${c} 208 Z" fill="#ff9800" ${S}/>`).join('');

const U20: Unit = {
  id: 'sci-fuels-fire',
  title: B('Brandstowwe en vuurveiligheid', 'Fuels and fire safety'),
  blurb: B('Wat het ’n vuur nodig, en hoe keer jy dit?', 'What does a fire need, and how do you stop one?'),
  pic: 'fire',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Brandstowwe', 'Fuels'],
      [
        '’n Brandstof is ’n stof wat gestoorde energie het wat ons deur te brand kan laat los. Voorbeelde: hout, steenkool, petrol, paraffien, gas en kaarsvet. Kos is ook ’n soort brandstof vir jou liggaam.\n\nWanneer ’n brandstof brand, word die gestoorde chemiese energie hitte en lig. Verskillende brandstowwe gee verskillende hoeveelhede hitte: ’n kilogram petrol gee baie meer as ’n kilogram droë hout.\n\nSteenkool en petrol is fossielbrandstowwe en sal een dag opraak.',
        'A fuel is a substance with stored energy that we can release by burning. Examples: wood, coal, petrol, paraffin, gas and candle wax. Food is also a kind of fuel for your body.\n\nWhen a fuel burns, the stored chemical energy becomes heat and light. Different fuels give different amounts of heat: a kilogram of petrol gives much more than a kilogram of dry wood.\n\nCoal and petrol are fossil fuels and will one day run out.',
      ],
      { pic: 'fire' },
    ),
    pg(
      ['Die vuurdriehoek', 'The fire triangle'],
      [
        'Vir ’n vuur is drie dinge nodig: brandstof, hitte en suurstof (uit die lug). Dit word die vuurdriehoek genoem.\n\nHaal een weg en die vuur gaan dood. Water neem hitte weg. ’n Brandblanket of deksel hou lug weg (suurstof). ’n Brandstrook, waar plante weggeneem is, laat die vuur sonder brandstof. Skakel jy die gaskraan toe, is die brandstof weg.',
        'A fire needs three things: fuel, heat and oxygen (from the air). This is called the fire triangle.\n\nTake one away and the fire goes out. Water takes away heat. A fire blanket or a lid keeps air (oxygen) away. A firebreak, where plants have been cleared, leaves the fire without fuel. If you turn off the gas tap, the fuel is gone.',
      ],
      {
        diagram: {
          svg: fireSvg,
          parts: [
            part('fuel', 125, 140, ['Brandstof', 'Fuel'], ['Hout, gas, paraffien … sonder brandstof brand niks.', 'Wood, gas, paraffin … without fuel nothing burns.']),
            part('heat', 275, 140, ['Hitte', 'Heat'], ['’n Vonk of vlam om die brandstof warm genoeg te maak. Water neem hitte weg.', 'A spark or flame to heat the fuel enough. Water takes heat away.']),
            part('oxygen', 200, 255, ['Suurstof', 'Oxygen'], ['Omtrent ’n vyfde van lug is suurstof. Sonder suurstof gaan ’n vuur dood.', 'About a fifth of air is oxygen. Without oxygen a fire goes out.']),
            part('flame', 200, 185, ['Vlam', 'Flame'], ['Die vuur kan net bestaan as al drie sye daar is.', 'The fire can only exist if all three sides are present.']),
          ],
        },
      },
    ),
    pg(
      ['Die kers-onder-’n-pot-toets', 'The candle-under-a-jar test'],
      [
        'Sit drie kerse neer en dek hulle met ’n klein, ’n medium en ’n groot glaspot. Hulle brand almal tot die suurstof in die pot opraak, en dan gaan hulle uit.\n\nIn een toets het die kerse 10 s, 20 s en 40 s gebrand. Hoe groter die pot, hoe meer lug en dus hoe meer suurstof, en hoe langer brand die kers.\n\nDie toets is regverdig as die kerse dieselfde grootte is en elkeen op dieselfde manier aangesteek word.',
        'Place three candles and cover them with a small, a medium and a large glass jar. They all burn until the oxygen in the jar is used up, and then they go out.\n\nIn one test the candles burned for 10 s, 20 s and 40 s. The bigger the jar, the more air and so the more oxygen, and the longer the candle burns.\n\nThe test is fair if the candles are the same size and each is lit in the same way.',
      ],
      {
        diagram: {
          svg: jarSvg,
          parts: [
            part('small', 70, 150, ['Klein pot', 'Small jar'], ['Min lug, min suurstof: die kers brand omtrent 10 s.', 'Little air, little oxygen: the candle burns about 10 s.']),
            part('medium', 200, 120, ['Medium pot', 'Medium jar'], ['Meer lug: omtrent 20 s.', 'More air: about 20 s.']),
            part('large', 340, 100, ['Groot pot', 'Large jar'], ['Die meeste lug: omtrent 40 s.', 'The most air: about 40 s.']),
            part('candle', 200, 238, ['Kers', 'Candle'], ['Die kersvet is die brandstof; die lont dra dit na die vlam.', 'The wax is the fuel; the wick carries it to the flame.']),
          ],
        },
      },
    ),
    pg(
      ['Brande in ons gemeenskappe', 'Fires in our communities'],
      [
        'Baie brande in huise begin met ’n onbewaakte kers, ’n paraffienstoof wat omgestamp is of ’n verkeerd gekoppelde elektriese toestel. Te veel toestelle in een multi-prop kan drade oorverhit.\n\nVoorkom brande: laat nooit ’n brandende kers of stoof sonder toesig nie. Vul ’n paraffienstoof nie as dit nog brand of warm is nie. Bêre brandstowwe in geëtiketteerde houers waar kinders nie kan kom nie. Hou brandbare goed weg van vure. Moet nooit ’n onwettige elektriese koppeling gebruik nie.',
        'Many house fires begin with an unattended candle, a knocked-over paraffin stove or a faulty electrical appliance. Too many appliances in one multi-plug can overheat the wires.\n\nPrevent fires: never leave a burning candle or stove unattended. Do not refill a paraffin stove while it is still burning or hot. Store fuels in labelled containers where children cannot reach them. Keep flammable things away from fires. Never use an illegal electrical connection.',
      ],
      { pic: 'house' },
    ),
    pg(
      ['As daar ’n brand is', 'If there is a fire'],
      [
        'Bly kalm en kom uit. Maak die deur toe as jy kan, hardloop nie terug in nie, en gaan staan op ’n veilige plek buite. Rook is warm en styg, so kruip laag onder die rook waar die lug skoner is.\n\nBel dan die brandweer: 112 vanaf ’n selfoon, of die plaaslike brandweer se nommer, wat in jou huis op ’n lys moet wees.\n\nAs jou klere aan die brand slaan: staan stil, val op die grond en rol. Gooi nooit water op ’n brandende olie- of elektriese vuur nie.',
        'Stay calm and get out. Close the door if you can, do not run back in, and stand at a safe place outside. Smoke is hot and rises, so crawl low under the smoke where the air is cleaner.\n\nThen call the fire brigade: 112 from a cellphone, or the local fire brigade’s number, which should be on a list in your home.\n\nIf your clothes catch fire: stop, drop to the ground and roll. Never throw water on burning oil or an electrical fire.',
      ],
      { pic: 'fire-engine', fun: ['Veldbrande in die fynbos is deel van die natuur: sommige fynbosplante het die hitte nodig om saad te laat uitkom.', 'Veld fires in the fynbos are part of nature: some fynbos plants need the heat to make their seeds sprout.'] },
    ),
  ],
  asks: [
    q(1, ['Wat het ’n vuur nodig?', 'What does a fire need?'], ['Brandstof, hitte en suurstof', 'Fuel, heat and oxygen'], [['Water, wind en klip', 'Water, wind and stone'], ['Net hitte en brandstof', 'Only heat and fuel'], ['Skadu, hitte en rook', 'Shade, heat and smoke']], ['Dit is die vuurdriehoek.', 'This is the fire triangle.']),
    q(1, ['Watter een is ’n brandstof?', 'Which one is a fuel?'], ['Paraffien', 'Paraffin'], [['Water', 'Water'], ['Sand', 'Sand'], ['Glas', 'Glass']], ['Paraffien stoor energie en brand.', 'Paraffin stores energy and burns.']),
    q(1, ['Wat laat ’n brandende brandstof los?', 'What does a burning fuel release?'], ['Hitte en lig', 'Heat and light'], [['Net klank', 'Only sound'], ['Kou', 'Cold'], ['Water', 'Water']], ['Die gestoorde energie word hitte en lig.', 'The stored energy becomes heat and light.']),
    q(1, ['Wat het ’n vuur behalwe brandstof en hitte nog nodig?', 'What does a fire need besides fuel and heat?'], ['Suurstof (lug)', 'Oxygen (air)'], [['Stikstof alleen', 'Nitrogen alone'], ['Reën', 'Rain'], ['Sonlig', 'Sunlight']], ['Sonder suurstof brand niks.', 'Without oxygen nothing burns.']),
    q(2, ['Hoekom brand ’n kers langer onder ’n groot pot as onder ’n klein pot?', 'Why does a candle burn longer under a large jar than under a small jar?'], ['Daar is meer suurstof in die groot pot', 'There is more oxygen in the large jar'], [['Die groot pot is warmer', 'The large jar is warmer'], ['Die kers is groter', 'The candle is bigger'], ['Glas gee brandstof aan die kers', 'Glass gives fuel to the candle']], ['Meer lug beteken meer suurstof.', 'More air means more oxygen.']),
    q(2, ['Wat veroorsaak dikwels brande in huise?', 'What often causes fires in homes?'], ['’n Onbewaakte kers of paraffienstoof', 'An unattended candle or paraffin stove'], [['’n Boek op ’n rak', 'A book on a shelf'], ['’n Glas water', 'A glass of water'], ['’n Gesluite deur', 'A closed door']], ['Vlamme kan dinge aan die brand steek.', 'Flames can set things alight.']),
    q(2, ['Hoekom kruip jy laag in ’n kamer vol rook?', 'Why do you crawl low in a room full of smoke?'], ['Rook is warm en styg; die lug onder is skoner', 'Smoke is hot and rises; the air below is cleaner'], [['Rook sak na die vloer', 'Smoke sinks to the floor'], ['Dis makliker om te kruip as om te loop', 'It is easier to crawl than to walk'], ['Die vloer is koeler as buite', 'The floor is cooler than outside']], ['Hitte laat rook opstyg.', 'Heat makes smoke rise.']),
    q(2, ['Wat doen jy eerste as daar ’n brand in jou huis is?', 'What do you do first if there is a fire in your home?'], ['Kom uit en gaan staan op ’n veilige plek', 'Get out and stand at a safe place'], [['Gaan weggekruip onder jou bed', 'Hide under your bed'], ['Gaan haal jou speelgoed', 'Go and fetch your toys'], ['Maak al die vensters oop en wag', 'Open all the windows and wait']], ['Veiligheid gaan voor besittings.', 'Safety comes before possessions.']),
    q(2, ['Watter een het gestoorde chemiese energie?', 'Which one has stored chemical energy?'], ['Petrol', 'Petrol'], [['’n Koue klip', 'A cold stone'], ['Water in ’n glas', 'Water in a glass'], ['’n Spieël', 'A mirror']], ['Petrol is ’n brandstof.', 'Petrol is a fuel.']),
    q(2, ['Watter kant van die vuurdriehoek neem water weg?', 'Which side of the fire triangle does water take away?'], ['Hitte', 'Heat'], [['Brandstof', 'Fuel'], ['Suurstof', 'Oxygen'], ['Geen een nie', 'None of them']], ['Water koel die brandstof af.', 'Water cools the fuel.']),
    q(3, ['Brandweermanne maak ’n strook veld skoon voor ’n veldbrand. Watter deel van die driehoek verwyder hulle?', 'Firefighters clear a strip of veld in front of a veld fire. Which part of the triangle are they removing?'], ['Brandstof', 'Fuel'], [['Hitte', 'Heat'], ['Suurstof', 'Oxygen'], ['Die lug', 'The wind']], ['Geen plante, geen brandstof.', 'No plants, no fuel.']),
    q(3, ['Jy sit ’n deksel op ’n brandende pan. Wat verwyder jy?', 'You put a lid on a burning pan. What do you remove?'], ['Suurstof', 'Oxygen'], [['Brandstof', 'Fuel'], ['Hitte', 'Heat'], ['Niks nie', 'Nothing']], ['Die deksel hou lug uit.', 'The lid keeps air out.']),
    q(3, ['Dieselfde hoeveelheid van elke brandstof verhit 1 liter water: hout met 10 °C, steenkool met 20 °C, paraffien met 30 °C. Watter een het die meeste hitte gelaat?', 'The same amount of each fuel heats 1 litre of water: wood by 10 °C, coal by 20 °C, paraffin by 30 °C. Which gave the most heat?'], ['Paraffien', 'Paraffin'], [['Hout', 'Wood'], ['Steenkool', 'Coal'], ['Almal ewe veel', 'All the same']], ['Die meeste temperatuurstyging beteken die meeste hitte.', 'The biggest temperature rise means the most heat.']),
    q(3, ['Wat is die veiligste ding om met ’n paraffienstoof te doen?', 'What is the safest thing to do with a paraffin stove?'], ['Dit nooit vul solank dit brand of warm is nie', 'Never refill it while it is burning or hot'], [['Dit naby die gordyne sit om warm te hou', 'Put it near the curtains to keep warm'], ['Dit vol laat brand terwyl jy slaap', 'Leave it burning while you sleep'], ['Dit met water vul', 'Fill it with water']], ['Paraffien kan aan die brand slaan.', 'Paraffin can catch fire.']),
    q(3, ['Hoekom is dit gevaarlik om baie toestelle in een multi-prop te steek?', 'Why is it dangerous to plug many appliances into one multi-plug?'], ['Te veel stroom kan die drade oorverhit en ’n brand begin', 'Too much current can overheat the wires and start a fire'], [['Die toestelle raak koud', 'The appliances get cold'], ['Dit gebruik minder krag', 'It uses less power'], ['Dit maak die toestelle ligter', 'It makes the appliances lighter']], ['Oorverhitte drade is ’n brandgevaar.', 'Overheated wires are a fire hazard.']),
    q(3, ['Jy het uit ’n brandende huis gekom en onthou die kat is nog binne. Wat doen jy?', 'You have got out of a burning house and remember the cat is still inside. What do you do?'], ['Sê dit vir die brandweer; gaan nie terug in nie', 'Tell the firefighters; do not go back in'], [['Hardloop terug in om hom te haal', 'Run back in to fetch it'], ['Wag tot die rook weg is en gaan dan in', 'Wait until the smoke clears and go in'], ['Sê niemand nie', 'Tell nobody']], ['Terugkeer in ’n brand is baie gevaarlik.', 'Going back into a fire is very dangerous.']),
    q(4, ['Kerse onder ’n klein, medium en groot pot brand 10 s, 20 s en 40 s. Wat is die verband?', 'Candles under a small, medium and large jar burn for 10 s, 20 s and 40 s. What is the relationship?'], ['Meer lug beteken ’n langer brandtyd', 'More air means a longer burning time'], [['Groter potte maak kerse vinniger dood', 'Bigger jars put candles out sooner'], ['Die grootte van die pot maak nie ’n verskil nie', 'The size of the jar makes no difference'], ['Die kers brand altyd 40 s', 'The candle always burns for 40 s']], ['Met meer suurstof brand dit langer.', 'With more oxygen it burns longer.']),
    q(4, ['Pas by: ’n brandblanket, water, die gaskraan toedraai. Watter drie dinge verwyder hulle (in dieselfde volgorde)?', 'Match: a fire blanket, water, turning off the gas tap. Which three things do they remove (in the same order)?'], ['Suurstof, hitte, brandstof', 'Oxygen, heat, fuel'], [['Hitte, suurstof, brandstof', 'Heat, oxygen, fuel'], ['Brandstof, hitte, suurstof', 'Fuel, heat, oxygen'], ['Suurstof, brandstof, hitte', 'Oxygen, fuel, heat']], ['Blanket: lug; water: hitte; kraan: gas (brandstof).', 'Blanket: air; water: heat; tap: gas (fuel).']),
    q(4, ['Olie in ’n pan brand. Hoekom moet jy nie water daarop gooi nie?', 'Oil in a pan is burning. Why should you not pour water on it?'], ['Die brandende olie spat en versprei die vuur; gebruik ’n deksel', 'The burning oil splashes and spreads the fire; use a lid'], [['Water maak olie ’n beter brandstof', 'Water makes oil a better fuel'], ['Water verander in olie', 'Water turns into oil'], ['Water het geen uitwerking nie', 'Water has no effect']], ['Die pan se deksel neem suurstof weg sonder om die olie te laat spat.', 'The pan’s lid takes away oxygen without making the oil splash.']),
    q(4, ['Hoekom brand droë gras vinniger as ’n dik stomp?', 'Why does dry grass burn faster than a thick log?'], ['Dun, droë dele warm gou op en het meer oppervlak in aanraking met lug', 'Thin, dry parts heat up quickly and have more surface in contact with air'], [['Gras het meer brandstof as ’n stomp', 'Grass has more fuel than a log'], ['Gras het geen suurstof nodig nie', 'Grass needs no oxygen'], ['Stompe brand nooit nie', 'Logs never burn']], ['Hitte en suurstof bereik dun gras makliker.', 'Heat and oxygen reach thin grass more easily.']),
    q(4, ['’n Koolstofdioksied-blusser bedek vlamme met swaar gas wat lug wegdruk. Watter kant van die driehoek verwyder dit?', 'A carbon dioxide extinguisher covers flames with a heavy gas that pushes air away. Which side of the triangle does it remove?'], ['Suurstof', 'Oxygen'], [['Brandstof', 'Fuel'], ['Hitte', 'Heat'], ['Al drie', 'All three']], ['Die gas verdring die lug rondom die vlamme.', 'The gas pushes away the air around the flames.']),
    q(5, ['Kerse brand 8 s onder ’n 250 ml-pot, 16 s onder 500 ml en 32 s onder 1000 ml. Wat sal jy vir ’n 750 ml-pot voorspel?', 'Candles burn for 8 s under a 250 ml jar, 16 s under 500 ml and 32 s under 1000 ml. What would you predict for a 750 ml jar?'], ['Omtrent 24 s', 'About 24 s'], [['Omtrent 12 s', 'About 12 s'], ['Omtrent 48 s', 'About 48 s'], ['Omtrent 16 s', 'About 16 s']], ['Elke 250 ml gee omtrent 8 s: 3 × 8 = 24 s.', 'Each 250 ml gives about 8 s: 3 × 8 = 24 s.']),
    q(5, ['’n Kers gaan dood in ’n toe pot, al is daar nog lug binne. Hoekom?', 'A candle goes out in a closed jar, even though there is still air inside. Why?'], ['Net omtrent ’n vyfde van lug is suurstof, en dit is opgebruik', 'Only about a fifth of air is oxygen, and it has been used up'], [['Die lug word verander in brandstof', 'The air turns into fuel'], ['Daar is nog suurstof, maar dit is te koud', 'There is still oxygen, but it is too cold'], ['Die pot het alle lug verloor', 'The jar has lost all its air']], ['Die res van die lug (veral stikstof) laat nie ’n vuur brand nie.', 'The rest of the air (mainly nitrogen) does not make a fire burn.']),
    q(5, ['Hoekom gebruik mens klein droë stokkies voordat jy groot houtblokke op ’n kampvuur sit?', 'Why do you use small dry sticks before putting big logs on a campfire?'], ['’n Vuurhoutjie se hitte kan klein stokkies gou aan die brand sit; hulle hitte steek dan die blokke aan', 'A match’s heat can quickly light small sticks; their heat then lights the logs'], [['Klein stokkies is ligter as blokke', 'Small sticks are lighter than logs'], ['Blokke brand sonder hitte', 'Logs burn without heat'], ['Klein stokkies hou suurstof weg', 'Small sticks keep oxygen away']], ['Die hitte word stap vir stap groter.', 'The heat builds up step by step.']),
  ],
};

// ---------- Unit 21: elastic energy ----------
const elasticSvg = [
  [30, 60],
  [60, 130],
  [90, 200],
].map(([len, dist], i) => {
  const y = 20 + i * 92;
  return (
    `<rect x="8" y="${y}" width="14" height="52" fill="#8d6e63" ${S}/>` +
    `<line x1="22" y1="${y + 26}" x2="${22 + len}" y2="${y + 26}" stroke="#ff7043" stroke-width="8" stroke-linecap="round"/>` +
    `<rect x="${22 + len}" y="${y + 14}" width="44" height="22" rx="5" fill="#64b5f6" ${S}/><circle cx="${22 + len + 11}" cy="${y + 40}" r="7" fill="#555" ${S}/><circle cx="${22 + len + 33}" cy="${y + 40}" r="7" fill="#555" ${S}/>` +
    `<rect x="22" y="${y + 58}" width="${dist + 80}" height="12" rx="3" fill="#a5d6a7" ${S}/>`
  );
}).join('');

const U21: Unit = {
  id: 'sci-elastic',
  title: B('Elastiese energie', 'Elastic energy: bands and springs'),
  blurb: B('Hoe laat ’n rekker ’n speelgoedmotor ver ry?', 'How does a rubber band send a toy car far?'),
  pic: 'link',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Rek, draai en druk', 'Stretch, twist and squash'],
      [
        'As jy ’n rekker rek, ’n veer saamdruk of ’n rekker draai, stoor jy energie in dit. Dit word elastiese energie genoem. ’n Elastiese voorwerp spring terug na sy oorspronklike vorm as jy dit los.\n\nVoorbeelde: ’n rekker, ’n spiraalveer, ’n trampolienmat en die veer in ’n balpuntpen wat jy klik.\n\nKlei is nie elasties nie: as jy dit plat druk, bly dit plat.',
        'When you stretch a rubber band, squash a spring or twist a rubber band, you store energy in it. This is called elastic energy. An elastic object springs back to its original shape when you let go.\n\nExamples: a rubber band, a coiled spring, a trampoline mat and the spring in a ballpoint pen that you click.\n\nClay is not elastic: if you squash it, it stays squashed.',
      ],
      { pic: 'link' },
    ),
    pg(
      ['Gestoor en vrygestel', 'Stored and released'],
      [
        'Elastiese energie is gestoorde energie. Wanneer jy los, word dit bewegingsenergie: die rekker trek saam en stoot ’n speelgoedmotor vorentoe.\n\nHoe meer jy rek, draai of druk, hoe meer energie stoor jy, en hoe verder of vinniger kan dit beweeg. ’n Dikker, stywer rekker stoor meer energie as ’n dun een wanneer albei ewe ver gerek word.\n\nDit is dieselfde idee wat ’n pyl en boog of ’n katapult laat werk. ’n Katapult mag net by ’n onderwyser gebruik word: dit kan stukke teen groot spoed skiet.',
        'Elastic energy is stored energy. When you let go, it becomes movement energy: the band pulls back and pushes a toy car forwards.\n\nThe more you stretch, twist or squash, the more energy you store, and the further or faster it can make something move. A thicker, stiffer band stores more energy than a thin one when both are stretched the same distance.\n\nThis is the same idea that makes a bow and arrow or a catapult work. A catapult may only be used by a teacher: it can shoot objects at high speed.',
      ],
      {
        diagram: {
          svg: elasticSvg,
          parts: [
            part('b1', 52, 46, ['Min rek', 'Little stretch'], ['Rekker 30 mm gerek: die motor ry ongeveer 60 cm.', 'Band stretched 30 mm: the car goes about 60 cm.']),
            part('b2', 82, 138, ['Meer rek', 'More stretch'], ['Rekker 60 mm: die motor ry omtrent 130 cm.', 'Band stretched 60 mm: the car goes about 130 cm.']),
            part('b3', 112, 230, ['Baie rek', 'A lot of stretch'], ['Rekker 90 mm: die motor ry omtrent 200 cm.', 'Band stretched 90 mm: the car goes about 200 cm.']),
            part('d3', 270, 270, ['Afstand', 'Distance'], ['Hoe verder die motor ry, hoe langer die groen balk.', 'The further the car goes, the longer the green bar.']),
            part('wall', 15, 46, ['Muur', 'Wall'], ['Die rekker is hier vasgemaak.', 'The band is fixed here.']),
          ],
        },
      },
    ),
    pg(
      ['Elastiese energie in die lewe', 'Elastic energy in everyday life'],
      [
        'Op ’n trampolien word jou bewegingsenergie gestoor in die gerekte mat en dan teruggegee as jy opspring. Die vere in ’n motor se ophanging druk saam as die wiel in ’n slaggat val, en stoot weer uit, sodat die rit sagter is. Die vere in ’n matras gee mee en ondersteun jou.\n\nWindop-speelgoed, ’n speelgoedvliegtuig met ’n gedraaide rekker en ’n boing-boing-kassie gebruik ook die energie in ’n veer of rekker.',
        'On a trampoline your movement energy is stored in the stretched mat and then given back as you spring up. The springs in a car’s suspension squash when a wheel drops into a pothole, and push out again so the ride is smoother. The springs in a mattress give way and support you.\n\nWind-up toys, a toy plane with a twisted rubber band and a jack-in-the-box also use the energy in a spring or band.',
      ],
      { pic: 'racing-car' },
    ),
    pg(
      ['Die limiet en die verlies', 'The limit and the loss'],
      [
        'Elke elastiese voorwerp het ’n limiet. As jy ’n rekker te veel rek, bly dit lank of dit breek. ’n Veer wat te ver uitgetrek word, bly vervorm.\n\nNie al die energie word nuttig gebruik nie. ’n Deel word hitte en klank, en die speelgoedmotor se wrywing met die vloer neem ook energie weg. Op teël ry dit verder as op ’n mat.\n\nDit verduidelik hoekom ’n bal wat spring, elke keer laer bons.',
        'Every elastic object has a limit. If you stretch a band too far, it stays long or it breaks. A spring pulled out too far stays out of shape.\n\nNot all the energy is used usefully. Some becomes heat and sound, and the toy car’s friction with the floor takes energy away too. On tiles it goes further than on a carpet.\n\nThis explains why a bouncing ball bounces lower each time.',
      ],
      { pic: 'soccer-ball', fun: ['Vir ’n ideale veer gee dubbel so veel saamdruk vier keer die energie.', 'For an ideal spring, double the squash gives four times the energy.'] },
    ),
  ],
  asks: [
    q(1, ['Wat stoor jy as jy ’n rekker rek?', 'What do you store when you stretch a rubber band?'], ['Energie', 'Energy'], [['Water', 'Water'], ['Klank', 'Sound'], ['Kleur', 'Colour']], ['Dit is elastiese energie.', 'It is elastic energy.']),
    q(1, ['Wat stoor energie as dit saamgedruk word?', 'Which stores energy when it is squashed?'], ['’n Veer', 'A spring'], [['’n Klip', 'A stone'], ['’n Houtblok', 'A block of wood'], ['’n Glas', 'A glass']], ['Veers is elasties.', 'Springs are elastic.']),
    q(1, ['Wat word die gestoorde energie as ’n gerekte rekker losgelaat word?', 'What does the stored energy become when a stretched band is released?'], ['Bewegingsenergie', 'Movement energy'], [['Kos', 'Food'], ['Lig alleen', 'Light only'], ['Steenkool', 'Coal']], ['Die rekker trek saam en beweeg dinge.', 'The band pulls back and moves things.']),
    q(1, ['Watter speelding gebruik elastiese energie?', 'Which toy uses elastic energy?'], ['’n Boing-boing-kassie (jack-in-the-box)', 'A jack-in-the-box'], [['’n Sonkrag-sakrekenaar', 'A solar-powered calculator'], ['’n Kers', 'A candle'], ['’n Magneet', 'A magnet']], ['’n Veer spring op as die deksel oopgaan.', 'A spring jumps out when the lid opens.']),
    q(2, ['Jy rek ’n rekker verder. Wat gebeur met die gestoorde energie?', 'You stretch a band further. What happens to the stored energy?'], ['Dit word meer', 'It increases'], [['Dit word minder', 'It decreases'], ['Dit bly dieselfde', 'It stays the same'], ['Dit verdwyn', 'It disappears']], ['Meer rek = meer energie.', 'More stretch = more energy.']),
    q(2, ['Hoe werk ’n trampolien?', 'How does a trampoline work?'], ['Die mat rek en gee die energie terug as jy opspring', 'The mat stretches and gives the energy back as you spring up'], [['Dit trek jou aan soos ’n magneet', 'It pulls you like a magnet'], ['Dit gebruik batterye', 'It uses batteries'], ['Dit verander lig in beweging', 'It changes light into movement']], ['Die mat is elasties.', 'The mat is elastic.']),
    q(2, ['Wat doen die veer in ’n balpuntpen?', 'What does the spring in a ballpoint pen do?'], ['Dit druk saam as jy klik en stoot die punt terug', 'It squashes when you click and pushes the tip back'], [['Dit maak die ink warm', 'It makes the ink warm'], ['Dit gee lig', 'It gives light'], ['Dit maak klank', 'It makes sound']], ['Die saamgedrukte veer stoor energie.', 'The squashed spring stores energy.']),
    q(2, ['Waarom draai jy die rekker van ’n rekker-vliegtuigie?', 'Why do you twist the band of a rubber-band plane?'], ['Om energie te stoor wat die propeller laat draai', 'To store energy that turns the propeller'], [['Om dit korter te maak', 'To make it shorter'], ['Om dit te laat warm word', 'To make it warm'], ['Om dit te kleur', 'To colour it']], ['Die gedraaide rekker stoor elastiese energie.', 'The twisted band stores elastic energy.']),
    q(2, ['Watter materiaal spring terug as jy dit rek?', 'Which material springs back when you stretch it?'], ['’n Rekker', 'A rubber band'], [['Klei', 'Clay'], ['Papier', 'Paper'], ['Nat sand', 'Wet sand']], ['Elastiese materiale gaan terug na hul vorm.', 'Elastic materials go back to their shape.']),
    q(2, ['Wat doen die vere in ’n matras?', 'What do the springs in a mattress do?'], ['Hulle druk saam en ondersteun jou', 'They squash and support you'], [['Hulle maak die matras warm', 'They make the mattress warm'], ['Hulle verander in water', 'They turn into water'], ['Hulle maak klank soos ’n radio', 'They make sound like a radio']], ['Die vere gee mee en stoot terug.', 'The springs give and push back.']),
    q(3, ['Jy toets watter rekkertrek ’n motor die verste laat ry. Wat moet dieselfde bly?', 'You test which stretch makes a car go furthest. What must stay the same?'], ['Dieselfde rekker, dieselfde motor en dieselfde vloer', 'The same band, the same car and the same floor'], [['Die hoeveelheid rek', 'The amount of stretch'], ['Die afstand wat die motor ry', 'The distance the car travels'], ['Niks hoef dieselfde te bly nie', 'Nothing needs to stay the same']], ['Net die rek verander.', 'Only the stretch changes.']),
    q(3, ['Watter ketting wys ’n windop-motortjie?', 'Which chain shows a wind-up toy car?'], ['Jou hand se beweging → veer se elastiese energie → motor se beweging', 'Your hand’s movement → the spring’s elastic energy → the car’s movement'], [['Lig → elastiese energie → klank', 'Light → elastic energy → sound'], ['Hitte → veer → lig', 'Heat → spring → light'], ['Klank → motor → hitte', 'Sound → car → heat']], ['Jy stoor energie wanneer jy opwind.', 'You store energy when you wind it up.']),
    q(3, ['Hoekom mag leerders nie sonder ’n onderwyser met ’n katapult speel nie?', 'Why may learners not play with a catapult without a teacher?'], ['Dit kan voorwerpe teen groot spoed skiet en seermaak', 'It can shoot objects at high speed and hurt someone'], [['Dit gebruik elektrisiteit', 'It uses electricity'], ['Dit maak te veel klank', 'It makes too much sound'], ['Dit roes in die reën', 'It rusts in the rain']], ['Gestoorde energie kan skielik vrygestel word.', 'Stored energy can be released suddenly.']),
    q(3, ['’n Speelgoedmotor ry ’n entjie en stop. Hoekom?', 'A toy car goes a short way and stops. Why?'], ['Wrywing en ander verliese verander die energie in hitte', 'Friction and other losses turn the energy into heat'], [['Energie bestaan nie meer nie', 'Energy no longer exists'], ['Die rekker verdwyn', 'The band vanishes'], ['Die vloer suig die energie op as water', 'The floor soaks up the energy like water']], ['Die energie gaan na die omgewing as hitte.', 'The energy goes to the surroundings as heat.']),
    q(3, ['’n Veer word 1 cm of 3 cm saamgedruk. By watter een is meer energie gestoor?', 'A spring is squashed 1 cm or 3 cm. Which one stores more energy?'], ['3 cm', '3 cm'], [['1 cm', '1 cm'], ['Albei ewe veel', 'Both the same'], ['Dit hang van die kleur af', 'It depends on the colour']], ['Meer saamdruk = meer energie.', 'More squash = more energy.']),
    q(3, ['Wat doen veers in ’n motor se ophanging?', 'What do the springs in a car’s suspension do?'], ['Hulle druk saam en stoot uit, sodat die rit sagter is', 'They squash and push out, so the ride is smoother'], [['Hulle gee die motor brandstof', 'They give the car fuel'], ['Hulle maak die motor ligter', 'They make the car lighter'], ['Hulle laat die motor warm word', 'They make the car warm']], ['Dit demp slaggatte.', 'It cushions potholes.']),
    q(4, ['’n Motor ry 30 cm by 2 cm rek, 60 cm by 4 cm en 90 cm by 6 cm. Wat verwag jy by 5 cm?', 'A car goes 30 cm at 2 cm stretch, 60 cm at 4 cm and 90 cm at 6 cm. What do you expect at 5 cm?'], ['Omtrent 75 cm', 'About 75 cm'], [['Omtrent 45 cm', 'About 45 cm'], ['Omtrent 120 cm', 'About 120 cm'], ['Omtrent 5 cm', 'About 5 cm']], ['5 cm lê tussen 4 cm (60) en 6 cm (90).', '5 cm lies between 4 cm (60) and 6 cm (90).']),
    q(4, ['’n Leerder gebruik ’n nuwe rekker vir 2 cm en ’n ou, uitgerekte rekker vir 6 cm. Wat is verkeerd?', 'A learner uses a new band for 2 cm and an old, overstretched band for 6 cm. What is wrong?'], ['Die rekkers verskil ook, nie net die rek nie', 'The bands differ too, not only the stretch'], [['Die rek is te groot', 'The stretch is too big'], ['Hy moes net een toets doen', 'He should have done only one test'], ['Niks, dis ’n regverdige toets', 'Nothing, it is a fair test']], ['Meer as een ding is verander.', 'More than one thing was changed.']),
    q(4, ['Twee rekkers, een dik en een dun, word 6 cm gerek. Watter een stoot die motor waarskynlik verder?', 'Two bands, one thick and one thin, are stretched 6 cm. Which will probably send the car further?'], ['Die dik een', 'The thick one'], [['Die dun een', 'The thin one'], ['Albei ewe ver', 'Both the same distance'], ['Geen een nie', 'Neither']], ['’n Dikker rekker is stywer en stoor meer energie.', 'A thicker band is stiffer and stores more energy.']),
    q(4, ['’n Rekker word te ver gerek en bly lank. Wat het gebeur?', 'A band is stretched too far and stays long. What has happened?'], ['Dit is verby sy elastiese limiet gerek', 'It was stretched past its elastic limit'], [['Dit het meer energie gestoor', 'It has stored more energy'], ['Dit het ’n nuwe kleur gekry', 'It has got a new colour'], ['Dit het in ’n veer verander', 'It has turned into a spring']], ['Daarna spring dit nie meer heeltemal terug nie.', 'After that it no longer springs fully back.']),
    q(4, ['Jy land op ’n trampolien en die mat rek. Wat het met jou bewegingsenergie gebeur?', 'You land on a trampoline and the mat stretches. What has happened to your movement energy?'], ['Dit word as elastiese energie in die mat gestoor', 'It is stored as elastic energy in the mat'], [['Dit verdwyn', 'It disappears'], ['Dit word lig', 'It becomes light'], ['Dit gaan in die grond in', 'It goes into the ground']], ['Die mat gee dit terug as jy opspring.', 'The mat gives it back as you spring up.']),
    q(5, ['’n Bal bons elke keer laer. Wat verduidelik dit?', 'A ball bounces lower each time. What explains it?'], ['By elke bons word ’n deel van die energie hitte en klank', 'At each bounce some of the energy becomes heat and sound'], [['Die bal groei swaarder', 'The ball grows heavier'], ['Elastiese energie kan nie gestoor word nie', 'Elastic energy cannot be stored'], ['Swaartekrag verander elke keer', 'Gravity changes every time']], ['Wat as hitte en klank verlore gaan, is nie meer vir bons beskikbaar nie.', 'What is lost as heat and sound is no longer available for the bounce.']),
    q(5, ['’n Veer stoor 1 eenheid energie as dit 1 cm saamgedruk is, en vier keer soveel as dit 2 cm saamgedruk is. Hoeveel eenhede by 3 cm?', 'A spring stores 1 unit of energy when squashed 1 cm, and four times as much when squashed 2 cm. How many units at 3 cm?'], ['9', '9'], [['3', '3'], ['6', '6'], ['12', '12']], ['Die patroon is 1 × 1, 2 × 2, 3 × 3 = 9.', 'The pattern is 1 × 1, 2 × 2, 3 × 3 = 9.']),
    q(5, ['Dieselfde motor, dieselfde rek: dit ry 60 cm op teël en 20 cm op ’n mat. Wat wys dit?', 'The same car, the same stretch: it goes 60 cm on tiles and 20 cm on a carpet. What does this show?'], ['Die mat se wrywing neem meer van die energie weg', 'The carpet’s friction takes away more of the energy'], [['Die rekker stoor minder energie op ’n mat', 'The band stores less energy on a carpet'], ['Energie bestaan nie op ’n mat nie', 'Energy does not exist on a carpet'], ['Teël gee ekstra energie aan die motor', 'Tiles give extra energy to the car']], ['Die gestoorde energie is dieselfde; die verlies is groter op ’n mat.', 'The stored energy is the same; the loss is greater on a carpet.']),
  ],
};

// ---------- Unit 22: conductors and insulators ----------
const circuitSvg =
  `<g stroke="#333" stroke-width="5" stroke-linecap="round" fill="none"><line x1="60" y1="70" x2="178" y2="70"/><line x1="222" y1="70" x2="340" y2="70"/><line x1="340" y1="70" x2="340" y2="230"/><line x1="340" y1="230" x2="240" y2="230"/><line x1="160" y1="230" x2="60" y2="230"/><line x1="60" y1="230" x2="60" y2="178"/><line x1="60" y1="160" x2="60" y2="70"/></g>` +
  `<circle cx="200" cy="70" r="24" fill="#fff59d" ${S}/><path d="M187 80 Q193 58 200 80 Q207 58 213 80" fill="none" stroke="#f57f17" stroke-width="3"/>` +
  `<line x1="38" y1="178" x2="82" y2="178" stroke="#333" stroke-width="5"/><line x1="46" y1="160" x2="74" y2="160" stroke="#333" stroke-width="10"/>` +
  `<circle cx="160" cy="230" r="7" fill="#fb8c00" ${S}/><circle cx="240" cy="230" r="7" fill="#fb8c00" ${S}/>` +
  `<rect x="172" y="205" width="56" height="50" rx="5" fill="#e0e0e0" stroke="#333" stroke-width="2" stroke-dasharray="6 4"/>`;

const U22: Unit = {
  id: 'sci-conductors',
  title: B('Geleiers en nie-geleiers', 'Electrical conductors and insulators'),
  blurb: B('Wat laat ’n gloeilamp brand, en wat hou jou veilig?', 'What makes a bulb light, and what keeps you safe?'),
  pic: 'light-bulb',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['’n Stroombaan', 'An electric circuit'],
      [
        'Elektrisiteit beweeg deur drade in ’n stroombaan. ’n Eenvoudige stroombaan het ’n battery (die energiebron), drade en ’n gloeilampie. Die stroom loop van die battery deur die draad, deur die lampie en terug na die battery.\n\nDie baan moet ’n volledige lus wees. As daar ’n gaping is, of die draad los is, loop daar geen stroom nie en die lampie gaan nie aan nie.',
        'Electricity moves through wires in a circuit. A simple circuit has a battery (the energy source), wires and a small bulb. The current flows from the battery through the wire, through the bulb and back to the battery.\n\nThe path must be a complete loop. If there is a gap, or a wire is loose, no current flows and the bulb does not light.',
      ],
      { pic: 'battery' },
    ),
    pg(
      ['Geleiers en nie-geleiers', 'Conductors and insulators'],
      [
        'Materiale wat elektriese stroom maklik deurlaat, is geleiers. Die meeste metale gelei goed; koper is een van die beste. Grafiet, die “lood” in ’n potlood, is ’n nie-metaal wat ook gelei. Soutwater gelei, en ook die water uit jou kraan, ’n bietjie.\n\nMateriale wat stroom nie deurlaat nie, is nie-geleiers of isoleerders: plastiek, rubber, glas, keramiek, hout, papier, karton en kryt.\n\nDie bewys is die toets: sit die materiaal in die gaping en kyk of die lampie brand.',
        'Materials that let electric current flow easily are conductors. Most metals conduct well; copper is one of the best. Graphite, the “lead” in a pencil, is a non-metal that also conducts. Salty water conducts, and so does tap water, a little.\n\nMaterials that do not let current through are non-conductors or insulators: plastic, rubber, glass, ceramic, wood, paper, cardboard and chalk.\n\nThe proof is the test: put the material in the gap and see whether the bulb lights.',
      ],
      { pic: 'high-voltage' },
    ),
    pg(
      ['Die toets met die gaping', 'The gap test'],
      [
        'In die toetsstroombaan lê ’n gaping in die draad. Jy sit verskillende materiale in die gaping. As die voorwerp ’n geleier is, voltooi dit die lus en die lampie brand. As dit ’n isoleerder is, bly die lus oop en die lampie bly af.\n\nSkryf jou resultate in ’n tabel: materiaal, gloeilamp aan of af. Dit is ’n regverdige toets as alles anders dieselfde bly: dieselfde battery, lampie en drade.',
        'In the test circuit there is a gap in the wire. You place different materials in the gap. If the object is a conductor, it completes the loop and the bulb lights. If it is an insulator, the loop stays open and the bulb stays off.\n\nWrite your results in a table: material, bulb on or off. It is a fair test if everything else stays the same: the same battery, bulb and wires.',
      ],
      {
        diagram: {
          svg: circuitSvg,
          parts: [
            part('battery', 60, 168, ['Battery', 'Battery'], ['Die energiebron wat die stroom laat loop.', 'The energy source that pushes the current round.']),
            part('bulb', 200, 70, ['Gloeilampie', 'Bulb'], ['Dit brand net as die stroombaan volledig is.', 'It lights only if the circuit is complete.']),
            part('wire', 340, 150, ['Draad', 'Wire'], ['Koperdraad dra die stroom.', 'Copper wire carries the current.']),
            part('gap', 200, 230, ['Die gaping', 'The gap'], ['Sit ’n materiaal hier. ’n Geleier laat die lampie brand; ’n isoleerder nie.', 'Place a material here. A conductor lights the bulb; an insulator does not.']),
          ],
        },
      },
    ),
    pg(
      ['Waarvoor gebruik ons dit?', 'What do we use them for?'],
      [
        'Elektriese drade het ’n kern van koper (geleier) in ’n plastiekomhulsel (isoleerder). Die koper dra die stroom; die plastiek beskerm jou teen ’n skok en keer dat drade teen mekaar raak.\n\nElektrisiëns dra rubberhandskoene en gebruik gereedskap met plastiekhandvatsels. Hoogspanningsdrade hang aan glas- of keramiekisoleerders aan die pilare, sodat stroom nie deur die staalpilaar in die grond ingaan nie.\n\nDie penne van ’n prop is metaal; die res daarvan is plastiek.',
        'Electric wires have a core of copper (conductor) inside a plastic covering (insulator). The copper carries the current; the plastic protects you from a shock and keeps wires from touching each other.\n\nElectricians wear rubber gloves and use tools with plastic handles. High-voltage lines hang from glass or ceramic insulators on the pylons, so that current does not pass through the steel pylon into the ground.\n\nThe pins of a plug are metal; the rest of it is plastic.',
      ],
      { pic: 'electric-plug' },
    ),
    pg(
      ['Elektriese veiligheid', 'Electrical safety'],
      [
        'Jou liggaam, veral met nat vel, is ’n geleier. Raak nooit aan elektriese toestelle met nat hande nie, en hou dit weg van water. Moenie in ’n bad of onder die stort ’n toestel gebruik wat in die muur ingeprop is nie.\n\nStaan weg van elektriese kabels wat gebreek of op die grond is: dit kan nog stroom dra. Vlieg nooit ’n vlieër naby kraglyne nie. Gebruik geen onwettige aansluitings nie.\n\nVoëls kan veilig op een draad sit, omdat die stroom nie ’n lus deur hulle vind nie.',
        'Your body, especially with wet skin, is a conductor. Never touch electrical appliances with wet hands, and keep them away from water. Do not use a plugged-in appliance in a bath or under a shower.\n\nStay away from electrical cables that are broken or on the ground: they can still carry current. Never fly a kite near power lines. Do not use illegal connections.\n\nBirds can sit safely on one wire because the current does not find a loop through them.',
      ],
      { pic: 'warning', fun: ['Droë hout isoleer, maar nat hout gelei ’n bietjie.', 'Dry wood insulates, but wet wood conducts a little.'] },
    ),
  ],
  asks: [
    q(1, ['’n Materiaal wat elektriese stroom maklik deurlaat, is ’n …', 'A material that lets electric current flow easily is a …'], ['geleier', 'conductor'], [['isoleerder', 'insulator'], ['brandstof', 'fuel'], ['spieël', 'mirror']], ['Geleiers laat stroom deur.', 'Conductors let current through.']),
    q(1, ['’n Materiaal wat stroom nie deurlaat nie, is ’n …', 'A material that does not let current through is an …'], ['isoleerder', 'insulator'], [['geleier', 'conductor'], ['magneet', 'magnet'], ['battery', 'battery']], ['Plastiek en rubber is isoleerders.', 'Plastic and rubber are insulators.']),
    q(1, ['Watter een is ’n goeie geleier?', 'Which one is a good conductor?'], ['Koperdraad', 'Copper wire'], [['’n Plastiekliniaal', 'A plastic ruler'], ['’n Rubberband', 'A rubber band'], ['’n Houtlepel', 'A wooden spoon']], ['Koper is een van die beste geleiers.', 'Copper is one of the best conductors.']),
    q(1, ['Watter een is ’n isoleerder?', 'Which one is an insulator?'], ['Rubber', 'Rubber'], [['’n Ysterspyker', 'An iron nail'], ['Aluminiumfoelie', 'Aluminium foil'], ['’n Koperdraad', 'A copper wire']], ['Rubber laat nie stroom deur nie.', 'Rubber does not let current through.']),
    q(2, ['Wat moet waar wees sodat ’n gloeilampie brand?', 'What must be true for a bulb to light?'], ['Die stroombaan moet ’n volledige lus wees', 'The circuit must be a complete loop'], [['Die draad moet gebuig wees', 'The wire must be bent'], ['Daar moet ’n gaping in die baan wees', 'There must be a gap in the circuit'], ['Die battery moet nat wees', 'The battery must be wet']], ['Stroom loop net in ’n gesluite lus.', 'Current flows only in a closed loop.']),
    q(2, ['Watter voorwerp in die gaping laat die lampie brand?', 'Which object in the gap makes the bulb light?'], ['’n Staalpapierknip', 'A steel paper clip'], [['’n Houtstokkie', 'A wooden stick'], ['’n Plastiekdop', 'A plastic cap'], ['’n Glasstaaf', 'A glass rod']], ['Staal is ’n geleier.', 'Steel is a conductor.']),
    q(2, ['Hoekom is elektriese drade met plastiek bedek?', 'Why are electric wires covered in plastic?'], ['Plastiek isoleer en beskerm teen skokke', 'Plastic insulates and protects against shocks'], [['Plastiek dra die stroom', 'Plastic carries the current'], ['Plastiek maak die draad warm', 'Plastic makes the wire warm'], ['Dit is net vir die kleur', 'It is only for the colour']], ['Die koper binne dra die stroom; die plastiek hou dit binne.', 'The copper inside carries the current; the plastic keeps it in.']),
    q(2, ['Hoekom dra elektrisiëns rubberhandskoene?', 'Why do electricians wear rubber gloves?'], ['Rubber is ’n isoleerder', 'Rubber is an insulator'], [['Rubber is ’n goeie geleier', 'Rubber is a good conductor'], ['Rubber gee hitte', 'Rubber gives heat'], ['Rubber is swaar', 'Rubber is heavy']], ['Dit keer dat stroom deur hul hande gaan.', 'It stops current from passing through their hands.']),
    q(2, ['Watter materiale is almal isoleerders?', 'Which materials are all insulators?'], ['Hout, papier en karton', 'Wood, paper and cardboard'], [['Koper, yster en staal', 'Copper, iron and steel'], ['Hout, koper en glas', 'Wood, copper and glass'], ['Papier, aluminium en rubber', 'Paper, aluminium and rubber']], ['Hierdie dinge laat nie stroom deur nie.', 'These things do not let current through.']),
    q(2, ['Hoekom hang kraglyne aan glas- of keramiekdele op die pilare?', 'Why do power lines hang from glass or ceramic parts on the pylons?'], ['Sodat stroom nie in die pilaar en grond ingaan nie', 'So that current does not go into the pylon and the ground'], [['Sodat die drade ligter is', 'So that the wires are lighter'], ['Sodat die drade blink bly', 'So that the wires stay shiny'], ['Sodat voëls kan nes maak', 'So that birds can nest']], ['Glas en keramiek isoleer.', 'Glass and ceramic insulate.']),
    q(3, ['Die lampie brand met ’n ysterspyker, aluminiumfoelie en potloodgrafiet, maar nie met ’n plastiekliniaal of ’n houtstokkie nie. Watter drie is geleiers?', 'The bulb lights with an iron nail, aluminium foil and pencil graphite, but not with a plastic ruler or a wooden stick. Which three are conductors?'], ['Spyker, foelie en grafiet', 'Nail, foil and graphite'], [['Spyker, liniaal en stokkie', 'Nail, ruler and stick'], ['Foelie, liniaal en grafiet', 'Foil, ruler and graphite'], ['Liniaal, stokkie en grafiet', 'Ruler, stick and graphite']], ['Net die drie waarmee die lampie brand.', 'Only the three with which the bulb lights.']),
    q(3, ['Grafiet is nie ’n metaal nie, maar dit gelei stroom. Wat wys dit?', 'Graphite is not a metal, but it conducts current. What does this show?'], ['Nie alle geleiers is metale nie', 'Not all conductors are metals'], [['Alle nie-metale gelei', 'All non-metals conduct'], ['Metale gelei nie', 'Metals do not conduct'], ['’n Potlood is ’n battery', 'A pencil is a battery']], ['Grafiet is ’n uitsondering.', 'Graphite is an exception.']),
    q(3, ['’n Koperdraad is in die gaping, maar die lampie brand nie. Wat kan verkeerd wees?', 'A copper wire is in the gap, but the bulb does not light. What could be wrong?'], ['’n Los draad of ’n pap battery', 'A loose wire or a flat battery'], [['Koper is ’n isoleerder', 'Copper is an insulator'], ['Die draad is te blink', 'The wire is too shiny'], ['Die lampie moet ’n ander kleur hê', 'The bulb must be a different colour']], ['Koper gelei, dus is die fout elders in die baan.', 'Copper conducts, so the fault is elsewhere in the circuit.']),
    q(3, ['Hoekom moet jy nie ’n gebroke kraglyn op die grond aanraak nie?', 'Why should you not touch a broken power line on the ground?'], ['Dit kan nog stroom dra en jou liggaam gelei', 'It may still carry current and your body conducts'], [['Dit is nie moontlik dat dit stroom dra nie', 'It cannot possibly carry current'], ['Dit is te skerp', 'It is too sharp'], ['Dit is te swaar', 'It is too heavy']], ['Die stroom kan deur jou na die grond loop.', 'The current can pass through you to the ground.']),
    q(3, ['Hoekom het ’n elektrisiën se skroewedraaier ’n plastiekhandvatsel?', 'Why does an electrician’s screwdriver have a plastic handle?'], ['Plastiek isoleer, so die stroom gaan nie deur sy hand nie', 'Plastic insulates, so current does not go through his hand'], [['Plastiek is ’n beter geleier as metaal', 'Plastic is a better conductor than metal'], ['Plastiek roes nie', 'Plastic does not rust'], ['Plastiek maak die skroewedraaier swaarder', 'Plastic makes the screwdriver heavier']], ['Die metaalpunt moet die stroom nie na sy hand lei nie.', 'The metal tip must not lead current to his hand.']),
    q(3, ['’n Dun kraanwater-stroompie raak ’n elektriese toestel. Waarom is dit gevaarlik?', 'A thin stream of tap water touches an electrical appliance. Why is this dangerous?'], ['Water gelei stroom ’n bietjie', 'Water conducts current a little'], [['Water maak die toestel te lig', 'Water makes the appliance too light'], ['Water is ’n isoleerder en blokkeer die stroom', 'Water is an insulator and blocks the current'], ['Water verander die toestel in plastiek', 'Water turns the appliance into plastic']], ['Opgeloste soute in water laat stroom deur.', 'Dissolved salts in water let current through.']),
    q(4, ['Hoekom is ’n kragprop naby ’n bad gevaarlik?', 'Why is a plug socket near a bath dangerous?'], ['Water en nat vel gelei stroom na jou liggaam', 'Water and wet skin conduct current to your body'], [['’n Prop het geen stroom nie', 'A plug has no current'], ['Bad-water isoleer', 'Bath water insulates'], ['Die bad is van plastiek', 'The bath is made of plastic']], ['Nat vel is ’n beter geleier as droë vel.', 'Wet skin is a better conductor than dry skin.']),
    q(4, ['Toets: koperdraad: lampie helder; staalspyker: dof; grafiet: baie dof; hout: af. Watter is die beste geleier?', 'Test: copper wire: bulb bright; steel nail: dim; graphite: very dim; wood: off. Which is the best conductor?'], ['Koperdraad', 'Copper wire'], [['Staalspyker', 'Steel nail'], ['Grafiet', 'Graphite'], ['Hout', 'Wood']], ['Hoe helderder die lampie, hoe beter die geleier.', 'The brighter the bulb, the better the conductor.']),
    q(4, ['Hoekom is ’n prop se penne van metaal, maar die res van plastiek?', 'Why are a plug’s pins metal but the rest of it plastic?'], ['Die penne moet stroom dra; die plastiek hou jou veilig', 'The pins must carry current; the plastic keeps you safe'], [['Plastiek gelei beter as metaal', 'Plastic conducts better than metal'], ['Metaal is goedkoper as plastiek', 'Metal is cheaper than plastic'], ['Plastiek maak die prop warm', 'Plastic makes the plug warm']], ['Geleier waar stroom moet loop, isoleerder waar jy vashou.', 'Conductor where current must flow, insulator where you hold.']),
    q(4, ['Jy trek ’n dik potloodlyn op papier tussen twee drade en die lampie brand. Wat wys dit?', 'You draw a thick pencil line on paper between two wires and the bulb lights. What does this show?'], ['Grafiet gelei; die papier alleen doen dit nie', 'Graphite conducts; the paper alone does not'], [['Papier gelei goed', 'Paper conducts well'], ['Die potlood is ’n battery', 'The pencil is a battery'], ['Die lampie brand sonder stroom', 'The bulb lights without current']], ['Die potloodlyn voltooi die stroombaan.', 'The pencil line completes the circuit.']),
    q(4, ['Watter water is die beter geleier: soutwater of suiwer (gedistilleerde) water?', 'Which water is the better conductor: salty water or pure (distilled) water?'], ['Soutwater', 'Salty water'], [['Suiwer water', 'Pure water'], ['Albei ewe goed', 'Both equally well'], ['Geen een nie, water gelei nooit', 'Neither, water never conducts']], ['Opgeloste sout laat stroom deur.', 'Dissolved salt lets current through.']),
    q(5, ['In die gaping word ’n staallepel en dan ’n glasstaaf agter mekaar gesit. Sal die lampie brand?', 'A steel spoon and then a glass rod are placed one after the other in the gap. Will the bulb light?'], ['Nee, die glas breek die lus', 'No, the glass breaks the loop'], [['Ja, want staal is ’n geleier', 'Yes, because steel is a conductor'], ['Ja, want glas is blink', 'Yes, because glass is shiny'], ['Net as die glas nat is', 'Only if the glass is wet']], ['Stroom moet deur elke deel van die lus kan gaan.', 'Current must be able to pass through every part of the loop.']),
    q(5, ['Hoekom is dit veilig vir ’n voël om op een kraglyn te sit?', 'Why is it safe for a bird to sit on a single power line?'], ['Die stroom het geen lus deur die voël nie', 'The current has no loop through the bird'], [['Veerdraad isoleer die draad heeltemal', 'Feathers insulate the wire completely'], ['Die draad het geen stroom nie', 'The wire has no current'], ['Voëls is nie geleiers nie', 'Birds are not conductors']], ['Die voël raak nie aan die grond of ’n ander draad nie.', 'The bird touches neither the ground nor another wire.']),
    q(5, ['Thabo sê alles wat blink, gelei stroom. Watter toetsuitslag bewys hy is verkeerd?', 'Thabo says everything that shines conducts current. Which test result proves he is wrong?'], ['’n Blink plastiekpakkie laat die lampie nie brand nie', 'A shiny plastic wrapper does not make the bulb light'], [['’n Blink koperdraad laat die lampie brand', 'A shiny copper wire makes the bulb light'], ['’n Staallepel laat die lampie brand', 'A steel spoon makes the bulb light'], ['’n Dowwe hout laat die lampie nie brand nie', 'A dull piece of wood does not make the bulb light']], ['Een blink ding wat nie gelei nie, is genoeg om die reël te weerlê.', 'One shiny thing that does not conduct is enough to disprove the rule.']),
  ],
};

// ---------- Unit 23: fossil fuels and power stations ----------
const plantSvg =
  `<rect x="0" y="250" width="400" height="50" fill="#c5e1a5" ${S}/>` +
  `<rect x="30" y="108" width="18" height="62" fill="#b0bec5" ${S}/><rect x="10" y="170" width="78" height="80" fill="#cfd8dc" ${S}/><rect x="20" y="190" width="14" height="14" fill="#fff" ${S}/><rect x="42" y="190" width="14" height="14" fill="#fff" ${S}/>` +
  `<path d="M100 250 Q114 210 106 168 L150 168 Q142 210 154 250 Z" fill="#eceff1" ${S}/><circle cx="118" cy="152" r="13" fill="#fff" ${S}/><circle cx="136" cy="140" r="16" fill="#fff" ${S}/>` +
  `<ellipse cx="42" cy="96" rx="22" ry="12" fill="#90a4ae" ${S}/>` +
  `<path d="M213 250 L230 96 L247 250" fill="none" stroke="#546e7a" stroke-width="4"/><line x1="205" y1="128" x2="255" y2="128" stroke="#546e7a" stroke-width="5"/><line x1="208" y1="160" x2="252" y2="160" stroke="#546e7a" stroke-width="5"/><line x1="220" y1="200" x2="240" y2="160" stroke="#546e7a" stroke-width="3"/><line x1="240" y1="200" x2="220" y2="160" stroke="#546e7a" stroke-width="3"/><line x1="224" y1="160" x2="236" y2="128" stroke="#546e7a" stroke-width="3"/><line x1="236" y1="160" x2="224" y2="128" stroke="#546e7a" stroke-width="3"/>` +
  `<path d="M88 190 L205 128 M88 205 L208 160" stroke="#333" stroke-width="2.5" fill="none"/><path d="M255 128 L330 190 M252 160 L330 205" stroke="#333" stroke-width="2.5" fill="none"/>` +
  `<rect x="330" y="195" width="62" height="55" fill="#ffe0b2" ${S}/><polygon points="320,195 361,155 402,195" fill="#ef9a9a" ${S}/><rect x="352" y="218" width="18" height="32" fill="#a1887f" ${S}/>`;

const U23: Unit = {
  id: 'sci-power-stations',
  title: B('Fossielbrandstowwe en kragstasies', 'Fossil fuels and power stations'),
  blurb: B('Hoe kom steenkool ver in die grond by jou muurprop uit?', 'How does coal from deep in the ground end up at your wall socket?'),
  pic: 'electric-plug',
  ages: ['9-11'],
  pages: [
    pg(
      ['Fossielbrandstowwe', 'Fossil fuels'],
      [
        'Steenkool, olie en aardgas is fossielbrandstowwe. Hulle het ontstaan uit dooie plante en diere wat miljoene jare gelede onder aardlae begrawe is. Hitte en druk het hulle stadig in brandstowwe verander.\n\nSteenkool kom van plante in ou moerasse. Olie en gas kom hoofsaaklik van klein seediertjies.\n\nOmdat dit so lank neem om te vorm, is dit nie-hernubaar: ons verbruik dit veel vinniger as wat nuwe gevorm word. Suid-Afrika het baie steenkool, veral in Mpumalanga.',
        'Coal, oil and natural gas are fossil fuels. They formed from dead plants and animals that were buried under layers of earth millions of years ago. Heat and pressure slowly changed them into fuels.\n\nCoal comes from plants in ancient swamps. Oil and gas come mainly from tiny sea creatures.\n\nBecause they take so long to form, they are non-renewable: we use them much faster than new ones form. South Africa has a lot of coal, especially in Mpumalanga.',
      ],
      { pic: 'rock' },
    ),
    pg(
      ['Hoe ’n steenkoolkragstasie werk', 'How a coal power station works'],
      [
        'Eskom se steenkoolkragstasies maak die meeste van ons elektrisiteit.\n\n1. Steenkool word verbrand en verhit ’n ketel water.\n2. Die water kook en word stoom onder hoë druk.\n3. Die stoom draai die lemme van ’n turbine.\n4. Die turbine draai ’n kragopwekker (generator), wat elektrisiteit maak.\n\nDie stoom koel in die koeltorings af en word weer water.',
        'Eskom’s coal power stations make most of our electricity.\n\n1. Coal is burned and heats a boiler of water.\n2. The water boils and becomes steam at high pressure.\n3. The steam turns the blades of a turbine.\n4. The turbine turns a generator, which makes electricity.\n\nThe steam cools in the cooling towers and turns back into water.',
      ],
      {
        diagram: {
          svg: plantSvg,
          parts: [
            part('building', 49, 222, ['Ketelhuis en turbine', 'Boiler house and turbine'], ['Hier brand die steenkool, word stoom gemaak en draai die turbine en kragopwekker.', 'Here the coal burns, steam is made and the turbine and generator turn.']),
            part('tower', 127, 215, ['Koeltoring', 'Cooling tower'], ['Die stoom word hier afgekoel; die wolk is waterdamp, nie rook nie.', 'The steam is cooled here; the cloud is water vapour, not smoke.']),
            part('wire', 160, 170, ['Kraglyn', 'Power line'], ['Hoogspanningsdrade dra die elektrisiteit oor groot afstande.', 'High-voltage wires carry electricity over long distances.']),
            part('pylon', 230, 178, ['Kragpilaar', 'Pylon'], ['Staal pilare hou die drade hoog en weg van mense. Glas- of keramiekdele isoleer die drade.', 'Steel pylons hold the wires high and away from people. Glass or ceramic parts insulate the wires.']),
            part('house', 361, 225, ['Huis', 'House'], ['Die elektrisiteit kom via ’n onderstasie en verspreidingskas by die huis aan.', 'The electricity reaches the house via a substation and a distribution box.']),
          ],
        },
        fun: ['Koeberg naby Kaapstad is Suid-Afrika se enigste kernkragstasie.', 'Koeberg near Cape Town is South Africa’s only nuclear power station.'],
      },
    ),
    pg(
      ['Van die kragstasie na jou muurprop', 'From the power station to your wall socket'],
      [
        'Elektrisiteit verlaat die kragstasie teen baie hoë spanning en reis deur kraglyne aan pilare. In ’n onderstasie word die spanning laer gemaak. Dan gaan dit na verspreidingskaste en na jou huis, tot by die muurprop.\n\nAs jy ’n toestel insteek, vorm dit ’n lus: die stroom gaan van die kragstasie deur die toestel en terug. Die toestel gebruik energie; die stroom self raak nie opgebruik nie.\n\nAs jy die energie terugspoor: televisie ← kragstasie ← steenkool ← plante ← die Son.',
        'Electricity leaves the power station at very high voltage and travels along power lines on pylons. In a substation the voltage is lowered. Then it goes to distribution boxes and to your house, as far as the wall socket.\n\nWhen you plug in an appliance, it forms a loop: the current goes from the power station through the appliance and back. The appliance uses energy; the current itself is not used up.\n\nTrace the energy back: television ← power station ← coal ← plants ← the Sun.',
      ],
      { pic: 'television' },
    ),
    pg(
      ['Watts, kilowatt-ure en beurtkrag', 'Watts, kilowatt-hours and load-shedding'],
      [
        'Op ’n toestel staan sy drywing in watt (W): hoeveel energie dit elke sekonde gebruik. ’n Waterkoker is 2000 W (2 kW), ’n televisie omtrent 100 W en ’n LED-lamp omtrent 10 W. Toestelle wat verhit, gebruik die meeste.\n\nEnergie = drywing × tyd. ’n 2 kW-koker wat ’n halfuur loop, gebruik 2 × 0,5 = 1 kilowatt-uur (kWh). Dit is wat jy op jou rekening betaal.\n\nBeurtkrag gebeur wanneer die vraag na krag groter is as die aanbod; dan skakel Eskom areas om die beurt af. Om elektrisiteit te spaar: skakel ligte af en gebruik ’n deksel op die pot.',
        'A device has its power printed on it in watts (W): how much energy it uses every second. A kettle is 2000 W (2 kW), a television about 100 W and an LED lamp about 10 W. Devices that heat use the most.\n\nEnergy = power × time. A 2 kW kettle that runs for half an hour uses 2 × 0.5 = 1 kilowatt-hour (kWh). That is what you pay for on your bill.\n\nLoad-shedding happens when the demand for power is greater than the supply; Eskom then switches off areas in turn. Save electricity: switch off lights and use a lid on the pot.',
      ],
      { pic: 'high-voltage', fun: ['Wind- en sonkrag is hernubaar: die wind en Son raak nie op nie.', 'Wind and solar power are renewable: the wind and Sun do not run out.'] },
    ),
    pg(
      ['Veiligheid en onwettige aansluitings', 'Safety and illegal connections'],
      [
        'Kragtoevoer is gevaarlik. Raak nooit aan kraglyne of gebreekte drade nie. Hou vlieërs weg van kraglyne. Onwettige aansluitings oorlaai die stelsel, veroorsaak brande, kan mense doodmaak en laat dikwels kragonderbrekings in hele woonbuurte.\n\nBel jou kragmaatskappy as jy ’n probleem sien. Gebruik net toestelle wat reg gekoppel is.',
        'The electricity supply is dangerous. Never touch power lines or broken wires. Keep kites away from power lines. Illegal connections overload the system, cause fires, can kill people and often cause power cuts for whole neighbourhoods.\n\nCall your electricity supplier if you see a problem. Use only appliances that are connected properly.',
      ],
      { pic: 'warning' },
    ),
  ],
  asks: [
    q(1, ['Watter een is ’n fossielbrandstof?', 'Which one is a fossil fuel?'], ['Steenkool', 'Coal'], [['Sonlig', 'Sunlight'], ['Wind', 'Wind'], ['Water', 'Water']], ['Steenkool, olie en aardgas is fossielbrandstowwe.', 'Coal, oil and natural gas are fossil fuels.']),
    q(1, ['Waaruit het steenkool ontstaan?', 'What did coal form from?'], ['Dooie plante wat lank gelede begrawe is', 'Dead plants that were buried long ago'], [['Gesmelte klip uit vulkane', 'Melted rock from volcanoes'], ['Sand wat verhit is', 'Sand that was heated'], ['Seewater wat opgedroog het', 'Sea water that dried up']], ['Hitte en druk het die plante in steenkool verander.', 'Heat and pressure changed the plants into coal.']),
    q(1, ['Wat beteken “nie-hernubaar”?', 'What does “non-renewable” mean?'], ['Dit word nie vinnig genoeg weer gevorm nie en sal opraak', 'It is not formed again fast enough and will run out'], [['Dit kan nie verbrand word nie', 'It cannot be burned'], ['Dit is nie bruikbaar nie', 'It is not useful'], ['Dit groei elke jaar terug', 'It grows back every year']], ['Fossielbrandstowwe neem miljoene jare om te vorm.', 'Fossil fuels take millions of years to form.']),
    q(1, ['Watter een is NIE ’n fossielbrandstof nie?', 'Which one is NOT a fossil fuel?'], ['Sonlig', 'Sunlight'], [['Steenkool', 'Coal'], ['Olie', 'Oil'], ['Aardgas', 'Natural gas']], ['Sonlig is hernubaar.', 'Sunlight is renewable.']),
    q(2, ['Wat word in ’n steenkoolkragstasie gedoen om water in stoom te verander?', 'What is done in a coal power station to turn water into steam?'], ['Steenkool word verbrand om dit te verhit', 'Coal is burned to heat it'], [['Dit word gevries', 'It is frozen'], ['Dit word met ’n magneet geskud', 'It is shaken with a magnet'], ['Dit word met klank bestraal', 'It is hit with sound']], ['Die hitte laat die water kook.', 'The heat makes the water boil.']),
    q(2, ['Wat draai die turbine in ’n kragstasie?', 'What turns the turbine in a power station?'], ['Stoom onder hoë druk', 'Steam at high pressure'], [['’n Magneet', 'A magnet'], ['Sonlig', 'Sunlight'], ['Klank', 'Sound']], ['Die stoom stoot teen die lemme.', 'The steam pushes against the blades.']),
    q(2, ['Wat maak die elektrisiteit in ’n kragstasie?', 'What makes the electricity in a power station?'], ['Die kragopwekker (generator)', 'The generator'], [['Die koeltoring', 'The cooling tower'], ['Die skoorsteen', 'The chimney'], ['Die steenkoolhoop', 'The coal heap']], ['Die turbine draai die generator.', 'The turbine turns the generator.']),
    q(2, ['Hoe lank neem dit vir fossielbrandstowwe om te vorm?', 'How long does it take for fossil fuels to form?'], ['Miljoene jare', 'Millions of years'], [['Een week', 'One week'], ['Een jaar', 'One year'], ['Honderd jaar', 'A hundred years']], ['Dit is baie, baie stadig.', 'It is very, very slow.']),
    q(2, ['Waarmee word die meeste van Suid-Afrika se elektrisiteit gemaak?', 'What is most of South Africa’s electricity made from?'], ['Steenkool', 'Coal'], [['Walvisolie', 'Whale oil'], ['Hout uit die Kruger', 'Wood from the Kruger'], ['Diamante', 'Diamonds']], ['Mpumalanga het baie steenkool en kragstasies.', 'Mpumalanga has a lot of coal and power stations.']),
    q(2, ['Wat dra elektrisiteit oor lang afstande van kragstasies?', 'What carries electricity over long distances from power stations?'], ['Hoogspanningskraglyne aan pilare', 'High-voltage power lines on pylons'], [['Pype met water', 'Pipes with water'], ['Vragmotors met batterye', 'Trucks with batteries'], ['Radiogolwe alleen', 'Radio waves alone']], ['Die lyne hang aan pilare.', 'The lines hang from pylons.']),
    q(3, ['Watter volgorde in ’n steenkoolkragstasie is korrek?', 'Which order in a coal power station is correct?'], ['Steenkool brand → water kook → stoom draai turbine → generator maak elektrisiteit', 'Coal burns → water boils → steam turns turbine → generator makes electricity'], [['Generator maak elektrisiteit → stoom → steenkool brand → water kook', 'Generator makes electricity → steam → coal burns → water boils'], ['Turbine draai → steenkool brand → generator → water kook', 'Turbine turns → coal burns → generator → water boils'], ['Water kook → steenkool brand → generator → turbine', 'Water boils → coal burns → generator → turbine']], ['Elke stap lei na die volgende.', 'Each step leads to the next.']),
    q(3, ['Hoekom kan ons sê die energie in steenkool kom van die Son?', 'Why can we say the energy in coal comes from the Sun?'], ['Die plante waaruit dit vorm het sonlig opgevang', 'The plants it formed from captured sunlight'], [['Steenkool is gemaak in die Son', 'Coal was made in the Sun'], ['Steenkool skyn soos die Son', 'Coal shines like the Sun'], ['Die Son het niks daarmee te doen nie', 'The Sun has nothing to do with it']], ['Plante stoor sonenergie.', 'Plants store solar energy.']),
    q(3, ['Wat gebeur in ’n onderstasie?', 'What happens in a substation?'], ['Die spanning word laer gemaak voor dit na huise gaan', 'The voltage is lowered before it goes to homes'], [['Steenkool word gebrand', 'Coal is burned'], ['Water word gekook', 'Water is boiled'], ['Die stroom word onderbreek, vir altyd', 'The current is cut off for ever']], ['Hoë spanning is te gevaarlik vir huise.', 'High voltage is too dangerous for homes.']),
    q(3, ['Watter toestel gebruik die meeste drywing: ’n lamp van 10 W, ’n TV van 100 W, ’n koker van 2000 W of ’n selfoonlaaier van 5 W?', 'Which device uses the most power: a 10 W lamp, a 100 W TV, a 2000 W kettle or a 5 W phone charger?'], ['Die koker van 2000 W', 'The 2000 W kettle'], [['Die lamp van 10 W', 'The 10 W lamp'], ['Die TV van 100 W', 'The 100 W TV'], ['Die laaier van 5 W', 'The 5 W charger']], ['Hoe hoër die watt, hoe meer energie per sekonde.', 'The higher the watts, the more energy per second.']),
    q(3, ['Wat is beurtkrag?', 'What is load-shedding?'], ['Areas word om die beurt afgeskakel as die vraag groter is as die aanbod', 'Areas are switched off in turn when demand is greater than supply'], [['Kragstasies word gratis gemaak', 'Power stations are made free'], ['Elektrisiteit raak goedkoper', 'Electricity gets cheaper'], ['Alle toestelle verbruik minder krag', 'All appliances use less power']], ['Daar is te min krag vir almal tegelyk.', 'There is too little power for everyone at once.']),
    q(3, ['Hoekom is onwettige elektriese aansluitings gevaarlik?', 'Why are illegal electrical connections dangerous?'], ['Dit kan brande en elektriese skokke veroorsaak', 'They can cause fires and electric shocks'], [['Dit maak die drade ligter', 'They make the wires lighter'], ['Dit gee gratis krag veilig', 'They give free power safely'], ['Dit verander stroom in water', 'They turn current into water']], ['Die drade is nie veilig of goed geïsoleer nie.', 'The wires are not safe or well insulated.']),
    q(4, ['’n Koker van 2 kW loop ’n halfuur lank. Hoeveel kWh gebruik dit?', 'A 2 kW kettle runs for half an hour. How many kWh does it use?'], ['1 kWh', '1 kWh'], [['0,5 kWh', '0.5 kWh'], ['2 kWh', '2 kWh'], ['4 kWh', '4 kWh']], ['2 kW × 0,5 h = 1 kWh.', '2 kW × 0.5 h = 1 kWh.']),
    q(4, ['’n Ou gloeilamp van 100 W en ’n LED-lamp van 10 W brand elk 5 uur. Hoeveel meer energie gebruik die ou lamp?', 'An old 100 W bulb and a 10 W LED lamp each burn for 5 hours. How much more energy does the old bulb use?'], ['0,45 kWh', '0.45 kWh'], [['0,5 kWh', '0.5 kWh'], ['0,05 kWh', '0.05 kWh'], ['4,5 kWh', '4.5 kWh']], ['Ou: 0,1 kW × 5 = 0,5 kWh. LED: 0,01 × 5 = 0,05 kWh. Verskil 0,45 kWh.', 'Old: 0.1 kW × 5 = 0.5 kWh. LED: 0.01 × 5 = 0.05 kWh. Difference 0.45 kWh.']),
    q(4, ['Watter besparing maak die grootste verskil?', 'Which saving makes the biggest difference?'], ['Die geiser se termostaat laer stel', 'Turning down the geyser’s thermostat'], [['Die selfoonlaaier uit die muur trek', 'Unplugging the phone charger'], ['Een 10 W-lamp afskakel', 'Switching off one 10 W lamp'], ['Die radio sagter draai', 'Turning the radio down']], ['Toestelle wat verhit, gebruik verreweg die meeste.', 'Devices that heat use by far the most.']),
    q(4, ['Watter ketting wys hoe ’n TV se energie van die Son af kom?', 'Which chain shows how a TV’s energy comes from the Sun?'], ['Son → plante → steenkool → stoom → turbine → generator → TV', 'Sun → plants → coal → steam → turbine → generator → TV'], [['Son → TV → steenkool → plante', 'Sun → TV → coal → plants'], ['TV → generator → plante → Son', 'TV → generator → plants → Sun'], ['Steenkool → Son → TV → turbine', 'Coal → Sun → TV → turbine']], ['Die energie loop van die Son na plante, steenkool, stoom en uiteindelik elektrisiteit.', 'The energy flows from the Sun to plants, coal, steam and finally electricity.']),
    q(4, ['Hoe verskil ’n windturbine van ’n steenkoolkragstasie?', 'How does a wind turbine differ from a coal power station?'], ['Die wind draai die turbine direk; geen brandstof of stoom nodig nie', 'The wind turns the turbine directly; no fuel or steam is needed'], [['Dit het geen generator nie', 'It has no generator'], ['Dit brand ook steenkool', 'It also burns coal'], ['Dit maak slegs hitte', 'It makes only heat']], ['Albei gebruik ’n turbine en generator.', 'Both use a turbine and a generator.']),
    q(5, ['’n Steenkoolkragstasie verander omtrent ’n derde van die steenkool se energie in elektrisiteit. Waarheen gaan die res?', 'A coal power station changes about a third of the coal’s energy into electricity. Where does the rest go?'], ['Dit gaan as hitte na die omgewing, onder meer by die koeltorings', 'It goes as heat to the surroundings, including at the cooling towers'], [['Dit verdwyn', 'It disappears'], ['Dit word in die steenkool teruggesit', 'It is put back into the coal'], ['Dit word in die turbine gestoor vir altyd', 'It is stored in the turbine for ever']], ['Energie gaan nie verlore nie; die res is vermorsde hitte.', 'Energy is not lost; the rest is wasted heat.']),
    q(5, ['’n Koker van 2 kW loop 6 minute (0,1 uur) per dag. Hoeveel kWh gebruik dit in 30 dae?', 'A 2 kW kettle runs 6 minutes (0.1 hour) a day. How many kWh does it use in 30 days?'], ['6 kWh', '6 kWh'], [['0,6 kWh', '0.6 kWh'], ['60 kWh', '60 kWh'], ['12 kWh', '12 kWh']], ['2 × 0,1 = 0,2 kWh per dag; × 30 = 6 kWh.', '2 × 0.1 = 0.2 kWh per day; × 30 = 6 kWh.']),
    q(5, ['Watter stelling oor ’n stroombaan in jou huis is waar?', 'Which statement about a circuit in your home is true?'], ['Die toestel gebruik energie; die stroom loop in ’n lus terug', 'The appliance uses energy; the current flows back in a loop'], [['Die stroom word deur die toestel opgebruik', 'The current is used up by the appliance'], ['Die energie keer terug na die kragstasie', 'The energy returns to the power station'], ['Net die draad word warm; daar word geen energie gebruik nie', 'Only the wire gets warm; no energy is used']], ['Stroom gaan in ’n lus; die energie word oorgedra.', 'Current flows in a loop; the energy is transferred.']),
  ],
};

// ---------- Unit 24: separation in practice and solubility ----------
const dissolveSvg =
  `<line x1="50" y1="250" x2="380" y2="250" stroke="#333" stroke-width="3"/><line x1="50" y1="250" x2="50" y2="30" stroke="#333" stroke-width="3"/>` +
  [210, 170, 130, 90, 50].map((y) => `<line x1="50" y1="${y}" x2="380" y2="${y}" stroke="#dde3ea" stroke-width="1.5"/>`).join('') +
  `<rect x="75" y="58" width="50" height="192" fill="#90caf9" ${S}/><rect x="145" y="138" width="50" height="112" fill="#a5d6a7" ${S}/>` +
  `<rect x="215" y="194" width="50" height="56" fill="#ffe082" ${S}/><rect x="285" y="226" width="50" height="24" fill="#ffab91" ${S}/>`;

const U24: Unit = {
  id: 'sci-separation',
  title: B('Skeiding in die praktyk en oplosbaarheid', 'Separating in practice and solubility'),
  blurb: B('Kies die regte metode, en leer hoeveel suiker ’n koppie kan hou.', 'Choose the right method, and learn how much sugar a cup can hold.'),
  pic: 'sieve',
  ages: ['9-11'],
  pages: [
    pg(
      ['Kies ’n metode volgens die eienskap', 'Choose a method by the property'],
      [
        'Om ’n mengsel te skei, kyk eers waarin die stowwe verskil.\n\nGrootte: handsorteer of sif. Magnetisme: ’n magneet haal ystervylsel uit sand. Onoplosbare vaste stof in ’n vloeistof: filtreer. Opgeloste vaste stof: verdamp die vloeistof. Swaar en lig: laat sak en giet af, of waai die ligte deeltjies weg.\n\nGroter mengsels het meer as een stap nodig, soos modderige seewater: filtreer eers, verdamp dan.',
        'To separate a mixture, first look at how the substances differ.\n\nSize: hand sorting or sieving. Magnetism: a magnet removes iron filings from sand. An insoluble solid in a liquid: filter. A dissolved solid: evaporate the liquid. Heavy and light: let it settle and pour off, or blow the light bits away.\n\nBigger mixtures need more than one step, like muddy sea water: filter first, then evaporate.',
      ],
      { pic: 'magnet' },
    ),
    pg(
      ['Laat sak, giet af en waai', 'Settle, pour off and winnow'],
      [
        'Laat modderwater staan: die swaar deeltjies sak. Giet die helder water versigtig af: dit word afgiet (decanting). Dit is vinniger as filtreer, maar minder volledig.\n\nSkoon mielies of sorghum word al eeue lank deur te waai geskei: gooi die graan in die lug en die wind blaas die ligte doppies weg terwyl die swaar graan terugval. Dit word wan genoem.\n\nGoudsoekers het sand en klein klippies in ’n pan gewas, sodat die swaar goud agterbly.',
        'Let muddy water stand: the heavy particles settle. Carefully pour off the clear water: this is called decanting. It is faster than filtering, but less complete.\n\nGrain such as maize or sorghum has been cleaned for centuries by winnowing: toss the grain into the air and the wind blows the light husks away while the heavy grain falls back. \n\nGold panners washed sand and gravel in a pan so that the heavy gold stayed behind.',
      ],
      { pic: 'ear-of-corn' },
    ),
    pg(
      ['Hoe vinnig los dit op?', 'How fast does it dissolve?'],
      [
        'Dissolusietempo is hoe vinnig ’n stof oplos. Dit hang af van die temperatuur, roer en die grootte van die korrels. Vir ’n regverdige toets verander jy net een, met dieselfde massa (byvoorbeeld 5 g) en dieselfde volume water (125 ml).\n\nDie grafiek wys hoeveel sekondes een teelepel suiker nodig gehad het: koue water sonder roer (120 s), koue water met roer (70 s), warm water met roer (35 s) en warm water, roer, fyn suiker (15 s). Elke verandering het die tyd verkort.',
        'Rate of dissolving is how fast a substance dissolves. It depends on temperature, stirring and the size of the grains. For a fair test you change only one, with the same mass (for example 5 g) and the same volume of water (125 ml).\n\nThe graph shows how many seconds one teaspoon of sugar needed: cold water with no stirring (120 s), cold water with stirring (70 s), warm water with stirring (35 s) and warm water, stirring, fine sugar (15 s). Each change shortened the time.',
      ],
      {
        diagram: {
          svg: dissolveSvg,
          parts: [
            part('d1', 100, 58, ['Koud, geen roer', 'Cold, no stirring'], ['120 s: die stadigste.', '120 s: the slowest.']),
            part('d2', 170, 138, ['Koud, met roer', 'Cold, stirred'], ['70 s: roer help.', '70 s: stirring helps.']),
            part('d3', 240, 194, ['Warm, met roer', 'Warm, stirred'], ['35 s: warm water help ook.', '35 s: warm water helps too.']),
            part('d4', 310, 226, ['Warm, roer, fyn suiker', 'Warm, stirred, fine sugar'], ['15 s: die vinnigste.', '15 s: the fastest.']),
          ],
        },
      },
    ),
    pg(
      ['Hoeveel kan oplos? Versadiging', 'How much can dissolve? Saturation'],
      [
        'Daar is ’n grens aan hoeveel stof in water kan oplos. ’n Versadigde oplossing het soveel opgeloste stof as wat dit by daardie temperatuur kan hou; ekstra stof bly onopgelos.\n\nIn 100 ml water by 20 °C kan omtrent 200 g suiker oplos, maar by 50 °C omtrent 260 g. Sout is anders: omtrent 36 g oplos by 20 °C, en dit verander net effens met temperatuur.\n\nKoel jy ’n warm versadigde oplossing af, kan dit nie al die stof hou nie en kristalle vorm. Gas, soos koeldrank se koolsuurgas, los beter in koue as in warm vloeistof op.',
        'There is a limit to how much substance can dissolve in water. A saturated solution has as much dissolved substance as it can hold at that temperature; extra substance stays undissolved.\n\nIn 100 ml of water at 20 °C about 200 g of sugar can dissolve, but at 50 °C about 260 g. Salt is different: about 36 g dissolves at 20 °C, and this changes only slightly with temperature.\n\nIf you cool a warm saturated solution, it cannot hold all the substance and crystals form. Gases, such as the carbon dioxide in cooldrink, dissolve better in cold than in warm liquid.',
      ],
      { pic: 'teacup-without-handle', fun: ['Rotssuiker (rock candy) groei as suikerkristalle uit ’n koelwordende, versadigde oplossing vorm.', 'Rock candy grows as sugar crystals form out of a cooling, saturated solution.'] },
    ),
    pg(
      ['Kleurskeiding (chromatografie)', 'Separating colours (chromatography)'],
      [
        'Is swart ink een kleur? Plaas ’n ink-kolletjie naby die onderkant van ’n strook filtreerpapier en laat die punt in water staan. Die water klim teen die papier uit en neem die ink saam. Verskillende kleurstowwe beweeg teen verskillende spoed, so die swart ink skei in kleure uit.\n\nDit is chromatografie. Dit word gebruik om kleurstowwe in kos en verf te toets.\n\nGebruik ’n pen met ink wat in water oplos.',
        'Is black ink one colour? Put a dot of ink near the bottom of a strip of filter paper and let the tip stand in water. The water climbs up the paper and carries the ink along. Different dyes move at different speeds, so the black ink separates into colours.\n\nThis is chromatography. It is used to test the colourings in food and paint.\n\nUse a pen with ink that dissolves in water.',
      ],
      { pic: 'artist-palette' },
    ),
  ],
  asks: [
    q(1, ['Watter metode skei ’n mengsel van rys en klein klippies?', 'Which method separates a mixture of rice and small stones?'], ['Met die hand sorteer', 'Sorting by hand'], [['Distilleer', 'Distilling'], ['Magnetiseer', 'Magnetising'], ['Verdamp', 'Evaporating']], ['Die stukkies is verskillend en maklik om uit te haal.', 'The pieces are different and easy to pick out.']),
    q(1, ['Hoe kry jy ystervylsel uit sand?', 'How do you get iron filings out of sand?'], ['Met ’n magneet', 'With a magnet'], [['Met ’n termometer', 'With a thermometer'], ['Deur te verdamp', 'By evaporating'], ['Deur te giet', 'By pouring']], ['Yster word deur ’n magneet aangetrek; sand nie.', 'Iron is attracted by a magnet; sand is not.']),
    q(1, ['Hoe kry jy sout uit ’n soutoplossing terug?', 'How do you get salt back from a salt solution?'], ['Verdamp die water', 'Evaporate the water'], [['Filtreer dit', 'Filter it'], ['Sif dit', 'Sieve it'], ['Roer dit harder', 'Stir it harder']], ['Die sout bly as kristalle agter.', 'The salt stays behind as crystals.']),
    q(1, ['Hoe verwyder jy onoplosbare sand uit water?', 'How do you remove insoluble sand from water?'], ['Filtreer dit', 'Filter it'], [['Verdamp dit', 'Evaporate it'], ['Verhit dit', 'Heat it'], ['Verf dit', 'Paint it']], ['Die sand bly op die filtreerpapier.', 'The sand stays on the filter paper.']),
    q(2, ['Wat beteken afgiet (decanting)?', 'What does decanting mean?'], ['Die helder vloeistof versigtig van die gesakte vaste stof af giet', 'Carefully pouring the clear liquid off from the settled solid'], [['Die vloeistof laat kook', 'Making the liquid boil'], ['Die vaste stof laat oplos', 'Making the solid dissolve'], ['Die vloeistof deur ’n sif gooi', 'Pouring the liquid through a sieve']], ['Die swaar deeltjies bly onder.', 'The heavy particles stay below.']),
    q(2, ['Wat gebeur by wan (winnowing)?', 'What happens in winnowing?'], ['Die wind blaas die ligte doppies weg en die swaar graan val terug', 'The wind blows the light husks away and the heavy grain falls back'], [['Die graan word in water gewas', 'The grain is washed in water'], ['Die graan word met ’n magneet geskei', 'The grain is separated with a magnet'], ['Die doppies los in die lug op', 'The husks dissolve in the air']], ['Ligte en swaar deeltjies val verskillend.', 'Light and heavy pieces fall differently.']),
    q(2, ['Waarvoor word chromatografie gebruik?', 'What is chromatography used for?'], ['Om kleurstowwe in ’n mengsel te skei', 'To separate the dyes in a mixture'], [['Om sout uit water te kry', 'To get salt out of water'], ['Om yster uit sand te kry', 'To get iron out of sand'], ['Om water te kook', 'To boil water']], ['Kleurstowwe beweeg teen verskillende spoed op papier.', 'Dyes move at different speeds up the paper.']),
    q(2, ['Wat is ’n versadigde oplossing?', 'What is a saturated solution?'], ['Een wat by daardie temperatuur nie meer opgeloste stof kan hou nie', 'One that cannot hold any more dissolved substance at that temperature'], [['Een sonder opgeloste stof', 'One with no dissolved substance'], ['Een wat altyd warm is', 'One that is always warm'], ['Een met net water', 'One with only water']], ['Ekstra stof bly onopgelos.', 'Extra substance stays undissolved.']),
    q(2, ['Hoekom los suiker vinniger op in warm water?', 'Why does sugar dissolve faster in warm water?'], ['Die waterdeeltjies beweeg vinniger', 'The water particles move faster'], [['Warm water het meer suiker', 'Warm water has more sugar'], ['Suiker word in warm water kleiner gemaak', 'Sugar is made smaller in warm water'], ['Warm water is swaarder', 'Warm water is heavier']], ['Vinniger deeltjies breek die suiker vinniger uitmekaar.', 'Faster particles break the sugar apart faster.']),
    q(2, ['Watter toestand laat suiker die stadigste oplos?', 'Which condition makes sugar dissolve the slowest?'], ['Een groot klont in koue water sonder roer', 'One big lump in cold water with no stirring'], [['Poeiersuiker in warm water met roer', 'Powdered sugar in warm water with stirring'], ['Fyn suiker in warm water', 'Fine sugar in warm water'], ['Suiker in warm water met roer', 'Sugar in warm water with stirring']], ['Alle drie vertragende faktore is daar.', 'All three slowing factors are present.']),
    q(3, ['’n Beker bevat ystervylsel, sand en sout (droog). Watter volgorde van stappe werk die beste?', 'A cup holds iron filings, sand and salt (dry). Which order of steps works best?'], ['Magneet, water byvoeg en filtreer, dan verdamp', 'Magnet, add water and filter, then evaporate'], [['Verdamp, magneet, filtreer', 'Evaporate, magnet, filter'], ['Filtreer, magneet, verdamp', 'Filter, magnet, evaporate'], ['Water byvoeg, verdamp, magneet', 'Add water, evaporate, magnet']], ['Eers die droë ystervylsel uit, dan die sand met ’n filter, en uiteindelik die sout deur verdamping.', 'First the dry iron out, then the sand with a filter, and finally the salt by evaporation.']),
    q(3, ['Jy wil skoon sout uit modderige seewater kry. Wat doen jy?', 'You want clean salt from muddy sea water. What do you do?'], ['Filtreer eers, dan verdamp', 'Filter first, then evaporate'], [['Verdamp eers, dan filtreer', 'Evaporate first, then filter'], ['Net filtreer', 'Only filter'], ['Net met ’n magneet', 'Only use a magnet']], ['Filter hou die modder terug; verdamping gee die sout.', 'The filter holds back the mud; evaporation gives the salt.']),
    q(3, ['’n Swart ink-kolletjie op nat papier skei in blou, geel en rooi. Wat wys dit?', 'A black ink dot on wet paper separates into blue, yellow and red. What does this show?'], ['Die swart ink was ’n mengsel van kleurstowwe', 'The black ink was a mixture of dyes'], [['Die papier het die kleure bygevoeg', 'The paper added the colours'], ['Die water het die ink laat verdwyn', 'The water made the ink disappear'], ['Swart ink bestaan uit net een kleur', 'Black ink consists of only one colour']], ['Verskillende kleurstowwe beweeg verskillend ver.', 'Different dyes travel different distances.']),
    q(3, ['Jy wil toets of fyn suiker vinniger oplos as growwe suiker. Wat moet dieselfde bly?', 'You want to test whether fine sugar dissolves faster than coarse sugar. What must stay the same?'], ['Temperatuur, roer, massa suiker en volume water', 'Temperature, stirring, mass of sugar and volume of water'], [['Die grootte van die suikerkorrels', 'The size of the sugar grains'], ['Net die kleur van die suiker', 'Only the colour of the sugar'], ['Niks nie', 'Nothing']], ['Net die korrelgrootte verander.', 'Only the grain size changes.']),
    q(3, ['Volgens die grafiek: hoeveel sekondes vinniger was warm, geroerde, fyn suiker as koue, ongeroerde suiker (120 s vs 15 s)?', 'According to the graph: how many seconds faster was warm, stirred, fine sugar than cold, unstirred sugar (120 s vs 15 s)?'], ['105 s', '105 s'], [['15 s', '15 s'], ['120 s', '120 s'], ['135 s', '135 s']], ['120 − 15 = 105 s.', '120 − 15 = 105 s.']),
    q(3, ['Hoekom kan jy ’n soutoplossing nie met ’n filter skei nie?', 'Why can you not separate a salt solution with a filter?'], ['Die opgeloste deeltjies is só klein dat hulle deur die papier gaan', 'The dissolved particles are so small that they go through the paper'], [['Sout is te swaar', 'Salt is too heavy'], ['Sout is ’n gas', 'Salt is a gas'], ['Filtreerpapier suig sout op', 'Filter paper soaks up salt']], ['Net onopgeloste deeltjies bly op die papier.', 'Only undissolved particles stay on the paper.']),
    q(4, ['By 20 °C kan 100 ml water omtrent 200 g suiker oplos. Jy roer 220 g in. Wat sien jy?', 'At 20 °C 100 ml of water can dissolve about 200 g of sugar. You stir in 220 g. What do you see?'], ['Omtrent 20 g bly onopgelos op die bodem', 'About 20 g stays undissolved on the bottom'], [['Alles los op', 'Everything dissolves'], ['Al 220 g bly onopgelos', 'All 220 g stays undissolved'], ['Die water verander in suiker', 'The water turns into sugar']], ['220 − 200 = 20 g te veel.', '220 − 200 = 20 g too much.']),
    q(4, ['Dieselfde mengsel (220 g suiker in 100 ml) word verhit tot 50 °C, waar omtrent 260 g kan oplos. Wat gebeur met die 20 g?', 'The same mixture (220 g of sugar in 100 ml) is heated to 50 °C, where about 260 g can dissolve. What happens to the 20 g?'], ['Dit los ook op', 'It dissolves too'], [['Dit bly onopgelos', 'It stays undissolved'], ['Dit verdamp', 'It evaporates'], ['Dit word sout', 'It turns into salt']], ['By 50 °C is 220 g minder as die 260 g wat dit kan hou.', 'At 50 °C, 220 g is less than the 260 g it can hold.']),
    q(4, ['Jy wil sout-kristalle uit soutwater kry. Sout se oplosbaarheid verander amper nie met temperatuur nie. Wat werk die beste?', 'You want salt crystals from salt water. Salt’s solubility hardly changes with temperature. What works best?'], ['Die water laat verdamp', 'Letting the water evaporate'], [['Die oplossing in die yskas afkoel', 'Cooling the solution in the fridge'], ['Nog sout byvoeg', 'Adding more salt'], ['Die oplossing skud', 'Shaking the solution']], ['Afkoeling laat maar min sout uitkristalliseer.', 'Cooling lets very little salt crystallise out.']),
    q(4, ['’n Koeldrank is in ’n warm kar gelaat en spuit baie as dit oopgemaak word. Hoekom?', 'A cooldrink was left in a hot car and sprays a lot when opened. Why?'], ['Gas los swakker op in warm vloeistof, so meer ontsnap', 'Gas dissolves less well in warm liquid, so more escapes'], [['Warm vloeistof het meer suiker', 'Warm liquid has more sugar'], ['Koue vloeistof maak gas', 'Cold liquid makes gas'], ['Die bottel krimp altyd', 'The bottle always shrinks']], ['Minder gas kan opgelos bly by hoër temperatuur.', 'Less gas can stay dissolved at a higher temperature.']),
    q(4, ['Op filtreerpapier beweeg geel 6 cm, rooi 4 cm en blou 2 cm. Watter kleurstof word die maklikste deur die water saamgeneem?', 'On filter paper yellow moves 6 cm, red 4 cm and blue 2 cm. Which dye is carried along most easily by the water?'], ['Geel', 'Yellow'], [['Rooi', 'Red'], ['Blou', 'Blue'], ['Hulle ewe maklik', 'They are all equally easy']], ['Dit beweeg die verste.', 'It travels the furthest.']),
    q(5, ['’n Versadigde oplossing met 260 g suiker in 100 ml by 50 °C word afgekoel tot 20 °C, waar 200 g oplos. Wat gebeur?', 'A saturated solution with 260 g of sugar in 100 ml at 50 °C is cooled to 20 °C, where 200 g dissolves. What happens?'], ['Omtrent 60 g suikerkristalle vorm', 'About 60 g of sugar crystals form'], [['Niks nie', 'Nothing'], ['Al die suiker bly opgelos en meer los op', 'All the sugar stays dissolved and more dissolves'], ['Omtrent 200 g kristalle vorm', 'About 200 g of crystals form']], ['260 − 200 = 60 g kan nie meer opgelos bly nie.', '260 − 200 = 60 g can no longer stay dissolved.']),
    q(5, ['100 ml water by 50 °C bevat 130 g suiker. Dit word tot 20 °C afgekoel (waar omtrent 200 g oplos). Sal kristalle vorm?', '100 ml of water at 50 °C contains 130 g of sugar. It is cooled to 20 °C (where about 200 g dissolves). Will crystals form?'], ['Nee, want 130 g is minder as die 200 g wat dit kan hou', 'No, because 130 g is less than the 200 g it can hold'], [['Ja, 130 g kristalle', 'Yes, 130 g of crystals'], ['Ja, 70 g kristalle', 'Yes, 70 g of crystals'], ['Ja, want afkoel veroorsaak altyd kristalle', 'Yes, because cooling always causes crystals']], ['Dit is nog nie versadig nie.', 'It is not yet saturated.']),
    q(5, ['’n Versadigde suikeroplossing staan in die Karoo: warm gedurende die dag, koud snags. Hoekom is daar soggens kristalle op die bodem?', 'A saturated sugar solution stands in the Karoo: warm during the day, cold at night. Why are there crystals on the bottom in the morning?'], ['Die koue nag het die oplosbaarheid verlaag, so die ekstra suiker het gekristalliseer', 'The cold night lowered the solubility, so the extra sugar crystallised'], [['Die son het suiker bygevoeg', 'The sun added sugar'], ['Die water het in suiker verander', 'The water turned into sugar'], ['Kristalle vorm net by hitte', 'Crystals only form in heat']], ['By ’n laer temperatuur kan minder suiker opgelos bly.', 'At a lower temperature less sugar can stay dissolved.']),
  ],
};

export const UNITS_SCIENCE3: Unit[] = [U14, U15, U16, U17, U18, U19, U20, U21, U22, U23, U24];
