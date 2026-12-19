// Deep course "science": units 1-7 (matter, particles, mixtures, solutions, acids and bases, changes, elements).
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
const ci = (x: number, y: number, r: number, f: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#333" stroke-width="2"/>`;
const part = (id: string, x: number, y: number, n: P, i: P) => ({ id, x, y, name: B(n[0], n[1]), info: B(i[0], i[1]) });

// ---------- Unit 1: matter and its states ----------
const statesSvg = (() => {
  const panel = (x: number) => `<rect x="${x}" y="90" width="110" height="160" rx="8" fill="#f5f7fa" stroke="#333" stroke-width="2"/>`;
  let s = panel(15) + panel(145) + panel(275);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) s += ci(33 + c * 24, 110 + r * 24, 11, '#f4a6a6');
  s += `<rect x="147" y="170" width="106" height="78" rx="6" fill="#d6ecfa"/>`;
  const liq: Array<[number, number]> = [[164, 232], [188, 233], [212, 231], [236, 232], [176, 209], [200, 211], [224, 208], [245, 204], [166, 187], [192, 186], [217, 187], [238, 182]];
  for (const [x, y] of liq) s += ci(x, y, 11, '#8ec5f0');
  const gas: Array<[number, number]> = [[300, 115], [350, 130], [320, 175], [355, 225], [295, 232], [335, 105]];
  for (const [x, y] of gas) s += ci(x, y, 11, '#cfe8b0');
  return s;
})();

const U1: Unit = {
  id: 'sci-matter',
  title: B('Materie en sy toestande', 'Matter and its states'),
  blurb: B('Hoekom kan jy water skink, maar nie ’n klip nie?', 'Why can you pour water but not a stone?'),
  pic: 'ice',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 2, subject: 'Natural Sciences and Technology', topic: 'Matter and Materials: Materials around us (solids, liquids, gases, change of state)' }, { grade: 6, term: 2, subject: 'Natural Sciences and Technology', topic: 'Matter and Materials: Solids, liquids and gases (particles)' }],
  pages: [
    pg(
      ['Alles is materie', 'Everything is matter'],
      [
        'Materie is enigiets wat massa het en spasie opneem. ’n Klip, ’n glas water en die lug in jou longe is almal materie. Lig en klank is nie materie nie.\n\nMateriaal kom in drie hooftoestande voor: vastestof, vloeistof en gas.',
        'Matter is anything that has mass and takes up space. A stone, a glass of water and the air in your lungs are all matter. Light and sound are not matter.\n\nMatter mostly comes in three states: solid, liquid and gas.',
      ],
      { pic: 'globe-showing-europe-africa', fun: ['Jy kan nie lug sien nie, maar dit het massa: ’n opgeblaasde bal weeg effens meer as ’n pap een.', 'You cannot see air, but it has mass: an inflated ball weighs slightly more than a flat one.'] },
    ),
    pg(
      ['Vastestof, vloeistof, gas', 'Solid, liquid, gas'],
      [
        'Alles is gemaak van piepklein deeltjies. In ’n vastestof sit die deeltjies styf teen mekaar op vaste plekke en bewe net. Daarom hou ’n vastestof sy vorm.\n\nIn ’n vloeistof raak die deeltjies nog aan mekaar, maar hulle gly verby mekaar. Daarom vloei water en neem dit die vorm van sy houer aan.\n\nIn ’n gas is die deeltjies ver uitmekaar en vlieg vinnig rond. ’n Gas vul die hele houer.',
        'Everything is made of tiny particles. In a solid the particles sit tightly together in fixed places and only vibrate. That is why a solid keeps its shape.\n\nIn a liquid the particles still touch, but they slide past one another. That is why water flows and takes the shape of its container.\n\nIn a gas the particles are far apart and zoom around. A gas fills the whole container.',
      ],
      {
        diagram: {
          svg: statesSvg,
          parts: [
            part('solid', 70, 170, ['Vastestof', 'Solid'], ['Deeltjies sit styf in ’n vaste patroon en bewe net. ’n Vastestof het ’n vaste vorm en volume.', 'Particles are packed in a fixed pattern and only vibrate. A solid has a fixed shape and volume.']),
            part('liquid', 200, 215, ['Vloeistof', 'Liquid'], ['Deeltjies raak aan mekaar maar gly verby. ’n Vloeistof het ’n vaste volume maar neem die vorm van die houer aan.', 'Particles touch but slide past each other. A liquid has a fixed volume but takes the shape of its container.']),
            part('gas', 320, 175, ['Gas', 'Gas'], ['Deeltjies is ver uitmekaar en beweeg vinnig. ’n Gas vul die houer en kan saamgepers word.', 'Particles are far apart and move fast. A gas fills its container and can be squashed.']),
          ],
        },
      },
    ),
    pg(
      ['Hitte laat deeltjies beweeg', 'Heat makes particles move'],
      [
        'Hoe warmer iets is, hoe vinniger beweeg sy deeltjies. Koue deeltjies beweeg stadig.\n\nDaarom versprei die reuk van ’n braai vinnig deur die tuin: die gasdeeltjies beweeg rond en meng met lug.\n\nVerhit jy ’n stof genoeg, kan die deeltjies so vinnig beweeg dat die stof van toestand verander.',
        'The warmer something is, the faster its particles move. Cold particles move slowly.\n\nThat is why the smell of a braai spreads quickly through the garden: the gas particles move about and mix with the air.\n\nHeat a substance enough and its particles may move so fast that the substance changes state.',
      ],
      { pic: 'thermometer' },
    ),
    pg(
      ['Smelt en vries', 'Melting and freezing'],
      [
        'Wanneer ’n vastestof verhit word, bewe die deeltjies al hoe harder tot hulle uit hul plekke breek. Die vastestof smelt en word ’n vloeistof. Ys smelt by 0 °C.\n\nWanneer ’n vloeistof afkoel, vertraag die deeltjies en sak hulle in vaste plekke vas. Dit is vries. Water vries ook by 0 °C.\n\nTydens smelt bly die temperatuur 0 °C tot al die ys weg is.',
        'When a solid is heated, its particles vibrate harder and harder until they break out of their places. The solid melts and becomes a liquid. Ice melts at 0 °C.\n\nWhen a liquid cools, its particles slow down and lock into fixed places. This is freezing. Water also freezes at 0 °C.\n\nWhile melting, the temperature stays at 0 °C until all the ice has gone.',
      ],
      { pic: 'snowflake', fun: ['Die massa verander nie wanneer ys smelt nie: dieselfde deeltjies is net anders gerangskik.', 'The mass does not change when ice melts: it is the same particles, just arranged differently.'] },
    ),
    pg(
      ['Verdamp en kondenseer', 'Evaporating and condensing'],
      [
        'Wanneer vloeistofdeeltjies genoeg energie kry, ontsnap hulle as gas. Dit is verdamping. Water kook by 100 °C, maar nat wasgoed droog ook by laer temperature omdat water stadig van die oppervlak af verdamp.\n\nAs gas afkoel, vertraag die deeltjies en klou weer aan mekaar: dit is kondensasie. Water op ’n koue venster is waterdamp uit die lug wat kondenseer het.',
        'When liquid particles gain enough energy they escape as a gas. This is evaporation. Water boils at 100 °C, but wet washing also dries at lower temperatures because water slowly evaporates from the surface.\n\nWhen a gas cools, its particles slow down and clump together again: this is condensation. Water on a cold window is water vapour from the air that has condensed.',
      ],
      { pic: 'cloud', fun: ['Op ’n warm Karoo-somerdag kan ’n vlak dam etlike millimeter water verloor. Boere hou daarom van diep damme met ’n klein oppervlak.', 'On a hot Karoo summer day a shallow dam can lose several millimetres of water. Farmers prefer deep dams with a small surface.'] },
    ),
  ],
  asks: [
    q(1, ['Watter drie toestande van materie het ons geleer?', 'Which three states of matter did we learn about?'], ['Vastestof, vloeistof en gas', 'Solid, liquid and gas'], [['Metaal, hout en plastiek', 'Metal, wood and plastic'], ['Vastestof, vloeistof en vlam', 'Solid, liquid and flame'], ['Warm, koud en louwarm', 'Hot, cold and lukewarm']], ['Materie kom as vastestof, vloeistof of gas voor.', 'Matter occurs as a solid, a liquid or a gas.']),
    q(1, ['Wat is materie?', 'What is matter?'], ['Enigiets wat massa het en spasie opneem', 'Anything that has mass and takes up space'], [['Net die dinge wat jy met jou oë kan sien', 'Only the things that you can see with your eyes'], ['Net vaste dinge wat jy kan optel en in jou hand hou', 'Only solid things that you can pick up and hold'], ['Net lewende dinge soos plante en diere', 'Only living things such as plants and animals']], ['Ook gasse soos lug is materie, al kan ons dit nie sien nie.', 'Gases such as air are matter too, even though we cannot see them.']),
    q(1, ['Watter toestand het deeltjies wat ver uitmekaar is en vinnig beweeg?', 'Which state has particles that are far apart and moving fast?'], ['Gas', 'Gas'], [['Vastestof', 'Solid'], ['Vloeistof', 'Liquid'], ['Ys', 'Ice']], ['In ’n gas is daar groot spasies tussen die deeltjies.', 'In a gas there are big spaces between the particles.']),
    q(1, ['Wat noem ons dit wanneer ’n vloeistof ’n vastestof word?', 'What do we call it when a liquid becomes a solid?'], ['Vries', 'Freezing'], [['Smelt', 'Melting'], ['Verdamp', 'Evaporating'], ['Kondenseer', 'Condensing']], ['Wanneer ’n vloeistof afkoel en vries, sak die deeltjies in vaste plekke vas.', 'When a liquid cools and freezes, its particles lock into fixed places.']),
    q(2, ['Hoe is die deeltjies in ’n vastestof gerangskik?', 'How are the particles in a solid arranged?'], ['Styf teen mekaar op vaste plekke, waar hulle net bewe', 'Tightly together in fixed places, where they only vibrate'], [['Ver uitmekaar, waar hulle vinnig rondvlieg', 'Far apart from each other, flying about quickly'], ['Naby mekaar maar vry om verby mekaar te gly', 'Close together but free to slide past each other'], ['In ’n enkele ry, een agter die ander, sonder om te beweeg', 'In a single line, one behind the other, without moving']], ['Die vaste patroon gee ’n vastestof sy eie vorm.', 'The fixed pattern gives a solid its own shape.']),
    q(2, ['Hoekom neem water die vorm van sy glas aan?', 'Why does water take the shape of its glass?'], ['Sy deeltjies kan verby mekaar gly', 'Its particles can slide past one another'], [['Sy deeltjies is vas op hul plekke in ’n patroon', 'Its particles are locked in fixed places in a pattern'], ['Water is ’n gas wat uitsprei om enige vorm te vul', 'Water is a gas that spreads out to fill any shape'], ['Sy deeltjies is ver uitmekaar en vlieg vry rond', 'Its particles are far apart and fly about freely']], ['Vloeistofdeeltjies gly en vul daarom die onderste deel van ’n houer.', 'Liquid particles slide, so they fill the bottom of a container.']),
    q(2, ['Wat noem ons dit wanneer ’n vloeistof ’n gas word?', 'What do we call it when a liquid becomes a gas?'], ['Verdamp', 'Evaporating'], [['Vries vas', 'Freezing solid'], ['Smelt weg', 'Melting down'], ['Kondenseer', 'Condensing']], ['Verdamping: deeltjies ontsnap uit die vloeistof as gas.', 'Evaporation: particles escape from the liquid as a gas.']),
    q(2, ['Wat gebeur met die deeltjies van ’n vastestof wanneer jy dit verhit?', 'What happens to the particles of a solid when you heat it?'], ['Hulle bewe vinniger', 'They vibrate faster'], [['Hulle swel op en word groter', 'They swell up and become bigger'], ['Hulle smelt weg en verdwyn', 'They melt away and disappear'], ['Hulle vertraag en hou op beweeg', 'They slow down and stop moving']], ['Hitte gee die deeltjies meer bewegingsenergie.', 'Heat gives the particles more movement energy.']),
    q(2, ['By watter temperatuur vries water?', 'At what temperature does water freeze?'], ['0 °C', '0 °C'], [['10 °C', '10 °C'], ['100 °C', '100 °C'], ['−10 °C', '−10 °C']], ['Water vries en ys smelt albei by 0 °C.', 'Water freezes and ice melts, both at 0 °C.']),
    q(2, ['Watter stof kan jy maklik in ’n kleiner spasie saampers?', 'Which can you squash easily into a smaller space?'], ['’n Gas', 'A gas'], [['’n Vastestof', 'A solid'], ['’n Vloeistof', 'A liquid'], ['Ys', 'Ice']], ['Gasdeeltjies het groot spasies tussen hulle wat kleiner kan word.', 'Gas particles have big spaces between them that can get smaller.']),
    q(3, ['Nat wasgoed droog aan die lyn. Watter verandering gebeur?', 'Wet washing dries on the line. Which change takes place?'], ['Verdamping', 'Evaporation'], [['Smelt weg', 'Melting down'], ['Kondensasie', 'Condensation'], ['Vries vas', 'Freezing solid']], ['Die water verdamp stadig en meng met die lug.', 'The water slowly evaporates and mixes with the air.']),
    q(3, ['Waterdruppels vorm aan die buitekant van ’n koue glas sap. Waar kom die water vandaan?', 'Water drops form on the outside of a cold glass of juice. Where does the water come from?'], ['Waterdamp in die lug wat kondenseer', 'Water vapour in the air that condenses'], [['Die sap lek deur die glas', 'The juice leaks through the glass'], ['Die glas maak water', 'The glass makes water'], ['Die sap verdamp en vries aan die glas', 'The juice evaporates and freezes onto the glass']], ['Die koue glas verkoel die lug daarteen, en waterdamp word vloeistof.', 'The cold glass cools the air next to it, and water vapour turns into a liquid.']),
    q(3, ['Hoekom kan jy ’n vloeistof giet, maar nie ’n vastestof nie?', 'Why can you pour a liquid but not a solid?'], ['Vloeistofdeeltjies kan verby mekaar gly, maar vastestofdeeltjies kan nie', 'Liquid particles can slide past each other, but solid particles cannot'], [['Vloeistofdeeltjies is baie ligter as vastestofdeeltjies, so hulle vloei', 'Liquid particles are much lighter than solid particles, so they flow'], ['Vastestowwe het geen deeltjies nie, so niks kan vloei nie', 'Solids have no particles, so there is nothing that could flow'], ['Vloeistofdeeltjies is ver uitmekaar, maar vastestofdeeltjies is styf gepak', 'Liquid particles are far apart, but solid particles are pressed close']], ['Die vaste patroon hou ’n vastestof se deeltjies in plek.', 'The fixed pattern holds a solid’s particles in place.']),
    q(3, ['Wat gebeur met die massa wanneer ’n ysblokkie smelt?', 'What happens to the mass when an ice cube melts?'], ['Dit bly dieselfde', 'It stays the same'], [['Dit word effens minder', 'It gets a little less'], ['Dit word meer', 'It gets more'], ['Dit word nul', 'It becomes zero']], ['Dieselfde deeltjies is net anders gerangskik.', 'It is the same particles, just arranged differently.']),
    q(3, ['Hoekom ruik jy ’n braai van ver af?', 'Why can you smell a braai from far away?'], ['Gasdeeltjies beweeg rond en versprei deur die lug', 'Gas particles move about and spread through the air'], [['Vastestofdeeltjies kruip stadig deur die grond na jou neus', 'Solid particles creep slowly through the ground to your nose'], ['Rook is swaarder as lug en sak na die grond', 'Smoke is heavier than air and sinks to the ground'], ['Gasse beweeg nooit nie; die reuk bly by die braai', 'Gases never move; the smell stays at the braai']], ['Gasdeeltjies beweeg vinnig en rand, en meng met die lug.', 'Gas particles move fast and randomly, and mix with the air.']),
    q(3, ['Stoom van ’n ketel tref ’n koue venster en word water. Watter verandering is dit?', 'Steam from a kettle hits a cold window and turns to water. Which change is this?'], ['Kondensasie', 'Condensation'], [['Verdamp weg', 'Evaporating'], ['Smelt weg', 'Melting down'], ['Vries vas', 'Freezing solid']], ['Gas wat afkoel, word ’n vloeistof: kondensasie.', 'A gas that cools becomes a liquid: condensation.']),
    q(4, ['Twee gelyke plasse: een op ’n warm Karoopad teen middag, een in die skadu op ’n koel oggend. Watter verdamp vinniger, en hoekom?', 'Two identical puddles: one on a hot Karoo road at midday, one in the shade on a cool morning. Which evaporates faster, and why?'], ['Die warm een, want sy deeltjies het meer energie om te ontsnap', 'The hot one, because its particles have more energy to escape'], [['Die koel een, want koue deeltjies beweeg vinniger en verlaat die poel', 'The cool one, because cold particles move faster and leave the puddle'], ['Albei ewe vinnig, want temperatuur verander nie hoe deeltjies beweeg nie', 'Both equally fast, because temperature does not change how particles move'], ['Die koel een, want skadu trek die water uit die poel op', 'The cool one, because shade pulls the water upwards out of the puddle']], ['Warmer vloeistofdeeltjies beweeg vinniger en ontsnap makliker.', 'Warmer liquid particles move faster and escape more easily.']),
    q(4, ['’n Toe bottel met ’n ysblokkie weeg 300 g. Die ys smelt heeltemal. Hoeveel weeg die bottel nou?', 'A closed bottle with an ice cube weighs 300 g. The ice melts completely. How much does the bottle weigh now?'], ['300 g', '300 g'], [['Minder as 300 g', 'Less than 300 g'], ['Meer as 300 g', 'More than 300 g'], ['Dit hang af van hoe warm die vertrek is', 'It depends on how warm the room is']], ['Niks het die bottel verlaat nie; massa bly behoue.', 'Nothing left the bottle; mass is conserved.']),
    q(4, ['Stof X smelt by 30 °C en kook by 200 °C. In watter toestand is dit by 100 °C?', 'Substance X melts at 30 °C and boils at 200 °C. In what state is it at 100 °C?'], ['Vloeistof', 'Liquid'], [['Vastestof', 'Solid'], ['Gas', 'Gas'], ['Dit is deels vastestof en deels gas', 'Part solid and part gas']], ['Tussen smeltpunt en kookpunt is ’n stof ’n vloeistof.', 'Between its melting point and boiling point a substance is a liquid.']),
    q(4, ['Watter beskrywing pas by ’n vloeistof?', 'Which description matches a liquid?'], ['Deeltjies wat raak, sonder vaste patroon, onder in die houer', 'Particles touching, with no fixed pattern, at the bottom of the container'], [['Deeltjies in netjiese rye op vaste plekke, onder in die houer gepak', 'Particles in neat rows in fixed places, packed at the bottom of the container'], ['Deeltjies ver uitmekaar wat vinnig rondvlieg en die hele houer vul', 'Particles far apart, flying about and filling the whole container'], ['Deeltjies in ’n enkele ry langs die bodem, sonder om te raak', 'Particles in a single line along the bottom, not touching']], ['Vloeistofdeeltjies is naby mekaar maar gly verby mekaar.', 'Liquid particles are close but slide past each other.']),
    q(4, ['Hoekom swel ’n bal wat in ’n warm kar gelos is?', 'Why does a ball left in a hot car swell?'], ['Die lugdeeltjies beweeg vinniger en stamp harder teen die wande', 'The air particles move faster and push harder on the walls'], [['Die lugdeeltjies word groter en druk teen die wande', 'The air particles become bigger and press on the walls'], ['Nuwe lug groei stadig in die bal totdat dit vol is', 'New air slowly grows inside the ball until it is full'], ['Die lugdeeltjies hou op beweeg en pak teen die wande op in ’n hoop', 'The air particles stop moving and pile up against the walls in a heap']], ['Vinniger deeltjies stamp harder en stoot die wand uit.', 'Faster particles hit harder and push the wall outwards.']),
    q(5, ['Ys by −10 °C word gelykmatig verhit tot dit stoom is. In watter volgorde gebeur die veranderinge?', 'Ice at −10 °C is heated steadily until it is steam. In what order do the changes happen?'], ['Smelt, dan kook (verdamp)', 'Melting, then boiling (evaporating)'], [['Verdamp, dan smelt by ’n hoër temperatuur', 'Evaporating, then melting at a higher temperature'], ['Kondenseer eers, dan smelt dit tot vloeistof', 'Condensing first, then melting into a liquid'], ['Vries weer, dan verdamp as stoom', 'Freezing again, then evaporating as steam']], ['Eers smelt die ys by 0 °C, dan kook die water by 100 °C.', 'First the ice melts at 0 °C, then the water boils at 100 °C.']),
    q(5, ['Ys smelt in ’n warm vertrek. Die termometer bly 0 °C al word hitte opgeneem. Hoekom?', 'Ice melts in a warm room. The thermometer stays at 0 °C even though heat is taken in. Why?'], ['Die hitte maak deeltjies uit hul plekke los, nie vinniger nie', 'The heat frees particles from their places, not speeds them up'], [['Die termometer is stukkend en wys nie die ware temperatuur nie', 'The thermometer is broken, so it cannot show the real temperature'], ['Ys neem nie hitte op nie; net vloeistowwe neem hitte uit ’n warm kamer op', 'Ice does not take in heat; only liquids absorb heat from a warm room'], ['Die hitte verdwyn in die lug voordat die ys dit kan opneem', 'The heat disappears into the air before the ice can take it in']], ['Smelt gebruik die hitte op; eers daarna styg die temperatuur.', 'Melting uses up the heat; only afterwards does the temperature rise.']),
    q(5, ['Hoekom “sweet” ’n glas koue water uit die yskas, maar nie ’n glas by kamertemperatuur nie?', 'Why does a glass of cold water from the fridge “sweat”, but a glass at room temperature does not?'], ['Net die koue glas koel die lug genoeg af dat waterdamp kondenseer', 'Only the cold glass cools the air enough for vapour to condense'], [['Koue water sypel deur die glas en versamel aan die buitekant', 'Cold water seeps through the glass and collects on the outside'], ['Warm water trek geen waterdamp uit die lug rondom die glas aan nie', 'Warm water attracts no water vapour from the air around the glass'], ['Net koue water het deeltjies wat deur die glas kan lek', 'Only cold water has particles that can leak out through the glass']], ['Kondensasie gebeur wanneer gas genoeg afkoel.', 'Condensation happens when a gas cools enough.']),
  ],
};

