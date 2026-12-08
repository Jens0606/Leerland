// Science and technology for Grade R to Grade 5 (CAPS Natural Sciences and Technology).
import { F, T, type Topic } from '../knowledge-kit';

export const SCIENCE: Topic = {
  id: 'science',
  tap: 'knowTap',
  what: 'knowWhat',
  things: [
    T('magnet', 'magnet', 'magneet', 'magnet'),
    T('battery', 'battery', 'battery', 'battery'),
    T('bulb', 'light-bulb', 'gloeilamp', 'light bulb'),
    T('thermometer', 'thermometer', 'termometer', 'thermometer'),
    T('ice', 'ice', 'ysblokkie', 'ice cube'),
    T('fire', 'fire', 'vuur', 'fire'),
    T('drop', 'droplet', 'waterdruppel', 'water drop'),
    T('sun', 'sun', 'son', 'sun'),
    T('snowflake', 'snowflake', 'sneeuvlokkie', 'snowflake'),
    T('candle', 'candle', 'kers', 'candle'),
    T('torch', 'flashlight', 'flitslig', 'torch'),
    T('hammer', 'hammer', 'hamer', 'hammer'),
    T('spanner', 'wrench', 'moersleutel', 'spanner'),
    T('screwdriver', 'screwdriver', 'skroewedraaier', 'screwdriver'),
    T('gear', 'gear', 'tandrat', 'cog'),
    T('axe', 'axe', 'byl', 'axe'),
    T('bell', 'bell', 'klokkie', 'bell'),
    T('rainbow', 'rainbow', 'reënboog', 'rainbow'),
    T('scissors', 'scissors', 'skêr', 'scissors'),
    T('compass', 'compass', 'kompas', 'compass'),
    T('scale', 'balance-scale', 'weegskaal', 'balance scale'),
    T('magnifier', 'magnifying-glass-tilted-left', 'vergrootglas', 'magnifying glass'),
    T('microscope', 'microscope', 'mikroskoop', 'microscope'),
    T('telescope', 'telescope', 'teleskoop', 'telescope'),
    T('bicycle', 'bicycle', 'fiets', 'bicycle'),
    T('wheel', 'wheel', 'wiel', 'wheel'),
    T('parachute', 'parachute', 'valskerm', 'parachute'),
    T('umbrella', 'umbrella-with-rain-drops', 'sambreel', 'umbrella'),
    T('extinguisher', 'fire-extinguisher', 'brandblusser', 'fire extinguisher'),
    T('plug', 'electric-plug', 'prop', 'plug'),
    T('brick', 'brick', 'baksteen', 'brick'),
    T('rock', 'rock', 'klip', 'rock'),
    T('wood', 'wood', 'hout', 'wood'),
    T('television', 'television', 'televisie', 'television'),
    T('radio', 'radio', 'radio', 'radio'),
    T('phone', 'mobile-phone', 'selfoon', 'cellphone'),
    T('soap', 'soap', 'seep', 'soap'),
  ],
  facts: [
    // changes
    F('change', 'Wat doen ys in die warm son?', 'What does ice do in the hot sun?', 'dit smelt', 'it melts'),
    F('change', 'Wat doen water in \'n vrieskas?', 'What does water do in a freezer?', 'dit vries', 'it freezes'),
    F('change', 'Wat gebeur met \'n plas water op \'n warm dag?', 'What happens to a puddle on a hot day?', 'dit verdamp', 'it evaporates'),
    F('change', 'Wat doen stoom teen \'n koue venster?', 'What does steam do on a cold window?', 'dit kondenseer', 'it condenses', true),
    F('change', 'Wat doen suiker in warm tee?', 'What does sugar do in hot tea?', 'dit los op', 'it dissolves'),
    F('change', 'Wat doen hout in \'n vuur?', 'What does wood do in a fire?', 'dit brand', 'it burns'),
    F('change', 'Wat doen waterdamp in die lug teen \'n koue glas?', 'What does water vapour in the air do on a cold glass?', 'dit kondenseer', 'it condenses', true),

    // tools and instruments
    F('use', 'Wat gebruik ons om te meet hoe warm iets is?', 'What do we use to measure how hot something is?', '\'n termometer', 'a thermometer'),
    F('use', 'Wat gebruik ons om te meet hoe swaar iets is?', 'What do we use to measure how heavy something is?', '\'n skaal', 'a scale'),
    F('use', 'Wat gebruik ons om klein goggas groter te sien?', 'What do we use to see small bugs bigger?', '\'n vergrootglas', 'a magnifying glass'),
    F('use', 'Wat gebruik ons om baie klein dinge soos selle te sien?', 'What do we use to see tiny things like cells?', '\'n mikroskoop', 'a microscope', true),
    F('use', 'Wat gebruik ons om die maan van nader te sien?', 'What do we use to look closely at the moon?', '\'n teleskoop', 'a telescope'),
    F('use', 'Wat gebruik ons om \'n spyker in te slaan?', 'What do we use to hit a nail in?', '\'n hamer', 'a hammer'),
    F('use', 'Wat gebruik ons om papier te sny?', 'What do we use to cut paper?', '\'n skêr', 'scissors'),
    F('use', 'Wat gebruik ons om in die donker te sien?', 'What do we use to see in the dark?', '\'n flitslig', 'a torch'),
    F('use', 'Wat gebruik ons om ysterspelde op te tel?', 'What do we use to pick up iron pins?', '\'n magneet', 'a magnet'),
    F('use', 'Wat gebruik ons om te wys waar noord is?', 'What do we use to show where north is?', '\'n kompas', 'a compass'),
    F('use', 'Wat hou ons kop droog in die reën?', 'What keeps our head dry in the rain?', '\'n sambreel', 'an umbrella'),

    // simple circuits
    F('circuit', 'Watter deel gee krag aan \'n stroombaan?', 'Which part gives power to a circuit?', 'die battery', 'the battery'),
    F('circuit', 'Watter deel in \'n stroombaan gee lig?', 'Which part of a circuit gives light?', 'die gloeilamp', 'the bulb'),
    F('circuit', 'Watter deel skakel \'n stroombaan aan en af?', 'Which part switches a circuit on and off?', 'die skakelaar', 'the switch'),
    F('circuit', 'Wat dra elektrisiteit van die battery na die gloeilamp?', 'What carries electricity from the battery to the bulb?', 'die draad', 'the wire'),
    F('circuit', 'Watter deel laat \'n speelgoedmotortjie ry?', 'Which part makes a toy car drive?', 'die motor', 'the motor'),
    F('circuit', 'Watter deel in \'n stroombaan maak \'n geluid?', 'Which part of a circuit makes a sound?', 'die zoemer', 'the buzzer', true),
    F('circuit', 'Die gloeilamp brand net as die stroombaan … is.', 'The bulb only shines if the circuit is …', 'toe', 'closed', true),
    F('circuit', 'As daar \'n gaping in die stroombaan is, is dit …', 'If there is a gap in the circuit, it is …', 'oop', 'open', true),

    // materials
    F('material', 'Waarvan is \'n venster gemaak?', 'What is a window made of?', 'glas', 'glass'),
    F('material', 'Waarvan is \'n fietsband gemaak?', 'What is a bicycle tyre made of?', 'rubber', 'rubber'),
    F('material', 'Wat kry ons van \'n skaap om \'n warm trui te brei?', 'What do we get from a sheep to knit a warm jersey?', 'wol', 'wool'),
    F('material', 'Waarvan is \'n spyker gemaak?', 'What is a nail made of?', 'metaal', 'metal'),
    F('material', 'Watter materiaal laat elektrisiteit deur?', 'Which material lets electricity flow through?', 'metaal', 'metal', true),
    F('material', 'Waarvan word bakstene gemaak?', 'What are bricks made from?', 'klei', 'clay'),
    F('material', 'Wat maak ons van bome om op te skryf?', 'What do we make from trees to write on?', 'papier', 'paper'),
    F('material', 'Waarvan is \'n pakkie-sak by die winkel gemaak?', 'What is a shopping bag from the shop made of?', 'plastiek', 'plastic'),

    // properties
    F('prop', '\'n Reënjas hou water uit. Dit is …', 'A raincoat keeps water out. It is …', 'waterdig', 'waterproof'),
    F('prop', '\'n Spons suig water op. Dit is …', 'A sponge soaks up water. It is …', 'absorberend', 'absorbent', true),
    F('prop', 'Ons kan duidelik deur glas sien. Dit is …', 'We can see clearly through glass. It is …', 'deurskynend', 'transparent', true),
    F('prop', 'Berypte glas laat lig deur, maar ons sien nie duidelik nie. Dit is …', 'Frosted glass lets light through, but we cannot see clearly. It is …', 'halfdeurskynend', 'translucent', true),
    F('prop', '\'n Baksteenmuur laat geen lig deur nie. Dit is …', 'A brick wall lets no light through. It is …', 'ondeursigtig', 'opaque', true),
    F('prop', '\'n Rekker kan buig en rek. Dit is …', 'A rubber band can bend and stretch. It is …', 'buigbaar', 'flexible'),
    F('prop', '\'n Spieël het \'n blink oppervlak. Dit is …', 'A mirror has a bright surface. It is …', 'blink', 'shiny'),
    F('prop', 'Yster trek aan \'n magneet. Yster is …', 'Iron is pulled by a magnet. Iron is …', 'magneties', 'magnetic'),

    // magnets
    F('magnet', 'Wat doen die noordpool en die suidpool van twee magnete?', 'What do the north pole and the south pole of two magnets do?', 'trek mekaar nader', 'pull together'),
    F('magnet', 'Wat doen twee noordpole van magnete as jy hulle nader bring?', 'What do two north poles of magnets do when you bring them close?', 'stoot mekaar weg', 'push apart'),
    F('magnet', 'Hoe word die twee punte van \'n magneet genoem?', 'What are the two ends of a magnet called?', 'pole', 'poles'),
    F('magnet', 'Watter metaal trek \'n magneet aan?', 'Which metal does a magnet pull?', 'yster', 'iron'),
    F('magnet', 'Watter hulpmiddel het \'n magnetiese naald wat rigting wys?', 'Which tool has a magnetic needle that shows direction?', 'kompas', 'compass'),
    F('magnet', 'Die aarde self werk soos \'n reuse-…', 'The Earth itself works like a giant …', 'magneet', 'magnet', true),

    // forces
    F('force', 'Jy maak \'n swaaideur oop met \'n …', 'You open a swing door with a …', 'druk', 'push'),
    F('force', 'Jy sleep \'n kar agter jou aan met \'n …', 'You drag a wagon behind you with a …', 'trek', 'pull'),
    F('force', 'Watter krag laat \'n appel van die boom val?', 'Which force makes an apple fall from the tree?', 'swaartekrag', 'gravity'),
    F('force', 'Watter krag maak \'n boks stadiger wat oor \'n growwe vloer gly?', 'Which force slows down a box sliding over a rough floor?', 'wrywing', 'friction'),
    F('force', 'Watter krag laat \'n magneet teen \'n yskasdeur vassit?', 'Which force makes a magnet stick to a fridge door?', 'magnetisme', 'magnetism', true),
    F('force', 'Watter krag maak \'n valskerm stadiger wat val?', 'Which force slows down a falling parachute?', 'lugweerstand', 'air resistance', true),
    F('force', 'Die aarde trek alles na sy middelpunt. Dit is …', 'The Earth pulls everything towards its centre. This is …', 'swaartekrag', 'gravity', true),

    // directions
    F('dir', 'In watter rigting kom die son op?', 'In which direction does the sun rise?', 'oos', 'east'),
    F('dir', 'In watter rigting gaan die son onder?', 'In which direction does the sun set?', 'wes', 'west'),
    F('dir', 'Na watter kant wys \'n kompasnaald?', 'Which way does a compass needle point?', 'noord', 'north'),
    F('dir', 'In watter rigting trek swaartekrag dinge?', 'In which direction does gravity pull things?', 'af', 'down'),
    F('dir', 'In watter rigting styg warm lug?', 'In which direction does hot air rise?', 'op', 'up'),

    // times of day
    F('time', 'Op watter tyd van die dag is jou skaduwee die kortste?', 'At what time of day is your shadow the shortest?', 'by middagete', 'at midday'),
    F('time', 'Wanneer kan ons sterre sien?', 'When can we see the stars?', 'snags', 'at night'),
    F('time', 'Wanneer kom die son op?', 'When does the sun come up?', 'met sonop', 'at sunrise'),
    F('time', 'Wanneer gaan die son onder?', 'When does the sun go down?', 'met sonsondergang', 'at sunset'),
    F('time', 'Wanneer is die dae die langste in Suid-Afrika?', 'When are the days longest in South Africa?', 'in die somer', 'in summer', true),
    F('time', 'Wanneer is die dae die kortste in Suid-Afrika?', 'When are the days shortest in South Africa?', 'in die winter', 'in winter', true),

    // forms of energy
    F('energy', 'Wat het ons oë nodig om te sien?', 'What do our eyes need so we can see?', 'lig', 'light'),
    F('energy', 'Wat hoor ons ore?', 'What do our ears hear?', 'klank', 'sound'),
    F('energy', 'Wat gee \'n warmwaterbottel vir ons?', 'What does a hot-water bottle give us?', 'hitte', 'heat'),
    F('energy', 'Wat vloei deur drade na die ligte by die huis?', 'What flows through wires to the lights at home?', 'elektrisiteit', 'electricity'),
    F('energy', 'Watter energie het \'n bal wat rol?', 'Which energy does a rolling ball have?', 'bewegingsenergie', 'movement energy'),
    F('energy', 'Kos en brandstof bêre … energie.', 'Food and fuel store … energy.', 'chemiese', 'chemical', true),

    // states of matter
    F('state', '\'n Klip hou sy vorm. Dit is \'n …', 'A stone keeps its shape. It is a …', 'vaste stof', 'solid'),
    F('state', 'Melk kan gegooi word en neem die vorm van die beker aan. Dit is \'n …', 'Milk can be poured and takes the shape of the cup. It is a …', 'vloeistof', 'liquid'),
    F('state', 'Die lug om ons is \'n …', 'The air around us is a …', 'gas', 'gas'),
    F('state', 'Sand, klippies en water saam is \'n …', 'Sand, pebbles and water together make a …', 'mengsel', 'mixture', true),
    F('state', 'Suiker wat in water opgelos het, is \'n …', 'Sugar that has dissolved in water is a …', 'oplossing', 'solution', true),

    // forms of water
    F('water', 'Wat val uit die wolke en vul die damme?', 'What falls from the clouds and fills the dams?', 'reën', 'rain'),
    F('water', 'Water wat hard gevries het, noem ons …', 'Water that has frozen hard is called …', 'ys', 'ice'),
    F('water', 'Wat kom uit \'n kookwaterketel as die water kook?', 'What comes out of a kettle when the water boils?', 'stoom', 'steam'),
    F('water', 'Klein druppeltjies water hoog in die lug vorm \'n …', 'Tiny drops of water high in the sky make a …', 'wolk', 'cloud'),
    F('water', 'Klein druppels water op gras vroegoggend noem ons …', 'Small drops of water on grass early in the morning are called …', 'dou', 'dew', true),
    F('water', 'Sagte, wit vlokkies val in baie koue plekke. Dit is …', 'Soft white flakes fall in very cold places. This is …', 'sneeu', 'snow'),

    // energy sources
    F('source', 'Sonpanele gebruik energie van die …', 'Solar panels use energy from the …', 'son', 'sun'),
    F('source', 'Wat laat \'n windpomp draai?', 'What makes a windmill turn?', 'wind', 'wind'),
    F('source', 'Wat laat \'n watermeul draai?', 'What makes a water mill turn?', 'vloeiende water', 'flowing water'),
    F('source', 'Watter swart klip word in kragstasies gebrand om elektrisiteit te maak?', 'Which black rock is burned in power stations to make electricity?', 'steenkool', 'coal', true),
    F('source', 'Wat gooi ons by die garage in \'n kar sodat dit kan ry?', 'What do we pour into a car at the garage so it can drive?', 'brandstof', 'fuel'),
    F('source', 'Waar kry \'n flitslig sy energie?', 'Where does a torch get its energy?', 'batterye', 'batteries'),
    F('source', 'Waar kry ons liggame energie?', 'Where do our bodies get energy?', 'kos', 'food'),
    F('source', 'Wat kry ons van bome en brand op \'n braaivleisvuur?', 'What do we get from trees and burn on a braai fire?', 'hout', 'wood'),

    // sound
    F('sound', '\'n Tromvel word getref en skud. Klank word gemaak deur \'n …', 'A drum skin is hit and shakes. Sound is made by a …', 'vibrasie', 'vibration', true),
    F('sound', 'Klank wat van \'n berg terugkaats, is \'n …', 'Sound that bounces back from a mountain is an …', 'eggo', 'echo'),
    F('sound', 'Hoe hard of sag \'n klank is, is sy …', 'How loud or soft a sound is, is its …', 'volume', 'volume', true),
    F('sound', 'Hoe hoog of laag \'n klank is, is sy …', 'How high or low a sound is, is its …', 'toonhoogte', 'pitch', true),
    F('sound', '\'n Baie harde, nare klank is \'n …', 'A very loud, unpleasant sound is a …', 'geraas', 'noise'),
    F('sound', 'As daar glad geen klank is nie, is daar …', 'When there is no sound at all, there is …', 'stilte', 'silence'),
    F('sound', 'Klank kan nie deur leë ruimte sonder lug gaan nie. Dit is \'n …', 'Sound cannot go through empty space without air. This is a …', 'vakuum', 'vacuum', true),

    // light
    F('lightq', 'Wat vorm as iets die lig keer?', 'What forms when something blocks the light?', '\'n skaduwee', 'a shadow'),
    F('lightq', 'Wat sien jy as jy in \'n spieël kyk?', 'What do you see when you look in a mirror?', '\'n weerkaatsing', 'a reflection'),
    F('lightq', 'Wat sien ons as sonlig deur reëndruppels skyn?', 'What do we see when sunlight shines through raindrops?', '\'n reënboog', 'a rainbow'),
    F('lightq', 'Lig beweeg in …', 'Light travels in …', 'reguit lyne', 'straight lines', true),
    F('lightq', 'Geboë glas wat dinge groter laat lyk, is \'n …', 'Curved glass that makes things look bigger is a …', 'lens', 'lens', true),
    F('lightq', 'Wat is daar as daar geen lig is nie?', 'What is there when there is no light?', 'donkerte', 'darkness'),

    // light sources
    F('lsrc', 'Watter groot, helder ster gee die aarde sy lig?', 'Which big, bright star gives the Earth its light?', 'die son', 'the sun'),
    F('lsrc', 'Watter een maak nie sy eie lig nie?', 'Which one does not make its own light?', 'die maan', 'the moon', true),
    F('lsrc', 'Watter lig is van was en \'n lont gemaak?', 'Which light is made of wax and a wick?', '\'n kers', 'a candle'),
    F('lsrc', 'Watter lig het batterye nodig?', 'Which light needs batteries?', '\'n flitslig', 'a torch'),
    F('lsrc', 'Watter klein insek gloei in die donker?', 'Which small insect glows in the dark?', '\'n vuurvlieg', 'a firefly'),

    // comparisons
    F('cmp', 'Daar is … wrywing op ys as op \'n growwe pad.', 'There is … friction on ice than on a rough road.', 'minder', 'less'),
    F('cmp', 'Growwe mat gee … wrywing as \'n gladde vloer.', 'A rough mat gives … friction than a smooth floor.', 'meer', 'more'),
    F('cmp', '\'n Bal op \'n steil skuinsvlak rol … as op \'n sagte skuinsvlak.', 'A ball on a steep ramp rolls … than on a gentle ramp.', 'vinniger', 'faster'),
    F('cmp', 'Klank beweeg … as lig.', 'Sound travels … than light.', 'stadiger', 'slower', true),
    F('cmp', 'Die skaduwee van \'n ding is … as die ding naby die lamp is.', 'The shadow of a thing is … when it is close to the lamp.', 'groter', 'bigger', true),
    F('cmp', 'In warm weer gaan die rooi lyn in \'n termometer …', 'In hot weather, the red line in a thermometer goes …', 'hoër', 'higher', true),

    // units
    F('unit', 'In watter eenheid meet ons temperatuur?', 'In which unit do we measure temperature?', 'grade Celsius', 'degrees Celsius'),
    F('unit', 'In watter eenheid meet ons die massa van \'n sak suiker?', 'In which unit do we measure the mass of a bag of sugar?', 'kilogram', 'kilograms', true),
    F('unit', 'In watter eenheid meet ons tyd met \'n stophorlosie?', 'In which unit do we measure time with a stopwatch?', 'sekondes', 'seconds', true),
    F('unit', 'In watter eenheid meet ons krag?', 'In which unit do we measure force?', 'newton', 'newtons', true),

    // numbers
    F('number', 'By hoeveel grade Celsius vries water?', 'At how many degrees Celsius does water freeze?', '0', '0'),
    F('number', 'By hoeveel grade Celsius kook water?', 'At how many degrees Celsius does water boil?', '100', '100', true),
    F('number', 'Hoeveel kleure het \'n reënboog?', 'How many colours does a rainbow have?', '7', '7'),
    F('number', 'Hoeveel wiele het \'n fiets?', 'How many wheels does a bicycle have?', '2', '2'),
    F('number', 'Hoeveel sintuie het ons?', 'How many senses do we have?', '5', '5'),
    F('number', 'Ongeveer hoeveel grade Celsius is \'n gesonde mens se liggaam?', 'About how many degrees Celsius is a healthy human body?', '37', '37', true),

    // technology
    F('tech', 'Wat dra ons om met \'n vriend ver weg te praat?', 'What do we carry to talk to a friend far away?', '\'n selfoon', 'a cellphone'),
    F('tech', 'Wat gebruik ons om musiek en nuus te hoor, maar nie te sien nie?', 'What do we use to hear music and news but not see pictures?', '\'n radio', 'a radio'),
    F('tech', 'Waarna kyk ons om programme met beeld en klank te sien?', 'What do we watch to see programmes with pictures and sound?', '\'n televisie', 'a television'),
    F('tech', 'Watter masjien het \'n skerm, \'n sleutelbord en \'n muis?', 'Which machine has a screen, a keyboard and a mouse?', '\'n rekenaar', 'a computer'),
    F('tech', 'Wat hou ons melk koud?', 'What keeps our milk cold?', '\'n yskas', 'a fridge'),
    F('tech', 'Wat kook vinnig water vir tee met elektrisiteit?', 'What quickly boils water for tea using electricity?', '\'n ketel', 'a kettle'),

    // structures
    F('struct', 'Wat noem ons iets wat gebou is, soos \'n huis of \'n brug?', 'What do we call something built, like a house or a bridge?', '\'n struktuur', 'a structure'),
    F('struct', 'Wat is die onderste deel onder \'n gebou wat dit regop hou?', 'What is the bottom part under a building that holds it up?', 'die fondament', 'the foundation'),
    F('struct', 'Die gewig wat \'n brug dra, soos karre, is die …', 'The weight that a bridge carries, like cars, is the …', 'las', 'load', true),
    F('struct', 'Watter lang plat stuk lê bo-oor twee mure?', 'Which long flat piece lies across the top of two walls?', 'balk', 'beam', true),
    F('struct', 'Watter geboë vorm is bokant \'n deur of brug?', 'Which curved shape is above a door or bridge?', 'boog', 'arch', true),
    F('struct', 'Watter vorm maak \'n raam sterk?', 'Which shape makes a frame strong?', 'driehoek', 'triangle', true),

    // simple machines
    F('machine', '\'n Wipplank is \'n eenvoudige masjien wat \'n … genoem word.', 'A seesaw is a simple machine called a …', 'hefboom', 'lever'),
    F('machine', 'Watter skuins vlak help ons om \'n swaar boks in \'n trok te stoot?', 'Which slope helps us push a heavy box up into a truck?', 'oprit', 'ramp'),
    F('machine', 'Wat help ons om \'n emmer uit \'n put op te trek met \'n tou oor \'n wiel?', 'What helps us lift a bucket from a well with a rope over a wheel?', 'katrol', 'pulley', true),
    F('machine', '\'n Trollie rol maklik. Dit het …', 'A trolley rolls easily. It has a …', 'wiel en as', 'wheel and axle'),
    F('machine', 'Die lem van \'n byl kloof hout. Dit is \'n …', 'The blade of an axe splits wood. It is a …', 'keël', 'wedge', true),
    F('machine', 'Tande-wiele wat mekaar laat draai, noem ons …', 'Toothed wheels that turn each other are called …', 'tandwiele', 'gears'),
    F('machine', '\'n Kruiwa help ons om swaar vrag te lig. Dit is \'n …', 'A wheelbarrow helps us lift a heavy load. It is a …', 'hefboom', 'lever', true),

    // feelings
    F('feel', 'Wat is die teenoorgestelde van heet?', 'What is the opposite of hot?', 'koud', 'cold'),
    F('feel', 'Wat is die teenoorgestelde van nat?', 'What is the opposite of wet?', 'droog', 'dry'),
    F('feel', 'Wat is die teenoorgestelde van grof?', 'What is the opposite of rough?', 'glad', 'smooth'),
    F('feel', 'Wat is die teenoorgestelde van sag?', 'What is the opposite of soft?', 'hard', 'hard'),
    F('feel', 'Badwater wat nie heet en nie koud is nie, is …', 'Bath water that is not hot and not cold is …', 'warm', 'warm'),
    F('feel', 'Reën maak dinge …', 'Rain makes things …', 'nat', 'wet'),

    // safety
    F('safe', 'Jy sien \'n kaal draad. Wat doen jy?', 'You see a bare wire. What do you do?', 'bly weg en sê vir \'n grootmens', 'stay away and tell an adult'),
    F('safe', 'Jou hande is nat. Wat moet jy eers doen voor jy aan \'n prop raak?', 'Your hands are wet. What must you do first before touching a plug?', 'jou hande droogmaak', 'dry your hands'),
    F('safe', 'Daar is vuur by die huis. Wat doen jy?', 'There is a fire at home. What do you do?', 'uitgaan en hulp roep', 'get out and call for help'),
    F('safe', 'Jy is klaar met die strykyster. Wat doen jy?', 'You have finished with the iron. What do you do?', 'afskakel en uittrek', 'switch off and unplug'),
    F('safe', 'Daar is \'n donderstorm. Waar is dit veilig?', 'There is a thunderstorm. Where is it safe?', 'binne die huis', 'inside the house'),

    // what happens in water
    F('does', 'Wat doen \'n klip in water?', 'What does a stone do in water?', 'dit sink', 'it sinks'),
    F('does', 'Wat doen \'n kurk op water?', 'What does a cork do on water?', 'dit dryf', 'it floats'),
    F('does', 'Wat doen sout as jy dit in water roer?', 'What does salt do when you stir it into water?', 'dit los op', 'it dissolves'),
    F('does', 'Wat doen \'n ysblokkie in warm tee?', 'What does an ice cube do in hot tea?', 'dit smelt', 'it melts'),
    F('does', 'Wat doen water in \'n pot teen 100 grade Celsius?', 'What does water in a pot do at 100 degrees Celsius?', 'dit kook', 'it boils', true),
  ],
};
