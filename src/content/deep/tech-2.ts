// Course "tech" (Technology and computing), units 7-13: renewable energy, food, textiles, computers, coding, algorithms, internet.
import { B } from './kit';
import type { Ask, Both, Unit } from './kit';

type P = [string, string];
const W = (x: P): Both => B(x[0], x[1]);
/** A compact question: hardness, question, right answer, three wrong answers, why, optional picture. */
const A = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  q: W(q), a: W(a), wrong: [W(w[0]), W(w[1]), W(w[2])], why: W(why), hard, ...(pic ? { pic } : {}),
});

/** an arrow from (x1,y1) to (x2,y2) with a head at the end */
const arrow = (x1: number, y1: number, x2: number, y2: number, col = '#666', head = 9): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hx = (d: number) => (x2 - head * Math.cos(ang + d)).toFixed(1);
  const hy = (d: number) => (y2 - head * Math.sin(ang + d)).toFixed(1);
  return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 4 * Math.cos(ang)).toFixed(1)}" y2="${(y2 - 4 * Math.sin(ang)).toFixed(1)}" stroke="${col}" stroke-width="3"/>` +
    `<polygon points="${x2},${y2} ${hx(0.45)},${hy(0.45)} ${hx(-0.45)},${hy(-0.45)}" fill="${col}"/>`;
};