// ---------- Unit 2: particles and atoms ----------
const atomSvg =
  `<circle cx="200" cy="150" r="85" fill="#f3f8ff" stroke="#333" stroke-width="2" stroke-dasharray="6 5"/>` +
  ci(188, 138, 13, '#f08a8a') + ci(212, 138, 13, '#c9c9c9') + ci(188, 162, 13, '#c9c9c9') + ci(212, 162, 13, '#f08a8a') +
  ci(285, 150, 9, '#7fb2f0') + ci(115, 150, 9, '#7fb2f0');
const moleculeSvg =
  `<rect x="20" y="60" width="110" height="180" rx="10" fill="#f5f7fa" stroke="#333" stroke-width="2"/>` +
  `<rect x="145" y="60" width="110" height="180" rx="10" fill="#f5f7fa" stroke="#333" stroke-width="2"/>` +
  `<rect x="270" y="60" width="110" height="180" rx="10" fill="#f5f7fa" stroke="#333" stroke-width="2"/>` +
  ci(52, 150, 22, '#f08a8a') + ci(98, 150, 22, '#f08a8a') +
  ci(177, 163, 13, '#ffffff') + ci(223, 163, 13, '#ffffff') + ci(200, 135, 24, '#f08a8a') +
  ci(295, 150, 20, '#f08a8a') + ci(325, 150, 17, '#aab3bd') + ci(355, 150, 20, '#f08a8a');

const U2: Unit = {
  id: 'sci-atoms',
  title: B('Deeltjies en atome', 'Particles and atoms'),
  blurb: B('Wat sit binne-in alles?', 'What is inside everything?'),
  pic: 'atom-symbol',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 2, subject: 'Natural Sciences and Technology', topic: 'Matter and Materials: Solids, liquids and gases (particles)' }],
  pages: [
    pg(
      ['Atome: die boustene', 'Atoms: the building blocks'],
      [
        'Alles om jou is uit atome gebou: jou potlood, die lug, ’n Karoo-klip en jy self. ’n Atoom is so klein dat jy miljoene in die punt van ’n potlood kan pak. Ons sien atome net met baie kragtige instrumente.\n\nDaar is net omtrent 100 verskillende soorte atome, maar hulle kan op ontelbaar baie maniere saamgevoeg word, soos ’n paar letters wat ontelbare woorde vorm.',
        'Everything around you is built from atoms: your pencil, the air, a Karoo stone and you yourself. An atom is so small that millions fit on the tip of a pencil. We can only see atoms with very powerful instruments.\n\nThere are only about 100 different kinds of atom, but they can be joined in countless ways, like a few letters making countless words.',
      ],
      { pic: 'magnifying-glass-tilted-left' },
    ),
    pg(
      ['Binne-in ’n atoom', 'Inside an atom'],
      [
        'In die middel van ’n atoom is die kern. Dit bestaan uit protone (positief gelaai) en neutrone (geen lading). Om die kern beweeg elektrone (negatief gelaai).\n\n’n Atoom het gewoonlik ewe veel protone en elektrone, so die ladings kanselleer en die atoom is neutraal. Byna al die massa is in die kern, maar die atoom is meestal leë ruimte: as die atoom so groot soos ’n stadion was, sou die kern ’n ertjie wees.',
        'In the middle of an atom is the nucleus. It is made of protons (positively charged) and neutrons (no charge). Around the nucleus move electrons (negatively charged).\n\nAn atom usually has equal numbers of protons and electrons, so the charges cancel and the atom is neutral. Almost all the mass is in the nucleus, but an atom is mostly empty space: if the atom were as big as a stadium, the nucleus would be a pea.',
      ],
      {
        diagram: {
          svg: atomSvg,
          parts: [
            part('proton', 212, 162, ['Proton', 'Proton'], ['Positief gelaai deeltjie in die kern. Die getal protone bepaal watter element dit is.', 'A positively charged particle in the nucleus. The number of protons decides which element it is.']),
            part('neutron', 188, 162, ['Neutron', 'Neutron'], ['Deeltjie sonder lading in die kern. Dit het byna dieselfde massa as ’n proton.', 'A particle with no charge in the nucleus. It has almost the same mass as a proton.']),
            part('electron', 285, 150, ['Elektron', 'Electron'], ['Baie ligte, negatief gelaaide deeltjie wat om die kern beweeg.', 'A very light, negatively charged particle that moves around the nucleus.']),
            part('space', 150, 100, ['Leë ruimte', 'Empty space'], ['Tussen die kern en die elektrone is net leë ruimte, so atome is meestal niks.', 'Between the nucleus and the electrons there is only empty space, so atoms are mostly nothing.']),
          ],
        },
      },
    ),
    pg(
      ['Elemente', 'Elements'],
      [
        '’n Element is ’n stof wat net uit een soort atoom gemaak is. Goud is net goudatome, suurstof net suurstofatome en koolstof net koolstofatome.\n\nElke element het sy eie getal protone: waterstof het 1, koolstof 6, suurstof 8. As die getal protone verander, is dit ’n ander element.\n\nElke element het ’n simbool, soos H vir waterstof en O vir suurstof.',
        'An element is a substance made of only one kind of atom. Gold is only gold atoms, oxygen only oxygen atoms and carbon only carbon atoms.\n\nEach element has its own number of protons: hydrogen has 1, carbon 6, oxygen 8. If the number of protons changes, it is a different element.\n\nEach element has a symbol, such as H for hydrogen and O for oxygen.',
      ],
      { pic: 'coin', fun: ['Goud roes nie, daarom blink goud uit die Witwatersrand-myne nog na baie jare.', 'Gold does not rust, which is why gold from the Witwatersrand mines still shines after many years.'] },
    ),
    pg(
      ['Molekule', 'Molecules'],
      [
        'Wanneer twee of meer atome aanmekaar vasgemaak is, noem ons dit ’n molekule. Die lug wat jy inasem, bevat suurstofmolekule (O₂): twee suurstofatome saam.\n\nDie syfer onder ’n simbool sê hoeveel atome daar is. In H₂O is daar twee waterstofatome en een suurstofatoom. In CO₂ is daar een koolstofatoom en twee suurstofatome.',
        'When two or more atoms are joined together, we call it a molecule. The air you breathe contains oxygen molecules (O₂): two oxygen atoms together.\n\nThe small number after a symbol says how many atoms there are. In H₂O there are two hydrogen atoms and one oxygen atom. In CO₂ there is one carbon atom and two oxygen atoms.',
      ],
      {
        diagram: {
          svg: moleculeSvg,
          parts: [
            part('o2', 75, 150, ['Suurstofmolekuul (O₂)', 'Oxygen molecule (O₂)'], ['Twee suurstofatome saam. Dit is steeds ’n element, want al die atome is dieselfde.', 'Two oxygen atoms together. It is still an element, because all the atoms are the same.']),
            part('h2o', 200, 135, ['Watermolekuul (H₂O)', 'Water molecule (H₂O)'], ['Een suurstofatoom met twee waterstofatome.', 'One oxygen atom with two hydrogen atoms.']),
            part('h', 177, 163, ['Waterstofatoom', 'Hydrogen atom'], ['Die kleinste atoom: een proton en een elektron.', 'The smallest atom: one proton and one electron.']),
            part('co2', 325, 150, ['Koolstofdioksied (CO₂)', 'Carbon dioxide (CO₂)'], ['Een koolstofatoom met ’n suurstofatoom aan elke kant.', 'One carbon atom with an oxygen atom on each side.']),
          ],
        },
      },
    ),
    pg(
      ['Verbindings', 'Compounds'],
      [
        '’n Verbinding bestaan uit twee of meer verskillende elemente wat chemies saamgevoeg is. Water (H₂O) en koolstofdioksied (CO₂) is verbindings.\n\n’n Verbinding is heeltemal anders as die elemente waaruit dit gemaak is. Natrium is ’n sagte metaal wat hewig reageer en chloor is ’n giftige gas, maar saam vorm hulle tafelsout, wat ons veilig eet.\n\nOm ’n verbinding te skei, het jy ’n chemiese reaksie nodig, nie net ’n sif of filter nie.',
        'A compound is made of two or more different elements chemically joined together. Water (H₂O) and carbon dioxide (CO₂) are compounds.\n\nA compound is completely different from the elements it is made of. Sodium is a soft metal that reacts violently and chlorine is a poisonous gas, but together they form table salt, which we eat safely.\n\nTo split a compound you need a chemical reaction, not just a sieve or a filter.',
      ],
      { pic: 'salt' },
    ),
  ],
  asks: [
    q(1, ['Waaruit is alles gemaak?', 'What is everything made of?'], ['Atome', 'Atoms'], [['Net vastestowwe', 'Only solids'], ['Net lug', 'Only air'], ['Net water', 'Only water']], ['Alle materie bestaan uit atome.', 'All matter is made of atoms.']),
    q(1, ['Watter deeltjie het ’n negatiewe lading?', 'Which particle has a negative charge?'], ['’n Elektron', 'An electron'], [['’n Proton', 'A proton'], ['’n Neutron', 'A neutron'], ['Die atoomkern', 'The atomic nucleus']], ['Elektrone is negatief, protone positief.', 'Electrons are negative, protons positive.']),
    q(1, ['’n Stof wat net uit een soort atoom bestaan, is ’n …', 'A substance made of only one kind of atom is a …'], ['element', 'element'], [['verbinding', 'compound'], ['mengsel', 'mixture'], ['oplossing', 'solution']], ['Dit is die definisie van ’n element.', 'That is the definition of an element.']),
    q(1, ['Wat is die formule van water?', 'What is the formula of water?'], ['H₂O', 'H₂O'], [['CO₂', 'CO₂'], ['O₂', 'O₂'], ['H₂', 'H₂']], ['Water het twee waterstof- en een suurstofatoom.', 'Water has two hydrogen atoms and one oxygen atom.']),
    q(2, ['Waar is byna al die massa van ’n atoom?', 'Where is almost all the mass of an atom?'], ['In die kern', 'In the nucleus'], [['In die elektrone', 'In the electrons'], ['In die leë ruimte', 'In the empty space'], ['Gelykop versprei', 'Spread out evenly']], ['Protone en neutrone is veel swaarder as elektrone.', 'Protons and neutrons are much heavier than electrons.']),
    q(2, ['Wat is ’n molekuul?', 'What is a molecule?'], ['Twee of meer atome wat saamgevoeg is', 'Two or more atoms joined together'], [['Net een enkele atoom wat alleen rondsweef', 'Just one single atom floating on its own'], ['’n Klein deeltjie wat in die kern gevind word', 'A tiny particle found inside the nucleus'], ['’n Mengsel van verskillende stowwe', 'A mixture of different substances']], ['Molekule word deur atome gevorm wat aanmekaar vasklou.', 'Molecules form when atoms stick together.']),
    q(2, ['Watter een is ’n verbinding?', 'Which one is a compound?'], ['Koolstofdioksied', 'Carbon dioxide'], [['Suurstofgas, O₂', 'Oxygen gas, O₂'], ['Goud, ’n blink metaal', 'Gold, a shiny metal'], ['Yster, ’n harde metaal', 'Iron, a hard metal']], ['Koolstofdioksied bevat twee verskillende elemente.', 'Carbon dioxide contains two different elements.']),
    q(2, ['Watter deeltjie in die kern het geen lading nie?', 'Which particle in the nucleus has no charge?'], ['Neutron', 'Neutron'], [['Proton', 'Proton'], ['Elektron', 'Electron'], ['Atoom', 'Atom']], ['Neutrone is neutraal.', 'Neutrons are neutral.']),
    q(2, ['Waarmee is die meeste van ’n atoom se volume gevul?', 'What fills most of an atom’s volume?'], ['Leë ruimte', 'Empty space'], [['Protone', 'Protons'], ['Neutrone', 'Neutrons'], ['Soliede materie', 'Solid matter']], ['Die kern is soos ’n ertjie in ’n stadion.', 'The nucleus is like a pea in a stadium.']),
    q(2, ['Wat sê die klein 2 in H₂O?', 'What does the small 2 in H₂O tell us?'], ['Daar is twee waterstofatome in elke molekuul', 'There are two hydrogen atoms in each molecule'], [['Daar is twee suurstofatome in elke molekuul', 'There are two oxygen atoms in each molecule'], ['Water kan gelyktydig in twee toestande wees', 'Water can exist in two different states at once'], ['Daar is twee watermolekule wat aan mekaar vas is', 'There are two separate water molecules joined together']], ['Die syfer staan by die atoom wat daarvoor staan: H.', 'The number belongs to the atom before it: H.']),
    q(3, ['Suurstofgas bestaan uit O₂-molekule. Is dit ’n element of ’n verbinding?', 'Oxygen gas is made of O₂ molecules. Is it an element or a compound?'], ['’n Element, want al die atome is dieselfde soort', 'An element, because all the atoms are the same kind'], [['’n Verbinding, want dit is ’n molekuul en nie ’n enkele atoom nie', 'A compound, because it is a molecule and not a single atom'], ['’n Verbinding, want dit het twee atome wat saamgevoeg is', 'A compound, because it has two atoms joined together'], ['’n Mengsel van twee verskillende gasse wat naby mekaar is', 'A mixture of two different gases that are close together']], ['Wat saakmaak, is of die atome dieselfde soort is.', 'What matters is whether the atoms are the same kind.']),
    q(3, ['Atoom A het 6 protone en atoom B het 7 protone. Is hulle dieselfde element?', 'Atom A has 6 protons and atom B has 7 protons. Are they the same element?'], ['Nee, die getal protone bepaal watter element dit is', 'No, the number of protons decides which element it is'], [['Ja, albei is atome en alle atome is dieselfde', 'Yes, both are atoms, and all atoms are the same'], ['Ja, hulle verskil net met een proton, wat te klein is om saak te maak', 'Yes, they differ by only one proton, which is too small to matter'], ['Dit hang af van die kleur van die elektrone rondom elke atoom', 'It depends on the colour of the electrons around each atom']], ['Koolstof het 6 protone en stikstof 7.', 'Carbon has 6 protons and nitrogen has 7.']),
    q(3, ['Watter twee deeltjies is in die kern van ’n atoom?', 'Which two particles are in the nucleus of an atom?'], ['Protone en neutrone', 'Protons and neutrons'], [['Elektrone en protone', 'Electrons and protons'], ['Elektrone en neutrone', 'Electrons and neutrons'], ['Molekule en atome', 'Molecules and atoms']], ['Elektrone beweeg buite die kern.', 'Electrons move outside the nucleus.']),
    q(3, ['’n Neutrale atoom het 6 protone. Hoeveel elektrone het dit?', 'A neutral atom has 6 protons. How many electrons does it have?'], ['6', '6'], [['0', '0'], ['3', '3'], ['12', '12']], ['Gelyk veel positief en negatief maak die atoom neutraal.', 'Equal positive and negative makes the atom neutral.']),
    q(3, ['Watter een is ’n suiwer element?', 'Which one is a pure element?'], ['Suiwer goud', 'Pure gold'], [['Tafelsout', 'Table salt'], ['Suiwer water', 'Pure water'], ['Wit suiker', 'White sugar']], ['Goud bestaan net uit goudatome; die ander is verbindings.', 'Gold consists only of gold atoms; the others are compounds.']),
    q(3, ['Hoeveel atome is daar in een molekuul CO₂?', 'How many atoms are there in one molecule of CO₂?'], ['3', '3'], [['1', '1'], ['2', '2'], ['4', '4']], ['Een C en twee O: 1 + 2 = 3.', 'One C and two O: 1 + 2 = 3.']),
    q(4, ['Natrium is ’n gevaarlike metaal en chloor ’n giftige gas, maar saam vorm hulle tafelsout. Wat wys dit?', 'Sodium is a dangerous metal and chlorine a poisonous gas, but together they form table salt. What does this show?'], ['’n Verbinding kan baie anders wees as die elemente waaruit dit bestaan', 'A compound can be very different from the elements it is made of'], [['Sout is net ’n mengsel van natrium en chloor wat naas mekaar lê', 'Salt is only a mixture of sodium and chlorine side by side'], ['Atome verdwyn en gaan verlore wanneer hulle saamgevoeg word', 'Atoms disappear and are lost when they join together'], ['Chloorgas verander in natrium wanneer hulle ontmoet', 'Chlorine gas changes into sodium when they meet']], ['Chemiese binding gee ’n nuwe stof met nuwe eienskappe.', 'Chemical bonding gives a new substance with new properties.']),
    q(4, ['’n Wetenskaplike breek ’n stof met elektrisiteit in waterstof en suurstof op. Wat was die stof?', 'A scientist breaks a substance into hydrogen and oxygen using electricity. What was the substance?'], ['’n Verbinding, want dit het verskillende atome bevat wat chemies verbind was', 'A compound, because it held different atoms chemically joined'], [['’n Element, want dit het ’n gas gelewer toe die elektrisiteit deurgegaan het', 'An element, because it produced a gas when the electricity went through'], ['’n Element, want elektrisiteit kan elemente in kleiner soorte atome skei', 'An element, because electricity can split elements into smaller kinds of atoms'], ['’n Atoom, want elektrisiteit het dit in kleiner dele gebreek', 'An atom, because it was split into smaller parts by electricity']], ['Net verbindings kan in ander stowwe opgebreek word.', 'Only compounds can be broken down into other substances.']),
    q(4, ['Suiker is C₁₂H₂₂O₁₁. Uit hoeveel verskillende elemente bestaan dit?', 'Sugar is C₁₂H₂₂O₁₁. How many different elements does it contain?'], ['3', '3'], [['2', '2'], ['12', '12'], ['45', '45']], ['Koolstof, waterstof en suurstof; die totaal atome is 45.', 'Carbon, hydrogen and oxygen; the total number of atoms is 45.']),
    q(4, ['Watter stelling is waar?', 'Which statement is true?'], ['’n Molekuul kan uit net een soort atoom bestaan', 'A molecule can be made of only one kind of atom'], [['Elke molekuul is ’n verbinding, omdat dit uit etlike atome bestaan', 'Every molecule is a compound, because it has several atoms'], ['’n Verbinding het net een soort atoom wat saamgevoeg is', 'A compound has only one kind of atom joined together'], ['’n Element het nooit molekule nie, net aparte enkele atome', 'An element never has molecules, only separate single atoms']], ['O₂ is ’n molekuul én ’n element.', 'O₂ is both a molecule and an element.']),
    q(4, ['’n Atoom het 11 protone, 12 neutrone en 11 elektrone. Hoeveel deeltjies is in sy kern?', 'An atom has 11 protons, 12 neutrons and 11 electrons. How many particles are in its nucleus?'], ['23', '23'], [['11', '11'], ['12', '12'], ['34', '34']], ['Kern = protone + neutrone = 11 + 12.', 'Nucleus = protons + neutrons = 11 + 12.']),
    q(5, ['Koolstof (C) brand in suurstof (O₂) en vorm CO₂. Wat is waar van die atome?', 'Carbon (C) burns in oxygen (O₂) to form CO₂. What is true about the atoms?'], ['Hulle is net anders gerangskik; geen atome word vernietig nie', 'They are just rearranged; no atoms are destroyed'], [['Die koolstofatome verdwyn in die lug soos die koolstof brand', 'The carbon atoms disappear into the air as the carbon burns'], ['Die suurstofatome verander in koolstofatome wanneer hulle saamgevoeg word', 'The oxygen atoms turn into carbon atoms when they join'], ['Nuwe atome word gemaak om die koolstofdioksiedmolekule te bou', 'New atoms are made to build the carbon dioxide molecules']], ['In chemiese reaksies skuif atome net om.', 'In chemical reactions atoms just move around.']),
    q(5, ['’n Gas het molekule met elk een koolstof- en een suurstofatoom. Wat is waar?', 'A gas has molecules each made of one carbon atom and one oxygen atom. What is true?'], ['Dit is ’n verbinding wat anders as koolstofdioksied is', 'It is a compound that is different from carbon dioxide'], [['Dit is ’n element, omdat dit ’n gas en nie ’n vloeistof of vastestof is nie', 'It is an element, because it is a gas and not a liquid or solid'], ['Dit is koolstofdioksied, omdat dit koolstof en suurstof bevat', 'It is carbon dioxide, because it contains carbon and oxygen'], ['Dit is ’n mengsel van koolstof- en suurstofatome wat los rondsweef', 'It is a mixture of carbon and oxygen atoms floating loose']], ['CO het net een O; CO₂ het twee.', 'CO has one O; CO₂ has two.']),
    q(5, ['Hoekom is dit verkeerd om te sê water is “waterstof en suurstof gemeng”?', 'Why is it wrong to say water is “hydrogen and oxygen mixed together”?'], ['Die atome is chemies verbind, so water verskil van die gasse waaruit dit gemaak is', 'The atoms are chemically joined, so water differs from the gases it is made of'], [['Water bevat geen waterstof nie, omdat dit net uit suurstof gemaak is', 'Water contains no hydrogen, because it is made only of oxygen'], ['Water het net suurstof, want die waterstof brand weg wanneer hulle ontmoet', 'Water has only oxygen, because the hydrogen burns away when they meet'], ['Gasse kan nooit in ’n vloeistof wees nie, so niks kan in water wees nie', 'Gases can never be found in a liquid, so none can be inside water']], ['In ’n mengsel behou stowwe hul eie eienskappe, in ’n verbinding nie.', 'In a mixture substances keep their own properties; in a compound they do not.']),
  ],
};

