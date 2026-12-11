// Geography course, coverage unit 37 (CAPS Gr 5 Term 3: weather maps in the media and reading a forecast).
import { B } from './kit';
import type { Ask, Unit } from './kit';

type S = [string, string];
const A = (hard: 1 | 2 | 3 | 4 | 5, q: S, a: S, w: [S, S, S], why: S, pic?: string): Ask => ({
  q: B(q[0], q[1]),
  a: B(a[0], a[1]),
  wrong: [B(w[0][0], w[0][1]), B(w[1][0], w[1][1]), B(w[2][0], w[2][1])],
  why: B(why[0], why[1]),
  hard,
  ...(pic ? { pic } : {}),
});

const P = (x: number, y: number, r: number, f: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#333" stroke-width="2"/>`;
const PO = (pts: string, f: string) => `<polygon points="${pts}" fill="${f}" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`;

const SA = '41,159 53,186 70,215 78,243 72,257 80,278 104,289 125,285 156,272 198,274 234,266 261,259 293,238 324,211 349,186 374,157 385,123 368,121 364,102 351,98 353,62 356,45 324,26 303,24 282,33 261,54 230,89 209,100 177,89 131,83 114,79 114,157 93,157 76,163 62,159';
const LES = '301,171 276,159 261,171 274,194 299,190 309,178';
const sun = (x: number, y: number) => `<g stroke="#333" stroke-width="2"><path d="M${x} ${y - 20} V${y - 14} M${x} ${y + 14} V${y + 20} M${x - 20} ${y} H${x - 14} M${x + 14} ${y} H${x + 20} M${x - 14} ${y - 14} l4 4 M${x + 14} ${y + 14} l-4 -4 M${x + 14} ${y - 14} l-4 4 M${x - 14} ${y + 14} l4 -4" fill="none"/></g>` + P(x, y, 9, '#ffd54f');
const cloud = (x: number, y: number, f = '#ffffff') => `<ellipse cx="${x}" cy="${y}" rx="20" ry="9" fill="${f}" stroke="#333" stroke-width="2"/><circle cx="${x - 6}" cy="${y - 7}" r="8" fill="${f}" stroke="#333" stroke-width="2"/><circle cx="${x + 7}" cy="${y - 5}" r="6" fill="${f}" stroke="#333" stroke-width="2"/>`;
const drops = (x: number, y: number) => `<path d="M${x - 10} ${y + 12} l-3 8 M${x} ${y + 12} l-3 8 M${x + 10} ${y + 12} l-3 8" stroke="#1976d2" stroke-width="3" stroke-linecap="round" fill="none"/>`;
const bolt = (x: number, y: number) => `<path d="M${x + 2} ${y + 10} l-7 10 h6 l-4 10 l11 -14 h-6 l4 -6 Z" fill="#fdd835" stroke="#333" stroke-width="1.5"/>`;
const wind = (x: number, y: number) => `<path d="M${x - 18} ${y - 4} H${x + 14} M${x - 18} ${y + 6} H${x + 6} M${x + 8} ${y - 10} l8 6 l-8 6" stroke="#333" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

const u37: Unit = {
  id: 'geo-weather-forecast',
  title: B('Weerkaarte en voorspellings lees', 'Reading weather maps and forecasts'),
  blurb: B('Die weerman wys ’n kaart vol simbole. Wat sê dit vir môre se piekniek?', 'The weatherman shows a map full of symbols. What does it say about tomorrow’s picnic?'),
  pic: 'sun-behind-cloud',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 3, subject: 'Social Sciences', topic: 'Geography: Weather, climate and vegetation of South Africa (weather maps in the media, how weather affects daily life)' }],
  pages: [
    {
      title: B('Weersimbole', 'Weather symbols'),
      pic: 'sun-behind-cloud',
      text: B(
        'Op weerkaarte gebruik ons simbole in plaas van woorde. ’n Son beteken helder en sonnig. ’n Son agter ’n wolk is deels bewolk. ’n Wolk alleen is bewolk. ’n Wolk met druppels is reën. ’n Wolk met ’n weerligstraal is donderstorm. ’n Pyl wys die windrigting.\n\nBy die simbool staan gewoonlik twee getalle: die laagste temperatuur (snags) en die hoogste (bedags), in °C. Byvoorbeeld 12/26 beteken 12 °C as laagste en 26 °C as hoogste.',
        'On weather maps we use symbols instead of words. A sun means clear and sunny. A sun behind a cloud is partly cloudy. A cloud alone is cloudy. A cloud with drops is rain. A cloud with a lightning bolt is a thunderstorm. An arrow shows the wind direction.\n\nNext to the symbol there are usually two numbers: the lowest temperature (at night) and the highest (by day), in °C. For example 12/26 means a low of 12 °C and a high of 26 °C.',
      ),
    },
    {
      title: B('’n Voorspelling lees', 'Reading a forecast'),
      pic: 'memo',
      text: B(
        'Hier is ’n voorbeeld van ’n voorspelling vir môre: Kaapstad: 14/22 °C, deels bewolk. Johannesburg: 12/26 °C, sonnig. Durban: 18/24 °C, reën. Bloemfontein: 9/27 °C, helder. Polokwane: 13/29 °C, donderstorms. Gqeberha: 15/21 °C, winderig.\n\nKyk watter plek die warmste is (Polokwane, 29 °C) en die koudste (Bloemfontein, 9 °C). Die temperatuurreeks van ’n plek is die verskil tussen die hoogste en laagste: Johannesburg 26 − 12 = 14 °C. ’n Reënjas is nodig in Durban, en ’n sonhoed in Johannesburg.',
        'Here is an example of a forecast for tomorrow: Cape Town: 14/22 °C, partly cloudy. Johannesburg: 12/26 °C, sunny. Durban: 18/24 °C, rain. Bloemfontein: 9/27 °C, clear. Polokwane: 13/29 °C, thunderstorms. Gqeberha: 15/21 °C, windy.\n\nLook for which place is warmest (Polokwane, 29 °C) and coldest (Bloemfontein, 9 °C). A place’s temperature range is the difference between the highest and the lowest: Johannesburg 26 − 12 = 14 °C. A raincoat is needed in Durban, and a sun hat in Johannesburg.',
      ),
    },
    {
      title: B('Die weerkaart van Suid-Afrika', 'The weather map of South Africa'),
      pic: 'world-map',
      diagram: {
        svg:
          `<rect width="400" height="300" fill="#d6ecf8"/>` + PO(SA, '#f6ecc9') + PO(LES, '#fffdf5') +
          cloud(80, 262) + sun(70, 252) +
          sun(280, 108) +
          cloud(343, 180) + drops(343, 180) +
          sun(243, 168) +
          cloud(311, 55) + bolt(311, 55) +
          wind(225, 258),
        parts: [
          { id: 'ct', x: 80, y: 262, name: B('Kaapstad: deels bewolk', 'Cape Town: partly cloudy'), info: B('14/22 °C. ’n Son agter ’n wolk: son én wolke.', '14/22 °C. A sun behind a cloud: sun and clouds.') },
          { id: 'jhb', x: 280, y: 108, name: B('Johannesburg: sonnig', 'Johannesburg: sunny'), info: B('12/26 °C. Dit is helder en droog.', '12/26 °C. It is clear and dry.') },
          { id: 'dbn', x: 343, y: 180, name: B('Durban: reën', 'Durban: rain'), info: B('18/24 °C. Die druppels beteken dit reën.', '18/24 °C. The drops mean it is raining.') },
          { id: 'bfn', x: 243, y: 168, name: B('Bloemfontein: helder', 'Bloemfontein: clear'), info: B('9/27 °C. Dit is helder, met ’n koue nag en ’n warm dag.', '9/27 °C. It is clear, with a cold night and a warm day.') },
          { id: 'plk', x: 311, y: 55, name: B('Polokwane: donderstorms', 'Polokwane: thunderstorms'), info: B('13/29 °C. Die weerligstraal wys donderstorms.', '13/29 °C. The lightning bolt shows thunderstorms.') },
          { id: 'gq', x: 225, y: 258, name: B('Gqeberha: winderig', 'Gqeberha: windy'), info: B('15/21 °C. Die pyl wys dat dit waai.', '15/21 °C. The arrow shows that it is windy.') },
        ],
      },
      text: B(
        'Op ’n weerkaart van Suid-Afrika sit die simbole by die dorpe en stede. Jy sien in een oogopslag waar dit reën, waar die son skyn en waar dit waai. Kyk eers na die sleutel, want kaarte gebruik effens verskillende simbole.\n\nVergelyk plekke: die weer in die noordooste is anders as in die suidweste. ’n Weerkaart wys ook die wind: ’n pyl wys na waar die wind heen waai, maar ons noem die rigting waarvandaan dit kom.',
        'On a weather map of South Africa the symbols sit at the towns and cities. You see at a glance where it is raining, where the sun shines and where it is windy. First look at the key, because maps use slightly different symbols.\n\nCompare places: the weather in the north-east is different from the south-west. A weather map also shows the wind: an arrow points to where the wind is blowing, but we name the direction it comes from.',
      ),
    },
    {
      title: B('Waarskuwings en hoe voorspellings gemaak word', 'Warnings and how forecasts are made'),
      pic: 'warning',
      text: B(
        'Weervoorspellers gebruik weerstasies, satelliete en radar om te sien wat die lug doen. Rekenaars help om te voorspel wat volg. Die Suid-Afrikaanse Weerdiens (SAWD) stel voorspellings en waarskuwings op, wat op die radio, TV, foon en koerante verskyn.\n\nVoorspellings vir die volgende een tot drie dae is gewoonlik betroubaarder as vir twee weke vooruit. Ernstige waarskuwings is vir swaar reën, hael, sterk wind en weerlig. Weet wat om te doen: bly weg van oop plekke, rivierdrifte en groot bome tydens ’n storm.',
        'Forecasters use weather stations, satellites and radar to see what the sky is doing. Computers help to predict what follows. The South African Weather Service (SAWS) prepares forecasts and warnings, which appear on radio, TV, phones and in newspapers.\n\nForecasts for the next one to three days are usually more reliable than for two weeks ahead. Severe warnings are for heavy rain, hail, strong wind and lightning. Know what to do: stay away from open places, river crossings and big trees during a storm.',
      ),
    },
  ],
  asks: [
    A(1, ['Wat beteken ’n wolk met druppels op ’n weerkaart?', 'What does a cloud with drops mean on a weather map?'], ['Reën', 'Rain'], [['Sneeu', 'Snow'], ['Mis', 'Fog'], ['Helder lug', 'Clear sky']], ['Druppels wys dat dit reën.', 'Drops show that it rains.']),
    A(1, ['Wat beteken ’n son op ’n weerkaart?', 'What does a sun mean on a weather map?'], ['Helder en sonnig', 'Clear and sunny'], [['Dit reën swaar', 'It is raining heavily'], ['Dit is baie bewolk', 'It is very cloudy'], ['Dit waai sterk', 'The wind is blowing hard']], ['Die son is die simbool vir sonnig.', 'The sun is the symbol for sunny.']),
    A(1, ['Wat beteken 12/26 °C?', 'What does 12/26 °C mean?'], ['Laagste 12 °C, hoogste 26 °C', 'Low of 12 °C, high of 26 °C'], [['Gemiddeld 12 °C met 26 mm reën', 'Average of 12 °C with 26 mm of rain'], ['Hoogste 12 °C, laagste 26 °C', 'High of 12 °C, low of 26 °C'], ['Dit is 12 van die 26 dae', 'It is 12 of the 26 days']], ['Die eerste getal is die laagste, die tweede die hoogste.', 'The first number is the lowest, the second the highest.']),
    A(1, ['Wat wys die pyl op ’n weerkaart?', 'What does the arrow on a weather map show?'], ['Die windrigting', 'The wind direction'], [['Waar die son opkom', 'Where the sun rises'], ['Die weg na die naaste dorp', 'The way to the nearest town'], ['Hoe warm dit is', 'How warm it is']], ['Die pyl wys dat dit waai.', 'The arrow shows that it is windy.']),
    A(2, ['In die voorspelling is Johannesburg 12/26 °C. Wat is die hoogste temperatuur?', 'In the forecast Johannesburg is 12/26 °C. What is the highest temperature?'], ['26 °C', '26 °C'], [['12 °C', '12 °C'], ['14 °C', '14 °C'], ['38 °C', '38 °C']], ['Die tweede getal is die hoogste.', 'The second number is the highest.']),
    A(2, ['Watter stad het donderstorms voorspel, volgens die voorbeeld?', 'Which city has thunderstorms forecast, according to the example?'], ['Polokwane', 'Polokwane'], [['Kaapstad', 'Cape Town'], ['Bloemfontein', 'Bloemfontein'], ['Johannesburg', 'Johannesburg']], ['Polokwane het 13/29 °C en donderstorms.', 'Polokwane has 13/29 °C and thunderstorms.']),
    A(2, ['Waar is ’n reënjas die nodigste volgens die voorspelling?', 'Where is a raincoat most needed according to the forecast?'], ['Durban', 'Durban'], [['Johannesburg', 'Johannesburg'], ['Bloemfontein', 'Bloemfontein'], ['Kaapstad', 'Cape Town']], ['Durban het reën.', 'Durban has rain.']),
    A(2, ['Watter stad is die koudste, volgens die voorbeeld?', 'Which place is coldest according to the example?'], ['Bloemfontein, met 9 °C as laagste', 'Bloemfontein, with a low of 9 °C'], [['Durban, met 18 °C as laagste en reën die hele dag', 'Durban, with a low of 18 °C and rain all day'], ['Polokwane, met 29 °C as hoogste', 'Polokwane, with a high of 29 °C'], ['Kaapstad, met 22 °C as hoogste', 'Cape Town, with a high of 22 °C']], ['9 is die laagste getal van al die lae.', '9 is the lowest of all the lows.']),
    A(2, ['Wat gebruik weervoorspellers om te sien wat die lug doen?', 'What do forecasters use to see what the sky is doing?'], ['Weerstasies, satelliete en radar', 'Weather stations, satellites and radar'], [['Net die grappe en raaisels in die koerant', 'Only the jokes and the puzzles in the newspaper'], ['’n Kompas en ’n klok', 'A compass and a clock'], ['Die kleur van die grond', 'The colour of the ground']], ['Instrumente meet wind, temperatuur en reën.', 'Instruments measure wind, temperature and rain.']),
    A(2, ['Wie gee in Suid-Afrika voorspellings en waarskuwings uit?', 'Who issues forecasts and warnings in South Africa?'], ['Die Suid-Afrikaanse Weerdiens', 'The South African Weather Service'], [['Die Suid-Afrikaanse Reserwebank in Pretoria', 'The South African Reserve Bank in Pretoria'], ['Die Nasionale Sokkerliga', 'The National Soccer League'], ['Die Departement van Vervoer', 'The Department of Transport']], ['SAWD is die weerdiens.', 'SAWS is the weather service.']),
    A(3, ['Wat is die temperatuurreeks van Bloemfontein: 9/27 °C?', 'What is the temperature range of Bloemfontein: 9/27 °C?'], ['18 °C', '18 °C'], [['9 °C', '9 °C'], ['36 °C', '36 °C'], ['27 °C', '27 °C']], ['27 − 9 = 18.', '27 − 9 = 18.']),
    A(3, ['Watter stad het die grootste temperatuurreeks, Johannesburg (12/26) of Kaapstad (14/22)?', 'Which city has the larger temperature range, Johannesburg (12/26) or Cape Town (14/22)?'], ['Johannesburg, met 14 °C', 'Johannesburg, with 14 °C'], [['Kaapstad, met 8 °C', 'Cape Town, with 8 °C'], ['Albei ewe groot', 'Both equally large'], ['Johannesburg, met 12 °C', 'Johannesburg, with 12 °C']], ['26 − 12 = 14 en 22 − 14 = 8.', '26 − 12 = 14 and 22 − 14 = 8.']),
    A(3, ['Hoekom moet jy die sleutel op ’n weerkaart lees?', 'Why should you read the key on a weather map?'], ['Kaarte kan effens verskillende simbole gebruik', 'Maps can use slightly different symbols'], [['Die sleutel wys waar al die winkels in die dorp is', 'The key shows where all the shops in town are'], ['Die sleutel is net vir kinders', 'The key is only for children'], ['Die sleutel voorspel die weer self', 'The key predicts the weather itself']], ['Die sleutel verduidelik die simbole.', 'The key explains the symbols.']),
    A(3, ['Waarom is ’n voorspelling vir môre gewoonlik betroubaarder as een vir twee weke vooruit?', 'Why is a forecast for tomorrow usually more reliable than one for two weeks ahead?'], ['Hoe verder vooruit, hoe moeiliker om te voorspel', 'The further ahead, the harder to predict'], [['Die weer verander glad nooit vir die dag van môre nie', 'The weather never changes at all for tomorrow'], ['Voorspellers weet net van môre', 'Forecasters only know about tomorrow'], ['Twee weke is te kort om te meet', 'Two weeks is too short to measure']], ['Klein veranderinge groei oor tyd.', 'Small changes grow over time.']),
    A(3, ['Wat sê ’n wind wat uit die noorde waai?', 'What does a wind that blows from the north tell you?'], ['Dit kom van die noorde en waai na die suide', 'It comes from the north and blows towards the south'], [['Dit kom van die suide en waai na die noorde', 'It comes from the south and blows towards the north'], ['Dit waai na die weste toe', 'It blows towards the west'], ['Dit waai nie vanself nie', 'It does not blow by itself']], ['Ons noem die wind na waar dit vandaan kom.', 'We name the wind after where it comes from.']),
    A(3, ['Wat moet jy tydens ’n weerligstorm vermy?', 'What should you avoid during a lightning storm?'], ['Oop plekke en groot, alleenstaande bome', 'Open places and big, lone trees'], [['Binne ’n stewige, geslote gebou', 'Inside a strong, closed building'], ['Binne ’n geslote motor met die vensters toe', 'Inside a closed car with the windows up'], ['Om die waarskuwing te lees', 'Reading the warning']], ['Weerlig tref die hoogste punt.', 'Lightning strikes the highest point.']),
    A(4, ['’n Skool beplan ’n sportdag. Voorspelling: 20/30 °C, donderstorms oor die middag. Wat is die beste plan?', 'A school plans a sports day. Forecast: 20/30 °C, thunderstorms in the afternoon. What is the best plan?'], ['Hou dit soggens, gaan dan binne', 'Hold it in the morning, then go inside'], [['Hou dit die hele middag buite in die donderstorm', 'Hold it outside all afternoon in the thunderstorm'], ['Ignoreer die voorspelling', 'Ignore the forecast'], ['Skuil onder ’n groot boom', 'Shelter under a big tree']], ['Donderstorms kom in die middag; vroeg is veiliger.', 'Thunderstorms come in the afternoon; early is safer.']),
    A(4, ['’n Kaart wys Durban met reën en Bloemfontein met ’n son. Wat kan jy sê?', 'A map shows Durban with rain and Bloemfontein with a sun. What can you say?'], ['Dit reën in Durban, maar Bloemfontein is helder', 'It rains in Durban, but Bloemfontein is clear'], [['Albei plekke het reën en donderstorms', 'Both places have rain and thunderstorms'], ['Albei plekke het die hele dag sonskyn', 'Both places have sunshine all day long'], ['Daar is geen weer in Bloemfontein', 'There is no weather in Bloemfontein']], ['Weer verskil van plek tot plek.', 'Weather differs from place to place.']),
    A(4, ['Wat sê dit as ’n weerkaart ’n wolk met ’n weerligstraal en 13/29 °C wys?', 'What does it mean if a weather map shows a cloud with a lightning bolt and 13/29 °C?'], ['Dit is warm met donderstorms', 'It is warm with thunderstorms'], [['Dit is koud en dit sneeu baie', 'It is cold and snowing'], ['Dit is 13 °C hoër as 29 °C', 'It is 13 °C higher than 29 °C'], ['Dit is helder en droog', 'It is clear and dry']], ['29 °C is warm; die bolt is ’n donderstorm.', '29 °C is warm; the bolt is a thunderstorm.']),
    A(4, ['Die hoogste is 25 °C en die laagste 7 °C. Wat is die gemiddelde van die twee?', 'The highest is 25 °C and the lowest 7 °C. What is the average of the two?'], ['16 °C', '16 °C'], [['18 °C', '18 °C'], ['32 °C', '32 °C'], ['12 °C', '12 °C']], ['(25 + 7) ÷ 2 = 16.', '(25 + 7) ÷ 2 = 16.']),
    A(4, ['Hoekom is dit nuttig om verskeie dae se voorspellings te vergelyk met wat werklik gebeur?', 'Why is it useful to compare several days’ forecasts with what actually happens?'], ['Jy sien hoe akkuraat voorspellings is', 'You see how accurate forecasts are'], [['Voorspellings is altyd reg en nooit verkeerd', 'Forecasts are always right'], ['Jy kan die weer self verander', 'You can change the weather yourself'], ['Dit maak die dag korter', 'It makes the day shorter']], ['Dit is deel van ’n weerprojek.', 'It is part of a weather project.']),
    A(5, ['Die voorspelling sê “reën, 80% waarskynlikheid”. Wat beteken dit?', 'The forecast says “rain, 80% chance”. What does it mean?'], ['Dit sal waarskynlik reën, maar nie seker nie', 'It will probably rain, but not for certain'], [['Dit reën presies 80 mm gedurende die dag', 'It rains exactly 80 mm during the day'], ['Dit reën vir 80% van al die ure van die hele dag lank', 'It rains for 80% of the hours of the day'], ['Dit sal beslis glad nie môre reën nie', 'It will certainly not rain at all tomorrow']], ['Kans beteken hoe waarskynlik, nie hoeveel nie.', 'Chance means how likely, not how much.']),
    A(5, ['’n Boer sien ’n voorspelling van hael môre in sy vrugteboorde. Wat kan hy doen?', 'A farmer sees a forecast of hail tomorrow in his fruit orchards. What can he do?'], ['Haelnette oopmaak en diere skuil', 'Put up hail nets and shelter the animals'], [['Niks, want hael maak vrugte baie beter', 'Nothing at all, because hail makes fruit better'], ['Al die vrugte onryp pluk', 'Pick all the fruit unripe'], ['Die bome omkap', 'Chop down the trees']], ['Voorspellings help boere om hul oes te beskerm.', 'Forecasts help farmers to protect their crops.']),
    A(5, ['Twee weerkaarte: A wys Durban 18/24 °C reën; B wys Durban 8/16 °C reën. Wat kan jy sê?', 'Two weather maps: A shows Durban 18/24 °C rain; B shows Durban 8/16 °C rain. What can you say?'], ['Albei het reën, maar B is baie koeler', 'Both have rain, but B’s day is much cooler'], [['Albei plekke is op albei dae ewe warm', 'Both places are equally warm on both of the days'], ['A is baie koeler as B op daardie dag', 'A is a lot cooler than B on that day'], ['B het glad geen reën op daardie dag nie', 'B has no rain at all on that day']], ['Vergelyk beide die simbole en die getalle.', 'Compare both the symbols and the numbers.']),
  ],
};

export const UNITS_GEOGRAPHY33: Unit[] = [u37];