const box = (x: number, y: number, w: number, h: number, fill: string, rx = 6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="#333" stroke-width="2"/>`;

// ---------- diagram: parts of a computer ----------
const computerSvg = `${arrow(95, 145, 150, 145)}${arrow(250, 145, 305, 145)}
${arrow(190, 105, 190, 70)}${arrow(210, 70, 210, 105)}${arrow(190, 230, 190, 185)}${arrow(210, 185, 210, 230)}
${box(15, 110, 80, 70, '#bbdefb')}
<rect x="25" y="140" width="60" height="30" rx="3" fill="#fff" stroke="#333" stroke-width="2"/><path d="M33 148 h44 M33 155 h44 M40 162 h30" stroke="#777" stroke-width="3" stroke-dasharray="4 3"/>
${box(150, 105, 100, 80, '#c8e6c9')}
<rect x="175" y="120" width="50" height="50" rx="4" fill="#fff9c4" stroke="#333" stroke-width="2"/><path d="M185 112 v8 M200 112 v8 M215 112 v8 M185 170 v8 M200 170 v8 M215 170 v8 M167 135 h8 M167 155 h8 M225 135 h8 M225 155 h8" stroke="#333" stroke-width="3"/>
${box(160, 20, 80, 50, '#ffe0b2')}<path d="M172 40 h56 M172 52 h56" stroke="#8d6e63" stroke-width="5" stroke-dasharray="8 4"/>
${box(160, 230, 80, 50, '#e1bee7')}<ellipse cx="200" cy="255" rx="26" ry="14" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="200" cy="255" r="4" fill="#333"/>
${box(305, 110, 80, 70, '#f8bbd0')}
<rect x="318" y="120" width="54" height="36" rx="3" fill="#e3f2fd" stroke="#333" stroke-width="2"/><path d="M345 156 v10 M333 166 h24" stroke="#333" stroke-width="3"/>`;

// ---------- diagram: a flowchart ----------
const flowSvg = `<line x1="200" y1="43" x2="200" y2="56" stroke="#666" stroke-width="3"/>${arrow(200, 43, 200, 60)}
<polyline points="130,100 80,100 80,152" fill="none" stroke="#666" stroke-width="3"/>${arrow(80, 140, 80, 160)}
<polyline points="270,100 320,100 320,152" fill="none" stroke="#666" stroke-width="3"/>${arrow(320, 140, 320, 160)}
<polyline points="80,200 80,265 148,265" fill="none" stroke="#666" stroke-width="3"/>${arrow(130, 265, 155, 265)}
<polyline points="320,200 320,265 252,265" fill="none" stroke="#666" stroke-width="3"/>${arrow(270, 265, 245, 265)}
<ellipse cx="200" cy="25" rx="45" ry="18" fill="#c8e6c9" stroke="#333" stroke-width="2"/>
<polygon points="200,60 270,100 200,140 130,100" fill="#fff9c4" stroke="#333" stroke-width="2"/>
${box(30, 160, 100, 40, '#bbdefb')}${box(270, 160, 100, 40, '#ffe0b2')}
<ellipse cx="200" cy="265" rx="45" ry="18" fill="#f8bbd0" stroke="#333" stroke-width="2"/>`;

// ---------- diagram: the internet ----------
const netSvg = `<line x1="75" y1="70" x2="120" y2="130" stroke="#666" stroke-width="3"/><line x1="60" y1="190" x2="125" y2="145" stroke="#666" stroke-width="3"/>
<line x1="180" y1="135" x2="237" y2="135" stroke="#666" stroke-width="4"/><line x1="293" y1="135" x2="330" y2="135" stroke="#666" stroke-width="4"/>
${box(25, 50, 50, 35, '#e3f2fd', 3)}<rect x="15" y="85" width="70" height="8" rx="3" fill="#b0bec5" stroke="#333" stroke-width="2"/>
${box(40, 165, 22, 45, '#e3f2fd', 5)}
${box(120, 120, 60, 30, '#c8e6c9', 4)}<path d="M135 120 v-22 M165 120 v-22" stroke="#333" stroke-width="3"/><circle cx="135" cy="98" r="4" fill="#e53935"/><circle cx="165" cy="98" r="4" fill="#e53935"/>
<g stroke="#333" stroke-width="2"><circle cx="243" cy="142" r="20" fill="#e1f5fe"/><circle cx="268" cy="125" r="26" fill="#e1f5fe"/><circle cx="291" cy="142" r="18" fill="#e1f5fe"/></g>
<rect x="241" y="130" width="50" height="30" fill="#e1f5fe"/><path d="M243 162 h46" stroke="#333" stroke-width="2"/>
${box(330, 90, 44, 110, '#ffe0b2', 4)}<path d="M334 115 h36 M334 140 h36 M334 165 h36" stroke="#333" stroke-width="2"/><circle cx="342" cy="102" r="3" fill="#2e7d32"/><circle cx="342" cy="127" r="3" fill="#2e7d32"/><circle cx="342" cy="152" r="3" fill="#2e7d32"/>`;

export const UNITS_TECH2: Unit[] = [
  // =====================================================================
  {
    id: 'tech-energy',
    title: B('Hernubare energie-tegnologie', 'Renewable energy technology'),
    blurb: B('Hoe maak ons elektrisiteit uit son, wind en water, en wat is beurtkrag?', 'How do we make electricity from sun, wind and water, and what is load-shedding?'),
    pic: 'sun-with-face',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('Hernubaar en nie-hernubaar', 'Renewable and non-renewable'),
        pic: 'factory',
        text: B(
          'Ons het energie nodig vir ligte, kosmaak, vervoer en fabrieke. Nie-hernubare energie kom van bronne wat opraak, soos steenkool, olie en gas. Dit neem miljoene jare om te vorm. Wanneer ons dit verbrand, kom koolstofdioksied in die lug, wat bydra tot klimaatverandering.\n\nHernubare energie kom van bronne wat nie opraak nie: son, wind, vloeiende water en plantafval. In Suid-Afrika kom nog ongeveer vier vyfdes van ons elektrisiteit van steenkool, maar dit verander.',
          'We need energy for lights, cooking, transport and factories. Non-renewable energy comes from sources that run out, like coal, oil and gas. They take millions of years to form. When we burn them, carbon dioxide enters the air, which adds to climate change.\n\nRenewable energy comes from sources that do not run out: sun, wind, flowing water and plant waste. In South Africa about four-fifths of our electricity still comes from coal, but this is changing.'),
      },
      {
        title: B('Sonenergie', 'Solar energy'),
        pic: 'sun-with-face',
        text: B(
          'Sonpanele (fotovoltaïese panele) verander sonlig reguit in elektrisiteit. Hulle het geen bewegende dele nie. Suid-Afrika het van die beste sonskyn ter wêreld, veral in die Noord-Kaap.\n\nNog ’n tegnologie is die sonwaterverwarmer op die dak: ’n pyp vol water warm in die son op en jy kry warm water sonder om elektrisiteit te gebruik. By gekonsentreerde sonkrag fokus spieëls sonlig op een punt om vloeistof te verhit. Die stoom draai ’n turbine, soos by die Khi Solar One-aanleg naby Upington.',
          'Solar panels (photovoltaic panels) change sunlight directly into electricity. They have no moving parts. South Africa has some of the best sunshine in the world, especially in the Northern Cape.\n\nAnother technology is the solar water heater on the roof: a pipe full of water heats in the sun and you get hot water without using electricity. In concentrated solar power, mirrors focus sunlight onto one point to heat a liquid. The steam turns a turbine, as at the Khi Solar One plant near Upington.'),
        fun: B('Een uur se sonlig wat die aarde tref, het meer energie as wat die hele mensdom in ’n jaar gebruik.', 'One hour of sunlight hitting the Earth holds more energy than all of humanity uses in a year.'),
      },
      {
        title: B('Wind en water', 'Wind and water'),
        pic: 'wind-face',
        text: B(
          'Windturbines het lemme wat deur die wind draai. Die draaiende as dryf ’n kragopwekker wat elektrisiteit maak. Windplase staan waar die wind sterk en bestendig is, soos by die kus van die Oos- en Wes-Kaap.\n\nWaterkrag gebruik vloeiende water. By ’n dam laat die opgaarwater die water deur ’n turbine val. Die Gariepdam in die Vrystaat en Noord-Kaap het ’n kragstasie. Sommige kragstasies, soos die Palmietpomp-opgaarskema, pomp water bergop as daar oortollige krag is en laat dit weer val wanneer dit nodig is, soos ’n groot battery.',
          'Wind turbines have blades that are turned by the wind. The turning shaft drives a generator that makes electricity. Wind farms stand where the wind is strong and steady, like along the coast of the Eastern and Western Cape.\n\nHydropower uses flowing water. At a dam the stored water falls through a turbine. The Gariep Dam on the Free State and Northern Cape border has a power station. Some power stations, like the Palmiet pumped storage scheme, pump water uphill when there is spare power and let it fall again when needed, like a big battery.'),
      },
      {
        title: B('Biogas', 'Biogas'),
        pic: 'seedling',
        text: B(
          'Biogas word gemaak uit plantafval, mis en kos-afval. In ’n lugdigte tenk, ’n biogas-verteerder, breek bakterieë die afval af sonder suurstof. Hulle maak ’n gas wat hoofsaaklik metaan is. Dit kan soos huisgas verbrand word om kos te kook of ’n kragopwekker te dryf.\n\nWat oorbly, is ’n ryk kompos vir tuine. Biogas is nuttig op plase en in dorpe waar beeste se mis beskikbaar is.',
          'Biogas is made from plant waste, dung and food waste. In an airtight tank, a biogas digester, bacteria break the waste down without oxygen. They make a gas that is mainly methane. It can be burned like cooking gas to cook food or to drive a generator.\n\nWhat is left is a rich compost for gardens. Biogas is useful on farms and in villages where cattle dung is available.'),
      },
      {
        title: B('REIPPPP en beurtkrag, vriendelik verduidelik', 'REIPPPP and load-shedding, kindly explained'),
        pic: 'high-voltage',
        text: B(
          'Beurtkrag is beplande kragonderbrekings wanneer die land meer elektrisiteit nodig het as wat die kragstasies kan lewer. Dit word beurte gedoen sodat die hele netwerk nie ineenstort nie. Dit is nie jou familie se skuld nie: baie ou steenkoolstasies breek soms af.\n\nIn 2011 het die regering die REIPPPP begin (Renewable Energy Independent Power Producer Procurement Programme). Private maatskappye bou wind- en sonplase en verkoop die krag aan Eskom. Dit het intussen al baie megawatts bygevoeg. Jy kan help deur ligte af te skakel, ’n sonwaterverwarmer of sonlamp te gebruik en energie te spaar.',
          'Load-shedding is planned power cuts when the country needs more electricity than the power stations can supply. It is done in turns so that the whole network does not collapse. It is not your family’s fault: many old coal stations sometimes break down.\n\nIn 2011 the government started the REIPPPP (Renewable Energy Independent Power Producer Procurement Programme). Private companies build wind and solar farms and sell the power to Eskom. It has already added many megawatts. You can help by switching lights off, using a solar water heater or solar lamp, and saving energy.'),
      },
    ],
    asks: [
      A(1, ['Watter een is hernubare energie?', 'Which one is renewable energy?'], ['Wind', 'Wind'], [['Steenkool', 'Coal'], ['Olie', 'Oil'], ['Aardgas', 'Natural gas']], ['Wind raak nooit op nie.', 'Wind never runs out.']),
      A(1, ['Wat verander sonpanele sonlig in?', 'What do solar panels change sunlight into?'], ['Elektrisiteit', 'Electricity'], [['Wind', 'Wind'], ['Steenkool', 'Coal'], ['Water', 'Water']], ['Fotovoltaïese panele maak direk elektrisiteit.', 'Photovoltaic panels make electricity directly.']),
      A(1, ['Wat draai die lemme van ’n windturbine?', 'What turns the blades of a wind turbine?'], ['Die wind', 'The wind'], [['Water', 'Water'], ['Steenkool', 'Coal'], ['Mis', 'Dung']], ['Die lemme vang die wind.', 'The blades catch the wind.']),
      A(1, ['Wat is beurtkrag?', 'What is load-shedding?'], ['Beplande kragonderbrekings in beurte', 'Planned power cuts done in turns'], [['Gratis elektrisiteit', 'Free electricity'], ['Nuwe soort battery', 'A new kind of battery'], ['Wanneer die son te warm is', 'When the sun is too hot']], ['Dit gebeur as daar nie genoeg krag is nie.', 'It happens when there is not enough power.']),

      A(2, ['Hoekom is steenkool nie hernubaar nie?', 'Why is coal not renewable?'], ['Dit neem miljoene jare om te vorm en raak op', 'It takes millions of years to form and runs out'], [['Dit is te swart', 'It is too black'], ['Dit werk net in die nag', 'It works only at night'], ['Dit kom uit die son', 'It comes from the sun']], ['Ons gebruik dit baie vinniger as wat dit vorm.', 'We use it much faster than it forms.']),
      A(2, ['Wat is die REIPPPP?', 'What is the REIPPPP?'], ['’n Program waarin private maatskappye wind- en sonplase bou en krag aan Eskom verkoop', 'A programme in which private companies build wind and solar farms and sell power to Eskom'], [['’n Nuwe soort sonpaneel', 'A new kind of solar panel'], ['’n Eskom-steenkoolmyn', 'An Eskom coal mine'], ['’n Skoolvak oor elektrisiteit', 'A school subject about electricity']], ['Dit het in 2011 begin om hernubare krag by te voeg.', 'It started in 2011 to add renewable power.']),
      A(2, ['Wat gebeur in ’n biogas-verteerder?', 'What happens in a biogas digester?'], ['Bakterieë breek afval sonder suurstof af en maak metaan', 'Bacteria break down waste without oxygen and make methane'], [['Die son verbrand die afval', 'The sun burns the waste'], ['Water word in suurstof verander', 'Water is changed into oxygen'], ['Wind blaas die afval weg', 'Wind blows the waste away']], ['Die gas is die brandstof.', 'The gas is the fuel.']),
      A(2, ['Wat doen ’n sonwaterverwarmer?', 'What does a solar water heater do?'], ['Verwarm water met sonlig sonder elektrisiteit', 'Heats water with sunlight without electricity'], [['Maak elektrisiteit uit water', 'Makes electricity from water'], ['Koel water af', 'Cools water down'], ['Maak water skoon met wind', 'Cleans water with wind']], ['Die water in die pype warm in die son op.', 'The water in the pipes heats up in the sun.']),
      A(2, ['Hoekom staan windplase aan die kus?', 'Why are wind farms placed along the coast?'], ['Die wind is daar sterk en bestendig', 'The wind there is strong and steady'], [['Daar is nie bome nie', 'There are no trees'], ['Turbines hou van sout', 'Turbines like salt'], ['Die son is daar warmer', 'The sun is warmer there']], ['Sterk, bestendige wind gee meer krag.', 'Strong, steady wind gives more power.']),
      A(2, ['Watter dam in Suid-Afrika het ’n waterkragstasie?', 'Which dam in South Africa has a hydropower station?'], ['Gariepdam', 'Gariep Dam'], [['Tafelberg', 'Table Mountain'], ['Mapungubwe', 'Mapungubwe'], ['Blyde-kloof', 'Blyde Canyon']], ['Die Gariepdam is Suid-Afrika se grootste dam.', 'The Gariep Dam is South Africa’s largest dam.']),

      A(3, ['Wat is die voordeel van sonpanele bo steenkool?', 'What is the advantage of solar panels over coal?'], ['Hulle maak nie koolstofdioksied terwyl hulle werk nie', 'They make no carbon dioxide while working'], [['Hulle werk ook in die nag', 'They also work at night'], ['Hulle het geen koste nie', 'They have no cost'], ['Hulle gebruik steenkool in die panele', 'They use coal in the panels']], ['Sonlig is gratis en skoon, maar die panele moet gemaak word.', 'Sunlight is free and clean, but the panels must be made.']),
      A(3, ['Wat is ’n nadeel van sonkrag?', 'What is a disadvantage of solar power?'], ['Panele maak nie krag in die nag nie', 'Panels make no power at night'], [['Dit maak te veel gas', 'It makes too much gas'], ['Dit gebruik die wind op', 'It uses up the wind'], ['Dit vul die lug met rook', 'It fills the air with smoke']], ['Daarom word batterye of ander bronne bygevoeg.', 'That is why batteries or other sources are added.']),
      A(3, ['Hoekom word water bergop gepomp by ’n pomp-opgaarskema?', 'Why is water pumped uphill in a pumped storage scheme?'], ['Om energie te stoor wat later gebruik word as die water val', 'To store energy that is used later when the water falls'], [['Om die water te laat verdamp', 'To make the water evaporate'], ['Om die dam te laat uitdroog', 'To make the dam dry out'], ['Om die berg hoër te maak', 'To make the mountain higher']], ['Dit werk soos ’n groot battery.', 'It works like a big battery.']),
      A(3, ['Waarom word beurtkrag nie ’n gesin se skuld nie?', 'Why is load-shedding not a family’s fault?'], ['Dit kom van ’n tekort aan kragopwekking in die land', 'It comes from a shortage of power generation in the country'], [['Gesinne gebruik te min ligte', 'Families use too few lights'], ['Dit gebeur as jy ’n skakelaar aanskakel', 'It happens when you switch on a switch'], ['Dit is net as dit reën', 'It is only when it rains']], ['Die land kon nie genoeg krag lewer nie.', 'The country could not produce enough power.']),
      A(3, ['Wat maak ’n kragopwekker in ’n windturbine?', 'What does the generator in a wind turbine make?'], ['Elektrisiteit uit draaibeweging', 'Electricity from turning movement'], [['Wind uit elektrisiteit', 'Wind from electricity'], ['Water uit wind', 'Water from wind'], ['Gas uit son', 'Gas from sun']], ['Draai maak stroom in die kragopwekker.', 'Turning makes current in the generator.']),
      A(3, ['Wat gebeur met die bietjie wat oorbly in ’n biogas-verteerder?', 'What happens to the material left in a biogas digester?'], ['Dit word kompos vir tuine', 'It becomes compost for gardens'], [['Dit word steenkool', 'It becomes coal'], ['Dit word in water verander', 'It turns into water'], ['Dit moet weggegooi word omdat dit giftig is', 'It must be thrown away because it is poisonous']], ['Dit is ryk aan voedingstowwe.', 'It is rich in nutrients.']),

      A(4, ['Die Noord-Kaap het meer sonuur as die Wes-Kaap kus. Waar sal ’n sonplaas die meeste krag per jaar maak?', 'The Northern Cape gets more hours of sunshine than the Western Cape coast. Where will a solar farm make the most power per year?'], ['Noord-Kaap', 'Northern Cape'], [['Wes-Kaap kus', 'Western Cape coast'], ['Albei ewe veel', 'Both equal'], ['Geen een nie', 'Neither']], ['Meer sonuur beteken meer elektrisiteit per paneel.', 'More hours of sun means more electricity per panel.']),
      A(4, ['’n Windplaas het 20 turbines wat elk 3 MW kan maak. Wat is die maksimum kapasiteit in totaal?', 'A wind farm has 20 turbines that can each make 3 MW. What is the total maximum capacity?'], ['60 MW', '60 MW'], [['23 MW', '23 MW'], ['6 MW', '6 MW'], ['600 MW', '600 MW']], ['20 × 3 = 60.', '20 × 3 = 60.']),
      A(4, ['Die turbines van daardie plaas het op ’n windstil dag amper niks gemaak nie. Wat wys dit?', 'That farm’s turbines made almost nothing on a still day. What does this show?'], ['Windkrag hang van die weer af', 'Wind power depends on the weather'], [['Turbines is stukkend', 'Turbines are broken'], ['Hernubare krag is nutteloos', 'Renewable power is useless'], ['Die generator is te klein', 'The generator is too small']], ['Daarom is dit goed om verskillende bronne en stoor te kombineer.', 'That is why combining different sources and storage is good.']),
      A(4, ['Hoekom kan ’n land nie net op een soort hernubare bron staatmaak nie?', 'Why can a country not rely on just one kind of renewable source?'], ['Die son skyn nie altyd en die wind waai nie altyd', 'The sun does not always shine and the wind does not always blow'], [['Hernubare bronne is verbode', 'Renewable sources are banned'], ['Dit sal die son laat opraak', 'It would make the sun run out'], ['Dit is onmoontlik om turbines te bou', 'It is impossible to build turbines']], ['’n Mengsel hou die krag bestendig.', 'A mix keeps the power steady.']),
      A(4, ['Wat is die beste manier waarop ’n gesin by beurtkrag kan help?', 'What is the best way a family can help with load-shedding?'], ['Spaar energie, veral in spitstyd', 'Save energy, especially at peak time'], [['Meer toestelle op dieselfde tyd aanskakel', 'Switch on more appliances at the same time'], ['Al die ligte laat brand', 'Leave all the lights on'], ['Die kragpunt oopmaak', 'Open up the power point']], ['Minder verbruik beteken minder druk op die kragnetwerk.', 'Less use means less pressure on the power grid.']),

      A(5, ['Elke sonpaneel maak 400 W op ’n sonnige dag. Hoeveel panele is nodig vir 4000 W (4 kW)?', 'Each solar panel makes 400 W on a sunny day. How many panels are needed for 4000 W (4 kW)?'], ['10', '10'], [['4', '4'], ['100', '100'], ['16', '16']], ['4000 ÷ 400 = 10.', '4000 ÷ 400 = 10.']),
      A(5, ['Biogas bevat metaan, wat sterker as koolstofdioksied warm hou. Hoekom is dit nogtans beter om dit te verbrand as om die mis te laat verrot en die metaan te laat ontsnap?', 'Biogas contains methane, which traps heat more strongly than carbon dioxide. Why is it still better to burn it than to let dung rot and the methane escape?'], ['Verbranding verander metaan in koolstofdioksied, wat minder warm hou, en gee nuttige energie', 'Burning changes methane into carbon dioxide, which traps less heat, and gives useful energy'], [['Verbranding maak meer metaan', 'Burning makes more methane'], ['Metaan is onskadelik', 'Methane is harmless'], ['Dit maak nie saak nie', 'It does not matter']], ['Dit skakel ’n sterker kweekhuisgas om en benut die energie.', 'It converts a stronger greenhouse gas and uses the energy.']),
      A(5, ['Waarom is dit onwaar dat hernubare krag "gratis" is?', 'Why is it untrue that renewable power is "free"?'], ['Die panele, turbines en netwerk moet gebou, onderhou en betaal word', 'The panels, turbines and grid must be built, maintained and paid for'], [['Elke sonstraal moet betaal word', 'Every sunbeam must be paid for'], ['Die wind het eienaars', 'The wind has owners'], ['Dit is wel heeltemal gratis', 'It is in fact completely free']], ['Die energiebron is gratis, maar die tegnologie kos geld.', 'The energy source is free, but the technology costs money.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-food',
    title: B('Kosverwerking en -bewaring', 'Food processing and preservation'),
    blurb: B('Hoe hou biltong maande lank sonder yskas?', 'How does biltong last for months without a fridge?'),
    pic: 'canned-food',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('Hoekom bederf kos?', 'Why does food go off?'),
        pic: 'magnifying-glass-tilted-left',
        text: B(
          'Kos bederf omdat mikro-organismes soos bakterieë, giste en skimmels daarop groei. Hulle het water, voedsel, ’n warm plek en tyd nodig. Ensieme in die kos laat dit ook sag en bruin word.\n\nKosbewaring probeer een of meer van hierdie dinge wegneem: warmte, water of lug. Verwerking beteken om kos te verander, byvoorbeeld om melk in kaas te verander of koring in meel en brood.',
          'Food goes off because micro-organisms like bacteria, yeasts and moulds grow on it. They need water, food, a warm place and time. Enzymes in the food also make it soft and brown.\n\nFood preservation tries to remove one or more of these things: warmth, water or air. Processing means changing food, for example changing milk into cheese or wheat into flour and bread.'),
      },
      {
        title: B('Droog maak en sout', 'Drying and salting'),
        pic: 'sun-with-face',
        text: B(
          'Mikro-organismes kan nie sonder water groei nie. As jy kos droog maak, haal jy die water uit. Gedroogde vrugte, mielies en biltong is voorbeelde. Biltong word eers in sout en kruie gesout en dan gedroog.\n\nSout trek ook water uit kos en uit mikrobes, dus is gesoute vleis ook veilig. Droog kos is lig om te dra en neem min plek in, wat dit goed maak vir stap en kamp.',
          'Micro-organisms cannot grow without water. If you dry food, you take the water out. Dried fruit, maize and biltong are examples. Biltong is first cured in salt and spices and then dried.\n\nSalt also draws water out of food and out of microbes, so salted meat is safe too. Dried food is light to carry and takes little space, which makes it good for hiking and camping.'),
        fun: B('Suid-Afrikaners maak al honderde jare biltong; dit het uit die tyd van die Trekboere gekom wat vleis sonder yskas moes bewaar.', 'South Africans have made biltong for hundreds of years; it comes from the time of the Trekboers, who had to keep meat without a fridge.'),
      },
      {
        title: B('Inmaak en pekel', 'Canning and pickling'),
        pic: 'canned-food',
        text: B(
          'By inmaak (blikkies of flesse) word kos in ’n houer gesit, verhit om die mikrobes dood te maak en dan lugdig verseël. Geen nuwe mikrobes kom in nie, so die kos hou jare lank. Konfyt hou ook omdat die baie suiker water uit die mikrobes trek.\n\nBy pekel word kos in asyn of sout-water gelê. Die suur keer dat mikrobes groei. Piekeltjies en atjar (soos geel mango-atjar) is ’n bekende voorbeeld.',
          'In canning (tins or jars), food is put in a container, heated to kill the microbes and then sealed airtight. No new microbes get in, so the food lasts for years. Jam also keeps because the large amount of sugar draws water out of microbes.\n\nIn pickling, food is placed in vinegar or salt water. The acid stops microbes from growing. Pickles and atchar (like yellow mango atchar) are well-known examples.'),
      },
      {
        title: B('Koue: yskas en vrieskas', 'Cold: fridge and freezer'),
        pic: 'snowflake',
        text: B(
          'Koue maak mikrobes baie stadiger, maar dood hulle nie noodwendig nie. ’n Yskas is ongeveer 4 °C: mikrobes groei stadig. ’n Vrieskas is ongeveer −18 °C: hulle groei glad nie, maar word weer aktief as die kos ontdooi.\n\nDie gevaarsone is tussen ongeveer 5 °C en 60 °C: dan groei bakterieë die vinnigste. Daarom hou jy kos óf koud óf warm. Ontdooide kos moet nie weer gevries word nie. Tydens beurtkrag moet jy die vrieskas toe hou sodat die koue langer bly.',
          'Cold slows microbes down a lot, but does not necessarily kill them. A fridge is about 4 °C: microbes grow slowly. A freezer is about −18 °C: they do not grow at all, but become active again when the food thaws.\n\nThe danger zone is between about 5 °C and 60 °C: then bacteria grow fastest. That is why you keep food either cold or hot. Thawed food should not be frozen again. During load-shedding you should keep the freezer closed so the cold lasts longer.'),
      },
      {
        title: B('Fermentasie: nuttige mikrobes', 'Fermenting: useful microbes'),
        pic: 'bread',
        text: B(
          'Nie alle mikrobes is sleg nie. By fermentasie laat ons nuttige mikrobes kos verander. Melksuurbakterieë verander die suiker in melk in suur, en so word melk yoghurt, maas of amasi. Die suur keer ook dat slegte mikrobes groei.\n\nGis eet suiker en maak koolstofdioksied-gas. Daarom rys brood: die gas maak borreltjies in die deeg. Gis maak ook alkohol in bier en wyn en laat ginger-bier borrel. Gefermenteerde kos hou langer en het ’n eie smaak.',
          'Not all microbes are bad. In fermenting, we let useful microbes change food. Lactic acid bacteria change the sugar in milk into acid, and so milk becomes yoghurt, maas or amasi. The acid also stops bad microbes from growing.\n\nYeast eats sugar and makes carbon dioxide gas. That is why bread rises: the gas makes bubbles in the dough. Yeast also makes alcohol in beer and wine and makes ginger beer fizz. Fermented food lasts longer and has its own taste.'),
      },
    ],
    asks: [
      A(1, ['Wat laat kos bederf?', 'What makes food go off?'], ['Mikro-organismes wat daarop groei', 'Micro-organisms growing on it'], [['Dit raak moeg', 'It gets tired'], ['Die kleur van die bord', 'The colour of the plate'], ['Net die lig', 'Only the light']], ['Bakterieë, giste en skimmels eet die kos.', 'Bacteria, yeasts and moulds eat the food.']),
      A(1, ['Wat haal jy uit kos uit as jy dit droog maak?', 'What do you take out of food when you dry it?'], ['Water', 'Water'], [['Suiker', 'Sugar'], ['Suurstof', 'Oxygen'], ['Hitte', 'Heat']], ['Mikrobes het water nodig om te groei.', 'Microbes need water to grow.']),
      A(1, ['Watter een is gedroogde kos?', 'Which one is dried food?'], ['Biltong', 'Biltong'], [['Vars melk', 'Fresh milk'], ['Ys', 'Ice'], ['Soet aartappel', 'Sweet potato']], ['Biltong is gesoute en gedroogde vleis.', 'Biltong is salted and dried meat.']),
      A(1, ['Wat is ’n yskas se temperatuur ongeveer?', 'About what temperature is a fridge?'], ['4 °C', '4 °C'], [['−18 °C', '−18 °C'], ['30 °C', '30 °C'], ['60 °C', '60 °C']], ['Koud genoeg om mikrobes stadig te maak.', 'Cold enough to slow microbes down.']),

      A(2, ['Hoekom word inmaakkos eers verhit?', 'Why is canned food heated first?'], ['Om die mikrobes dood te maak', 'To kill the microbes'], [['Om dit saf te maak', 'To make it soft'], ['Om die blik warm te hou', 'To keep the tin warm'], ['Om die kleur te verander', 'To change the colour']], ['Dan seël jy dit sodat geen nuwe mikrobes ingaan nie.', 'Then you seal it so that no new microbes get in.']),
      A(2, ['Wat doen ’n vrieskas met mikrobes?', 'What does a freezer do to microbes?'], ['Hulle groei nie, maar word weer aktief wanneer kos ontdooi', 'They do not grow but become active again when food thaws'], [['Dit maak hulle almal dood', 'It kills them all'], ['Dit laat hulle vinniger groei', 'It makes them grow faster'], ['Dit verander hulle in gis', 'It turns them into yeast']], ['Koue stop hulle, maar doodmaak nie noodwendig nie.', 'Cold stops them but does not necessarily kill them.']),
      A(2, ['Wat verander in fermentasie suiker in melk in?', 'What do bacteria in fermenting change the sugar in milk into?'], ['Suur', 'Acid'], [['Sout', 'Salt'], ['Water', 'Water'], ['Olie', 'Oil']], ['Melksuurbakterieë maak melksuur.', 'Lactic acid bacteria make lactic acid.']),
      A(2, ['Hoekom rys brood?', 'Why does bread rise?'], ['Gis maak koolstofdioksied-gas wat borrels in die deeg maak', 'Yeast makes carbon dioxide gas that makes bubbles in the dough'], [['Die oond blaas lug in', 'The oven blows air in'], ['Die meel word warm', 'The flour gets warm'], ['Sout vul die gate', 'Salt fills the holes']], ['Die gas rek die deeg uit.', 'The gas stretches the dough.']),
      A(2, ['Hoekom hou konfyt lank?', 'Why does jam last long?'], ['Die baie suiker trek water uit mikrobes', 'The large amount of sugar draws water out of microbes'], [['Dit bevat geen vrugte nie', 'It contains no fruit'], ['Dit is altyd gevries', 'It is always frozen'], ['Dit het gis daarin', 'It has yeast in it']], ['Suiker werk soos sout: dit droog mikrobes uit.', 'Sugar works like salt: it dries out microbes.']),
      A(2, ['Wat is pekel?', 'What is pickling?'], ['Kos bewaar in asyn of sout-water', 'Preserving food in vinegar or salt water'], [['Kos vries', 'Freezing food'], ['Kos kook', 'Boiling food'], ['Kos bak', 'Baking food']], ['Die suur keer dat mikrobes groei.', 'The acid stops microbes growing.']),

      A(3, ['Wat is die gevaarsone vir kos?', 'What is the danger zone for food?'], ['Ongeveer 5 °C tot 60 °C', 'About 5 °C to 60 °C'], [['Onder 0 °C', 'Below 0 °C'], ['Bo 100 °C', 'Above 100 °C'], ['−18 °C tot 0 °C', '−18 °C to 0 °C']], ['Bakterieë groei die vinnigste in warm plekke.', 'Bacteria grow fastest in warm places.']),
      A(3, ['Hoekom moet jy tydens beurtkrag die vrieskas toe hou?', 'Why should you keep the freezer closed during load-shedding?'], ['Sodat die koue binne bly en die kos langer gevries bly', 'So that the cold stays in and the food stays frozen longer'], [['Om elektrisiteit te spaar', 'To save electricity'], ['Om die kos warm te maak', 'To warm the food'], ['Om kos te droog', 'To dry the food']], ['Oopmaak laat warm lug in.', 'Opening lets warm air in.']),
      A(3, ['Waarom is gesoute vleis veilig vir lank?', 'Why is salted meat safe for a long time?'], ['Sout trek water uit die vleis en uit mikrobes', 'Salt draws water out of the meat and out of microbes'], [['Sout maak die vleis koud', 'Salt makes the meat cold'], ['Sout maak die vleis dood', 'Salt kills the animal'], ['Sout is ’n diep vrieskas', 'Salt is a deep freezer']], ['Sonder water kan mikrobes nie groei nie.', 'Without water microbes cannot grow.']),
      A(3, ['Watter bewaringsmetode gebruik asyn?', 'Which preservation method uses vinegar?'], ['Pekel', 'Pickling'], [['Vries', 'Freezing'], ['Droog', 'Drying'], ['Inmaak met hitte alleen', 'Canning with heat alone']], ['Asyn is ’n suur.', 'Vinegar is an acid.']),
      A(3, ['Watter een is gefermenteerde kos?', 'Which one is fermented food?'], ['Yoghurt', 'Yoghurt'], [['Vars brood sonder gis', 'Bread without yeast'], ['Rou wortels', 'Raw carrots'], ['Ys', 'Ice']], ['Melksuurbakterieë maak yoghurt uit melk.', 'Lactic acid bacteria make yoghurt from milk.']),
      A(3, ['Hoekom is gedroogde kos goed vir stap?', 'Why is dried food good for hiking?'], ['Dit is lig en hou lank', 'It is light and keeps long'], [['Dit is swaarder en sterker', 'It is heavier and stronger'], ['Dit bederf vinniger', 'It spoils faster'], ['Dit maak jou koud', 'It makes you cold']], ['Sonder water weeg dit minder.', 'Without water it weighs less.']),

      A(4, ['Jy ontdooi ’n pakkie hoender op die toonbank van 8:00 tot middag in ’n warm kombuis. Wat is die probleem?', 'You thaw a pack of chicken on the counter from 8:00 till noon in a warm kitchen. What is the problem?'], ['Dit was in die gevaarsone en bakterieë kan baie vermeerder het', 'It was in the danger zone and bacteria may have multiplied a lot'], [['Dit het te veel gedroog', 'It dried out too much'], ['Hoender word nie bederf nie', 'Chicken does not spoil'], ['Dit het gis gekry', 'It got yeast']], ['Ontdooi liewer in die yskas.', 'Rather thaw in the fridge.']),
      A(4, ['Waarom word ’n blik nie meer vir jare veilig as dit ’n gaatjie het nie?', 'Why is a tin no longer safe for years if it has a hole in it?'], ['Mikrobes en lug kan ingaan', 'Microbes and air can get in'], [['Die hitte word te groot', 'The heat becomes too great'], ['Die kos word te koud', 'The food becomes too cold'], ['Die blik word swaar', 'The tin becomes heavy']], ['Die verseëling moet lugdig wees.', 'The seal must be airtight.']),
      A(4, ['Twee bakke kos staan op ’n warm dag. Een word elke 20 minute verdubbel: begin 1 bakterie. Hoeveel is dit ná 2 uur?', 'Two bowls of food stand on a warm day. In one, bacteria double every 20 minutes, starting with 1. How many are there after 2 hours?'], ['64', '64'], [['6', '6'], ['12', '12'], ['120', '120']], ['2 uur = 6 keer van 20 min. 2^6 = 64.', '2 hours = 6 lots of 20 min. 2^6 = 64.']),
      A(4, ['Hoekom is ’n yskas goed vir kort bewaring, maar nie vir maande nie?', 'Why is a fridge good for short keeping, but not for months?'], ['Mikrobes groei nog stadig by 4 °C', 'Microbes still grow slowly at 4 °C'], [['Dit is te koud', 'It is too cold'], ['Mikrobes vries dood', 'Microbes freeze to death'], ['Die yskas verwyder suurstof', 'The fridge removes oxygen']], ['Net by −18 °C stop groei heeltemal.', 'Only at −18 °C does growth stop completely.']),
      A(4, ['Jy wil appelkose vir ’n jaar bewaar sonder yskas. Watter metode is die beste?', 'You want to keep apricots for a year without a fridge. Which method is best?'], ['Droog maak in die son', 'Drying in the sun'], [['In die kombuis laat lê', 'Leaving them in the kitchen'], ['In water week', 'Soaking in water'], ['In die vrieskas sonder krag', 'In the freezer without power']], ['Gedroogde appelkose hou lank sonder koue.', 'Dried apricots keep long without cold.']),

      A(5, ['Gefermenteerde kos soos yoghurt het goeie mikrobes, maar tog hou dit net ’n paar weke. Hoekom is dit nie onbeperk veilig nie?', 'Fermented food like yoghurt has good microbes, yet keeps only a few weeks. Why is it not safe forever?'], ['Ander mikrobes kan uiteindelik groei en die goeie mikrobes raak sonder voedsel', 'Other microbes can eventually grow and the good microbes run out of food'], [['Goeie mikrobes verander in sout', 'Good microbes turn into salt'], ['Die yoghurt raak te koud', 'The yoghurt becomes too cold'], ['Suur is gevaarlik', 'Acid is dangerous']], ['Fermentasie vertraag bederf; dit stop dit nie.', 'Fermenting slows spoilage; it does not stop it.']),
      A(5, ['Biltong het ’n lae waterinhoud, maar word in ’n vogtige omgewing skimmelrig. Hoekom?', 'Biltong has low water content, yet goes mouldy in a damp environment. Why?'], ['Dit suig vog uit die lug en mikrobes kan weer groei', 'It takes up moisture from the air and microbes can grow again'], [['Droog vleis maak self water', 'Dry meat makes its own water'], ['Skimmel hou van sout', 'Mould likes salt'], ['Sout verdwyn in vogtigheid', 'Salt disappears in damp']], ['Bewaring hang van die omgewing af.', 'Preservation depends on the environment.']),
      A(5, ['Waarom is die woord "gesond" nie genoeg om te sê dat bewaarde kos veilig is nie?', 'Why is it not enough to say preserved food is "healthy" to say it is safe?'], ['Veiligheid gaan oor mikrobes, nie oor voedingswaarde nie', 'Safety is about microbes, not about nutrition'], [['Veilig en gesond is dieselfde', 'Safe and healthy are the same'], ['Gesonde kos bederf nie', 'Healthy food does not spoil'], ['Net kos in blikkies is veilig', 'Only food in tins is safe']], ['Kos kan voedsaam wees en tog bederf of siek maak.', 'Food can be nutritious and still spoil or make you ill.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-textiles',
    title: B('Tekstiele en kleredragtegnologie', 'Textiles and clothing technology'),
    blurb: B('Van skaapwol tot trui: hoe word materiaal gemaak?', 'From sheep’s wool to jersey: how is cloth made?'),
    pic: 't-shirt',
    ages: ['9-11'],
    pages: [
      {
        title: B('Vesels: natuurlik en sinteties', 'Fibres: natural and synthetic'),
        pic: 'thread',
        text: B(
          'Alle tekstiele (stowwe) word van vesels gemaak: dun, haarfyn drade. Natuurlike vesels kom van plante of diere: katoen (plant), linne (plant), wol (skaap), mohair (angorabok) en sy (sybasterlarwe). Suid-Afrika is een van die grootste produsente van mohair ter wêreld, veral in die Oos-Kaap, en die Karoo is bekend vir merinowol.\n\nSintetiese vesels word in fabrieke uit chemikalieë (olie) gemaak: poliëster, nylon en akriel.',
          'All textiles (fabrics) are made from fibres: thin, hair-fine threads. Natural fibres come from plants or animals: cotton (plant), linen (plant), wool (sheep), mohair (Angora goat) and silk (silkworm). South Africa is one of the biggest producers of mohair in the world, especially in the Eastern Cape, and the Karoo is known for merino wool.\n\nSynthetic fibres are made in factories from chemicals (oil): polyester, nylon and acrylic.'),
      },
      {
        title: B('Van vesel tot stof', 'From fibre to fabric'),
        pic: 'sewing-needle',
        text: B(
          'Eers word vesels gespin: hulle word gedraai tot ’n lang draad, ’n garing. Dan word garing in stof gemaak. By weef kruis twee stelle drade reghoekig: die lengte-drade is die skering en die dwars-drade die inslag. Geweefde stof is styf en rek min.\n\nBy brei word een draad in ’n ry lusse gebou, en elke lus hou die volgende vas. Gebreide stof is rekbaar, soos ’n T-hemp of trui. Vilt word gemaak deur wol-vesels met hitte, vog en druk te klont.',
          'First the fibres are spun: they are twisted into a long thread, a yarn. Then yarn is made into fabric. In weaving, two sets of threads cross at right angles: the lengthwise threads are the warp and the crosswise threads the weft. Woven fabric is firm and stretches little.\n\nIn knitting, one thread is built up into rows of loops, and each loop holds the next. Knitted fabric is stretchy, like a T-shirt or jersey. Felt is made by matting wool fibres together with heat, moisture and pressure.'),
        fun: B('Shweshwe is ’n gedrukte katoenstof wat in Suid-Afrika baie gebruik word vir tradisionele klere.', 'Shweshwe is a printed cotton fabric widely used in South Africa for traditional clothes.'),
      },
      {
        title: B('Eienskappe van stowwe', 'Properties of fabrics'),
        pic: 'jeans',
        text: B(
          'Elke stof het eienskappe. Katoen is sag en absorbeer sweet, so dit is koel in die somer, maar dit word stadig droog. Wol hou warm, selfs as dit nat is. Poliëster droog vinnig, kreukel min en is sterk, maar dit is nie baie lugdeurlatend nie. Nylon is baie sterk en rek; dit is goed vir sakke en sokkies.\n\nWaterdigte jasse het ’n spesiale laag. Om die regte stof te kies, vra jy: moet dit warm hou, droog, sterk of lugdeurlatend wees?',
          'Each fabric has properties. Cotton is soft and absorbs sweat, so it is cool in summer, but it dries slowly. Wool keeps you warm, even when wet. Polyester dries quickly, creases little and is strong, but it is not very breathable. Nylon is very strong and stretchy; it is good for bags and socks.\n\nWaterproof jackets have a special coating. To choose the right fabric, you ask: must it keep warm, dry, strong or breathable?'),
      },
      {
        title: B('Klere maak: patrone, steke en naaie', 'Making clothes: patterns, stitches and seams'),
        pic: 'scissors',
        text: B(
          'Om klere te maak, begin jy met ’n patroon: papierstukke in die vorm van elke deel. Jy pen die patroon op die stof, sny dit uit en heg die dele aan mekaar.\n\nDie plek waar twee stukke aan mekaar gesteek word, heet ’n naat. Steke hou die naat vas: rystiksteek is ’n eenvoudige een met die hand. ’n Naaimasjien maak masjiensteke baie vinniger. ’n Soom is die gevoude en vasgesteekte rand onderaan, wat die stof teen rafel beskerm. Sluitings soos knope, ritse en klittenband (Velcro) maak klere toe.',
          'To make clothes you start with a pattern: pieces of paper in the shape of each part. You pin the pattern onto the fabric, cut it out and join the parts together.\n\nThe place where two pieces are stitched together is called a seam. Stitches hold the seam: running stitch is a simple one by hand. A sewing machine makes machine stitches much faster. A hem is the folded and stitched edge at the bottom, which protects the fabric from fraying. Fastenings like buttons, zips and Velcro close clothes.'),
      },
      {
        title: B('Verantwoordelike klere en herwinning', 'Responsible clothing and recycling'),
        pic: 'seedling',
        text: B(
          'Klere het ’n omgewingsimpak: katoen gebruik baie water, en sintetiese stowwe kom van olie en los klein plastiekvesels in die water as hulle gewas word. Baie weggooi-mode (vinnige mode) beteken baie afval.\n\nSlim keuses: koop minder en beter kwaliteit, maak klere reg, gee dit aan ander of herwin dit. Ou T-hemde kan lappe of nuwe produkte word. Wanneer jy ’n kledingstuk ontwerp, dink aan wie dit sal dra, hoe lank dit moet hou en wat daarna daarmee gebeur.',
          'Clothes have an environmental impact: cotton uses a lot of water, and synthetic fabrics come from oil and release tiny plastic fibres into the water when washed. A lot of throw-away fashion (fast fashion) means a lot of waste.\n\nSmart choices: buy less and better quality, mend clothes, give them to others or recycle them. Old T-shirts can become cloths or new products. When you design a garment, think about who will wear it, how long it must last and what happens to it afterwards.'),
      },
    ],
    asks: [
      A(1, ['Watter een is ’n natuurlike veselstof?', 'Which one is a natural fibre?'], ['Katoen', 'Cotton'], [['Poliëster', 'Polyester'], ['Nylon', 'Nylon'], ['Akriel', 'Acrylic']], ['Katoen kom van ’n plant.', 'Cotton comes from a plant.']),
      A(1, ['Watter dier gee mohair?', 'Which animal gives mohair?'], ['Angorabok', 'Angora goat'], [['Skaap', 'Sheep'], ['Koei', 'Cow'], ['Perd', 'Horse']], ['Die Oos-Kaap is ’n groot mohair-gebied.', 'The Eastern Cape is a big mohair area.']),
      A(1, ['Wat beteken spin?', 'What does spinning mean?'], ['Vesels tot ’n draad draai', 'Twisting fibres into a thread'], [['Stof inkleur', 'Dyeing fabric'], ['Stof uitsny', 'Cutting out fabric'], ['Knope aanheg', 'Sewing on buttons']], ['Gespinde draad heet garing.', 'Spun thread is called yarn.']),
      A(1, ['Watter een verbind twee stukke stof?', 'Which one joins two pieces of fabric?'], ['Naat', 'Seam'], [['Soom', 'Hem'], ['Patroon', 'Pattern'], ['Veselsoort', 'Fibre type']], ['’n Naat is waar twee stukke aan mekaar gesteek is.', 'A seam is where two pieces are stitched together.']),

      A(2, ['Wat is die skering en inslag by weef?', 'What are the warp and weft in weaving?'], ['Die lengte-drade en die dwars-drade', 'The lengthwise threads and the crosswise threads'], [['Die naald en die draad', 'The needle and the thread'], ['Die kleur en die patroon', 'The colour and the pattern'], ['Die voor- en agterkant van die stof', 'The front and back of the fabric']], ['Hulle kruis reghoekig.', 'They cross at right angles.']),
      A(2, ['Hoekom is gebreide stof rekbaar?', 'Why is knitted fabric stretchy?'], ['Dit bestaan uit lusse wat kan rek', 'It consists of loops that can stretch'], [['Dit is van rubber gemaak', 'It is made of rubber'], ['Die drade is baie kort', 'The threads are very short'], ['Dit word nat gemaak', 'It is made wet']], ['Lusse buig makliker as reguit kruisende drade.', 'Loops bend more easily than crossing straight threads.']),
      A(2, ['Watter stof absorbeer sweet en voel koel?', 'Which fabric absorbs sweat and feels cool?'], ['Katoen', 'Cotton'], [['Nylon', 'Nylon'], ['Poliëster', 'Polyester'], ['Plastiek', 'Plastic']], ['Natuurlike vesels soos katoen suig vog in.', 'Natural fibres like cotton soak up moisture.']),
      A(2, ['Waarvoor dien ’n soom?', 'What is a hem for?'], ['Om die rand teen rafel te beskerm', 'To protect the edge from fraying'], [['Om die stof te verf', 'To dye the fabric'], ['Om die stof te span', 'To stretch the fabric'], ['Om gate te maak', 'To make holes']], ['Die gevoude rand het geen los drade nie.', 'The folded edge has no loose threads.']),
      A(2, ['Wat is ’n patroon?', 'What is a pattern?'], ['Papiervorms van die dele van die kledingstuk', 'Paper shapes of the parts of the garment'], [['’n Soort naald', 'A kind of needle'], ['’n Soort garing', 'A kind of yarn'], ['’n Wasmasjien', 'A washing machine']], ['Jy sny die stof volgens die patroon.', 'You cut the fabric according to the pattern.']),
      A(2, ['Watter een is ’n sintetiese veselstof?', 'Which one is a synthetic fibre?'], ['Poliëster', 'Polyester'], [['Wol', 'Wool'], ['Sy', 'Silk'], ['Linne', 'Linen']], ['Sintetiese vesels word van chemikalieë gemaak.', 'Synthetic fibres are made from chemicals.']),

      A(3, ['Watter stof is die beste vir ’n warm trui op ’n nat, koue dag?', 'Which fabric is best for a warm jersey on a wet, cold day?'], ['Wol', 'Wool'], [['Dun katoen', 'Thin cotton'], ['Linne', 'Linen'], ['Papier', 'Paper']], ['Wol hou warm, selfs nat.', 'Wool keeps you warm, even when wet.']),
      A(3, ['Hoekom is poliëster goed vir sportklere?', 'Why is polyester good for sports clothes?'], ['Dit droog vinnig en is sterk', 'It dries quickly and is strong'], [['Dit suig baie sweet op', 'It soaks up lots of sweat'], ['Dit is van natuurlike wol gemaak', 'It is made from natural wool'], ['Dit is altyd baie warm', 'It is always very warm']], ['Dit hou nie water vas nie.', 'It does not hold water.']),
      A(3, ['Wat is vilt?', 'What is felt?'], ['Wolvesels wat met hitte, vog en druk geklont is', 'Wool fibres matted together with heat, moisture and pressure'], [['Geweefde katoen', 'Woven cotton'], ['Gebreide nylon', 'Knitted nylon'], ['Sintetiese leer', 'Synthetic leather']], ['Dit word nie gespin of geweef nie.', 'It is not spun or woven.']),
      A(3, ['Hoekom is gebreide stof goed vir ’n T-hemp?', 'Why is knitted fabric good for a T-shirt?'], ['Dit rek en pas gemaklik', 'It stretches and fits comfortably'], [['Dit rafel nooit', 'It never frays'], ['Dit keer reën uit', 'It keeps rain out'], ['Dit is baie stywe', 'It is very stiff']], ['Rek gee bewegingsvryheid.', 'Stretch gives freedom of movement.']),
      A(3, ['Watter sluiting werk met klein haakies wat vasklou?', 'Which fastening works with tiny hooks that cling?'], ['Klittenband', 'Velcro'], [['Knoop', 'Button'], ['Rits', 'Zip'], ['Drukknoop', 'Press stud']], ['Klein haakies gryp klein lusse.', 'Tiny hooks grip tiny loops.']),
      A(3, ['Wat is ’n nadeel van sintetiese stowwe vir die omgewing?', 'What is a disadvantage of synthetic fabrics for the environment?'], ['Hulle los klein plastiekvesels in die water as hulle gewas word', 'They release tiny plastic fibres into the water when washed'], [['Hulle gebruik net sonlig', 'They use only sunlight'], ['Hulle is altyd afbreekbaar', 'They are always biodegradable'], ['Hulle groei op bome', 'They grow on trees']], ['Die vesels kom in riviere en see.', 'The fibres reach rivers and the sea.']),

      A(4, ['’n Stuk geweefde stof is ’n ruit 2 cm breed. Waar sal dit minder rek: langs die skering of diagonaal oor die stof?', 'A piece of woven fabric is a square 2 cm wide. Where will it stretch less: along the warp or diagonally across?'], ['Langs die skering', 'Along the warp'], [['Diagonaal', 'Diagonally'], ['Albei ewe veel', 'Both equally'], ['Dit rek glad nie', 'It does not stretch at all']], ['Die drade self rek min; diagonaal kan die weefsel skeef trek.', 'The threads themselves stretch little; diagonally the weave can shear.']),
      A(4, ['Jy ontwerp ’n reënjas vir wandelaars in die Drakensberge. Watter eienskappe is die belangrikste?', 'You design a raincoat for hikers in the Drakensberg. Which properties are the most important?'], ['Waterdig en lugdeurlatend', 'Waterproof and breathable'], [['Absorberend en dik', 'Absorbent and thick'], ['Skerp en bros', 'Sharp and brittle'], ['Sag en deursigtig', 'Soft and see-through']], ['Reën buite hou, maar sweet moet kan ontsnap.', 'Keep rain out, but let sweat escape.']),
      A(4, ['’n Leerder naai ’n soom en kry dat die stof skeef hang. Wat is die waarskynlikste oorsaak?', 'A learner sews a hem and finds the fabric hangs crooked. What is the most likely cause?'], ['Die soom is nie gelyk gemeet en gevou nie', 'The hem was not measured and folded evenly'], [['Die naald is te skerp', 'The needle is too sharp'], ['Die stof is te nat', 'The fabric is too wet'], ['Die draad is te lank', 'The thread is too long']], ['Meet en vou eers met ’n liniaal.', 'Measure and fold first with a ruler.']),
      A(4, ['Een T-hemp kos R60 en hou 1 jaar. ’n Ander kos R150 en hou 4 jaar. Watter een kos minder per jaar?', 'One T-shirt costs R60 and lasts 1 year. Another costs R150 and lasts 4 years. Which costs less per year?'], ['Die R150-een (R37,50 per jaar)', 'The R150 one (R37.50 per year)'], [['Die R60-een (R60 per jaar)', 'The R60 one (R60 per year)'], ['Albei kos dieselfde', 'Both cost the same'], ['Die R60-een, want dit is goedkoper', 'The R60 one, because it is cheaper']], ['150 ÷ 4 = 37,50.', '150 ÷ 4 = 37.50.']),
      A(4, ['Waarom is dit slim om ’n gebreekte rits te herstel?', 'Why is it smart to mend a broken zip?'], ['Die kledingstuk hou langer en daar is minder afval', 'The garment lasts longer and there is less waste'], [['Dit maak die kledingstuk swaarder', 'It makes the garment heavier'], ['Dit gebruik meer water', 'It uses more water'], ['Dit maak die stof nat', 'It makes the fabric wet']], ['Herstel verleng die lewe van die produk.', 'Repair extends the life of the product.']),

      A(5, ['Waarom is ’n sak nylon baie sterker as ’n sak vyfrand-katoen van dieselfde dikte?', 'Why is a nylon bag much stronger than a cotton bag of the same thickness?'], ['Sintetiese vesels is lank, glad en baie sterk teen trek', 'Synthetic fibres are long, smooth and very strong against pulling'], [['Nylon is swaarder as water', 'Nylon is heavier than water'], ['Katoen is giftig', 'Cotton is poisonous'], ['Nylon groei in die son', 'Nylon grows in the sun']], ['Nylon is ontwerp om hoë spanning te weerstaan.', 'Nylon is designed to resist high tension.']),
      A(5, ['Jy het 3 m stof van 1,5 m breed. ’n Patroon neem 1,2 m lengte vir een rok. Hoeveel rokke kan jy maksimum maak?', 'You have 3 m of fabric 1.5 m wide. A pattern needs 1.2 m length for one dress. What is the maximum number of dresses?'], ['2', '2'], [['3', '3'], ['2,5', '2.5'], ['1', '1']], ['3 ÷ 1,2 = 2,5; jy kan net hele rokke maak, dus 2.', '3 ÷ 1.2 = 2.5; you can only make whole dresses, so 2.']),
      A(5, ['Waarom hou ’n warm trui jou warm: dit is nie die wol wat warmte maak nie. Wat verduidelik dit?', 'A warm jersey keeps you warm even though the wool itself makes no heat. What explains it?'], ['Dit vang lug tussen die vesels wat as isolator werk', 'It traps air between the fibres which acts as an insulator'], [['Wol is ’n bron van hitte', 'Wool is a source of heat'], ['Die lugdigte stof hou lug uit', 'The airtight fabric keeps air out'], ['Wol trek hitte uit die son', 'Wool pulls heat from the sun']], ['Vasgevangte lug is ’n swak hitte-geleier.', 'Trapped air is a poor heat conductor.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-computers',
    title: B('Hoe rekenaars werk', 'How computers work'),
    blurb: B('Dit is net 0 en 1, maar dit kan speletjies, musiek en ruimtekyker-data hanteer.', 'It is only 0 and 1, yet it handles games, music and telescope data.'),
    pic: 'desktop-computer',
    ages: ['9-11'],
    pages: [
      {
        title: B('Inset, verwerking, uitset', 'Input, processing, output'),
        pic: 'desktop-computer',
        text: B(
          'Elke rekenaar volg dieselfde patroon: inset, verwerking en uitset. Jy gee inligting in met ’n sleutelbord, muis, mikrofoon of aanraakskerm (inset). Die rekenaar werk dit uit (verwerking). Dan wys dit die resultaat op ’n skerm, speel dit deur ’n luidspreker of druk dit af (uitset).\n\nRekenaars kan ook inligting stoor. Selfone, slimhorlosies en selfs ’n robot in ’n fabriek is rekenaars.',
          'Every computer follows the same pattern: input, processing and output. You give information with a keyboard, mouse, microphone or touch screen (input). The computer works it out (processing). Then it shows the result on a screen, plays it through a speaker or prints it (output).\n\nComputers can also store information. Cellphones, smart watches and even a robot in a factory are computers.'),
      },
      {
        title: B('Binne die rekenaar', 'Inside the computer'),
        pic: 'laptop',
        text: B(
          'Die SVE (CPU, sentrale verwerkingseenheid) is die brein: dit voer instruksies uit, miljarde per sekonde. Die geheue (RAM) hou die inligting waaraan die rekenaar nou werk; dit is vinnig, maar word leeg as die krag afgeskakel word. Die bergingstoestel (hardeskyf of SSD) hou lêers vir altyd, selfs sonder krag.\n\nDink aan ’n kok: die SVE is die kok, die RAM die werkstoonbank en die berging is die kassie waar bestanddele bly.',
          'The CPU (central processing unit) is the brain: it carries out instructions, billions per second. The memory (RAM) holds the information the computer is working on now; it is fast, but is emptied when the power is switched off. The storage device (hard drive or SSD) keeps files permanently, even without power.\n\nThink of a cook: the CPU is the cook, the RAM is the workbench and the storage is the cupboard where the ingredients stay.'),
        diagram: {
          svg: computerSvg,
          parts: [
            { id: 'in', x: 55, y: 122, name: B('Inset', 'Input'), info: B('Sleutelbord, muis en mikrofoon gee inligting aan die rekenaar.', 'Keyboard, mouse and microphone give information to the computer.') },
            { id: 'cpu', x: 200, y: 145, name: B('SVE (CPU)', 'CPU'), info: B('Die brein wat instruksies uitvoer en berekeninge doen.', 'The brain that carries out instructions and does calculations.') },
            { id: 'ram', x: 200, y: 45, name: B('Geheue (RAM)', 'Memory (RAM)'), info: B('Vinnige werkgeheue vir wat nou gebruik word; vergeet alles by afskakel.', 'Fast working memory for what is being used now; forgets everything when switched off.') },
            { id: 'sto', x: 200, y: 255, name: B('Berging', 'Storage'), info: B('Hardeskyf of SSD wat lêers vir altyd hou.', 'Hard drive or SSD that keeps files permanently.') },
            { id: 'out', x: 345, y: 125, name: B('Uitset', 'Output'), info: B('Skerm, luidspreker en drukker wys die resultaat.', 'Screen, speaker and printer show the result.') },
          ],
        },
      },
      {
        title: B('Binêr: net 0 en 1', 'Binary: only 0 and 1'),
        pic: 'level-slider',
        text: B(
          'Binne-in ’n rekenaar is miljarde klein skakelaars (transistors). ’n Skakelaar is aan of af. Ons skryf aan as 1 en af as 0. Alles in ’n rekenaar, syfers, woorde, prente en musiek, word met rye 0e en 1e gestoor. Dit is die binêre stelsel.\n\nOns gewone getalle is desimaal: elke plek is 10 keer die vorige (1, 10, 100). By binêr is elke plek 2 keer die vorige: 1, 2, 4, 8, 16 ...\n\n’n Enkele 0 of 1 is ’n bis (bit). Agt bisse is ’n greep (byte).',
          'Inside a computer are billions of tiny switches (transistors). A switch is on or off. We write on as 1 and off as 0. Everything in a computer, numbers, words, pictures and music, is stored with rows of 0s and 1s. This is the binary system.\n\nOur ordinary numbers are decimal: each place is 10 times the previous (1, 10, 100). In binary each place is 2 times the previous: 1, 2, 4, 8, 16 ...\n\nA single 0 or 1 is a bit. Eight bits make a byte.'),
      },
      {
        title: B('Tel in binêr', 'Counting in binary'),
        pic: 'memo',
        text: B(
          'Om ’n binêre getal te lees, tel die plekwaardes op waar daar ’n 1 is. Plekke van regs na links: 1, 2, 4, 8, 16.\n\nVoorbeeld: 1011. Van regs: 1×1 + 1×2 + 0×4 + 1×8 = 1 + 2 + 8 = 11.\n\nOm 5 in binêr te skryf: 5 = 4 + 1, dus gebruik ons die 4-plek en die 1-plek: 101. Die telling gaan so: 0 = 0, 1 = 1, 2 = 10, 3 = 11, 4 = 100, 5 = 101, 6 = 110, 7 = 111, 8 = 1000.\n\nMet 4 bisse kan jy 16 verskillende waardes hê (0 tot 15).',
          'To read a binary number, add the place values where there is a 1. Places from right to left: 1, 2, 4, 8, 16.\n\nExample: 1011. From the right: 1×1 + 1×2 + 0×4 + 1×8 = 1 + 2 + 8 = 11.\n\nTo write 5 in binary: 5 = 4 + 1, so we use the 4 place and the 1 place: 101. Counting goes like this: 0 = 0, 1 = 1, 2 = 10, 3 = 11, 4 = 100, 5 = 101, 6 = 110, 7 = 111, 8 = 1000.\n\nWith 4 bits you can have 16 different values (0 to 15).'),
        fun: B('Elke letter het ’n binêre kode. Die hoofletter A is 01000001 in die ASCII-kode.', 'Every letter has a binary code. The capital letter A is 01000001 in ASCII code.'),
      },
      {
        title: B('Sagteware en hardeware', 'Software and hardware'),
        pic: 'floppy-disk',
        text: B(
          'Hardeware is die dele wat jy kan aanraak: skerm, sleutelbord, SVE. Sagteware is die programme, die instruksies wat die hardeware vertel wat om te doen. ’n Bedryfstelsel (soos Windows, Android of iOS) is sagteware wat alles bestuur en jou toelaat om programme (apps) te gebruik.\n\nHardeware sonder sagteware kan niks doen nie, en sagteware sonder hardeware het niks om op te werk nie. Die MeerKAT-radioteleskoop in die Karoo stuur groot hoeveelhede data na rekenaars wat dit verwerk.',
          'Hardware is the parts you can touch: screen, keyboard, CPU. Software is the programs, the instructions that tell the hardware what to do. An operating system (like Windows, Android or iOS) is software that manages everything and lets you use programs (apps).\n\nHardware without software can do nothing, and software without hardware has nothing to run on. The MeerKAT radio telescope in the Karoo sends huge amounts of data to computers that process it.'),
      },
    ],
    asks: [
      A(1, ['Watter een is ’n toestel vir inset?', 'Which one is an input device?'], ['Sleutelbord', 'Keyboard'], [['Skerm', 'Screen'], ['Luidspreker', 'Speaker'], ['Drukker', 'Printer']], ['’n Sleutelbord stuur inligting na die rekenaar.', 'A keyboard sends information to the computer.']),
      A(1, ['Wat is die brein van die rekenaar?', 'What is the brain of the computer?'], ['Die SVE (CPU)', 'The CPU'], [['Die muis', 'The mouse'], ['Die skerm', 'The screen'], ['Die sleutelbord', 'The keyboard']], ['Die SVE voer instruksies uit.', 'The CPU carries out instructions.']),
      A(1, ['Watter syfers gebruik die binêre stelsel?', 'Which digits does the binary system use?'], ['0 en 1', '0 and 1'], [['0 tot 9', '0 to 9'], ['1 tot 10', '1 to 10'], ['A en B', 'A and B']], ['Binêr beteken twee: aan en af.', 'Binary means two: on and off.']),
      A(1, ['Hoeveel bisse is ’n greep (byte)?', 'How many bits are in a byte?'], ['8', '8'], [['2', '2'], ['4', '4'], ['16', '16']], ['8 bisse maak 1 greep.', '8 bits make 1 byte.']),

      A(2, ['Wat is die RAM?', 'What is RAM?'], ['Vinnige geheue vir wat die rekenaar nou gebruik', 'Fast memory for what the computer is using now'], [['Die langtermyn-berging', 'The long-term storage'], ['Die skerm', 'The screen'], ['Die battery', 'The battery']], ['RAM word leeg wanneer krag afgaan.', 'RAM is emptied when the power goes off.']),
      A(2, ['Wat doen berging (hardeskyf of SSD)?', 'What does storage (hard drive or SSD) do?'], ['Hou lêers vir altyd, ook sonder krag', 'Keeps files permanently, even without power'], [['Verwerk instruksies', 'Processes instructions'], ['Wys prente', 'Shows pictures'], ['Maak geluid', 'Makes sound']], ['Dit is die rekenaar se kas.', 'It is the computer’s cupboard.']),
      A(2, ['Wat is die binêre getal 101 in ons gewone getalle?', 'What is the binary number 101 in our ordinary numbers?'], ['5', '5'], [['3', '3'], ['7', '7'], ['101', '101']], ['4 + 0 + 1 = 5.', '4 + 0 + 1 = 5.']),
      A(2, ['Watter een is sagteware?', 'Which one is software?'], ['’n Bedryfstelsel soos Android', 'An operating system like Android'], [['’n Skerm', 'A screen'], ['’n Sleutelbord', 'A keyboard'], ['’n Rekenaarkas', 'A computer case']], ['Sagteware is programme, nie fisiese dele nie.', 'Software is programs, not physical parts.']),
      A(2, ['Wat is die binêre getal vir 3?', 'What is the binary number for 3?'], ['11', '11'], [['10', '10'], ['100', '100'], ['3', '3']], ['2 + 1 = 3.', '2 + 1 = 3.']),
      A(2, ['Watter een is ’n toestel vir uitset?', 'Which one is an output device?'], ['Luidspreker', 'Speaker'], [['Muis', 'Mouse'], ['Mikrofoon', 'Microphone'], ['Sleutelbord', 'Keyboard']], ['Dit gee die resultaat as klank.', 'It gives the result as sound.']),

      A(3, ['Wat is die binêre getal 1001 in gewone getalle?', 'What is the binary number 1001 in ordinary numbers?'], ['9', '9'], [['1001', '1001'], ['5', '5'], ['10', '10']], ['8 + 0 + 0 + 1 = 9.', '8 + 0 + 0 + 1 = 9.']),
      A(3, ['Hoe skryf jy 6 in binêr?', 'How do you write 6 in binary?'], ['110', '110'], [['101', '101'], ['111', '111'], ['600', '600']], ['6 = 4 + 2, dus 4-plek en 2-plek: 110.', '6 = 4 + 2, so the 4 place and 2 place: 110.']),
      A(3, ['Wat gebeur met werk in die RAM as jy die krag skielik afskakel sonder om te stoor?', 'What happens to work in the RAM if you suddenly switch off the power without saving?'], ['Dit gaan verlore', 'It is lost'], [['Dit word outomaties gestoor', 'It is saved automatically'], ['Dit word vinniger', 'It becomes faster'], ['Dit word na die skerm gestuur', 'It is sent to the screen']], ['RAM onthou net solank daar krag is.', 'RAM remembers only while there is power.']),
      A(3, ['Hoekom gebruik rekenaars binêr?', 'Why do computers use binary?'], ['Skakelaars is net aan of af, wat twee toestande gee', 'Switches are only on or off, which gives two states'], [['Rekenaars kan nie tel tot 10 nie', 'Computers cannot count to 10'], ['Binêr is ’n geheime taal', 'Binary is a secret language'], ['Dit is stadiger en dus veiliger', 'It is slower and therefore safer']], ['Dit is maklik om twee toestande betroubaar te maak.', 'It is easy to make two states reliable.']),
      A(3, ['Watter een is deel van die verwerking?', 'Which one is part of processing?'], ['Die SVE wat ’n som bereken', 'The CPU working out a sum'], [['Die skerm wat ’n prent wys', 'The screen showing a picture'], ['Jy wat tik', 'You typing'], ['’n Drukker wat ’n bladsy uitgee', 'A printer giving out a page']], ['Verwerking is wat tussen inset en uitset gebeur.', 'Processing is what happens between input and output.']),
      A(3, ['Hoeveel verskillende waardes kan 3 bisse hê?', 'How many different values can 3 bits have?'], ['8', '8'], [['3', '3'], ['6', '6'], ['9', '9']], ['2 × 2 × 2 = 8 (0 tot 7).', '2 × 2 × 2 = 8 (0 to 7).']),

      A(4, ['Wat is 10110 in gewone getalle?', 'What is 10110 in ordinary numbers?'], ['22', '22'], [['11', '11'], ['26', '26'], ['10110', '10110']], ['16 + 0 + 4 + 2 + 0 = 22.', '16 + 0 + 4 + 2 + 0 = 22.']),
      A(4, ['Hoe skryf jy 13 in binêr?', 'How do you write 13 in binary?'], ['1101', '1101'], [['1011', '1011'], ['1110', '1110'], ['1111', '1111']], ['13 = 8 + 4 + 1.', '13 = 8 + 4 + 1.']),
      A(4, ['Wat kry jy as jy 11 (binêr) en 1 (binêr) bymekaar tel in binêr?', 'What do you get if you add 11 (binary) and 1 (binary), in binary?'], ['100', '100'], [['12', '12'], ['10', '10'], ['111', '111']], ['3 + 1 = 4, en 4 is 100 in binêr.', '3 + 1 = 4, and 4 is 100 in binary.']),
      A(4, ['’n Leerder wil ’n lêer van 3 foto’s saamstoor sodat dit nie verlore gaan as die krag afgaan nie. Waar moet sy dit sit?', 'A learner wants to keep a file of 3 photos so it is not lost if the power goes off. Where should she put it?'], ['Op die berging (hardeskyf of SSD)', 'On the storage (hard drive or SSD)'], [['In die RAM alleen', 'In the RAM only'], ['Op die muis', 'On the mouse'], ['In die skerm', 'In the screen']], ['Berging hou data sonder krag.', 'Storage keeps data without power.']),
      A(4, ['Watter getalle van 0 tot 15 gebruik die meeste 1e in 4 bisse?', 'Which number from 0 to 15 uses the most 1s in 4 bits?'], ['15 (1111)', '15 (1111)'], [['8 (1000)', '8 (1000)'], ['10 (1010)', '10 (1010)'], ['12 (1100)', '12 (1100)']], ['8 + 4 + 2 + 1 = 15, alle vier is 1.', '8 + 4 + 2 + 1 = 15, all four are 1.']),

      A(5, ['Hoeveel verskillende waardes kan een greep (8 bisse) hê?', 'How many different values can one byte (8 bits) hold?'], ['256', '256'], [['8', '8'], ['64', '64'], ['100', '100']], ['2^8 = 256 (0 tot 255).', '2^8 = 256 (0 to 255).']),
      A(5, ['Die binêre getal 1000000 (sewe syfers) is in gewone getalle:', 'The binary number 1000000 (seven digits) is, in ordinary numbers:'], ['64', '64'], [['7', '7'], ['100', '100'], ['128', '128']], ['Plekke: 1, 2, 4, 8, 16, 32, 64: die sewende plek is 64.', 'Places: 1, 2, 4, 8, 16, 32, 64: the seventh place is 64.']),
      A(5, ['’n Rekenaar werk stadig en die RAM is vol. Wat is die beste verduideliking?', 'A computer runs slowly and its RAM is full. What is the best explanation?'], ['Te veel programme gebruik die werkgeheue, so die SVE moet wag', 'Too many programs are using the working memory, so the CPU has to wait'], [['Die skerm is te groot', 'The screen is too big'], ['Die sleutelbord het te veel sleutels', 'The keyboard has too many keys'], ['Binêr word te lank', 'Binary becomes too long']], ['Die RAM is soos ’n werkstoonbank: as dit vol is, werk alles stadig.', 'RAM is like a workbench: when it is full, everything is slow.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-coding',
    title: B('Kodering: volgorde, lusse, voorwaardes', 'Coding: sequence, loops, conditions'),
    blurb: B('Skryf stappe so presies dat ’n rekenaar dit kan volg.', 'Write steps so precisely that a computer can follow them.'),
    pic: 'robot',
    ages: ['9-11'],
    pages: [
      {
        title: B('Programme en volgorde', 'Programs and sequence'),
        pic: 'robot',
        text: B(
          '\'n Program is ’n lys instruksies wat ’n rekenaar presies volg. ’n Algoritme is die plan van die stappe om ’n taak op te los. Eers skryf jy die algoritme, dan word dit ’n program.\n\nVolgorde (sequence) beteken die stappe word een ná die ander uitgevoer, in presies daardie orde. Die orde maak saak:\n\n1. sit brood in die broodrooster\n2. druk die hefboom af\n3. wag\n4. haal brood uit\n\nAs jy stap 4 voor stap 2 doen, kry jy geen roosterbrood nie.',
          'A program is a list of instructions that a computer follows exactly. An algorithm is the plan of steps to solve a task. First you write the algorithm, then it becomes a program.\n\nSequence means the steps are carried out one after the other, in exactly that order. The order matters:\n\n1. put bread in the toaster\n2. push the lever down\n3. wait\n4. take the bread out\n\nIf you do step 4 before step 2, you get no toast.'),
      },
      {
        title: B('Lusse', 'Loops'),
        pic: 'puzzle-piece',
        text: B(
          'Wanneer iets herhaal moet word, gebruik ons ’n lus (loop). Dit spaar werk en maak die kode korter.\n\nOm ’n vierkant met ’n skilpad-robot te teken:\n\nherhaal 4 keer\n    gaan vorentoe 10 treë\n    draai regs 90 grade\n\nDie lus het ’n tel: dit loop 4 keer. Sommige lusse loop totdat ’n voorwaarde waar word: herhaal totdat die bord skoon is. ’n Lus wat nooit ophou nie, is ’n oneindige lus.',
          'When something must be repeated, we use a loop. It saves work and makes the code shorter.\n\nTo draw a square with a turtle robot:\n\nrepeat 4 times\n    move forward 10 steps\n    turn right 90 degrees\n\nThe loop has a count: it runs 4 times. Some loops run until a condition becomes true: repeat until the plate is clean. A loop that never stops is an infinite loop.'),
      },
      {
        title: B('Voorwaardes (as ... anders)', 'Conditions (if ... else)'),
        pic: 'balance-scale',
        text: B(
          'Programme moet besluite neem. ’n Voorwaarde (condition) is ’n vraag met net twee antwoorde: waar of vals. As dit waar is, word een stel stappe gedoen, anders ’n ander stel:\n\nas temperatuur > 30\n    sê "Dit is warm"\nanders\n    sê "Dit is lekker"\n\nVergelykings gebruik tekens: > (groter as), < (kleiner as), = (gelyk aan), ≥ (groter as of gelyk aan). Voorwaardes kan ook in lusse gebruik word, soos "herhaal totdat die wagwoord reg is".',
          'Programs must make decisions. A condition is a question with only two answers: true or false. If it is true, one set of steps is done, otherwise another set:\n\nif temperature > 30\n    say "It is hot"\nelse\n    say "It is pleasant"\n\nComparisons use signs: > (greater than), < (less than), = (equal to), ≥ (greater than or equal to). Conditions can also be used in loops, like "repeat until the password is correct".'),
      },
      {
        title: B('Veranderlikes en funksies', 'Variables and functions'),
        pic: 'spiral-notepad',
        text: B(
          '\'n Veranderlike (variable) is ’n benoemde houer wat ’n waarde onthou. Die waarde kan verander:\n\npunte = 0\nherhaal 3 keer\n    punte = punte + 2\n\nHier begin punte op 0 en groei elke keer met 2, dus eindig dit op 6. Lees "punte = punte + 2" as: neem die ou waarde, tel 2 by en stoor die nuwe waarde.\n\n\'n Funksie is ’n groep stappe met ’n naam. Jy skryf dit een keer en roep dit wanneer jy dit nodig het:\n\ndefinieer teken_vierkant\n    herhaal 4 keer: vorentoe 10, regs 90\n\nteken_vierkant\nteken_vierkant',
          'A variable is a named container that remembers a value. The value can change:\n\nscore = 0\nrepeat 3 times\n    score = score + 2\n\nHere score starts at 0 and grows by 2 each time, so it ends at 6. Read "score = score + 2" as: take the old value, add 2 and store the new value.\n\nA function is a group of steps with a name. You write it once and call it whenever you need it:\n\ndefine draw_square\n    repeat 4 times: forward 10, right 90\n\ndraw_square\ndraw_square'),
      },
      {
        title: B('Foute opspoor (debugging)', 'Finding mistakes (debugging)'),
        pic: 'magnifying-glass-tilted-left',
        text: B(
          'Rekenaars doen presies wat jy sê, nie wat jy bedoel nie. ’n Fout in ’n program heet ’n bug. Om dit reg te maak, is debugging.\n\nSkryffoute (sintaksfoute) keer dat die program loop. Logikafoute laat dit loop, maar die verkeerde ding doen. Om ’n bug te vind: lees die kode stap vir stap en skryf die veranderlikes neer (trace), toets met klein voorbeelde, en verander net een ding op ’n slag.\n\nHet jy geweet? In 1947 is ’n regte mot in ’n rekenaar gevind. Ingenieurs het dit in die logboek geplak met die woorde "eerste werklike geval van ’n bug".',
          'Computers do exactly what you say, not what you mean. A mistake in a program is called a bug. Fixing it is debugging.\n\nTyping mistakes (syntax errors) stop the program from running. Logic errors let it run, but doing the wrong thing. To find a bug: read the code step by step and write down the variables (trace), test with small examples and change only one thing at a time.\n\nDid you know? In 1947 a real moth was found in a computer. Engineers taped it into the log book with the words "first actual case of a bug being found".'),
      },
    ],
    asks: [
      A(1, ['Wat is ’n algoritme?', 'What is an algorithm?'], ['’n Plan van stappe om ’n taak op te los', 'A plan of steps to solve a task'], [['Die skerm van die rekenaar', 'The screen of the computer'], ['Die soort battery', 'The type of battery'], ['Die grootte van ’n lêer', 'The size of a file']], ['Dit is die resep wat ’n program volg.', 'It is the recipe that a program follows.']),
      A(1, ['Wat doen ’n lus?', 'What does a loop do?'], ['Herhaal stappe', 'Repeats steps'], [['Stop die program', 'Stops the program'], ['Wis lêers uit', 'Deletes files'], ['Maak die skerm donker', 'Makes the screen dark']], ['Dit spaar tikwerk.', 'It saves typing.']),
      A(1, ['Wat is ’n bug?', 'What is a bug?'], ['’n Fout in ’n program', 'A mistake in a program'], [['Die naam van ’n rekenaar', 'The name of a computer'], ['’n Soort lus', 'A kind of loop'], ['’n Skerm-prentjie', 'A screen picture']], ['Debugging is om foute reg te maak.', 'Debugging is fixing mistakes.']),
      A(1, ['Wat is ’n veranderlike?', 'What is a variable?'], ['’n Benoemde houer wat ’n waarde onthou', 'A named container that remembers a value'], [['’n Soort skerm', 'A kind of screen'], ['’n Lang lus', 'A long loop'], ['’n Fout', 'A mistake']], ['Bv. punte of naam.', 'E.g. score or name.']),

      A(2, ['"herhaal 3 keer: sê Hallo". Hoeveel keer word Hallo gesê?', '"repeat 3 times: say Hello". How many times is Hello said?'], ['3 keer', '3 times'], [['1 keer', '1 time'], ['2 keer', '2 times'], ['4 keer', '4 times']], ['Die lus loop 3 keer.', 'The loop runs 3 times.']),
      A(2, ['Watter volgorde is reg om skoene aan te trek?', 'Which order is right for putting on shoes?'], ['Sokkies aan, dan skoene aan', 'Socks on, then shoes on'], [['Skoene aan, dan sokkies aan', 'Shoes on, then socks on'], ['Veters vas, dan skoene aan', 'Tie the laces, then put shoes on'], ['Sokkies uit, dan skoene aan', 'Socks off, then shoes on']], ['Die volgorde (sequence) maak saak.', 'The sequence matters.']),
      A(2, ['Watter sleutelwoorde kies tussen twee moontlikhede?', 'Which keywords choose between two possibilities?'], ['as ... anders (if ... else)', 'if ... else'], [['herhaal ... keer', 'repeat ... times'], ['definieer', 'define'], ['stop', 'stop']], ['As die voorwaarde waar is, doen een ding, anders ’n ander.', 'If the condition is true, do one thing, otherwise another.']),
      A(2, ['Waarom gebruik ons ’n funksie?', 'Why do we use a function?'], ['Om stappe een keer te skryf en dikwels te gebruik', 'To write steps once and use them often'], [['Om die rekenaar vinniger te laat dink', 'To make the computer think faster'], ['Om foute te skep', 'To create mistakes'], ['Om die skerm te verf', 'To paint the screen']], ['Dit spaar werk en maak kode netjies.', 'It saves work and keeps code tidy.']),
      A(2, ['Wat beteken ">"?', 'What does ">" mean?'], ['Groter as', 'Greater than'], [['Kleiner as', 'Less than'], ['Gelyk aan', 'Equal to'], ['Nie gelyk aan nie', 'Not equal to']], ['5 > 3 is waar.', '5 > 3 is true.']),
      A(2, ['Wat is die antwoord van ’n voorwaarde?', 'What is the answer to a condition?'], ['Waar of vals', 'True or false'], [['Een of tien', 'One or ten'], ['Rooi of blou', 'Red or blue'], ['Altyd waar', 'Always true']], ['Slegs twee moontlikhede.', 'Only two possibilities.']),

      A(3, ['x = 4. Dan: x = x + 3. Wat is x nou?', 'x = 4. Then: x = x + 3. What is x now?'], ['7', '7'], [['4', '4'], ['3', '3'], ['43', '43']], ['4 + 3 = 7; die ou waarde word vervang.', '4 + 3 = 7; the old value is replaced.']),
      A(3, ['total = 0. Herhaal 4 keer: total = total + 2. Wat is total aan die einde?', 'total = 0. Repeat 4 times: total = total + 2. What is total at the end?'], ['8', '8'], [['2', '2'], ['6', '6'], ['24', '24']], ['4 × 2 = 8.', '4 × 2 = 8.']),
      A(3, ['temp = 28. As temp > 30 sê "Warm", anders sê "Lekker". Wat word gesê?', 'temp = 28. If temp > 30 say "Hot", else say "Pleasant". What is said?'], ['Lekker (Pleasant)', 'Pleasant'], [['Warm (Hot)', 'Hot'], ['Albei', 'Both'], ['Niks', 'Nothing']], ['28 is nie groter as 30 nie, dus die anders-deel.', '28 is not greater than 30, so the else part.']),
      A(3, ['Om ’n vierkant te teken, herhaal jy vorentoe en draai. Hoeveel grade moet jy elke keer draai?', 'To draw a square you repeat forward and turn. How many degrees must you turn each time?'], ['90 grade', '90 degrees'], [['45 grade', '45 degrees'], ['60 grade', '60 degrees'], ['180 grade', '180 degrees']], ['’n Vierkant het vier regte hoeke.', 'A square has four right angles.']),
      A(3, ['"herhaal vir ewig: sê Hi". Wat is dit?', '"repeat forever: say Hi". What is this?'], ['’n Oneindige lus', 'An infinite loop'], [['’n Funksie', 'A function'], ['’n Voorwaarde', 'A condition'], ['’n Veranderlike', 'A variable']], ['Dit hou nooit op nie.', 'It never stops.']),
      A(3, ['Wat is die verskil tussen sintaksfout en logikafout?', 'What is the difference between a syntax error and a logic error?'], ['Sintaksfout keer dat dit loop; logikafout laat dit die verkeerde ding doen', 'A syntax error stops it running; a logic error makes it do the wrong thing'], [['Sintaksfout is skadeloos', 'A syntax error is harmless'], ['Logikafout is altyd ’n skryffout', 'A logic error is always a typing error'], ['Hulle is dieselfde', 'They are the same']], ['Die rekenaar kan ’n logikafout nie self sien nie.', 'The computer cannot see a logic error itself.']),

      A(4, ['n = 1. Herhaal 3 keer: n = n × 2. Wat is n?', 'n = 1. Repeat 3 times: n = n × 2. What is n?'], ['8', '8'], [['6', '6'], ['3', '3'], ['2', '2']], ['1 → 2 → 4 → 8.', '1 → 2 → 4 → 8.']),
      A(4, ['punte = 10. As punte > 5: punte = punte − 3. Dan weer: as punte > 5: punte = punte − 3. Wat is punte?', 'score = 10. If score > 5: score = score − 3. Then again: if score > 5: score = score − 3. What is score?'], ['4', '4'], [['7', '7'], ['10', '10'], ['1', '1']], ['10 → 7 (7 > 5) → 4.', '10 → 7 (7 > 5) → 4.']),
      A(4, ['Funksie: definieer verdubbel(x) wat x + x gee. Wat gee verdubbel(verdubbel(3))?', 'Function: define double(x) that gives x + x. What does double(double(3)) give?'], ['12', '12'], [['6', '6'], ['9', '9'], ['18', '18']], ['double(3) = 6; double(6) = 12.', 'double(3) = 6; double(6) = 12.']),
      A(4, ['Die program moet aftel 3, 2, 1: tel = 3. Herhaal 3 keer: sê tel; tel = tel + 1. Wat sê dit?', 'The program should count down 3, 2, 1: count = 3. Repeat 3 times: say count; count = count + 1. What does it say?'], ['3, 4, 5 (die + moet − wees)', '3, 4, 5 (the + should be −)'], [['3, 2, 1', '3, 2, 1'], ['1, 2, 3', '1, 2, 3'], ['3, 3, 3', '3, 3, 3']], ['Dit tel op in plaas van af: ’n logikafout.', 'It counts up instead of down: a logic error.']),
      A(4, ['total = 0, i = 1. Herhaal 4 keer: total = total + i; i = i + 1. Wat is total?', 'total = 0, i = 1. Repeat 4 times: total = total + i; i = i + 1. What is total?'], ['10', '10'], [['4', '4'], ['5', '5'], ['24', '24']], ['1 + 2 + 3 + 4 = 10.', '1 + 2 + 3 + 4 = 10.']),

      A(5, ['herhaal 3 keer { herhaal 2 keer { sê "x" } }. Hoeveel keer word x gesê?', 'repeat 3 times { repeat 2 times { say "x" } }. How many times is x said?'], ['6 keer', '6 times'], [['5 keer', '5 times'], ['3 keer', '3 times'], ['2 keer', '2 times']], ['Binneste lus 2 keer, 3 keer herhaal: 3 × 2 = 6.', 'The inner loop 2 times, repeated 3 times: 3 × 2 = 6.']),
      A(5, ['a = 1, b = 2. Jy wil hulle omruil en skryf: a = b; b = a. Wat gebeur?', 'a = 1, b = 2. You want to swap them and write: a = b; b = a. What happens?'], ['Albei word 2', 'Both become 2'], [['a = 2 en b = 1', 'a = 2 and b = 1'], ['Albei word 1', 'Both become 1'], ['Niks verander', 'Nothing changes']], ['Na a = b is die ou a weg. Gebruik ’n derde veranderlike: temp = a; a = b; b = temp.', 'After a = b the old a is gone. Use a third variable: temp = a; a = b; b = temp.']),
      A(5, ['n = 1. Herhaal solank n < 50: n = n × 2. Wat is n aan die einde?', 'n = 1. Repeat while n < 50: n = n × 2. What is n at the end?'], ['64', '64'], [['50', '50'], ['32', '32'], ['100', '100']], ['1, 2, 4, 8, 16, 32 (32 < 50, dus weer) → 64, nou nie < 50 nie.', '1, 2, 4, 8, 16, 32 (32 < 50, so again) → 64, now not < 50.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-algorithms',
    title: B('Algoritmes en vloeidiagramme', 'Algorithms and flowcharts'),
    blurb: B('Hoe sorteer en soek rekenaars vinnig, en hoe teken jy ’n plan?', 'How do computers sort and search fast, and how do you draw a plan?'),
    pic: 'bar-chart',
    ages: ['9-11'],
    pages: [
      {
        title: B('Vloeidiagramme', 'Flowcharts'),
        pic: 'memo',
        text: B(
          '\'n Vloeidiagram is ’n prentjie van ’n algoritme. Elke vorm het ’n betekenis: ’n ovaal is begin of einde, ’n reghoek is ’n stap (aksie), ’n ruit is ’n besluit met ja en nee, en ’n parallelogram is inset of uitset. Pyle wys die volgorde.\n\nIn die voorbeeld begin ons, vra "Reën dit?", en dan neem ons ’n sambreel (ja) of ’n hoed (nee), en eindig. ’n Besluit-ruit het altyd twee uitgange.',
          'A flowchart is a picture of an algorithm. Each shape has a meaning: an oval is start or end, a rectangle is a step (action), a diamond is a decision with yes and no, and a parallelogram is input or output. Arrows show the order.\n\nIn the example we start, ask "Is it raining?", then take an umbrella (yes) or a hat (no), and end. A decision diamond always has two exits.'),
        diagram: {
          svg: flowSvg,
          parts: [
            { id: 'start', x: 200, y: 25, name: B('Begin (ovaal)', 'Start (oval)'), info: B('Elke vloeidiagram het ’n begin- en ’n eindpunt.', 'Every flowchart has a start and an end.') },
            { id: 'dec', x: 200, y: 100, name: B('Besluit (ruit)', 'Decision (diamond)'), info: B('’n Vraag met twee antwoorde: ja of nee.', 'A question with two answers: yes or no.') },
            { id: 'yes', x: 100, y: 100, name: B('Ja-pad', 'Yes path'), info: B('As die antwoord ja is, volg die pyl na links.', 'If the answer is yes, follow the arrow to the left.') },
            { id: 'no', x: 300, y: 100, name: B('Nee-pad', 'No path'), info: B('As die antwoord nee is, volg die pyl na regs.', 'If the answer is no, follow the arrow to the right.') },
            { id: 'step', x: 80, y: 180, name: B('Stap (reghoek)', 'Step (rectangle)'), info: B('’n Aksie, soos "neem sambreel".', 'An action, like "take umbrella".') },
            { id: 'step2', x: 320, y: 180, name: B('Ander stap', 'Other step'), info: B('Die nee-pad het sy eie aksie: "neem hoed".', 'The no path has its own action: "take hat".') },
            { id: 'end', x: 200, y: 265, name: B('Einde (ovaal)', 'End (oval)'), info: B('Albei paaie kom hier uit.', 'Both paths arrive here.') },
          ],
        },
      },
      {
        title: B('Soek: een vir een of in die helfte', 'Searching: one by one or by halving'),
        pic: 'magnifying-glass-tilted-left',
        text: B(
          'Lineêre soektog kyk na elke item een vir een tot jy dit vind. Dit werk altyd, maar met 1000 items kan dit 1000 kyke neem.\n\nBinêre soektog werk net as die lys gesorteer is. Jy kyk na die middelste item. As jy te hoog of te laag is, gooi jy die helfte weg wat nie kan help nie en herhaal in die oorblywende helfte.\n\nAs jy ’n getal tussen 1 en 100 raai, kan jy dit in hoogstens 7 raaiskote kry deur altyd die middel te kies: 50, dan 25 of 75, ensovoorts. Elke raaiskoot halveer die moontlikhede.',
          'Linear search looks at each item one by one until you find it. It always works, but with 1000 items it can take 1000 looks.\n\nBinary search only works if the list is sorted. You look at the middle item. If you are too high or too low, you throw away the half that cannot help and repeat in the remaining half.\n\nIf you guess a number between 1 and 100, you can find it in at most 7 guesses by always choosing the middle: 50, then 25 or 75, and so on. Each guess halves the possibilities.'),
      },
      {
        title: B('Sorteer', 'Sorting'),
        pic: 'bar-chart',
        text: B(
          'Sorteer beteken om items in orde te sit, bv. van klein na groot. Daar is baie metodes.\n\nBelsorteer (bubble sort) vergelyk bure: as die linkse groter is, ruil hulle. Een deurloop plaas die grootste item heel agter. Herhaal totdat geen ruil nodig is nie. Voorbeeld [4, 2, 5, 1]: 4 en 2 ruil → [2, 4, 5, 1]; 4 en 5 bly; 5 en 1 ruil → [2, 4, 1, 5].\n\nKeusesorteer (selection sort) soek die kleinste item en sit dit eerste, dan die kleinste van die res, ensovoorts.',
          'Sorting means putting items in order, e.g. from small to large. There are many methods.\n\nBubble sort compares neighbours: if the left one is bigger, they swap. One pass puts the biggest item right at the end. Repeat until no swap is needed. Example [4, 2, 5, 1]: 4 and 2 swap → [2, 4, 5, 1]; 4 and 5 stay; 5 and 1 swap → [2, 4, 1, 5].\n\nSelection sort finds the smallest item and puts it first, then the smallest of the rest, and so on.'),
      },
      {
        title: B('Besluitbome', 'Decision trees'),
        pic: 'seedling',
        text: B(
          '\'n Besluitboom is ’n diagram wat met ja/nee-vrae tot ’n antwoord lei. Elke vraag vertak in twee.\n\nVoorbeeld om ’n dier te identifiseer:\n\nHet dit vere?\n  ja → Kan dit nie vlieg nie? (bv. volstruis)\n  nee → Het dit vier bene?\n      ja → Dit is ’n soogdier\n      nee → Het dit skubbe? ...\n\nBesluitbome help dokters, boere en rekenaars om besluite te neem. Hoe meer vrae, hoe meer takke, maar elke antwoord kom by ’n blaar, die einde van ’n tak.',
          'A decision tree is a diagram that leads to an answer with yes/no questions. Each question branches in two.\n\nExample for identifying an animal:\n\nDoes it have feathers?\n  yes → Is it a bird that cannot fly? (e.g. ostrich)\n  no → Does it have four legs?\n      yes → It is a mammal\n      no → Does it have scales? ...\n\nDecision trees help doctors, farmers and computers make decisions. The more questions, the more branches, but each answer ends at a leaf, the end of a branch.'),
      },
      {
        title: B('Is my algoritme goed?', 'Is my algorithm good?'),
        pic: 'bullseye',
        text: B(
          '\'n Goeie algoritme is korrek (gee die regte antwoord), duidelik (ander kan dit verstaan) en doeltreffend (gebruik min stappe en tyd). Binêre soektog is baie vinniger as lineêre soektog in ’n groot gesorteerde lys: 1000 items kos hoogstens 10 kyke in plaas van 1000.\n\nOm te toets, probeer jy die algoritme op klein voorbeelde met die hand, ’n proses wat "trace" genoem word. Jy probeer ook ongewone gevalle: ’n leë lys, een item, of twee gelyke getalle.\n\nGPS-toepassings gebruik algoritmes om die kortste roete tussen twee plekke te vind, soos van Kaapstad na Stellenbosch.',
          'A good algorithm is correct (gives the right answer), clear (others can understand it) and efficient (uses few steps and little time). Binary search is much faster than linear search in a large sorted list: 1000 items take at most 10 looks instead of 1000.\n\nTo test, you try the algorithm on small examples by hand, a process called tracing. You also try unusual cases: an empty list, one item, or two equal numbers.\n\nGPS apps use algorithms to find the shortest route between two places, like from Cape Town to Stellenbosch.'),
      },
    ],
    asks: [
      A(1, ['Watter vorm in ’n vloeidiagram beteken ’n besluit?', 'Which shape in a flowchart means a decision?'], ['Ruit', 'Diamond'], [['Ovaal', 'Oval'], ['Reghoek', 'Rectangle'], ['Sirkel', 'Circle']], ['Die ruit het ja- en nee-uitgange.', 'The diamond has yes and no exits.']),
      A(1, ['Wat dui ’n ovaal in ’n vloeidiagram aan?', 'What does an oval in a flowchart show?'], ['Begin of einde', 'Start or end'], [['’n Besluit', 'A decision'], ['’n Berekening', 'A calculation'], ['’n Lus', 'A loop']], ['Elke vloeidiagram begin en eindig met ’n ovaal.', 'Every flowchart starts and ends with an oval.']),
      A(1, ['Wat is sorteer?', 'What is sorting?'], ['Items in orde sit', 'Putting items in order'], [['Items uitvee', 'Deleting items'], ['Items tel', 'Counting items'], ['Items kopieer', 'Copying items']], ['Bv. van klein na groot.', 'E.g. from small to large.']),
      A(1, ['Wat doen lineêre soektog?', 'What does linear search do?'], ['Kyk na items een vir een', 'Looks at items one by one'], [['Kyk net na die middel', 'Looks only at the middle'], ['Sorteer die lys', 'Sorts the list'], ['Gooi die lys weg', 'Throws the list away']], ['Dit begin vooraan en gaan voort.', 'It starts at the front and carries on.']),

      A(2, ['Hoeveel uitgange het ’n besluit-ruit?', 'How many exits does a decision diamond have?'], ['Twee', 'Two'], [['Een', 'One'], ['Drie', 'Three'], ['Vier', 'Four']], ['Ja en nee.', 'Yes and no.']),
      A(2, ['Binêre soektog werk net as die lys:', 'Binary search only works if the list is:'], ['Gesorteer is', 'Sorted'], [['Kort is', 'Short'], ['Net getalle bevat', 'Contains only numbers'], ['Leeg is', 'Empty']], ['Dan kan jy die helfte wegdoen.', 'Then you can discard half.']),
      A(2, ['Wat doen binêre soektog by elke stap?', 'What does binary search do at each step?'], ['Kyk in die middel en gooi die helfte weg', 'Looks in the middle and discards half'], [['Kyk na elke item', 'Looks at every item'], ['Sorteer die lys', 'Sorts the list'], ['Tel die items', 'Counts the items']], ['Elke stap halveer die lys.', 'Each step halves the list.']),
      A(2, ['Wat is ’n besluitboom?', 'What is a decision tree?'], ['Diagram wat met ja/nee-vrae tot ’n antwoord lei', 'A diagram that leads to an answer with yes/no questions'], [['Prent van ’n boom', 'A picture of a tree'], ['Lys van name', 'A list of names'], ['Soort lus', 'A kind of loop']], ['Elke vraag vertak.', 'Each question branches.']),
      A(2, ['Watter vorm is ’n stap of aksie in ’n vloeidiagram?', 'Which shape is a step or action in a flowchart?'], ['Reghoek', 'Rectangle'], [['Ruit', 'Diamond'], ['Ovaal', 'Oval'], ['Driehoek', 'Triangle']], ['"Neem sambreel" is ’n reghoek.', '"Take umbrella" is a rectangle.']),
      A(2, ['Wat doen belsorteer met bure?', 'What does bubble sort do with neighbours?'], ['Vergelyk hulle en ruil as hulle verkeerd staan', 'Compares them and swaps if they are in the wrong order'], [['Gooi die kleinste weg', 'Throws away the smallest'], ['Tel hulle bymekaar', 'Adds them together'], ['Maak hulle ewe groot', 'Makes them equal']], ['Die grootste borrel na agter.', 'The biggest bubbles to the back.']),

      A(3, ['Belsorteer eerste deurloop op [4, 2, 5, 1]. Wat is die lys daarna?', 'First pass of bubble sort on [4, 2, 5, 1]. What is the list afterwards?'], ['[2, 4, 1, 5]', '[2, 4, 1, 5]'], [['[1, 2, 4, 5]', '[1, 2, 4, 5]'], ['[4, 2, 5, 1]', '[4, 2, 5, 1]'], ['[2, 1, 4, 5]', '[2, 1, 4, 5]']], ['4,2 ruil; 4,5 bly; 5,1 ruil.', '4,2 swap; 4,5 stay; 5,1 swap.']),
      A(3, ['Lys [3, 8, 12, 19, 25, 31, 40]: lineêre soektog na 31 kyk na hoeveel items?', 'List [3, 8, 12, 19, 25, 31, 40]: linear search for 31 looks at how many items?'], ['6', '6'], [['2', '2'], ['4', '4'], ['7', '7']], ['31 is die 6de item.', '31 is the 6th item.']),
      A(3, ['Dieselfde lys, binêre soektog na 31. Hoeveel items word nagegaan?', 'Same list, binary search for 31. How many items are checked?'], ['2 (19, dan 31 in die regter helfte se middel)', '2 (19, then 31 in the middle of the right half)'], [['1', '1'], ['6', '6'], ['7', '7']], ['Middel is 19; 31 is groter; regter helfte [25, 31, 40], middel 31.', 'The middle is 19; 31 is bigger; right half [25, 31, 40], middle 31.']),
      A(3, ['Keusesorteer op [5, 3, 4, 1]: kleinste (1) word met die eerste (5) geruil. Wat is die lys?', 'Selection sort on [5, 3, 4, 1]: the smallest (1) is swapped with the first (5). What is the list?'], ['[1, 3, 4, 5]', '[1, 3, 4, 5]'], [['[5, 3, 4, 1]', '[5, 3, 4, 1]'], ['[3, 4, 1, 5]', '[3, 4, 1, 5]'], ['[1, 5, 3, 4]', '[1, 5, 3, 4]']], ['1 en 5 ruil plekke.', '1 and 5 swap places.']),
      A(3, ['Waarom is die eerste vraag in ’n besluitboom belangrik?', 'Why is the first question in a decision tree important?'], ['’n Goeie vraag verdeel die moontlikhede in twee groot dele', 'A good question divides the possibilities into two large parts'], [['Dit moet altyd moeilik wees', 'It must always be difficult'], ['Dit maak nie saak nie', 'It does not matter'], ['Dit moet nee wees', 'It must be no']], ['Dit maak die boom kort.', 'That keeps the tree short.']),
      A(3, ['Wat is "trace" van ’n algoritme?', 'What is "tracing" an algorithm?'], ['Dit met die hand stap vir stap uitwerk op ’n klein voorbeeld', 'Working it out by hand step by step on a small example'], [['Dit uitvee', 'Deleting it'], ['Dit druk', 'Printing it'], ['Dit vinniger maak', 'Making it faster']], ['So vind jy foute.', 'This is how you find mistakes.']),

      A(4, ['Vloeidiagram: begin; inset n; is n > 10? ja: sê "Groot"; nee: sê "Klein"; einde. Wat word gesê vir n = 7?', 'Flowchart: start; input n; is n > 10? yes: say "Big"; no: say "Small"; end. What is said for n = 7?'], ['Klein', 'Small'], [['Groot', 'Big'], ['Albei', 'Both'], ['Niks', 'Nothing']], ['7 is nie groter as 10 nie, dus nee.', '7 is not greater than 10, so no.']),
      A(4, ['Jy raai ’n getal van 1 tot 16 met binêre soektog. Hoeveel raaiskote is maksimum nodig?', 'You guess a number from 1 to 16 using binary search. What is the maximum number of guesses needed?'], ['4', '4'], [['2', '2'], ['8', '8'], ['16', '16']], ['16 → 8 → 4 → 2 → 1: 4 halveerslae.', '16 → 8 → 4 → 2 → 1: 4 halvings.']),
      A(4, ['Binêre soektog in 1000 gesorteerde items het hoogstens ongeveer hoeveel kyke?', 'Binary search in 1000 sorted items takes at most about how many looks?'], ['10', '10'], [['2', '2'], ['100', '100'], ['500', '500']], ['2^10 = 1024, so 10 halveerslae is genoeg.', '2^10 = 1024, so 10 halvings is enough.']),
      A(4, ['Alleen ’n gesorteerde lys laat binêre soektog toe. Wat is die beste stap as jou lys nie gesorteer is en jy baie keer sal soek?', 'Only a sorted list allows binary search. What is the best step if your list is not sorted and you will search many times?'], ['Sorteer dit een keer en gebruik dan binêre soektog', 'Sort it once and then use binary search'], [['Gebruik binêre soektog op die ongesorteerde lys', 'Use binary search on the unsorted list'], ['Gooi die lys weg', 'Throw the list away'], ['Soek nie', 'Do not search']], ['Die sorteerwerk betaal homself terug oor baie soektogte.', 'The sorting work pays for itself over many searches.']),
      A(4, ['Besluitboom: Het dit vere? nee → Vier bene? ja → soogdier. ’n Leeu word identifiseer. Hoeveel vrae is beantwoord?', 'Decision tree: Has it feathers? no → Four legs? yes → mammal. A lion is identified. How many questions were answered?'], ['2', '2'], [['1', '1'], ['3', '3'], ['4', '4']], ['Vere? (nee), vier bene? (ja).', 'Feathers? (no), four legs? (yes).']),

      A(5, ['Belsorteer op [5, 4, 3, 2, 1] (heeltemal omgekeerd). Hoeveel ruilings is dit altesaam om dit te sorteer?', 'Bubble sort on [5, 4, 3, 2, 1] (completely reversed). How many swaps are needed in total to sort it?'], ['10', '10'], [['4', '4'], ['5', '5'], ['20', '20']], ['4 + 3 + 2 + 1 = 10.', '4 + 3 + 2 + 1 = 10.']),
      A(5, ['Hoeveel keer minder kyke het binêre soektog (10) as lineêre soektog (1000) in die ergste geval met 1000 items?', 'How many times fewer looks does binary search (10) need than linear search (1000) in the worst case with 1000 items?'], ['100 keer minder', '100 times fewer'], [['10 keer minder', '10 times fewer'], ['2 keer minder', '2 times fewer'], ['Dieselfde', 'The same']], ['1000 ÷ 10 = 100.', '1000 ÷ 10 = 100.']),
      A(5, ['Algoritme: inset n. As n gelyk is: n = n ÷ 2, anders n = 3 × n + 1. Wat is n as jy by 7 begin en een keer toepas?', 'Algorithm: input n. If n is even: n = n ÷ 2, otherwise n = 3 × n + 1. What is n if you start at 7 and apply it once?'], ['22', '22'], [['3', '3'], ['8', '8'], ['21', '21']], ['7 is onewe: 3 × 7 + 1 = 22.', '7 is odd: 3 × 7 + 1 = 22.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-internet',
    title: B('Die internet, veiligheid en digitale burgerskap', 'The internet, safety and digital citizenship'),
    blurb: B('Hoe kom ’n boodskap oor die see, en hoe bly jy veilig?', 'How does a message cross the sea, and how do you stay safe?'),
    pic: 'globe-with-meridians',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('Wat is die internet?', 'What is the internet?'),
        pic: 'globe-with-meridians',
        text: B(
          'Die internet is ’n wêreldwye netwerk van netwerke: miljoene rekenaars, selfone en bedieners wat met kabels en radiogolwe verbind is. Dit is nie die selfde as die web nie. Die web is die webwerwe en bladsye wat oor die internet beskikbaar is, net soos e-pos en videogesprekke ook van die internet gebruik maak.\n\nWi-Fi is net ’n draadlose verbinding na jou router. Dit is nie die internet self nie.',
          'The internet is a worldwide network of networks: millions of computers, cellphones and servers connected with cables and radio waves. It is not the same as the web. The web is the websites and pages available over the internet, just as email and video calls also use the internet.\n\nWi-Fi is just a wireless connection to your router. It is not the internet itself.'),
      },
      {
        title: B('Hoe reis inligting?', 'How does information travel?'),
        pic: 'laptop',
        text: B(
          'Wanneer jy ’n webwerf oopmaak, stuur jou toestel ’n versoek deur jou router na jou internetverskaffer (ISP) en dan na ’n bediener (server): ’n kragtige rekenaar wat die webwerf stoor. Die bediener stuur die bladsy terug.\n\nDie inligting word in klein stukkies verdeel, pakkies genoem. Elke pakkie het ’n adres en kan ’n ander roete neem. Aan die einde word hulle weer saamgevoeg. Tussen vastelande reis die meeste data deur kabels op die seebodem, wat by Kaapstad se kus aan wal kom.',
          'When you open a website, your device sends a request through your router to your internet service provider (ISP) and then to a server: a powerful computer that stores the website. The server sends the page back.\n\nThe information is divided into small pieces called packets. Each packet has an address and can take a different route. At the end they are put together again. Between continents, most data travels through cables on the seabed, which come ashore along the Cape Town coast.'),
        diagram: {
          svg: netSvg,
          parts: [
            { id: 'lap', x: 50, y: 67, name: B('Rekenaar', 'Laptop'), info: B('Jou toestel stuur ’n versoek.', 'Your device sends a request.') },
            { id: 'phone', x: 51, y: 188, name: B('Selfoon', 'Cellphone'), info: B('Baie toestelle kan dieselfde router deel.', 'Many devices can share the same router.') },
            { id: 'router', x: 150, y: 135, name: B('Router', 'Router'), info: B('Die router stuur pakkies tussen jou toestelle en die internet.', 'The router passes packets between your devices and the internet.') },
            { id: 'net', x: 266, y: 125, name: B('Internet / ISP', 'Internet / ISP'), info: B('’n Netwerk van netwerke met kabels, ook onder die see.', 'A network of networks with cables, including under the sea.') },
            { id: 'srv', x: 352, y: 145, name: B('Bediener', 'Server'), info: B('Die rekenaar wat die webwerf stoor en terugstuur.', 'The computer that stores the website and sends it back.') },
          ],
        },
      },
      {
        title: B('Sterk wagwoorde', 'Strong passwords'),
        pic: 'locked-with-key',
        text: B(
          '\'n Wagwoord hou jou rekening toe. ’n Sterk wagwoord is lank (minstens 12 karakters of ’n wagwoordfrase van drie of vier woorde), gebruik ’n mengsel van letters, syfers en tekens en bevat nie jou naam, verjaarsdag of "1234" nie.\n\nGebruik elke rekening ’n ander wagwoord. Deel dit nooit met vriende nie; net met jou ouers of voog. Sit dit nie op ’n plakkertjie wat almal kan sien nie. Twee-stap-verifikasie (bv. ’n kode op jou foon) gee ekstra beskerming.',
          'A password keeps your account locked. A strong password is long (at least 12 characters or a passphrase of three or four words), uses a mixture of letters, numbers and symbols and does not contain your name, birthday or "1234".\n\nUse a different password for every account. Never share it with friends; only with your parents or guardian. Do not put it on a sticky note anyone can see. Two-step verification (e.g. a code on your phone) gives extra protection.'),
      },
      {
        title: B('Privaatheid en slim wees', 'Privacy and being smart'),
        pic: 'shield',
        text: B(
          'Persoonlike inligting is dinge soos jou volle naam, adres, skool, foonnommer en foto’s. Deel dit nie met vreemdelinge nie. Mense aanlyn is nie altyd wie hulle beweer nie. Sê vir ’n ouer of onderwyser as ’n vreemdeling jou vra om te ontmoet of vir geheime vra.\n\nHengel-boodskappe (phishing) is vals boodskappe wat jou probeer mislei om op ’n skakel te klik of wagwoorde en bankdata in te gee. "Jy het R10 000 gewen!" is ’n tipiese teken. Klik nie, maar vertel ’n volwassene. In Suid-Afrika beskerm die wet op die beskerming van persoonlike inligting (POPIA) jou data.',
          'Personal information is things like your full name, address, school, phone number and photos. Do not share these with strangers. People online are not always who they claim to be. Tell a parent or teacher if a stranger asks you to meet or to keep secrets.\n\nPhishing messages are fake messages that try to trick you into clicking a link or entering passwords and bank details. "You won R10 000!" is a typical sign. Do not click, but tell an adult. In South Africa the Protection of Personal Information Act (POPIA) protects your data.'),
      },
      {
        title: B('Wees ’n goeie digitale burger', 'Be a good digital citizen'),
        pic: 'speech-balloon',
        text: B(
          'Digitale burgerskap beteken om aanlyn so vriendelik en verantwoordelik te wees as in die regte lewe. Dink voor jy iets plaas: dit kan vir altyd bly, jou digitale voetspoor.\n\nKuberboelie (cyberbullying) is om iemand aanlyn te kwel, te bespot of te dreig. Dit seer net so erg, en is nooit die slagoffer se skuld nie. Wat om te doen: antwoord nie, sit ’n skermskoot as bewys, blokkeer die persoon en vertel ’n vertroude volwassene. As jy sien dat iemand geboelie word, wees ’n helper en nie ’n toeskouer nie.',
          'Digital citizenship means being as kind and responsible online as in real life. Think before you post: it can stay forever, your digital footprint.\n\nCyberbullying is teasing, mocking or threatening someone online. It hurts just as much, and is never the victim’s fault. What to do: do not reply, take a screenshot as proof, block the person and tell a trusted adult. If you see someone being bullied, be a helper and not a bystander.'),
        fun: B('Die meeste internetverkeer tussen Suid-Afrika en ander lande reis deur seekabels wat in die Kaapstad-omgewing aan wal kom.', 'Most internet traffic between South Africa and other countries travels through undersea cables that come ashore near Cape Town.'),
      },
    ],
    asks: [
      A(1, ['Wat is die internet?', 'What is the internet?'], ['’n Wêreldwye netwerk van netwerke', 'A worldwide network of networks'], [['Een groot rekenaar', 'One big computer'], ['’n Soort sagteware', 'A kind of software'], ['’n Wi-Fi-kaart', 'A Wi-Fi card']], ['Baie rekenaars is verbind.', 'Many computers are connected.']),
      A(1, ['Wie mag jou wagwoord ken?', 'Who may know your password?'], ['Net jy en jou ouers of voog', 'Only you and your parents or guardian'], [['Al jou vriende', 'All your friends'], ['Enigiemand wat vra', 'Anyone who asks'], ['Almal in die klas', 'Everyone in the class']], ['Wagwoorde is privaat.', 'Passwords are private.']),
      A(1, ['Wat doen jy as iemand aanlyn gemeen met jou is?', 'What do you do if someone is mean to you online?'], ['Vertel ’n vertroude volwassene', 'Tell a trusted adult'], [['Antwoord met gemeenhede', 'Reply with meanness'], ['Niks, en swyg altyd', 'Nothing, and always stay quiet'], ['Dit met almal deel', 'Share it with everyone']], ['Dit help om hulp te kry.', 'It helps to get help.']),
      A(1, ['Wat is persoonlike inligting?', 'What is personal information?'], ['Dinge soos jou adres en skool', 'Things like your address and school'], [['Die weer', 'The weather'], ['Name van diere', 'Names of animals'], ['Nuus', 'News']], ['Dit identifiseer jou.', 'It identifies you.']),

      A(2, ['Watter een is die sterkste wagwoord?', 'Which one is the strongest password?'], ['blou-koedoe-spring-oor-7-klippe', 'blue-kudu-jumps-over-7-rocks'], [['wagwoord123', 'password123'], ['Sipho2015 (naam en verjaarsjaar)', 'Sipho2015 (name and birth year)'], ['12345678', '12345678']], ['Lank, ongewoon en nie persoonlik nie.', 'Long, unusual and not personal.']),
      A(2, ['Wat is ’n bediener (server)?', 'What is a server?'], ['’n Rekenaar wat webwerwe en inligting stoor en stuur', 'A computer that stores and sends websites and information'], [['’n Soort kabel', 'A kind of cable'], ['’n Wagwoord', 'A password'], ['’n Skerm', 'A screen']], ['Dit antwoord op versoeke.', 'It answers requests.']),
      A(2, ['Wat is ’n pakkie in die internet?', 'What is a packet on the internet?'], ['’n Klein stukkie inligting met ’n adres', 'A small piece of information with an address'], [['’n Doos met ’n selfoon', 'A box with a cellphone'], ['’n Soort virus', 'A kind of virus'], ['’n Wagwoordlys', 'A password list']], ['Groot lêers word in pakkies verdeel.', 'Big files are divided into packets.']),
      A(2, ['"Jy het R10 000 gewen! Klik hier." Wat doen jy?', '"You won R10 000! Click here." What do you do?'], ['Nie klik nie en ’n volwassene vertel', 'Do not click and tell an adult'], [['Dadelik klik', 'Click immediately'], ['My wagwoord invoer', 'Enter my password'], ['Dit vir vriende aanstuur', 'Forward it to friends']], ['Dit is ’n hengelboodskap (phishing).', 'It is a phishing message.']),
      A(2, ['Wat is ’n digitale voetspoor?', 'What is a digital footprint?'], ['Wat jy aanlyn plaas en doen, wat kan bly', 'What you post and do online, which can stay'], [['’n Prent van jou voet', 'A picture of your foot'], ['’n Soort spoor van wiele', 'A kind of tyre track'], ['’n Soort kabel', 'A kind of cable']], ['Dink voor jy plaas.', 'Think before you post.']),
      A(2, ['Wat is kuberboelie?', 'What is cyberbullying?'], ['Iemand aanlyn kwel of bedreig', 'Teasing or threatening someone online'], [['’n Soort speletjie', 'A kind of game'], ['’n Rekenaarvirus', 'A computer virus'], ['Om te chat met vriende', 'Chatting with friends']], ['Dit is nooit die slagoffer se skuld nie.', 'It is never the victim’s fault.']),

      A(3, ['Wat is die verskil tussen die internet en die web?', 'What is the difference between the internet and the web?'], ['Die web is webwerwe wat oor die internet beskikbaar is', 'The web is the websites available over the internet'], [['Hulle is presies dieselfde', 'They are exactly the same'], ['Die internet is net Wi-Fi', 'The internet is just Wi-Fi'], ['Die web is vinniger as die internet', 'The web is faster than the internet']], ['E-pos gebruik die internet, maar is nie die web nie.', 'Email uses the internet but is not the web.']),
      A(3, ['Is Wi-Fi die internet?', 'Is Wi-Fi the internet?'], ['Nee, dit is ’n draadlose verbinding na ’n router', 'No, it is a wireless connection to a router'], [['Ja, dis dieselfde', 'Yes, it is the same'], ['Ja, as dit rooi is', 'Yes, if it is red'], ['Nee, dit is ’n soort bediener', 'No, it is a kind of server']], ['Jy kan Wi-Fi hê sonder internet.', 'You can have Wi-Fi without internet.']),
      A(3, ['Hoe reis die meeste data tussen vastelande?', 'How does most data travel between continents?'], ['Deur kabels op die seebodem', 'Through cables on the seabed'], [['Deur radiogolwe alleen', 'By radio waves alone'], ['Met poskantore', 'By post offices'], ['Met motors', 'By cars']], ['Seekabels dra ongeveer al die data oor oseane.', 'Undersea cables carry almost all data over oceans.']),
      A(3, ['Hoekom is dit slim om vir elke rekening ’n ander wagwoord te gebruik?', 'Why is it smart to use a different password for every account?'], ['As een gesteel word, is die ander nog veilig', 'If one is stolen, the others are still safe'], [['Dit is makliker om te onthou', 'It is easier to remember'], ['Dit maak die internet vinniger', 'It makes the internet faster'], ['Dit is verpligtend deur die wet', 'It is required by law']], ['Een lek hoef nie alles oop te maak nie.', 'One leak need not open everything.']),
      A(3, ['Jy sien dat iemand aanlyn geboelie word. Wat is die beste ding om te doen?', 'You see someone being bullied online. What is the best thing to do?'], ['Hulle ondersteun en ’n volwassene vertel', 'Support them and tell an adult'], [['Saam lag', 'Laugh along'], ['Dit ignoreer', 'Ignore it'], ['Dit aanstuur', 'Forward it']], ['’n Helper maak ’n verskil.', 'A helper makes a difference.']),
      A(3, ['’n Vreemdeling in ’n speletjie vra jou skool se naam. Wat moet jy doen?', 'A stranger in a game asks for your school name. What should you do?'], ['Nie sê nie en ’n ouer vertel', 'Not say it and tell a parent'], [['Die naam sê, hy is vriendelik', 'Say it, he is friendly'], ['Hom jou adres gee', 'Give him your address'], ['Hom jou wagwoord gee', 'Give him your password']], ['Aanlyn mense is nie altyd wie hulle beweer nie.', 'People online are not always who they claim to be.']),

      A(4, ['Hoekom kan pakkies verskillende roetes neem?', 'Why can packets take different routes?'], ['Hulle het elk ’n adres en word aan die einde weer saamgevoeg', 'Each has an address and they are put together again at the end'], [['Hulle verdwaal altyd', 'They always get lost'], ['Die router kies lukraak en vergeet', 'The router chooses randomly and forgets'], ['Hulle is te groot vir een pad', 'They are too big for one road']], ['As een roete vol is, gebruik pakkies ’n ander.', 'If one route is busy, packets use another.']),
      A(4, ['Wat help twee-stap-verifikasie?', 'What does two-step verification help with?'], ['Selfs as iemand jou wagwoord ken, het hy nog ’n kode nodig', 'Even if someone knows your password, he still needs a code'], [['Dit maak die wagwoord korter', 'It makes the password shorter'], ['Dit deel die wagwoord met almal', 'It shares the password with everyone'], ['Dit vervang die internet', 'It replaces the internet']], ['Twee dinge: iets wat jy weet en iets wat jy het.', 'Two things: something you know and something you have.']),
      A(4, ['Wat is die rede dat ’n sosiale-media-foto van jou huis en skool gevaarlik kan wees?', 'Why can a social media photo of your house and school be dangerous?'], ['Dit wys vreemdelinge waar jy woon en skoolgaan', 'It shows strangers where you live and go to school'], [['Foto’s gebruik te veel data', 'Photos use too much data'], ['Dit maak jou foon stadig', 'It makes your phone slow'], ['Dit kan nooit veilig wees nie', 'It can never be safe']], ['Dink aan wat die prentjie verklap.', 'Think about what the picture reveals.']),
      A(4, ['Hoekom is dit nie genoeg om ’n skakel te vertrou omdat dit ’n slotjie het (https) nie?', 'Why is it not enough to trust a link because it has a padlock (https)?'], ['Die slotjie beteken net die verbinding is geënkripteer, nie dat die webwerf eerlik is nie', 'The padlock only means the connection is encrypted, not that the website is honest'], [['Slotjies bestaan nie', 'Padlocks do not exist'], ['Slotjies is altyd vals', 'Padlocks are always fake'], ['Slotjies beteken die werf is van die regering', 'Padlocks mean the site belongs to the government']], ['Selfs hengelwerwe kan https gebruik.', 'Even phishing sites can use https.']),
      A(4, ['Jy kry ’n boodskap van ’n "vriend" wat sê: "Stuur my jou wagwoord, my foon is stukkend." Wat is die beste reaksie?', 'You get a message from a "friend" saying: "Send me your password, my phone is broken." What is the best response?'], ['Nie stuur nie en hom op ’n ander manier kontak', 'Do not send it and contact him another way'], [['Dit stuur om te help', 'Send it to help'], ['Dit aan almal stuur', 'Send it to everyone'], ['Antwoord met ’n skakel', 'Reply with a link']], ['Die rekening kan gekaap wees.', 'The account may have been hacked.']),

      A(5, ['Wagwoord A is 8 letters (kleinletters) en wagwoord B is 4 ewekansige woorde. Hoekom is B meestal sterker?', 'Password A is 8 lowercase letters and password B is 4 random words. Why is B usually stronger?'], ['Dit is baie langer, so daar is baie meer kombinasies om te probeer', 'It is much longer, so there are far more combinations to try'], [['Woorde is moeiliker te tik', 'Words are harder to type'], ['A kan nie gebruik word nie', 'A cannot be used'], ['B het nooit foute nie', 'B never has mistakes']], ['Elke ekstra karakter vermenigvuldig die moontlikhede.', 'Each extra character multiplies the possibilities.']),
      A(5, ['Hoekom word die data van baie gebruikers in POPIA-beskerm?', 'Why is the data of many users protected by POPIA?'], ['Omdat inligting oor mense misbruik kan word en hulle die reg het om dit te beskerm', 'Because information about people can be misused and they have a right to protect it'], [['Omdat data nie werklik bestaan nie', 'Because data does not really exist'], ['Net omdat dit baie is', 'Just because there is a lot of it'], ['Dit beskerm net bedrywe', 'It only protects companies']], ['Dit is ’n reg op privaatheid.', 'It is a right to privacy.']),
      A(5, ['Waarom is "Ek het dit net vir die pret gedoen" nie ’n goeie verskoning vir ’n gemene plasing nie?', 'Why is "I only did it for fun" not a good excuse for a mean post?'], ['Dit kan die ander persoon baie seermaak en bly dikwels aanlyn', 'It can hurt the other person badly and often stays online'], [['Pret gee jou immuniteit', 'Fun gives you immunity'], ['Aanlyn woorde het geen effek nie', 'Online words have no effect'], ['Net onderwysers kan dit sien', 'Only teachers can see it']], ['Jy kan nie sien hoe die ander persoon voel nie, en jy kan dit nie maklik terugtrek nie.', 'You cannot see how the other person feels, and you cannot easily take it back.']),
    ],
  },
];