// ---------- Unit 3: mixtures and separating them ----------
const filterSvg =
  `<polygon points="110,45 290,45 215,165 185,165" fill="#e9eef3" stroke="#333" stroke-width="2"/>` +
  `<polygon points="130,60 270,60 211,150 189,150" fill="#fff8e1" stroke="#333" stroke-width="2"/>` +
  `<polygon points="158,100 242,100 211,150 189,150" fill="#c8a063" stroke="#333" stroke-width="2"/>` +
  `<rect x="190" y="165" width="20" height="35" fill="#e9eef3" stroke="#333" stroke-width="2"/>` +
  `<path d="M150 200 L150 270 Q150 280 160 280 L240 280 Q250 280 250 270 L250 200" fill="#f5f7fa" stroke="#333" stroke-width="2"/>` +
  `<path d="M152 235 L152 270 Q152 278 160 278 L240 278 Q248 278 248 270 L248 235 Z" fill="#a9d6f5"/>` +
  `<circle cx="200" cy="212" r="4" fill="#a9d6f5" stroke="#333" stroke-width="1.5"/>`;
const distilSvg =
  `<path d="M78 75 L78 131.3 A55 55 0 1 0 102 131.3 L102 75 Z" fill="#f5f7fa"/>` +
  `<path d="M35.9 175 A55 55 0 1 0 144.1 175 Z" fill="#a9d6f5"/>` +
  `<path d="M78 75 L78 131.3 A55 55 0 1 0 102 131.3 L102 75 Z" fill="none" stroke="#333" stroke-width="2"/>` +
  `<rect x="74" y="68" width="32" height="14" rx="3" fill="#c8a063" stroke="#333" stroke-width="2"/>` +
  `<polygon points="138.7,46.6 308.7,156.6 291.3,183.4 121.3,73.4" fill="#cde8fa" stroke="#333" stroke-width="2"/>` +
  `<polyline points="90,78 90,58 130,58 310,172 318,215" fill="none" stroke="#333" stroke-width="10" stroke-linejoin="round"/>` +
  `<polyline points="90,78 90,58 130,58 310,172 318,215" fill="none" stroke="#f5f7fa" stroke-width="6" stroke-linejoin="round"/>` +
  `<path d="M90 243 Q74 262 90 276 Q106 262 90 243 Z" fill="#ffb74d" stroke="#333" stroke-width="2"/>` +
  `<rect x="66" y="276" width="48" height="12" rx="3" fill="#b0bec5" stroke="#333" stroke-width="2"/>` +
  `<path d="M275 215 L275 275 Q275 285 285 285 L355 285 Q365 285 365 275 L365 215" fill="#f5f7fa" stroke="#333" stroke-width="2"/>` +
  `<path d="M277 255 L277 275 Q277 283 285 283 L355 283 Q363 283 363 275 L363 255 Z" fill="#a9d6f5"/>` +
  `<circle cx="318" cy="228" r="4" fill="#a9d6f5" stroke="#333" stroke-width="1.5"/>`;

const U3: Unit = {
  id: 'sci-mixtures',
  title: B('Mengsels en hoe om hulle te skei', 'Mixtures and how to separate them'),
  blurb: B('Hoe kry jy sout uit seewater?', 'How do you get salt out of seawater?'),
  pic: 'test-tube',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 2, subject: 'Natural Sciences and Technology', topic: 'Matter and Materials: Mixtures' }],
  pages: [
    pg(
      ['Wat is ’n mengsel?', 'What is a mixture?'],
      [
        '’n Mengsel is twee of meer stowwe wat saam is, maar nie chemies verbind is nie. Elke stof behou sy eie eienskappe. Vrugteslaai, seewater en lug is mengsels.\n\nOmdat die stowwe nie verbind is nie, kan jy hulle weer skei. Hoe jy dit doen, hang af van hoe die stowwe verskil: in grootte, magnetisme, oplosbaarheid of kookpunt.',
        'A mixture is two or more substances that are together but not chemically joined. Each substance keeps its own properties. Fruit salad, seawater and air are mixtures.\n\nBecause the substances are not joined, you can separate them again. How you do it depends on how the substances differ: in size, magnetism, solubility or boiling point.',
      ],
      { pic: 'green-salad' },
    ),
    pg(
      ['Sif, filtreer en magneet', 'Sieving, filtering and magnets'],
      [
        '’n Sif laat klein stukkies deur en hou groot stukkies terug. Gruis en sand kan so geskei word.\n\nFiltreer werk soos ’n baie fyn sif: die vloeistof (filtraat) gaan deur die filtreerpapier, en die vaste stof (residu) bly agter. Modderwater kan so skoon word.\n\n’n Magneet trek yster uit ’n mengsel, want yster is magneties en sand nie.\n\nJy kan ook sand laat sak en die water giet: dit heet dekanteer.',
        'A sieve lets small pieces through and holds big pieces back. Gravel and sand can be separated this way.\n\nFiltering works like a very fine sieve: the liquid (filtrate) passes through the filter paper and the solid (residue) stays behind. Muddy water can be cleaned like this.\n\nA magnet pulls iron out of a mixture, because iron is magnetic and sand is not.\n\nYou can also let sand settle and pour off the water: this is called decanting.',
      ],
      {
        diagram: {
          svg: filterSvg,
          parts: [
            part('funnel', 130, 62, ['Tregter', 'Funnel'], ['Dra die filtreerpapier en lei die vloeistof na die houer onder.', 'Holds the filter paper and guides the liquid to the container below.']),
            part('paper', 235, 80, ['Filtreerpapier', 'Filter paper'], ['Het baie klein gaatjies: water gaan deur, maar vaste deeltjies nie.', 'Has many tiny holes: water passes through, but solid particles do not.']),
            part('residue', 200, 125, ['Residu', 'Residue'], ['Die vaste stof (soos modder) wat op die papier agterbly.', 'The solid (such as mud) that stays behind on the paper.']),
            part('filtrate', 200, 258, ['Filtraat', 'Filtrate'], ['Die skoon vloeistof wat deur die papier gedrup het.', 'The clear liquid that has dripped through the paper.']),
          ],
        },
      },
    ),
    pg(
      ['Verdamp om sout te kry', 'Evaporating to get salt'],
      [
        'Sout wat in water opgelos is, gaan deur ’n filter. Om dit terug te kry, verdamp jy die water. Die water word gas en vlieg weg; die sout bly agter as kristalle.\n\nSoutboere aan die Weskus, by Velddrif, laat seewater in vlak panne loop. Die son en wind verdamp die water, en die sout bly agter.',
        'Salt that is dissolved in water goes straight through a filter. To get it back, you evaporate the water. The water turns into a gas and escapes; the salt stays behind as crystals.\n\nSalt farmers on the West Coast, at Velddrif, let seawater run into shallow pans. The sun and wind evaporate the water and the salt is left behind.',
      ],
      { pic: 'salt', fun: ['Vlak panne het ’n groot oppervlak, en daarom verdamp die water vinniger.', 'Shallow pans have a large surface, so the water evaporates faster.'] },
    ),
    pg(
      ['Distillasie', 'Distillation'],
      [
        'Wil jy die water self hê? Gebruik distillasie. Jy verhit die mengsel tot die vloeistof met die laagste kookpunt kook. Dit word gas en gaan na die kondensor, ’n koue buis, waar dit weer kondenseer en in ’n beker drup.\n\nSo kry jy suiwer water uit seewater: die sout bly in die fles. Distillasie kan ook vloeistowwe skei wat verskillende kookpunte het, soos alkohol (78 °C) en water (100 °C).',
        'Do you want the water itself? Use distillation. You heat the mixture until the liquid with the lowest boiling point boils. It becomes a gas and goes into the condenser, a cold tube, where it condenses again and drips into a beaker.\n\nThis gives pure water from seawater: the salt stays in the flask. Distillation can also separate liquids with different boiling points, such as alcohol (78 °C) and water (100 °C).',
      ],
      {
        diagram: {
          svg: distilSvg,
          parts: [
            part('flask', 90, 215, ['Fles met mengsel', 'Flask with mixture'], ['Die seewater word hier verhit. Net die water word gas; die sout bly agter.', 'The seawater is heated here. Only the water turns to gas; the salt stays behind.']),
            part('flame', 90, 262, ['Hittebron', 'Heat source'], ['Gee die energie waarmee die vloeistof kook.', 'Supplies the energy that makes the liquid boil.']),
            part('condenser', 210, 110, ['Kondensor', 'Condenser'], ['Koue water om die buis koel die gas af sodat dit weer vloeistof word.', 'Cold water around the tube cools the gas so that it becomes a liquid again.']),
            part('beaker', 320, 268, ['Opvangbeker', 'Collecting beaker'], ['Hier druppel die suiwer water (distillaat) in.', 'The pure water (distillate) drips into here.']),
          ],
        },
      },
    ),
    pg(
      ['Chromatografie', 'Chromatography'],
      [
        'Swart ink lyk soos een kleur, maar dit is dikwels ’n mengsel van verskillende kleurstowwe. Chromatografie skei hulle.\n\nMaak ’n kol ink op filtreerpapier en staan die papier se onderkant in water. Die water kruip op teen die papier en dra die kleurstowwe saam. Kleurstowwe wat minder aan die papier vassit, beweeg ver; dié wat meer vassit, bly naby die kol.\n\nSo sien jy uit watter kleure die ink bestaan.',
        'Black ink looks like one colour, but it is often a mixture of different dyes. Chromatography separates them.\n\nPut a dot of ink on filter paper and stand the bottom of the paper in water. The water creeps up the paper and carries the dyes along. Dyes that stick less to the paper travel far; those that stick more stay near the dot.\n\nThis shows you which colours the ink is made of.',
      ],
      { pic: 'artist-palette' },
    ),
  ],
  asks: [
    q(1, ['Wat is ’n mengsel?', 'What is a mixture?'], ['Twee of meer stowwe saam wat nie chemies verbind is nie', 'Two or more substances together, not chemically joined'], [['Een enkele stof wat net uit een soort atoom bestaan, soos goud', 'One single substance made of only one kind of atom, such as gold'], ['’n Heeltemal nuwe stof wat gemaak word wanneer ander chemies reageer', 'A completely new substance made when others react chemically'], ['’n Stof wat met geen metode verander of geskei kan word nie', 'A substance that cannot be changed or separated by any method']], ['In ’n mengsel behou elke stof sy eie eienskappe.', 'In a mixture each substance keeps its own properties.']),
    q(1, ['Watter metode skei yster van sand?', 'Which method separates iron from sand?'], ['Met ’n magneet', 'With a magnet'], [['Distillasie', 'Distillation'], ['Chromatografie', 'Chromatography'], ['Verdamping', 'Evaporation']], ['Yster is magneties en sand nie.', 'Iron is magnetic and sand is not.']),
    q(1, ['Waarop berus sifting?', 'What does sieving depend on?'], ['Verskil in grootte van die stukkies', 'A difference in the size of the pieces'], [['Verskil in die kleur van die stukkies', 'A difference in the colour of the pieces'], ['Verskil in hoe goed die stukkies oplos', 'A difference in how well the pieces dissolve'], ['Verskil in die smaak van die stukkies', 'A difference in the taste of the pieces']], ['Klein stukkies gaan deur die gate, groot nie.', 'Small pieces go through the holes, big ones do not.']),
    q(1, ['Watter metode kry sout uit soutwater terug?', 'Which method gets salt back from salty water?'], ['Verdamp dit', 'Evaporating it'], [['Sif die water', 'Sieving the water'], ['Gebruik ’n magneet', 'Using a magnet'], ['Dekanteer die water', 'Decanting the water']], ['Die water verdamp en die sout bly agter.', 'The water evaporates and the salt stays behind.']),
    q(2, ['Wat is die residu by filtrering?', 'What is the residue in filtering?'], ['Die vaste stof wat op die papier agterbly', 'The solid that stays behind on the paper'], [['Die vloeistof wat deur die papier in die beker loop', 'The liquid that runs through the paper into the beaker'], ['Die gas wat uit die mengsel ontsnap terwyl dit gegiet word', 'The gas that escapes from the mixture as it is poured'], ['Die filtreerpapier self, sodra dit nat is', 'The filter paper itself, once it is wet']], ['Die vloeistof wat deurloop, is die filtraat.', 'The liquid that runs through is the filtrate.']),
    q(2, ['Watter twee stowwe kan jy met ’n magneet skei?', 'Which two substances can you separate with a magnet?'], ['Yster-naels en sand', 'Iron nails and sand'], [['Sout en sand wat deurmekaar is', 'Salt and sand mixed together'], ['Suiker wat in water opgelos is', 'Sugar dissolved in water'], ['Houtskaafsels en plastiekkrale', 'Wood chips and plastic beads']], ['Net yster word deur ’n magneet aangetrek.', 'Only the iron is attracted to a magnet.']),
    q(2, ['Distillasie skei stowwe op grond van verskille in …', 'Distillation separates substances because of differences in …'], ['kookpunt', 'boiling point'], [['kleur', 'colour'], ['magnetisme', 'magnetism'], ['grootte van stukkies', 'size of pieces']], ['Die vloeistof met die laagste kookpunt word eerste gas.', 'The liquid with the lowest boiling point turns to gas first.']),
    q(2, ['Wat doen die kondensor by distillasie?', 'What does the condenser do in distillation?'], ['Dit koel die gas af sodat dit weer vloeistof word', 'It cools the gas so that it becomes a liquid again'], [['Dit verhit die mengsel totdat die water kook', 'It heats the mixture until the water boils'], ['Dit filtreer die vaste stowwe uit die mengsel voordat dit kook', 'It filters the solids out of the mixture before it boils'], ['Dit meng die stowwe saam in die fles', 'It mixes the substances together in the flask']], ['Afkoeling laat gas kondenseer.', 'Cooling makes a gas condense.']),
    q(2, ['Waarvoor gebruik ons chromatografie?', 'What do we use chromatography for?'], ['Om kleurstowwe in ’n mengsel te skei', 'To separate dyes in a mixture'], [['Om ysterkrulle uit ’n mengsel met sand te haal', 'To take iron filings out of a mixture with sand'], ['Om sout uit soutwater terug te kry', 'To get salt back from salty water'], ['Om modder uit modderwater te haal', 'To get mud out of muddy water']], ['Kleurstowwe beweeg verskillende afstande oor die papier.', 'The dyes travel different distances across the paper.']),
    q(2, ['Wat noem ons die vloeistof wat deur ’n filtreerpapier loop?', 'What do we call the liquid that runs through filter paper?'], ['Filtraat', 'Filtrate'], [['Residu', 'Residue'], ['Distillaat', 'Distillate'], ['Kondensaat', 'Condensate']], ['Filtraat = wat deurgaan; residu = wat agterbly.', 'Filtrate = what passes through; residue = what stays behind.']),
    q(3, ['Hoe maak jy modderwater skoner?', 'How do you make muddy water cleaner?'], ['Filtreer dit deur filtreerpapier', 'Filter it through filter paper'], [['Hou ’n sterk magneet in die modderwater', 'Hold a strong magnet in the muddy water'], ['Doen chromatografie met die modderwater', 'Do chromatography with the muddy water'], ['Verbrand dit tot die modder weg is', 'Burn it until the mud is gone']], ['Die modderdeeltjies is te groot om deur die papier te gaan.', 'The mud particles are too big to pass through the paper.']),
    q(3, ['Wat is die regte volgorde om sout van sand te skei?', 'What is the right order to separate salt from sand?'], ['Voeg water by en roer, filtreer, verdamp die filtraat', 'Add water and stir, filter, evaporate the filtrate'], [['Verdamp eers, dan filtreer, dan voeg water by en roer', 'Evaporate first, then filter, then add water and stir'], ['Filtreer eers, dan voeg water by en roer, dan verdamp die sand', 'Filter first, then add water and stir, then evaporate the sand'], ['Gebruik eers ’n magneet, dan gooi dit deur ’n sif', 'Use a magnet first, then pour it through a sieve']], ['Sout los op en gaan deur die filter; sand bly agter.', 'The salt dissolves and goes through the filter; the sand stays behind.']),
    q(3, ['Swart ink versprei op nat papier in ’n geel en ’n blou kol. Wat wys dit?', 'Black ink spreads on wet paper into a yellow and a blue spot. What does this show?'], ['Die ink is ’n mengsel van kleurstowwe', 'The ink is a mixture of dyes'], [['Die papier self het die ink geel en blou gekleur', 'The paper itself coloured the ink yellow and blue'], ['Die ink is ’n element wat uit net een kleurstof bestaan', 'The ink is an element made of only one dye'], ['Die water het geel en blou geword in die papier', 'The water turned yellow and blue in the paper']], ['Chromatografie skei die kleurstowwe wat saam in die ink is.', 'Chromatography separates the dyes that are together in the ink.']),
    q(3, ['Wat versamel in die beker wanneer seewater gedistilleer word?', 'What collects in the beaker when seawater is distilled?'], ['Suiwer water', 'Pure water'], [['Soutkristalle', 'Salt crystals'], ['Soutwater uit die see', 'Salty seawater'], ['Sand en sout', 'Sand and salt']], ['Slegs die waterdamp bereik die kondensor.', 'Only the water vapour reaches the condenser.']),
    q(3, ['Hoekom noem ons lug ’n mengsel?', 'Why do we call air a mixture?'], ['Dit bevat verskeie gasse wat nie chemies verbind is nie', 'It contains several gases that are not chemically joined'], [['Dit bestaan uit net een soort atoom, soos suurstof of goud', 'It is made of only one kind of atom, like oxygen or gold'], ['Dit is ’n vloeistof wat ons nie kan sien nie en rondom ons vloei', 'It is a liquid that we cannot see and that flows around us'], ['Jy kan dit nie meet nie, want dit is onsigbaar en weeg niks nie', 'You cannot measure it, because it is invisible and weighs nothing']], ['Stikstof, suurstof en ander gasse is net saam, nie verbind nie.', 'Nitrogen, oxygen and other gases are simply together, not joined.']),
    q(3, ['Soutboere laat seewater in vlak panne loop. Hoekom vlak?', 'Salt farmers let seawater run into shallow pans. Why shallow?'], ['’n Groot oppervlak laat die water baie vinniger verdamp', 'A large surface lets the water evaporate much faster'], [['Vlak water is soutiger, so die sout vorm vinniger', 'Shallow water is saltier, so the salt forms quicker'], ['Die sout sak vinniger na die bodem in vlak water', 'Salt sinks to the bottom faster in shallow water'], ['Vlak panne is goedkoper om te bou en om skoon te maak', 'Shallow pans are cheaper to build and to clean']], ['Verdamping gebeur by die oppervlak.', 'Evaporation happens at the surface.']),
    q(4, ['Watter volgorde is die beste om ystervylsels, sand en sout van mekaar te skei?', 'What order is best to separate iron filings, sand and salt?'], ['Magneet, dan water en filtreer, dan verdamp', 'Magnet, then water and filter, then evaporate'], [['Water, dan magneet, dan verdamp die hele mengsel', 'Water, then magnet, then evaporate the whole mixture'], ['Verdamp eers, dan filtreer, dan magneet, dan water', 'Evaporate first, then filter, then magnet, then add water'], ['Distilleer eers, dan sif, dan ’n magneet laaste', 'Distil first, then sieve it, then use a magnet last']], ['Eers die magneet vir yster, dan los die sout op, filtreer die sand uit en verdamp.', 'First the magnet for iron, then dissolve the salt, filter out the sand and evaporate.']),
    q(4, ['’n Sif het gaatjies van 2 mm. Die mengsel: klippies van 5 mm, sand van 0,5 mm en gruis van 3 mm. Wat bly in die sif?', 'A sieve has 2 mm holes. The mixture: stones of 5 mm, sand of 0.5 mm and gravel of 3 mm. What stays in the sieve?'], ['Die klippies en die gruis, want albei is groter as 2 mm', 'The stones and the gravel, as both are bigger than 2 mm'], [['Net die sand, want dit is die kleinste van die drie', 'Only the sand, because it is the smallest of the three'], ['Die sand en die gruis, want hulle is kleiner as die klippies', 'The sand and the gravel, because they are smaller than the stones'], ['Alles, want die gaatjies is te klein om enigiets deur te laat', 'Everything, because the holes are too small to let anything through']], ['Dit wat groter as 2 mm is, kan nie deur nie.', 'Whatever is bigger than 2 mm cannot go through.']),
    q(4, ['Alkohol kook by 78 °C en water by 100 °C. Jy distilleer ’n mengsel en verhit stadig. Wat kook eerste?', 'Alcohol boils at 78 °C and water at 100 °C. You distil a mixture and heat slowly. What boils first?'], ['Alkohol', 'Alcohol'], [['Water', 'Water'], ['Albei op dieselfde tyd', 'Both at the same time'], ['Nie een nie, tot dit 200 °C is', 'Neither, until it reaches 200 °C']], ['Die laer kookpunt kom eerste aan die beurt.', 'The lower boiling point goes first.']),
    q(4, ['Pen A gee geel en blou in chromatografie. Pen B gee geel, blou en rooi. Watter stelling is waar?', 'Pen A gives yellow and blue in chromatography. Pen B gives yellow, blue and red. Which statement is true?'], ['Pen B se ink bevat ’n kleurstof wat pen A s’n nie het nie', 'Pen B’s ink contains a dye that pen A’s does not'], [['Pen A se ink is suiwerder as pen B s’n, want dit het minder kleure', 'Pen A’s ink is purer than pen B’s, because it has fewer colours'], ['Albei penne het dieselfde ink', 'Both pens have the same ink'], ['Pen B het geen geel kleurstof nie', 'Pen B has no yellow dye']], ['Elke kolletjie is ’n ander kleurstof.', 'Each spot is a different dye.']),
    q(4, ['Watter metode berus op die verskil in grootte van deeltjies?', 'Which method relies on a difference in particle size?'], ['Filtreer', 'Filtering'], [['Distillasie', 'Distillation'], ['Magneet', 'Magnet'], ['Verdamping', 'Evaporation']], ['Filtreerpapier se gaatjies laat klein deeltjies deur, groot nie.', 'The holes in filter paper let small particles through, big ones not.']),
    q(5, ['Hoekom gebruik ons distillasie in plaas van verdamping as ons drinkwater uit seewater wil hê?', 'Why do we use distillation instead of evaporation if we want drinking water from seawater?'], ['Distillasie vang die water op; verdamping laat dit net in die lug ontsnap', 'Distillation catches the water; evaporation just lets it escape into the air'], [['Distillasie maak die sout lekkerder en makliker om in water op te los', 'Distillation makes the salt tastier and easier to dissolve in the water'], ['Verdamping laat al die sout in die water agter, sodat dit te sout bly', 'Evaporation leaves all the salt behind in the water, so it stays too salty'], ['Distillasie gebruik geen hitte nie, terwyl verdamping baie hitte nodig het', 'Distillation uses no heat, while evaporation needs a lot of heat']], ['Die kondensor kondenseer die waterdamp tot vloeistof.', 'The condenser turns the water vapour back into liquid.']),
    q(5, ['In ’n chromatogram beweeg kleurstof X 8 cm en kleurstof Y 3 cm. Watter een sit meer aan die papier vas?', 'In a chromatogram dye X travels 8 cm and dye Y 3 cm. Which one sticks more to the paper?'], ['Y', 'Y'], [['X', 'X'], ['Albei ewe veel', 'Both equally'], ['Dit kan jy nie sê nie', 'You cannot tell']], ['Wat meer vassit, beweeg minder ver.', 'What sticks more travels less far.']),
    q(5, ['Soutwater word deur filtreerpapier gegiet. Wat kry jy in die filtraat?', 'Salty water is poured through filter paper. What do you find in the filtrate?'], ['Soutwater, want die opgeloste sout gaan deur', 'Salty water, because the dissolved salt passes through'], [['Suiwer water, want die filtreerpapier hou die sout terug', 'Pure water, because the filter paper holds the salt back'], ['Net sout, want die water bly agter op die papier', 'Only salt, because the water stays behind on the paper'], ['Niks, want die papier suig alles op wat daarop gegiet word', 'Nothing, because the paper soaks up everything that is poured on']], ['Opgeloste deeltjies is te klein vir die filter.', 'Dissolved particles are too small for the filter.']),
  ],
};

// ---------- Unit 4: solutions and dissolving ----------
const solutionSvg = (() => {
  let s = `<path d="M95 35 L95 255 Q95 270 110 270 L290 270 Q305 270 305 255 L305 35" fill="#f5f7fa" stroke="#333" stroke-width="2"/>`;
  s += `<path d="M97 90 L97 255 Q97 268 110 268 L290 268 Q303 268 303 255 L303 90 Z" fill="#d6ecfa"/>`;
  let seed = 7;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  for (let i = 0; i < 46; i++) s += `<circle cx="${Math.round(112 + rnd() * 176)}" cy="${Math.round(105 + rnd() * 120)}" r="4" fill="#7fb2f0"/>`;
  for (const [x, y] of [[135, 130], [200, 115], [255, 150], [165, 185], [235, 210], [125, 220]]) s += ci(x, y, 8, '#ffb74d');
  for (const [x, y] of [[150, 252], [180, 255], [212, 250], [244, 254], [272, 250]]) s += `<rect x="${x - 9}" y="${y - 9}" width="18" height="16" fill="#fff3d6" stroke="#333" stroke-width="2"/>`;
  return s;
})();

const U4: Unit = {
  id: 'sci-solutions',
  title: B('Oplossings en oplos', 'Solutions and dissolving'),
  blurb: B('Waar gaan die suiker heen wat jy in jou tee roer?', 'Where does the sugar go when you stir it into tea?'),
  pic: 'teacup-without-handle',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 2, subject: 'Natural Sciences and Technology', topic: 'Matter and Materials: Solutions as special mixtures' }, { grade: 6, term: 2, subject: 'Natural Sciences and Technology', topic: 'Matter and Materials: Dissolving' }],
  pages: [
    pg(
      ['Wanneer iets verdwyn', 'When something disappears'],
      [
        'Roer jy suiker in tee, “verdwyn” dit. Dit het nie verdwyn nie: dit het opgelos. Die suikerdeeltjies het losgebreek en tussen die waterdeeltjies versprei.\n\nDie stof wat oplos (suiker) is die opgeloste stof. Die vloeistof wat dit oplos (water) is die oplosmiddel. Saam vorm hulle ’n oplossing.\n\nOpgeloste stowwe kan ook gasse wees: in koeldrank is koolstofdioksied in water opgelos.',
        'Stir sugar into tea and it “disappears”. It has not vanished: it has dissolved. The sugar particles have broken loose and spread out between the water particles.\n\nThe substance that dissolves (sugar) is the solute. The liquid that dissolves it (water) is the solvent. Together they form a solution.\n\nSolutes can be gases too: in cooldrink, carbon dioxide gas is dissolved in water.',
      ],
      {
        diagram: {
          svg: solutionSvg,
          parts: [
            part('solvent', 140, 100, ['Oplosmiddel (water)', 'Solvent (water)'], ['Die klein waterdeeltjies. Hulle omring die opgeloste deeltjies en hou hulle uitmekaar.', 'The small water particles. They surround the dissolved particles and keep them apart.']),
            part('solute', 200, 115, ['Opgeloste stof', 'Dissolved solute'], ['Suikerdeeltjies versprei gelykop tussen die water. Jy kan hulle nie sien nie.', 'Sugar particles spread evenly among the water. You cannot see them.']),
            part('crystals', 212, 250, ['Onopgeloste kristalle', 'Undissolved crystals'], ['Suiker wat nie meer kan oplos nie, sak op die bodem. Die oplossing is versadig.', 'Sugar that can no longer dissolve sinks to the bottom. The solution is saturated.']),
          ],
        },
      },
    ),
    pg(
      ['Oplosbaar of onoplosbaar', 'Soluble or insoluble'],
      [
        '’n Stof wat in ’n oplosmiddel oplos, is oplosbaar. Suiker en sout is oplosbaar in water. Sand en krytpoeier is onoplosbaar: hulle bly as aparte deeltjies in die water en sak uiteindelik.\n\n’n Oplossing is deurskynend en bly helder; die opgeloste stof sak nooit en gaan deur ’n filter. Modderwater is troebel en dit is nie ’n oplossing nie.\n\nWater los baie stowwe op, maar nie olie nie. Ander oplosmiddels, soos asetoon, los byvoorbeeld naellak op.',
        'A substance that dissolves in a solvent is soluble. Sugar and salt are soluble in water. Sand and chalk powder are insoluble: they stay as separate bits in the water and eventually sink.\n\nA solution is see-through and stays clear; the solute never sinks and passes through a filter. Muddy water is cloudy and is not a solution.\n\nWater dissolves many substances, but not oil. Other solvents, such as acetone, dissolve nail varnish, for example.',
      ],
      { pic: 'droplet' },
    ),
    pg(
      ['Wat laat dinge vinniger oplos?', 'What makes things dissolve faster?'],
      [
        'Drie dinge help ’n stof om vinniger op te los:\n\n1. Roer: dit bring vars oplosmiddel by die vaste stof.\n2. Verhit: warm waterdeeltjies beweeg vinniger en stamp die vaste stof harder.\n3. Fyner stukke: poeier het ’n groter oppervlak as ’n blok, so meer deeltjies word aangeval.\n\nPoeiersuiker los dus vinniger op as ’n suikerklontjie.',
        'Three things help a substance dissolve faster:\n\n1. Stirring: it brings fresh solvent to the solid.\n2. Heating: warm water particles move faster and hit the solid harder.\n3. Smaller pieces: powder has a bigger surface than a lump, so more particles are attacked.\n\nSo icing sugar dissolves faster than a sugar cube.',
      ],
      { pic: 'spoon' },
    ),
    pg(
      ['Versadig', 'Saturated'],
      [
        'In ’n bepaalde hoeveelheid water kan net ’n sekere hoeveelheid stof oplos. In 100 g water by 20 °C los omtrent 36 g sout op. Voeg jy meer by, bly dit onopgelos op die bodem. Die oplossing is dan versadig.\n\nDie hoeveelheid hang van die temperatuur af. Warm water kan gewoonlik meer vaste stof oplos. As ’n warm versadigde oplossing afkoel, kom oortollige stof as kristalle uit. Dis hoe rotssuiker gemaak word.',
        'A certain amount of water can dissolve only a certain amount of a substance. In 100 g of water at 20 °C about 36 g of salt dissolves. Add more and it stays undissolved at the bottom. The solution is then saturated.\n\nThe amount depends on the temperature. Warm water can usually dissolve more solid. When a warm saturated solution cools, the extra solute comes out as crystals. That is how rock candy is made.',
      ],
      { pic: 'candy', fun: ['Roer en fyner stukke laat ’n stof vinniger oplos, maar verander nie hoeveel altesaam kan oplos nie.', 'Stirring and finer pieces make a substance dissolve faster, but they do not change how much can dissolve in total.'] },
    ),
    pg(
      ['Niks gaan verlore nie', 'Nothing is lost'],
      [
        'Wanneer iets oplos, bly alle massa behoue. As jy 20 g sout in 100 g water oplos, weeg die oplossing 120 g.\n\nOplos is ’n fisiese verandering: die sout is nie in ’n nuwe stof verander nie. Verdamp jy die water, kry jy al die 20 g sout terug.\n\nOplos is nie dieselfde as smelt nie. Smelt gebeur net deur verhitting; oplos het ’n oplosmiddel nodig.',
        'When something dissolves, all the mass is kept. If you dissolve 20 g of salt in 100 g of water, the solution weighs 120 g.\n\nDissolving is a physical change: the salt has not turned into a new substance. Evaporate the water and you get all 20 g of salt back.\n\nDissolving is not the same as melting. Melting happens through heating alone; dissolving needs a solvent.',
      ],
      { pic: 'balance-scale' },
    ),
  ],
  asks: [
    q(1, ['Suiker word in tee opgelos. Wat is die opgeloste stof?', 'Sugar is dissolved in tea. What is the solute?'], ['Suiker', 'Sugar'], [['Tee', 'Tea'], ['Die koppie', 'The cup'], ['Die lepel', 'The spoon']], ['Die opgeloste stof is dit wat oplos.', 'The solute is the thing that dissolves.']),
    q(1, ['Wat is die oplosmiddel in sout water?', 'What is the solvent in salt water?'], ['Water', 'Water'], [['Sout', 'Salt'], ['Lug', 'Air'], ['Die houer', 'The container']], ['Die oplosmiddel is die vloeistof wat oplos.', 'The solvent is the liquid that does the dissolving.']),
    q(1, ['Watter een los in water op?', 'Which one dissolves in water?'], ['Sout', 'Salt'], [['Sand', 'Sand'], ['Gruis', 'Gravel'], ['Ystervylsels', 'Iron filings']], ['Sout is oplosbaar; die ander nie.', 'Salt is soluble; the others are not.']),
    q(1, ['Wat is ’n oplossing?', 'What is a solution?'], ['’n Mengsel waar die opgeloste stof gelykop in die oplosmiddel is', 'A mixture in which the solute is spread evenly in the solvent'], [['’n Stof wat nooit oplos nie, hoe lank en hoe hard jy ook al roer', 'A substance that never dissolves, however long or hard you stir it'], ['Net ’n helder vloeistof sonder enigiets wat daarin opgelos is', 'Just a clear liquid with nothing dissolved in it at all'], ['Dit wat jy kry wanneer ’n vastestof smelt en soos ’n vloeistof vloei', 'What you get when a solid melts and flows like a liquid']], ['Die deeltjies van die opgeloste stof is te klein om te sien.', 'The solute’s particles are too small to see.']),
    q(2, ['Wat noem ons ’n stof wat nie in water oplos nie?', 'What do we call a substance that does not dissolve in water?'], ['Onoplosbaar', 'Insoluble'], [['Versadig', 'Saturated'], ['Goed oplosbaar', 'Highly soluble'], ['Gesmelt', 'Melted']], ['Onoplosbaar beteken dit los nie op nie.', 'Insoluble means it does not dissolve.']),
    q(2, ['Watter een laat suiker vinniger oplos?', 'Which one makes sugar dissolve faster?'], ['Roer', 'Stirring'], [['Die koppie met ’n deksel toemaak', 'Putting a lid on the cup'], ['Ys in die water gooi', 'Dropping ice in the water'], ['Die koppie ongeroerd los', 'Leaving the cup still']], ['Roer bring vars water by die suiker.', 'Stirring brings fresh water to the sugar.']),
    q(2, ['Wat beteken versadig?', 'What does saturated mean?'], ['Dit kan by daardie temperatuur niks meer oplos nie', 'It cannot dissolve any more at that temperature'], [['Dit is baie warm, sodat stowwe vinnig daarin oplos', 'It is very hot, so substances dissolve in it quickly'], ['Niks het nog by daardie temperatuur daarin opgelos nie', 'Nothing has dissolved in it yet at that temperature'], ['Dit het alles by daardie temperatuur verdamp', 'It has all evaporated at that temperature']], ['Ekstra stof bly onopgelos.', 'Extra solute stays undissolved.']),
    q(2, ['Hoekom los suiker vinniger in warm tee op?', 'Why does sugar dissolve faster in hot tea?'], ['Die waterdeeltjies beweeg vinniger en tref die suiker harder', 'The water particles move faster and hit the sugar harder'], [['Die suiker word groter en val in die hitte uitmekaar', 'The sugar becomes bigger and falls apart in the heat'], ['Warm tee is ligter, so die suiker sak vinniger en los makliker op', 'Hot tea is lighter, so the sugar sinks and dissolves more easily'], ['Die suiker smelt eers in die lug bo die warm tee', 'The sugar melts in the air above the hot tea first']], ['Vinnige deeltjies stamp die suiker losser.', 'Fast particles knock the sugar loose.']),
    q(2, ['Poeiersuiker en suikerklontjies word in gelyke warm water gegooi. Watter los eerste op?', 'Icing sugar and sugar cubes go into equal hot water. Which dissolves first?'], ['Poeiersuiker', 'Icing sugar'], [['Die suikerklontjies', 'The sugar cubes'], ['Albei ewe vinnig', 'Both equally fast'], ['Nie een nie', 'Neither']], ['Fyner stukke het ’n groter oppervlak.', 'Finer pieces have a larger surface.']),
    q(2, ['Watter een is ’n oplossing?', 'Which one is a solution?'], ['Helder sout water', 'Clear salt water'], [['Modder in water geroer', 'Mud stirred into water'], ['Sand en water', 'Sand and water'], ['Krytpoeier in water geroer', 'Chalk powder stirred into water']], ['Alleen die sout het heeltemal opgelos.', 'Only the salt has dissolved completely.']),
    q(3, ['100 g suiker word in 400 g water opgelos. Hoeveel weeg die oplossing?', '100 g of sugar is dissolved in 400 g of water. How much does the solution weigh?'], ['500 g', '500 g'], [['400 g', '400 g'], ['300 g', '300 g'], ['100 g', '100 g']], ['Massa bly behoue: 100 + 400 = 500.', 'Mass is conserved: 100 + 400 = 500.']),
    q(3, ['Jy roer baie suiker in water en ’n bietjie bly op die bodem. Wat beteken dit?', 'You stir plenty of sugar into water and some stays on the bottom. What does this mean?'], ['Die oplossing is versadig', 'The solution is saturated'], [['Die suiker is onoplosbaar', 'The sugar is insoluble'], ['Die water is verdamp', 'The water has evaporated'], ['Die suiker het in ’n nuwe stof verander', 'The sugar has turned into a new substance']], ['Dis nie dat suiker nie oplos nie: die water het sy grens bereik.', 'It does not mean sugar will not dissolve: the water has reached its limit.']),
    q(3, ['Watter een sal suiker NIE vinniger in tee laat oplos NIE?', 'Which one will NOT make sugar dissolve faster in tea?'], ['Die koppie in die yskas sit', 'Putting the cup in the fridge'], [['Die tee met ’n lepel roer', 'Stirring the tea with a spoon'], ['Die tee op die stoof verhit', 'Heating the tea on the stove'], ['Poeiersuiker in plaas van klonte gebruik', 'Using powdered sugar instead of lumps']], ['Koue water het stadiger deeltjies.', 'Cold water has slower particles.']),
    q(3, ['Wat is die verskil tussen oplos en smelt?', 'What is the difference between dissolving and melting?'], ['Oplos het ’n oplosmiddel nodig; smelt het net hitte nodig', 'Dissolving needs a solvent, melting only needs heat'], [['Oplos gebeur net met gasse, terwyl smelt net met vastestowwe gebeur', 'Dissolving only happens with gases, while melting only happens with solids'], ['Smelt maak ’n nuwe stof, terwyl oplos dit net rondskuif', 'Melting makes a new substance, while dissolving only moves it around'], ['Daar is geen verskil nie, want albei maak ’n vastestof vloeibaar', 'There is no difference, because both just change a solid into a liquid']], ['By smelt verander die toestand; by oplos meng dit met ’n oplosmiddel.', 'In melting the state changes; in dissolving it mixes with a solvent.']),
    q(3, ['Hoekom kan jy opgeloste sout nie uitfiltreer nie?', 'Why can you not filter dissolved salt out?'], ['Die soutdeeltjies is te klein en gaan deur die filter', 'The salt particles are too small and so pass through the filter'], [['Die sout word ’n gas sodra dit in die water oplos', 'The salt turns into a gas as soon as it dissolves in the water'], ['Filters werk net vir suiker en nie vir enige ander vastestof nie', 'Filters only work for sugar and not for any other solid'], ['Die sout het heeltemal verdwyn sodra dit in die water is', 'The salt has disappeared completely once it is in the water']], ['Opgeloste deeltjies is individueel en uiters klein.', 'Dissolved particles are individual and extremely small.']),
    q(3, ['’n Koppie suikertee staan oornag. Waar is die suiker die volgende oggend?', 'A cup of sugary tea stands overnight. Where is the sugar the next morning?'], ['Nog steeds gelykop deur die tee versprei', 'Still spread evenly through the tea'], [['Dit het oornag op die bodem van die koppie gesak', 'It has settled on the bottom of the cup overnight'], ['Dit dryf in ’n laag bo-op die tee', 'Floating on top of the tea in a layer'], ['Dit het in water verander wat deel van die tee is', 'It has turned into water that is part of the tea']], ['Opgeloste deeltjies sak nie.', 'Dissolved particles do not settle.']),
    q(4, ['By 20 °C los 36 g sout in 100 g water op. Hoeveel sal maksimum in 200 g water oplos?', 'At 20 °C 36 g of salt dissolves in 100 g of water. What is the maximum in 200 g of water?'], ['72 g', '72 g'], [['36 g', '36 g'], ['18 g', '18 g'], ['100 g', '100 g']], ['Dubbel die water, dubbel die sout: 2 × 36.', 'Double the water, double the salt: 2 × 36.']),
    q(4, ['’n Warm versadigde suikeroplossing koel stadig af. Wat verwag jy?', 'A warm saturated sugar solution slowly cools. What do you expect?'], ['Suikerkristalle vorm', 'Sugar crystals form'], [['Die suiker verander in water', 'The sugar turns into water'], ['Die oplossing word warmer', 'The solution becomes warmer'], ['Niks, want massa bly behoue', 'Nothing, because mass is conserved']], ['Koue water hou minder opgeloste suiker; die res kristalliseer.', 'Cold water holds less dissolved sugar; the rest crystallises.']),
    q(4, ['’n Leerling gooi 5 lepels suiker in water by 20 °C; ’n bietjie bly oor. Sy verhit die water en alles los op. Wat wys dit?', 'A learner puts 5 spoons of sugar in water at 20 °C; some is left over. She heats the water and everything dissolves. What does this show?'], ['Warm water kan meer suiker oplos', 'Warm water can dissolve more sugar'], [['Suiker is heeltemal onoplosbaar in koue water', 'Sugar is completely insoluble in cold water'], ['Die water het meer geword weens die hitte', 'The water has increased in amount because of the heat'], ['Hitte maak die suiker ligter sodat dit oplos', 'Heat makes the sugar lighter so it dissolves']], ['Oplosbaarheid neem gewoonlik met temperatuur toe.', 'Solubility usually increases with temperature.']),
    q(4, ['In koeldrank is CO₂-gas in water opgelos. Wat is die opgeloste stof?', 'In cooldrink CO₂ gas is dissolved in water. What is the solute?'], ['Koolstofdioksied', 'Carbon dioxide'], [['Water', 'Water'], ['Die bottel', 'The bottle'], ['Die borrels, want hulle is lug', 'The bubbles, because they are air']], ['Wat oplos, is die opgeloste stof, ook as dit ’n gas is.', 'What dissolves is the solute, even if it is a gas.']),
    q(4, ['Jy toets of temperatuur die oplossnelheid van suiker beïnvloed. Wat moet dieselfde bly?', 'You test whether temperature changes the speed of dissolving sugar. What must stay the same?'], ['Die hoeveelheid suiker en water, en hoe jy roer', 'The amount of sugar and water, and how you stir'], [['Die temperatuur van die water, wat in elke koppie dieselfde moet wees', 'The temperature of the water, which must be the same in every cup'], ['Niks nie, want jy moet alles gelyktydig verander', 'Nothing, because you should change everything at once'], ['Net die kleur van die koppie en die lepel', 'Only the colour of the cup and the spoon you use']], ['In ’n regverdige toets verander jy net een ding.', 'In a fair test you change only one thing.']),
    q(5, ['Twee koppies het elk 5 g suiker: een poeier, een klont. Albei is heeltemal opgelos. Wat is waar?', 'Two cups each have 5 g of sugar: one powder, one lump. Both have fully dissolved. What is true?'], ['Albei oplossings bevat dieselfde massa suiker', 'Both solutions contain the same mass of sugar'], [['Die poeier se oplossing het meer suiker, omdat dit vinniger opgelos het', 'The powder’s solution has more sugar, because it dissolved faster'], ['Die klont se oplossing het meer suiker, omdat dit ’n groter stuk was', 'The lump’s solution has more sugar, because it was a bigger piece'], ['Een het nie opgelos nie, so dit bevat minder suiker', 'One of them has not dissolved, so it holds less sugar']], ['Fynheid verander net die spoed, nie die hoeveelheid nie.', 'Fineness changes only the speed, not the amount.']),
    q(5, ['Soutwater van 300 g (30 g sout) staan in die son tot die helfte van die water weg is. Hoekom smaak dit soutiger?', 'Salt water of 300 g (30 g of salt) stands in the sun until half of the water is gone. Why does it taste saltier?'], ['Dieselfde hoeveelheid sout is in minder water', 'The same amount of salt is in less water'], [['Die son maak ekstra sout', 'The sun makes extra salt'], ['Die water het sout geword', 'The water has turned into salt'], ['Die sout verdamp saam met die water', 'The salt evaporates with the water']], ['Slegs water verdamp; die sout bly.', 'Only the water evaporates; the salt stays.']),
    q(5, ['’n Versadigde suikeroplossing by 20 °C het nog 50 g suiker nodig. Wat sal dit laat oplos?', 'A saturated sugar solution at 20 °C needs 50 g more sugar to dissolve. What would let it dissolve?'], ['Meer water bygevoeg', 'Adding more water'], [['Baie harder roer', 'Stirring much harder'], ['Die suiker fyner maal', 'Grinding the sugar finer'], ['Baie langer wag', 'Waiting much longer']], ['Meer oplosmiddel of hoër temperatuur laat meer oplos; roer en maal net die spoed.', 'More solvent or a higher temperature lets more dissolve; stirring and grinding only affect speed.']),
  ],
};

// ---------- Unit 5: acids and bases ----------
const phSvg = (() => {
  const cols = ['#e53935', '#ef5350', '#f4511e', '#fb8c00', '#ffb300', '#fdd835', '#c0ca33', '#66bb6a', '#26a69a', '#29b6f6', '#42a5f5', '#5c6bc0', '#7e57c2', '#8e44ad', '#6a1b9a'];
  let s = '';
  cols.forEach((c, i) => {
    s += `<rect x="${20 + i * 24}" y="110" width="24" height="80" fill="${c}" stroke="#333" stroke-width="2"/>`;
  });
  s += `<polygon points="20,235 100,205 100,265" fill="#ef9a9a" stroke="#333" stroke-width="2"/><rect x="100" y="222" width="80" height="26" fill="#ef9a9a" stroke="#333" stroke-width="2"/>`;
  s += `<polygon points="380,235 300,205 300,265" fill="#90caf9" stroke="#333" stroke-width="2"/><rect x="220" y="222" width="80" height="26" fill="#90caf9" stroke="#333" stroke-width="2"/>`;
  s += `<rect x="102" y="224" width="76" height="22" fill="#ef9a9a"/><rect x="222" y="224" width="76" height="22" fill="#90caf9"/>`;
  s += `<line x1="200" y1="90" x2="200" y2="110" stroke="#333" stroke-width="2"/>`;
  return s;
})();

const U5: Unit = {
  id: 'sci-acids',
  title: B('Sure en basisse', 'Acids and bases'),
  blurb: B('Hoekom is suurlemoen suur en seep gliberig?', 'Why is lemon sour and soap slippery?'),
  pic: 'lemon',
  ages: ['9-11'],
  pages: [
    pg(
      ['Sure', 'Acids'],
      [
        'Sure is stowwe met ’n suur smaak. Suurlemoensap bevat sitroensuur, asyn bevat asynsuur en jou maag maak soutsuur om kos af te breek.\n\nSure kan sterk of swak wees. Swak sure, soos in suurlemoen, is veilig om in kos te eet. Sterk sure, soos soutsuur, brand die vel en vreet metaal.\n\nProe nooit onbekende stowwe nie: baie gevaarlike chemikalieë het geen waarskuwingsreuk of -kleur nie.',
        'Acids are substances with a sour taste. Lemon juice contains citric acid, vinegar contains ethanoic acid and your stomach makes hydrochloric acid to break down food.\n\nAcids can be strong or weak. Weak acids, as in lemon, are safe to eat in food. Strong acids, such as hydrochloric acid, burn skin and eat away metal.\n\nNever taste unknown substances: many dangerous chemicals have no warning smell or colour.',
      ],
      { pic: 'lemon' },
    ),
    pg(
      ['Basisse en alkalieë', 'Bases and alkalis'],
      [
        'Basisse is die teenoorgestelde van sure. Hulle smaak bitter en voel gliberig, soos seep. Bakpoeier se sodiumbikarbonaat is ’n swak basis; bleikmiddel en skoonmaakammoniak is sterk basisse.\n\n’n Basis wat in water oplos, heet ’n alkali. Alkalieë is dus oplosbare basisse.\n\nSterk alkalieë is net so gevaarlik soos sterk sure en kan ook die vel verbrand.',
        'Bases are the opposite of acids. They taste bitter and feel slippery, like soap. The sodium bicarbonate in baking powder is a weak base; bleach and cleaning ammonia are strong bases.\n\nA base that dissolves in water is called an alkali. Alkalis are therefore soluble bases.\n\nStrong alkalis are just as dangerous as strong acids and can burn skin too.',
      ],
      { pic: 'soap' },
    ),
    pg(
      ['Indikators', 'Indicators'],
      [
        'Omdat ons nie kan proe nie, gebruik ons indikators: stowwe wat van kleur verander in sure en basisse.\n\nLakmoes word rooi in suur en blou in alkali. Rooikoolsap is pienk of rooi in suur, pers in neutrale water, blougroen in alkali en geel in ’n sterk alkali.\n\nUniversele indikator gee ’n hele reeks: rooi (sterk suur), oranje en geel (swak suur), groen (neutraal), blou (alkali) en pers (sterk alkali).',
        'Because we cannot taste, we use indicators: substances that change colour in acids and bases.\n\nLitmus turns red in acid and blue in alkali. Red cabbage juice is pink or red in acid, purple in neutral water, blue-green in alkali and yellow in a strong alkali.\n\nUniversal indicator gives a whole range: red (strong acid), orange and yellow (weak acid), green (neutral), blue (alkali) and purple (strong alkali).',
      ],
      { pic: 'red-circle', fun: ['Jy kan self ’n indikator maak: kook rooikool in water en sif die pers vloeistof.', 'You can make your own indicator: boil red cabbage in water and strain the purple liquid.'] },
    ),
    pg(
      ['Die pH-skaal', 'The pH scale'],
      [
        'Die pH-skaal meet hoe suur of alkalies iets is, van 0 tot 14. pH 7 is neutraal, soos suiwer water. ’n Getal onder 7 is suur: hoe laer, hoe suurder. ’n Getal bo 7 is alkalies: hoe hoër, hoe sterker.\n\nElke stap op die skaal beteken ’n verskil van tien keer. pH 3 is dus tien keer suurder as pH 4 en honderd keer suurder as pH 5.',
        'The pH scale measures how acidic or alkaline something is, from 0 to 14. pH 7 is neutral, like pure water. A number below 7 is acidic: the lower, the more acidic. A number above 7 is alkaline: the higher, the stronger.\n\nEach step on the scale means a difference of ten times. So pH 3 is ten times more acidic than pH 4 and a hundred times more acidic than pH 5.',
      ],
      {
        diagram: {
          svg: phSvg,
          parts: [
            part('stomach', 56, 150, ['Maagsuur (pH 1)', 'Stomach acid (pH 1)'], ['Baie sterk suur wat kos afbreek; die maag se voering beskerm homself met slym.', 'A very strong acid that breaks down food; the stomach lining protects itself with mucus.']),
            part('lemon', 80, 150, ['Suurlemoensap (pH 2)', 'Lemon juice (pH 2)'], ['’n Swak suur wat veilig is om te eet, maar steeds baie suur smaak.', 'A weak acid that is safe to eat but still tastes very sour.']),
            part('water', 200, 150, ['Suiwer water (pH 7)', 'Pure water (pH 7)'], ['Neutraal: nie suur of alkalies nie.', 'Neutral: neither acidic nor alkaline.']),
            part('soda', 248, 150, ['Bakpoeier (pH 9)', 'Baking soda (pH 9)'], ['’n Swak basis wat effens alkalies is.', 'A weak base, slightly alkaline.']),
            part('bleach', 344, 150, ['Bleikmiddel (pH 13)', 'Bleach (pH 13)'], ['’n Sterk alkali wat vel en oë kan beskadig.', 'A strong alkali that can damage skin and eyes.']),
          ],
        },
      },
    ),
    pg(
      ['Neutralisasie en veiligheid', 'Neutralisation and safety'],
      [
        'Wanneer ’n suur en ’n basis saamkom, vernietig hulle mekaar se eienskappe: dit is neutralisasie. Die produkte is ’n sout en water.\n\n’n Maagpil (antasied) is ’n swak basis wat oortollige maagsuur neutraliseer. Boere strooi kalk, ’n basis, op te suur grond. Fynbos groei egter juis goed in suur grond.\n\nVeiligheid: dra handskoene en oogbril, meng nooit bleikmiddel met ’n suur skoonmaker nie (dit maak giftige chloorgas), en lees altyd die etiket.',
        'When an acid and a base meet, they cancel each other’s properties: this is neutralisation. The products are a salt and water.\n\nAn antacid tablet is a weak base that neutralises excess stomach acid. Farmers spread lime, a base, on soil that is too acidic. Fynbos, however, grows very well in acidic soil.\n\nSafety: wear gloves and goggles, never mix bleach with an acidic cleaner (it makes poisonous chlorine gas), and always read the label.',
      ],
      { pic: 'goggles' },
    ),
  ],
  asks: [
    q(1, ['Watter smaak het sure gewoonlik?', 'What taste do acids usually have?'], ['Suur', 'Sour'], [['Bitter', 'Bitter'], ['Soet', 'Sweet'], ['Sout', 'Salty']], ['Suurlemoensap en asyn is albei suur.', 'Lemon juice and vinegar are both sour.']),
    q(1, ['’n Oplossing met pH onder 7 is …', 'A solution with a pH below 7 is …'], ['suur', 'acidic'], [['alkalies', 'alkaline'], ['neutraal', 'neutral'], ['’n sout', 'a salt']], ['Alles onder 7 op die skaal is suur.', 'Everything below 7 on the scale is acidic.']),
    q(1, ['Wat is die pH van suiwer water?', 'What is the pH of pure water?'], ['7', '7'], [['0', '0'], ['1', '1'], ['14', '14']], ['Suiwer water is neutraal.', 'Pure water is neutral.']),
    q(1, ['Wat moet jy nooit met onbekende chemikalieë doen nie?', 'What must you never do with unknown chemicals?'], ['Dit proe', 'Taste them'], [['Dit lees die etiket van', 'Read their label'], ['Handskoene dra wanneer jy dit hanteer', 'Wear gloves when handling them'], ['Dit in ’n regte houer bewaar', 'Keep them in a proper container']], ['Baie gevaarlike chemikalieë het geen waarskuwing nie.', 'Many dangerous chemicals have no warning.']),
    q(2, ['Wat doen lakmoes in ’n suur?', 'What does litmus do in an acid?'], ['Dit word rooi', 'It turns red'], [['Dit word blou', 'It turns blue'], ['Dit word geel', 'It turns yellow'], ['Dit bly onveranderd', 'It stays unchanged']], ['Rooi = suur, blou = alkali.', 'Red = acid, blue = alkali.']),
    q(2, ['Watter een is alkalies?', 'Which one is alkaline?'], ['Seepwater', 'Soapy water'], [['Suurlemoensap', 'Lemon juice'], ['Asyn', 'Vinegar'], ['Maagsuur', 'Stomach acid']], ['Seep voel gliberig en is alkalies.', 'Soap feels slippery and is alkaline.']),
    q(2, ['Watter een het ’n pH van omtrent 2?', 'Which one has a pH of about 2?'], ['Suurlemoensap', 'Lemon juice'], [['Seepwater', 'Soapy water'], ['Suiwer water', 'Pure water'], ['Huishoudelike bleikmiddel', 'Household bleach']], ['Suurlemoensap is suur en het ’n lae pH.', 'Lemon juice is acidic and has a low pH.']),
    q(2, ['Wat is ’n indikator?', 'What is an indicator?'], ['’n Stof wat van kleur verander in sure en in basisse', 'A substance that changes colour differently in acids and bases'], [['’n Instrument wat die massa van sure en basisse meet', 'An instrument that measures the mass of acids and bases'], ['’n Sterk suur wat gebruik word om ander vloeistowwe te toets', 'A strong acid that is used to test other liquids'], ['’n Stof wat altyd rooi is, wat jy ook al daarby voeg', 'A substance that is always red, whatever you add to it']], ['Lakmoes en rooikoolsap is indikators.', 'Litmus and red cabbage juice are indicators.']),
    q(2, ['Wat is ’n alkali?', 'What is an alkali?'], ['’n Basis wat in water oplos', 'A base that dissolves in water'], [['’n Swak suur wat in water oplos', 'A weak acid that dissolves in water'], ['’n Gas in die lug wat in water oplos', 'A gas in the air that dissolves in water'], ['’n Metaal wat in water bytend word', 'A metal that corrodes in water']], ['Alkalieë is oplosbare basisse.', 'Alkalis are soluble bases.']),
    q(2, ['Rooikoolsap word pienk in ’n vloeistof. Die vloeistof is …', 'Red cabbage juice turns pink in a liquid. The liquid is …'], ['’n suur', 'an acid'], [['’n alkali', 'an alkali'], ['neutraal', 'neutral'], ['’n sterk alkali', 'a strong alkali']], ['Pienk of rooi dui op ’n suur.', 'Pink or red shows an acid.']),
    q(3, ['Hoekom help ’n maagpil teen brandsuur?', 'Why does an antacid tablet help against heartburn?'], ['Dit is ’n basis wat oortollige suur neutraliseer', 'It is a base that neutralises the excess acid'], [['Dit is ’n suur wat die maag afkoel en die brandpyn stop', 'It is an acid that cools the stomach and stops the burn'], ['Dit laat die maag selfs meer maagsuur as tevore maak', 'It makes the stomach produce even more stomach acid'], ['Dit verdun die maagspiere sodat die suur nie kan brand nie', 'It thins the stomach muscles so the acid cannot burn']], ['’n Basis kanselleer suur se werking.', 'A base cancels the action of an acid.']),
    q(3, ['Boere strooi kalk op te suur grond. Hoekom?', 'Farmers spread lime on soil that is too acidic. Why?'], ['Kalk is ’n basis wat die suur neutraliseer', 'Lime is a base that neutralises the acid'], [['Kalk is ’n sterk suur wat die grond uitdroog', 'Lime is a strong acid that dries out the soil'], ['Kalk maak die grond harder sodat plante vaster staan', 'Lime makes the soil harder so plants stand firmer'], ['Kalk verlaag die pH van die grond dadelik na 0', 'Lime lowers the pH of the soil to 0 at once']], ['Meer basis laat die pH styg.', 'More base makes the pH rise.']),
    q(3, ['Watter oplossing is die suurste: pH 3 of pH 6?', 'Which solution is more acidic: pH 3 or pH 6?'], ['pH 3', 'pH 3'], [['pH 6', 'pH 6'], ['Albei ewe suur', 'Both equally acidic'], ['Dit hang af van die kleur', 'It depends on the colour']], ['Hoe laer die pH, hoe suurder.', 'The lower the pH, the more acidic.']),
    q(3, ['Wat is die produkte van neutralisasie?', 'What are the products of neutralisation?'], ['’n Sout en water', 'A salt and water'], [['Waterstof en suurstof', 'Hydrogen and oxygen'], ['Net lug', 'Just air'], ['’n Nuwe suur en ’n nuwe basis', 'A new acid and a new base']], ['Suur + basis → sout + water.', 'Acid + base → salt + water.']),
    q(3, ['’n Vloeistof maak universele indikator pers. Wat is dit?', 'A liquid turns universal indicator purple. What is it?'], ['’n Sterk alkali (basis)', 'A strong alkali (base)'], [['’n Baie sterk suur', 'A very strong acid'], ['Neutrale suiwer water', 'Neutral pure water'], ['’n Swak suur', 'A weak acid']], ['Pers is die einde van die alkali-kant.', 'Purple is the alkaline end of the range.']),
    q(3, ['Hoekom moet jy nooit bleikmiddel met ’n suur toiletskoonmaker meng nie?', 'Why should you never mix bleach with an acidic toilet cleaner?'], ['Dit maak giftige chloorgas', 'It makes poisonous chlorine gas'], [['Dit maak die water kleurloos en skoner', 'It makes the water colourless and cleaner'], ['Dan werk dit te goed en vreet die toilet weg', 'Then it works too well and wears the toilet away'], ['Dit maak seep en baie skuim', 'It makes soap and a lot of foam']], ['Bleikmiddel en suur reageer en gee chloorgas vry.', 'Bleach and acid react and give off chlorine gas.']),
    q(4, ['Jy voeg ’n suur by ’n alkali tot die pH 7 is. Wat het gebeur?', 'You add an acid to an alkali until the pH is 7. What has happened?'], ['Die alkali is geneutraliseer', 'The alkali has been neutralised'], [['Die alkali het in suur verander', 'The alkali has turned into acid'], ['Al die water het verdamp', 'All the water has evaporated'], ['Die suur het verdwyn en niks het gebeur nie', 'The acid has vanished and nothing happened']], ['pH 7 beteken neutraal.', 'pH 7 means neutral.']),
    q(4, ['Vloeistowwe: A pH 2, B pH 6, C pH 7, D pH 12. Watter twee sal blou lakmoes rooi maak?', 'Liquids: A pH 2, B pH 6, C pH 7, D pH 12. Which two turn blue litmus red?'], ['A en B', 'A and B'], [['C en D', 'C and D'], ['A en D', 'A and D'], ['B en C', 'B and C']], ['Rooi vir alles onder 7.', 'Red for everything below 7.']),
    q(4, ['Blou lakmoes in bakpoeieroplossing: jy voeg asyn by tot meeste basis weg is. Watter kleurverandering verwag jy?', 'Blue litmus in baking soda solution: you add vinegar until most of the base is used. What colour change do you expect?'], ['Blou → pers → rooi', 'Blue → purple → red'], [['Blou → groen → geel', 'Blue → green → yellow'], ['Rooi → pers → blou', 'Red → purple → blue'], ['Dit bly blou', 'It stays blue']], ['Meer suur laat die oplossing van alkalies na suur beweeg.', 'More acid moves the solution from alkaline to acidic.']),
    q(4, ['Watter stelling oor veiligheid is waar?', 'Which statement about safety is true?'], ['Sterk alkalieë soos bleikmiddel kan ook die vel brand', 'Strong alkalis such as bleach can burn the skin too'], [['Slegs sure is gevaarlik, want alkalieë kan nie die vel brand nie', 'Only acids are dangerous, because alkalis cannot burn the skin'], ['Alkalieë is veilig om aan te raak omdat hulle gliberig voel', 'Alkalis are safe to touch because they feel slippery like soap'], ['Dinge met pH 7 is baie gevaarlik om aan te raak of te drink', 'Things with a pH of exactly 7 are very dangerous to touch or drink']], ['Gevaar hang van sterkte af, nie net van suur of basis nie.', 'Danger depends on strength, not just on acid or base.']),
    q(4, ['’n Maagpil word in asyn gegooi. Wat gebeur met die pH?', 'An antacid tablet is put into vinegar. What happens to the pH?'], ['Dit styg na 7 toe', 'It rises towards 7'], [['Dit sak na 0 toe', 'It falls towards 0'], ['Dit bly presies dieselfde', 'It stays exactly the same'], ['Dit spring na 14', 'It jumps to 14']], ['Die basis neutraliseer ’n deel van die suur.', 'The base neutralises part of the acid.']),
    q(5, ['Elke pH-stap is ’n tienvoudige verskil. Hoeveel keer suurder is pH 3 as pH 5?', 'Each pH step is a tenfold difference. How many times more acidic is pH 3 than pH 5?'], ['100 keer', '100 times'], [['2 keer', '2 times'], ['10 keer', '10 times'], ['1000 keer', '1000 times']], ['Twee stappe: 10 × 10 = 100.', 'Two steps: 10 × 10 = 100.']),
    q(5, ['Gelyke hoeveelhede ewe sterk suur (pH 1) en alkali (pH 13) word gemeng. Wat is die pH ongeveer?', 'Equal amounts of an equally strong acid (pH 1) and alkali (pH 13) are mixed. What is the pH, roughly?'], ['Omtrent 7', 'About 7'], [['Omtrent 1', 'About 1'], ['Omtrent 13', 'About 13'], ['Omtrent 14', 'About 14']], ['Hulle neutraliseer mekaar.', 'They neutralise each other.']),
    q(5, ['Met rooikoolsap is monster A pienk, B groen, C pers en D geel. Orden van die suurste tot die mees alkaliese.', 'With red cabbage juice sample A is pink, B green, C purple and D yellow. Order them from most acidic to most alkaline.'], ['A, C, B, D', 'A, C, B, D'], [['D, B, C, A', 'D, B, C, A'], ['C, A, D, B', 'C, A, D, B'], ['A, B, C, D', 'A, B, C, D']], ['Pienk is suur, pers neutraal, groen alkalies, geel sterk alkalies.', 'Pink is acid, purple neutral, green alkaline, yellow strongly alkaline.']),
  ],
};

// ---------- Unit 6: physical and chemical change ----------
const fireSvg =
  `<polygon points="200,30 70,260 330,260" fill="#fff3e0" stroke="#333" stroke-width="2"/>` +
  `<path d="M200 70 Q175 105 190 125 Q175 120 172 105 Q150 135 175 160 Q200 175 225 160 Q245 135 225 105 Q222 120 212 125 Q225 100 200 70 Z" fill="#ff8a65" stroke="#333" stroke-width="2"/>` +
  `<path d="M200 125 Q188 140 195 155 Q205 160 212 150 Q215 138 200 125 Z" fill="#ffe082"/>` +
  `<rect x="110" y="215" width="70" height="18" rx="9" fill="#c8a063" stroke="#333" stroke-width="2"/><rect x="125" y="236" width="70" height="18" rx="9" fill="#b58a4d" stroke="#333" stroke-width="2"/>` +
  ci(238, 232, 13, '#90caf9') + ci(264, 232, 13, '#90caf9') + ci(251, 210, 13, '#90caf9');

const U6: Unit = {
  id: 'sci-change',
  title: B('Fisiese en chemiese verandering', 'Physical and chemical change'),
  blurb: B('Hoekom kan jy ys weer laat smelt, maar nie ’n gebakte koek ongedaan maak nie?', 'Why can you melt ice again, but not unbake a cake?'),
  pic: 'fire',
  ages: ['9-11'],
  caps: [{ grade: 4, term: 2, subject: 'Natural Sciences and Technology', topic: 'Matter and Materials: Materials around us (solids, liquids, gases, change of state)' }, { grade: 5, term: 3, subject: 'Natural Sciences and Technology', topic: 'Energy and Change: Stored energy in fuel (burning)' }, { grade: 5, term: 2, subject: 'Natural Sciences and Technology', topic: 'Matter and Materials: Uses of metals (rusting)' }],
  pages: [
    pg(
      ['Fisiese verandering', 'Physical change'],
      [
        'By ’n fisiese verandering verander die vorm, grootte of toestand van ’n stof, maar geen nuwe stof ontstaan nie. Ys wat smelt, papier wat skeur en suiker wat in tee oplos, is almal fisies.\n\nFisiese veranderinge is dikwels omkeerbaar: jy kan water weer vries of die suiker met verdamping terugkry. Die deeltjies self bly dieselfde.',
        'In a physical change the shape, size or state of a substance changes, but no new substance is formed. Ice melting, paper tearing and sugar dissolving in tea are all physical.\n\nPhysical changes are often reversible: you can freeze the water again or get the sugar back by evaporation. The particles themselves stay the same.',
      ],
      { pic: 'ice' },
    ),
    pg(
      ['Chemiese verandering', 'Chemical change'],
      [
        'By ’n chemiese verandering (’n chemiese reaksie) ontstaan een of meer nuwe stowwe met ander eienskappe. Die atome word herrangskik.\n\nVoorbeelde: hout wat brand, yster wat roes, ’n koek wat bak, ’n eier wat gebraai word en melk wat suur word. Chemiese veranderinge is gewoonlik moeilik of onmoontlik om om te keer: jy kan nie ’n gebraaide eier ongebraai maak nie.',
        'In a chemical change (a chemical reaction) one or more new substances are formed with different properties. The atoms are rearranged.\n\nExamples: wood burning, iron rusting, a cake baking, an egg frying and milk going sour. Chemical changes are usually hard or impossible to reverse: you cannot unfry an egg.',
      ],
      { pic: 'cooking' },
    ),
    pg(
      ['Tekens van ’n reaksie', 'Signs of a reaction'],
      [
        'Tekens dat ’n chemiese reaksie gebeur: ’n blywende kleurverandering, borrels van ’n nuwe gas, hitte of lig, ’n nuwe reuk, of ’n vaste stof wat in ’n vloeistof vorm.\n\nWees versigtig: een teken is nie altyd genoeg nie. Kokende water borrel ook, maar die borrels is waterdamp. Dit is ’n fisiese verandering. Vra: is daar ’n nuwe stof?',
        'Signs that a chemical reaction is happening: a lasting colour change, bubbles of a new gas, heat or light, a new smell, or a solid forming in a liquid.\n\nBe careful: one sign is not always enough. Boiling water also bubbles, but the bubbles are water vapour. That is a physical change. Ask: is there a new substance?',
      ],
      { pic: 'bubbles', fun: ['As jy asyn by bakpoeier gooi, borrel dit hewig: ’n nuwe gas, koolstofdioksied, ontstaan.', 'If you pour vinegar onto baking soda it fizzes strongly: a new gas, carbon dioxide, is made.'] },
    ),
    pg(
      ['Verbranding en roes', 'Burning and rusting'],
      [
        'Vuur het drie dinge nodig: brandstof, suurstof en hitte (die vuurdriehoek). Haal jy een weg, dooi die vuur uit. ’n Brandkombers neem die suurstof weg.\n\nRoes ontstaan wanneer yster met suurstof en water reageer en ysteroksied vorm. Dit gebeur stadig. Sout versnel roes, daarom roes karre by die kus vinniger. Geverfde of gegalvaniseerde yster (met ’n sinklaag, soos sinkdakke) roes minder.',
        'Fire needs three things: fuel, oxygen and heat (the fire triangle). Remove one and the fire goes out. A fire blanket takes away the oxygen.\n\nRust forms when iron reacts with oxygen and water to form iron oxide. This happens slowly. Salt speeds up rusting, which is why cars rust faster at the coast. Painted or galvanised iron (with a zinc coating, like corrugated roofs) rusts less.',
      ],
      {
        diagram: {
          svg: fireSvg,
          parts: [
            part('heat', 200, 125, ['Hitte', 'Heat'], ['Genoeg hitte laat die brandstof so warm word dat dit begin reageer.', 'Enough heat makes the fuel hot enough to start reacting.']),
            part('fuel', 150, 235, ['Brandstof', 'Fuel'], ['Iets wat kan brand, soos hout, gas of olie.', 'Something that can burn, such as wood, gas or oil.']),
            part('oxygen', 251, 225, ['Suurstof', 'Oxygen'], ['Brand moet met suurstof reageer. Lug is omtrent ’n vyfde suurstof.', 'Burning needs to react with oxygen. Air is about one fifth oxygen.']),
          ],
        },
      },
    ),
    pg(
      ['Niks verdwyn nie', 'Nothing disappears'],
      [
        'By ’n chemiese reaksie word atome herrangskik, nie vernietig nie. Die totale massa bly dieselfde.\n\nBrand ’n kers, lyk dit of die was verdwyn, maar dit het in koolstofdioksied en waterdamp verander wat in die lug versprei. Hou jy ’n koue glas bo die vlam, vorm waterdruppels daarop.\n\nIn woorde: metaan + suurstof → koolstofdioksied + water. Die massa van links is gelyk aan die massa van regs.',
        'In a chemical reaction atoms are rearranged, not destroyed. The total mass stays the same.\n\nWhen a candle burns, the wax seems to vanish, but it has turned into carbon dioxide and water vapour that spread into the air. Hold a cold glass above the flame and water droplets form on it.\n\nIn words: methane + oxygen → carbon dioxide + water. The mass on the left equals the mass on the right.',
      ],
      { pic: 'candle', fun: ['Staalwol wat brand, word swaarder, want dit voeg suurstof uit die lug by.', 'Steel wool that burns gets heavier, because it adds oxygen from the air.'] },
    ),
  ],
  asks: [
    q(1, ['Watter een is ’n fisiese verandering?', 'Which one is a physical change?'], ['Ys wat smelt', 'Ice melting'], [['Hout wat brand', 'Wood burning'], ['Yster wat roes', 'Iron rusting'], ['’n Koek wat bak', 'A cake baking']], ['By smelt ontstaan geen nuwe stof nie.', 'Melting makes no new substance.']),
    q(1, ['’n Spyker buite word bruin en growwerig. Wat is dit?', 'A nail left outside turns brown and flaky. What is this?'], ['’n Chemiese verandering', 'A chemical change'], [['’n Fisiese verandering', 'A physical change'], ['’n Verandering van toestand', 'A change of state'], ['Oplos', 'Dissolving']], ['Yster het met suurstof en water gereageer en roes gevorm.', 'The iron reacted with oxygen and water and formed rust.']),
    q(1, ['Wat is die belangrikste teken van ’n chemiese verandering?', 'What is the most important sign of a chemical change?'], ['’n Nuwe stof ontstaan', 'A new substance is formed'], [['Die stof verander van vorm', 'The substance changes shape'], ['Die stof word kleiner', 'The substance gets smaller'], ['Die stof is koud', 'The substance is cold']], ['Chemiese verandering maak nuwe stowwe.', 'Chemical change makes new substances.']),
    q(1, ['Brand is ’n …', 'Burning is a …'], ['chemiese verandering', 'chemical change'], [['fisiese verandering', 'physical change'], ['verandering van toestand', 'change of state'], ['mengsel', 'mixture']], ['Dit maak nuwe stowwe soos CO₂.', 'It makes new substances such as CO₂.']),
    q(2, ['Melk word suur. Watter soort verandering is dit?', 'Milk goes sour. What kind of change is it?'], ['Chemies', 'Chemical'], [['Fisies', 'Physical'], ['Oplossing', 'Dissolving'], ['Smelting', 'Melting']], ['Nuwe stowwe gee die suur smaak en reuk.', 'New substances give the sour taste and smell.']),
    q(2, ['Suiker word in tee geroer. Dit is ’n …', 'Sugar is stirred into tea. This is a …'], ['fisiese verandering, want jy kan die suiker deur verdamping van die tee terugkry', 'physical change, because you can get the sugar back by evaporating the tea'], [['chemiese verandering, want die suiker verdwyn en is nie weer sigbaar nie', 'chemical change, because the sugar disappears and cannot be seen again'], ['chemiese verandering, want die hitte van die tee breek die suiker uitmekaar', 'chemical change, because heat from the hot tea breaks the sugar apart'], ['verandering wat nie omgekeer kan word nadat die suiker opgelos het nie', 'change that cannot be reversed once the sugar has dissolved']], ['Die suiker is nie in ’n nuwe stof verander nie.', 'The sugar has not turned into a new substance.']),
    q(2, ['Watter een is gewoonlik NIE ’n teken van ’n chemiese verandering NIE?', 'Which one is usually NOT a sign of a chemical change?'], ['’n Verandering van vorm', 'A change of shape'], [['Borrels van ’n nuwe gas', 'Bubbles of a new gas'], ['’n Nuwe reuk', 'A new smell'], ['’n Blywende kleurverandering', 'A lasting colour change']], ['’n Vorm verander ook by fisiese verandering.', 'Shape also changes in physical changes.']),
    q(2, ['Wat het vuur nodig?', 'What does fire need?'], ['Brandstof, suurstof en hitte', 'Fuel, oxygen and heat'], [['Water, wind en droë hout', 'Water, wind and dry wood'], ['Rook, as en brandende vlamme', 'Smoke, ash and burning flames'], ['Metaal, lug en helder lig', 'Metal, air and bright light']], ['Haal een weg en die vuur gaan dood.', 'Remove one and the fire goes out.']),
    q(2, ['Wat is nodig dat yster roes?', 'What is needed for iron to rust?'], ['Suurstof en water', 'Oxygen and water'], [['Net stikstof uit die lug', 'Only nitrogen from the air'], ['Net droë lug sonder water', 'Only dry air with no water'], ['Hout en baie vuur', 'Wood and a lot of fire']], ['Beide suurstof en water is nodig.', 'Both oxygen and water are needed.']),
    q(2, ['Wat is roes?', 'What is rust?'], ['Ysteroksied, ’n nuwe stof', 'Iron oxide, a new substance'], [['Yster wat gesmelt en weer gestol het', 'Iron that has melted and set again'], ['Yster wat in die reënwater opgelos het', 'Iron that has dissolved in the rainwater'], ['Vuil wat op die yster opgehoop het', 'Dirt that has built up on the iron']], ['Yster het met suurstof gereageer.', 'The iron has reacted with oxygen.']),
    q(3, ['Kokende water borrel. Is dit ’n chemiese verandering?', 'Boiling water bubbles. Is it a chemical change?'], ['Nee, die borrels is waterdamp: dieselfde stof', 'No, the bubbles are water vapour: the same substance'], [['Ja, borrels wys altyd dat ’n reaksie plaasvind', 'Yes, bubbles always show that a reaction is happening'], ['Ja, want hitte is betrokke by die vorming van die borrels', 'Yes, because heat is involved in making the bubbles'], ['Ja, want die water word ’n nuwe gas wat lug genoem word', 'Yes, because the water turns into a new gas called air']], ['Verdamping is fisies.', 'Evaporation is physical.']),
    q(3, ['Hoekom roes karre by die kus vinniger?', 'Why do cars rust faster at the coast?'], ['Sout in die lug versnel roes', 'Salt in the air speeds up rusting'], [['Daar is meer vuur', 'There is more fire'], ['Seewater is ’n suur wat metaal smelt', 'Seawater is an acid that melts metal'], ['Karre is swaarder by die kus', 'Cars are heavier at the coast']], ['Sout laat yster vinniger met suurstof en water reageer.', 'Salt makes iron react faster with oxygen and water.']),
    q(3, ['’n Pan olie vang vuur. ’n Brandkombers dooi dit. Watter deel van die vuurdriehoek is weggeneem?', 'A pan of oil catches fire. A fire blanket puts it out. Which part of the fire triangle is removed?'], ['Suurstof', 'Oxygen'], [['Brandstof (die olie)', 'Fuel (the oil)'], ['Hitte van die stoof', 'Heat from the stove'], ['Rook van die olie', 'Smoke from the oil']], ['Die kombers keer lug weg.', 'The blanket keeps the air away.']),
    q(3, ['Gegalvaniseerde sinkdakke roes stadiger. Hoekom?', 'Galvanised corrugated roofs rust more slowly. Why?'], ['Die sinklaag hou suurstof en water van die yster weg', 'The zinc layer keeps oxygen and water away from the iron'], [['Sink is swaarder as yster en druk die roes uit die dak', 'Zinc is heavier than iron and presses the rust out of the roof'], ['Sink verander die yster daaronder in ’n harder metaal', 'Zinc turns the iron underneath into a harder metal'], ['Daar is geen yster in die dak nie, net sink deurgaans', 'There is no iron in the roof, only zinc all the way through']], ['Roes het yster, suurstof en water nodig.', 'Rust needs iron, oxygen and water.']),
    q(3, ['Asyn borrel op bakpoeier. Wat wys dit?', 'Vinegar fizzes on baking soda. What does this show?'], ['’n Nuwe gas ontstaan: ’n chemiese reaksie', 'A new gas is formed: a chemical reaction'], [['Die bakpoeier kook en borrel in die asyn op', 'The baking soda is boiling in the vinegar'], ['Die asyn verdamp baie vinnig', 'The vinegar is evaporating very quickly'], ['Die bakpoeier smelt in die asyn weg', 'The baking soda is melting in the vinegar']], ['Die gas is koolstofdioksied.', 'The gas is carbon dioxide.']),
    q(3, ['Watter verandering is die maklikste om om te keer?', 'Which change is easiest to reverse?'], ['Water vries', 'Freezing water'], [['’n Eier braai', 'Frying an egg'], ['Papier brand', 'Burning paper'], ['’n Spyker roes', 'A nail rusting']], ['Smelt jy die ys, kry jy dieselfde water terug.', 'Melt the ice and you get the same water back.']),
    q(4, ['Bakpoeier en asyn word in ’n oop koppie op ’n skaal gemeng. Die lesing daal. Hoekom?', 'Baking soda and vinegar are mixed in an open cup on a scale. The reading drops. Why?'], ['Die CO₂-gas ontsnap in die lug; geen massa word vernietig nie', 'The CO₂ gas escapes into the air; no mass is destroyed'], [['Daar word altyd massa vernietig wanneer ’n reaksie borrels van gas maak', 'Mass is always destroyed when a reaction makes bubbles of gas'], ['Bakpoeier word ligter wanneer dit met asyn nat word', 'Baking soda gets lighter when it is wet with vinegar'], ['Die skaal hou op werk wanneer daar borrels is', 'The scale stops working when there are bubbles']], ['Massa is steeds behoue, mits jy die gas ook weeg.', 'Mass is conserved, provided you also weigh the gas.']),
    q(4, ['Staalwol word verbrand en weeg daarna meer. Hoekom?', 'Steel wool is burnt and weighs more afterwards. Why?'], ['Die yster het met suurstof uit die lug verbind', 'The iron has combined with oxygen from the air'], [['Massa groei vanself wanneer iets warm gemaak word', 'Mass grows by itself whenever something is heated up'], ['Die vuur het ekstra yster uit niks gemaak', 'The fire made extra iron out of nothing'], ['Hitte het gewig en voeg dit by die staalwol', 'Heat has weight and it adds to the steel wool']], ['Yster + suurstof → ysteroksied.', 'Iron + oxygen → iron oxide.']),
    q(4, ['Waarheen gaan die was van ’n kers wat brand?', 'Where does the wax of a burning candle go?'], ['Dit word koolstofdioksied en waterdamp in die lug', 'It becomes carbon dioxide and water vapour in the air'], [['Dit verdwyn heeltemal sodra die kers tot onder toe afbrand', 'It vanishes completely as the candle burns down'], ['Dit verander in yster wat in die kershouer agterbly', 'It turns into iron that stays behind in the holder'], ['Dit word klein stukkies was wat in die vlam agterbly', 'It becomes tiny pieces of wax that stay behind in the flame']], ['Die gasse kan jy nie sien nie, maar hulle het massa.', 'You cannot see the gases but they have mass.']),
    q(4, ['By ’n kers smelt die was bo-aan en die lont brand. Watter een is fisies en watter chemies?', 'At a candle the wax melts at the top and the wick burns. Which is physical and which chemical?'], ['Smelt is fisies; brand is chemies', 'Melting is physical; burning is chemical'], [['Albei is fisies, want net hitte word gebruik', 'Both are physical, because only heat is used'], ['Albei is chemies, want die kers verander in albei', 'Both are chemical, because the candle changes in both'], ['Albei is chemies', 'Both are chemical']], ['Brand maak nuwe stowwe; smelt nie.', 'Burning makes new substances; melting does not.']),
    q(4, ['Hoekom kan jy nie ’n gebraaide eier ongebraai maak nie?', 'Why can you not unfry a fried egg?'], ['Nuwe stowwe het ontstaan wat nie deur afkoel terugverander nie', 'New substances formed that do not change back by cooling'], [['Die eier het eenvoudig koud geword en kan nie weer vars word nie', 'The egg has simply gone cold and cannot be made fresh again'], ['Die eier het in die lug verdamp terwyl dit gebraai is', 'The egg has evaporated into the air as it fried'], ['Die eier het net van vorm verander, soos gesmelte was', 'The egg has only changed shape, like melted wax']], ['Chemiese veranderinge is gewoonlik nie omkeerbaar nie.', 'Chemical changes are usually not reversible.']),
    q(5, ['16 g metaan brand met 64 g suurstof en gee 44 g CO₂. Hoeveel gram water word gevorm?', '16 g of methane burns with 64 g of oxygen and gives 44 g of CO₂. How many grams of water are formed?'], ['36 g', '36 g'], [['20 g', '20 g'], ['44 g', '44 g'], ['80 g', '80 g']], ['Voor: 16 + 64 = 80 g; dus water = 80 − 44 = 36 g.', 'Before: 16 + 64 = 80 g; so water = 80 − 44 = 36 g.']),
    q(5, ['Vier spykers: A droë lug, B gekookte water met olie bo-op, C water en lug, D sout water en lug. Watter roes die vinnigste?', 'Four nails: A dry air, B boiled water with oil on top, C water and air, D salty water and air. Which rusts fastest?'], ['D', 'D'], [['A', 'A'], ['B', 'B'], ['C', 'C']], ['Dit het suurstof, water én sout.', 'It has oxygen, water and salt.']),
    q(5, ['Jy hou ’n koue glas bo ’n brandende kers en waterdruppels vorm aan die glas. Wat wys dit?', 'You hold a cold glass over a burning candle and water droplets form on the glass. What does this show?'], ['Brand maak waterdamp, wat as druppels op die koue glas kondenseer', 'Burning makes water vapour, which condenses on the cold glass as droplets'], [['Die glas self maak water wanneer dit koud word', 'The glass itself makes water when it gets cold'], ['Die vlam is nat en drup op die glas', 'The flame is wet and drips onto the glass'], ['Die kers het water in die was gehou en skei dit nou as druppels uit', 'The candle held water inside the wax and now releases it as drops']], ['Waterdamp is een van die produkte van brand.', 'Water vapour is one of the products of burning.']),
  ],
};

// ---------- Unit 7: elements and the periodic table ----------
const tableSvg = (() => {
  const rows: Array<Array<[number, string]>> = [
    [[0, 'n'], [7, 'g']],
    [[0, 'm'], [1, 'm'], [2, 'x'], [3, 'n'], [4, 'n'], [5, 'n'], [6, 'n'], [7, 'g']],
    [[0, 'm'], [1, 'm'], [2, 'm'], [3, 'x'], [4, 'n'], [5, 'n'], [6, 'n'], [7, 'g']],
    [[0, 'm'], [1, 'm']],
  ];
  const fill: Record<string, string> = { m: '#f6c177', n: '#a5d6a7', x: '#ffe082', g: '#ce93d8' };
  let s = '';
  rows.forEach((r, ri) => r.forEach(([c, t]) => { s += `<rect x="${40 + c * 40}" y="${50 + ri * 44}" width="40" height="44" fill="${fill[t]}" stroke="#333" stroke-width="2"/>`; }));
  return s;
})();

const U7: Unit = {
  id: 'sci-elements',
  title: B('Elemente en die periodieke tabel', 'Elements and the periodic table'),
  blurb: B('Die “kaart” van al die stowwe waaruit alles gemaak is.', 'The “map” of all the substances everything is made of.'),
  pic: 'puzzle-piece',
  ages: ['9-11'],
  caps: [{ grade: 5, term: 2, subject: 'Natural Sciences and Technology', topic: 'Matter and Materials: Metals and non-metals' }],
  pages: [
    pg(
      ['Simbole vir elemente', 'Symbols for elements'],
      [
        'Daar is 118 bekende elemente. Elk het ’n simbool van een of twee letters. Die eerste letter is ’n hoofletter, die tweede ’n kleinletter: H vir waterstof, C vir koolstof, Ca vir kalsium.\n\nSommige simbole kom van ou Latynse name: Na is natrium, Fe is yster (ferrum), Au is goud (aurum) en Ag is silwer (argentum). Natrium se Engelse naam is sodium.',
        'There are 118 known elements. Each has a symbol of one or two letters. The first letter is a capital, the second a small letter: H for hydrogen, C for carbon, Ca for calcium.\n\nSome symbols come from old Latin names: Na is sodium (natrium), Fe is iron (ferrum), Au is gold (aurum) and Ag is silver (argentum).',
      ],
      { pic: 'nerd-face', fun: ['Suid-Afrika is die grootste produsent van platinum ter wêreld, meestal uit die Bosveld.', 'South Africa is the world’s largest producer of platinum, mostly from the Bushveld.'] },
    ),
    pg(
      ['Die periodieke tabel', 'The periodic table'],
      [
        'Die periodieke tabel rangskik elemente volgens atoomgetal (die getal protone). Die eerste 20 is: H, He, Li, Be, B, C, N, O, F, Ne, Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca.\n\nOranje blokkies is metale, groen nie-metale, geel halfmetale (B, Si) en pers edelgasse.\n\nHorisontale rye is periodes. Vertikale kolomme is groepe, en elemente in dieselfde groep gedra hulle soortgelyk. Mendeleev het in 1869 gapings in sy tabel gelos vir elemente wat nog nie ontdek was nie, en dit was reg.',
        'The periodic table arranges elements by atomic number (the number of protons). The first 20 are: H, He, Li, Be, B, C, N, O, F, Ne, Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca.\n\nOrange boxes are metals, green non-metals, yellow semi-metals (B, Si) and purple noble gases.\n\nHorizontal rows are periods. Vertical columns are groups, and elements in the same group behave in similar ways. In 1869 Mendeleev left gaps in his table for elements not yet discovered, and he was right.',
      ],
      {
        diagram: {
          svg: tableSvg,
          parts: [
            part('h', 60, 72, ['Waterstof (H)', 'Hydrogen (H)'], ['Atoomgetal 1: die ligste element en ’n gas.', 'Atomic number 1: the lightest element, a gas.']),
            part('he', 340, 72, ['Helium (He)', 'Helium (He)'], ['Atoomgetal 2, ’n edelgas.', 'Atomic number 2, a noble gas.']),
            part('c', 180, 116, ['Koolstof (C)', 'Carbon (C)'], ['Atoomgetal 6, ’n nie-metaal. Alle lewe is op koolstof gebou.', 'Atomic number 6, a non-metal. All life is built on carbon.']),
            part('na', 60, 160, ['Natrium (Na)', 'Sodium (Na)'], ['Atoomgetal 11, ’n sagte, baie reaktiewe metaal.', 'Atomic number 11, a soft, very reactive metal.']),
            part('cl', 300, 160, ['Chloor (Cl)', 'Chlorine (Cl)'], ['Atoomgetal 17, ’n giftige groen gas (nie-metaal).', 'Atomic number 17, a poisonous green gas (non-metal).']),
            part('ca', 100, 204, ['Kalsium (Ca)', 'Calcium (Ca)'], ['Atoomgetal 20, ’n metaal in bene en tande.', 'Atomic number 20, a metal found in bones and teeth.']),
          ],
        },
      },
    ),
    pg(
      ['Metale en nie-metale', 'Metals and non-metals'],
      [
        'Meeste elemente is metale. Metale is blink, geleidend vir hitte en elektrisiteit, en kan met ’n hamer plat geslaan of in drade getrek word. Byna al die metale is vaste stowwe by kamertemperatuur; kwik is die uitsondering.\n\nNie-metale, soos swael en suurstof, is dof, breek maklik as hulle vas is, en gelei swak. Hulle kan gasse (suurstof), vaste stowwe (swael) of een vloeistof (broom) wees.\n\nIn die tabel is metale links en nie-metale regs.',
        'Most elements are metals. Metals are shiny, conduct heat and electricity, and can be hammered flat or drawn into wires. Almost all metals are solid at room temperature; mercury is the exception.\n\nNon-metals, such as sulphur and oxygen, are dull, break easily when solid, and conduct poorly. They can be gases (oxygen), solids (sulphur) or one liquid (bromine).\n\nIn the table metals are on the left and non-metals on the right.',
      ],
      { pic: 'wrench' },
    ),
    pg(
      ['Edelgasse', 'Noble gases'],
      [
        'Die laaste kolom bevat die edelgasse: helium, neon, argon en meer. Hulle reageer byna nooit met ander stowwe nie, want hul atome het ’n stabiele rangskikking van elektrone.\n\nDaarom is hulle nuttig: helium in ballonne (anders as waterstof brand dit nie), neon in gloeiende borde, en argon in gloeilampe, waar dit die warm draad teen brand beskerm.',
        'The last column contains the noble gases: helium, neon, argon and more. They almost never react with other substances, because their atoms have a stable arrangement of electrons.\n\nThat makes them useful: helium in balloons (unlike hydrogen it does not burn), neon in glowing signs, and argon in light bulbs, where it protects the hot filament from burning.',
      ],
      { pic: 'balloon' },
    ),
    pg(
      ['Families in die tabel', 'Families in the table'],
      [
        'Elemente in een groep is soos ’n familie. Die alkalimetale (Li, Na, K) is sagte metale wat hewig met water reageer en waterstofgas gee. Hoe laer in die groep, hoe heftiger die reaksie.\n\nDie halogene (F, Cl) is giftige, reaktiewe nie-metale. Natrium en chloor kom saam om tafelsout te maak.\n\nKen jy ’n element se plek, kan jy raai hoe dit gedra.',
        'Elements in one group are like a family. The alkali metals (Li, Na, K) are soft metals that react violently with water and give off hydrogen gas. The lower in the group, the more violent the reaction.\n\nThe halogens (F, Cl) are poisonous, reactive non-metals. Sodium and chlorine join to make table salt.\n\nIf you know an element’s place, you can guess how it behaves.',
      ],
      { pic: 'high-voltage' },
    ),
  ],
  asks: [
    q(1, ['Wat is die simbool vir suurstof?', 'What is the symbol for oxygen?'], ['O', 'O'], [['Ox', 'Ox'], ['Oy', 'Oy'], ['Og', 'Og']], ['Suurstof het die simbool O.', 'Oxygen’s symbol is O.']),
    q(1, ['Watter element het die simbool Na?', 'Which element has the symbol Na?'], ['Natrium', 'Sodium'], [['Stikstof', 'Nitrogen'], ['Neon', 'Neon'], ['Nikkel', 'Nickel']], ['Na kom van die Latynse natrium.', 'Na comes from the Latin natrium.']),
    q(1, ['Watter drie is edelgasse?', 'Which three are noble gases?'], ['Helium, neon en argon', 'Helium, neon and argon'], [['Suurstof, stikstof en chloor', 'Oxygen, nitrogen and chlorine'], ['Natrium, kalium en litium', 'Sodium, potassium and lithium'], ['Koolstof, silikon en swael', 'Carbon, silicon and sulphur']], ['Hulle staan in die laaste kolom van die tabel.', 'They stand in the last column of the table.']),
    q(1, ['Wat is metale gewoonlik?', 'What are metals usually like?'], ['Blink en goeie geleiers van beide hitte en elektrisiteit', 'Shiny and good conductors of both heat and electricity'], [['Dof en bros, en breek maklik wanneer jy hulle slaan', 'Dull and brittle, breaking easily when you hit them'], ['Meestal gasse by kamertemperatuur, soos suurstof', 'Mostly gases at room temperature, like oxygen'], ['Swak geleiers van hitte, soos hout of plastiek', 'Poor conductors of heat, such as wood or plastic']], ['Dit is die tipiese eienskappe van metale.', 'Those are the typical properties of metals.']),
    q(2, ['Waarvolgens is die periodieke tabel georden?', 'By what is the periodic table ordered?'], ['Atoomgetal (getal protone in elke atoom)', 'Atomic number (number of protons in each atom)'], [['Die kleur van elke element wanneer dit suiwer is', 'The colour of each element when it is pure'], ['Alfabetiese volgorde van die elementname', 'Alphabetical order of the element names'], ['Die jaar waarin elke element ontdek is', 'The year in which each element was first discovered']], ['Elke volgende element het een proton meer.', 'Each next element has one more proton.']),
    q(2, ['Watter simbool staan vir yster?', 'Which symbol stands for iron?'], ['Fe', 'Fe'], [['Ir', 'Ir'], ['In', 'In'], ['Fr', 'Fr']], ['Fe kom van ferrum.', 'Fe comes from ferrum.']),
    q(2, ['Watter een is ’n nie-metaal?', 'Which one is a non-metal?'], ['Swael', 'Sulfur'], [['Yster', 'Iron'], ['Natrium', 'Sodium'], ['Kalsium', 'Calcium']], ['Swael is dof en bros.', 'Sulfur is dull and brittle.']),
    q(2, ['Hoe heet die vertikale kolomme in die tabel?', 'What are the vertical columns in the table called?'], ['Groepe', 'Groups'], [['Periodes', 'Periods'], ['Rye', 'Rows'], ['Metale', 'Metals']], ['Oranje blokkies is metale, groen nie-metale, geel halfmetale (B, Si) en pers edelgasse.\n\nHorisontale rye is periodes.', 'Orange boxes are metals, green non-metals, yellow semi-metals (B, Si) and purple noble gases.\n\nHorizontal rows are periods.']),
    q(2, ['Hoekom is helium veiliger as waterstof in partytjie-ballonne?', 'Why is helium safer than hydrogen in party balloons?'], ['Helium brand nie, maar waterstof wel', 'Helium does not burn, but hydrogen does'], [['Helium is swaarder as lug, so die ballon bly laag', 'Helium is heavier than air, so the balloon stays low'], ['Helium is ’n vloeistof, so dit kan nie brand nie', 'Helium is a liquid, so it cannot catch fire'], ['Helium is ’n metaal wat nie met die ballon reageer nie', 'Helium is a metal that does not react with the balloon']], ['Edelgasse reageer byna nooit.', 'Noble gases almost never react.']),
    q(2, ['Watter element het atoomgetal 8?', 'Which element has atomic number 8?'], ['Suurstof', 'Oxygen'], [['Koolstof', 'Carbon'], ['Stikstof', 'Nitrogen'], ['Fluoor', 'Fluorine']], ['Die volgorde is H, He, Li, Be, B, C, N, O.', 'The order is H, He, Li, Be, B, C, N, O.']),
    q(3, ['Natrium het atoomgetal 11. Hoeveel protone het ’n natriumatoom?', 'Sodium has atomic number 11. How many protons does a sodium atom have?'], ['11', '11'], [['1', '1'], ['23', '23'], ['10', '10']], ['Atoomgetal = getal protone.', 'Atomic number = number of protons.']),
    q(3, ['Watter edelgas word in gloeiende borde gebruik?', 'Which noble gas is used in glowing signs?'], ['Neon', 'Neon'], [['Helium', 'Helium'], ['Chloor', 'Chlorine'], ['Suurstof', 'Oxygen']], ['Neon gloei wanneer elektrisiteit daardeur gaan.', 'Neon glows when electricity passes through it.']),
    q(3, ['’n Blink vaste stof geleer elektrisiteit en kan plat geslaan word. Dit is …', 'A shiny solid conducts electricity and can be hammered flat. It is …'], ['’n metaal', 'a metal'], [['’n nie-metaal', 'a non-metal'], ['’n edelgas', 'a noble gas'], ['’n mengsel', 'a mixture']], ['Dit is metaaleienskappe.', 'Those are metal properties.']),
    q(3, ['Watter twee elemente is in dieselfde groep en reageer dus eenders?', 'Which two elements are in the same group and so react in similar ways?'], ['Natrium en kalium, albei sagte metale', 'Sodium and potassium, both soft metals'], [['Natrium en chloor, wat sout maak', 'Sodium and chlorine, which make salt'], ['Koolstof en neon, albei in die tweede ry', 'Carbon and neon, both in the second row'], ['Helium en suurstof, albei gasse', 'Helium and oxygen, which are both gases']], ['Albei is alkalimetale.', 'Both are alkali metals.']),
    q(3, ['’n Vaste stof is dof, bros en geleer nie elektrisiteit nie. Waar in die tabel is dit waarskynlik?', 'A solid is dull, brittle and does not conduct electricity. Where in the table is it most likely?'], ['Regs in die tabel', 'On the right of the table'], [['Heel links in die tabel', 'On the far left of the table'], ['In ’n aparte boks onder die tabel', 'In a separate box below the table'], ['Dit kan nêrens wees nie', 'It cannot be anywhere']], ['Nie-metale is aan die regterkant.', 'Non-metals are on the right.']),
    q(3, ['Chloor het atoomgetal 17. Hoeveel elektrone het ’n neutrale chlooratoom?', 'Chlorine has atomic number 17. How many electrons does a neutral chlorine atom have?'], ['17 elektrone', '17 electrons'], [['35 elektrone', '35 electrons'], ['8 elektrone', '8 electrons'], ['0 elektrone', '0 electrons']], ['Neutraal: ewe veel elektrone as protone.', 'Neutral: as many electrons as protons.']),
    q(4, ['Fluoor en chloor is in dieselfde groep. Chloor is ’n giftige, reaktiewe gas. Wat verwag jy van fluoor?', 'Fluorine and chlorine are in the same group. Chlorine is a poisonous, reactive gas. What do you expect of fluorine?', ], ['Ook ’n reaktiewe nie-metaal', 'Also a reactive non-metal'], [['’n Onreaktiewe edelgas', 'An unreactive noble gas'], ['’n Sagte metaal', 'A soft metal'], ['’n Vloeistof wat nie reageer nie', 'A liquid that does not react']], ['Elemente in een groep gedra eenders.', 'Elements in one group behave alike.']),
    q(4, ['Element 19 is kalium, onder natrium in dieselfde groep. Wat verwag jy as dit in water gegooi word?', 'Element 19 is potassium, below sodium in the same group. What do you expect when it is dropped in water?'], ['’n Hewige reaksie, selfs heftiger as natrium s’n', 'A violent reaction, even fiercer than sodium’s'], [['Glad niks nie, omdat dit gedra soos ’n edelgas', 'Nothing at all, because it is like a noble gas'], ['Dit los stil en stadig op, soos sout in die water', 'It dissolves quietly and slowly, like salt does'], ['Dit sink na die bodem van die water soos ’n klip', 'It sinks to the bottom of the water like a stone']], ['Heftiger laer in die alkalimetaalgroep.', 'More violent lower down the alkali metal group.']),
    q(4, ['Hoeveel elemente is daar van natrium tot argon (periode 3)?', 'How many elements are there from sodium to argon (period 3)?'], ['8', '8'], [['6', '6'], ['10', '10'], ['18', '18']], ['Na, Mg, Al, Si, P, S, Cl, Ar.', 'Na, Mg, Al, Si, P, S, Cl, Ar.']),
    q(4, ['Elemente met atoomgetal 2, 10 en 18 is almal gasse wat byna nie reageer nie. Wat is die gevolgtrekking?', 'The elements with atomic numbers 2, 10 and 18 are all gases that hardly react. What is the conclusion?'], ['Hulle is edelgasse in dieselfde groep', 'They are noble gases in the same group'], [['Hulle is alkalimetale in dieselfde groep', 'They are alkali metals in the same group'], ['Hulle is verbindings van dieselfde twee elemente', 'They are compounds of the same two elements'], ['Hulle is net toevallig soortgelyk, met niks in gemeen nie', 'They are similar only by chance, with nothing in common']], ['He, Ne en Ar is die eerste drie edelgasse.', 'He, Ne and Ar are the first three noble gases.']),
    q(4, ['Hoekom het Mendeleev gapings in sy tabel gelos?', 'Why did Mendeleev leave gaps in his table?'], ['Hy het voorspel dat onbekende elemente daar sou pas', 'He predicted that unknown elements would fit there'], [['Hy het sommige elemente vergeet en nooit weer bygevoeg nie', 'He forgot some elements and never went back to add them'], ['Hy kon die elemente nie verder as daardie punt tel nie', 'He could not count the elements any further than that'], ['Die gapings was vir edelgasse wat nie bestaan nie', 'The gaps were for noble gases that do not exist']], ['Later ontdekte elemente het in die gapings gepas.', 'Later discovered elements fitted into the gaps.']),
    q(5, ['Aluminium het atoomgetal 13 en 14 neutrone. Hoeveel deeltjies is in sy kern?', 'Aluminium has atomic number 13 and 14 neutrons. How many particles are in its nucleus?'], ['27', '27'], [['13', '13'], ['14', '14'], ['40', '40']], ['13 protone + 14 neutrone.', '13 protons + 14 neutrons.']),
    q(5, ['’n Element is ’n sagte metaal in periode 3, groep 1 en reageer hewig met water. Watter een is dit?', 'An element is a soft metal in period 3, group 1 and reacts violently with water. Which one is it?'], ['Natrium', 'Sodium'], [['Litium', 'Lithium'], ['Kalium', 'Potassium'], ['Magnesium', 'Magnesium']], ['Periode 3, groep 1 is natrium (atoomgetal 11).', 'Period 3, group 1 is sodium (atomic number 11).']),
    q(5, ['Argon word in gloeilampe gebruik. Wat is die rede?', 'Argon is used in light bulbs. What is the reason?'], ['Dit reageer nie met die warm draad nie, so dit brand nie op of breek nie', 'It does not react with the hot wire, so the wire does not burn up or break'], [['Dit gee die lig sy warm geel kleur en maak die lig baie helderder', 'It gives the light its warm yellow colour and makes the light brighter'], ['Dit is ligter as lug en laat die lamp dryf en koud bly', 'It is lighter than air and makes the bulb float and stay cool'], ['Dit hou die lamp koud sodat die glas nie bars nie', 'It keeps the bulb cold so that the glass does not crack']], ['Suurstof sou die draad laat brand; argon doen dit nie.', 'Oxygen would make the wire burn; argon does not.']),
  ],
};

export const UNITS_SCIENCE1: Unit[] = [U1, U2, U3, U4, U5, U6, U7];
