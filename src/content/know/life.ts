// Life skills (CAPS Gr R-5): staying safe, healthy habits, feelings and
// friends, caring for our world, weather and seasons, helpers and family.
import { F, T, type Topic } from '../knowledge-kit';

type A = [string, string];
const f = (set: string, qaf: string, qen: string, a: A, hard = false) => F(set, qaf, qen, a[0], a[1], hard);

// numbers
const N111: A = ['10111', '10111'];
const N177: A = ['10177', '10177'];
const N112: A = ['112', '112'];
const N3: A = ['3', '3'];
const N4: A = ['4', '4'];
const N20: A = ['20', '20'];
const N2: A = ['2', '2'];
// colours
const RED: A = ['rooi', 'red'];
const GREEN: A = ['groen', 'green'];
const ORANGE: A = ['oranje', 'orange'];
const BLUE: A = ['blou', 'blue'];
const YELLOW: A = ['geel', 'yellow'];
const WHITE: A = ['wit', 'white'];
// food groups
const FRUIT: A = ['vrugte', 'fruit'];
const VEG: A = ['groente', 'vegetables'];
const DAIRY: A = ['suiwel', 'dairy'];
const STARCH: A = ['stysel kos', 'starchy food'];
const PROTEIN: A = ['proteïen kos', 'protein food'];
const SWEET: A = ['soetgoed', 'sweet treats'];
// foods and drinks
const MILK: A = ['melk', 'milk'];
const EGG: A = ['eier', 'egg'];
const HONEY: A = ['heuning', 'honey'];
const BREAD: A = ['brood', 'bread'];
const CARROT: A = ['wortel', 'carrot'];
const APPLE: A = ['appel', 'apple'];
const BANANA: A = ['piesang', 'banana'];
const WATER: A = ['water', 'water'];
const COOLDRINK: A = ['koeldrank', 'fizzy cooldrink'];
// healthy habits
const WASH: A = ['ons hande was', 'wash our hands'];
const BRUSH: A = ['ons tande borsel', 'brush our teeth'];
const BATH: A = ["'n bad neem", 'have a bath'];
const SLEEP: A = ['slaap', 'sleep'];
const EXERCISE: A = ['oefen en speel', 'exercise and play'];
const EATWELL: A = ['gesonde kos eet', 'eat healthy food'];
const DRINK: A = ['water drink', 'drink water'];
// objects
const TBRUSH: A = ['tandeborsel', 'toothbrush'];
const TPASTE: A = ['tandepasta', 'toothpaste'];
const SOAP: A = ['seep', 'soap'];
const TOWEL: A = ['handdoek', 'towel'];
const TISSUE: A = ['sneesdoekie', 'tissue'];
const EXTING: A = ['brandblusser', 'fire extinguisher'];
const UMB: A = ['sambreel', 'umbrella'];
const SUNSCREEN: A = ['sonroom', 'sunscreen'];
const HELMET: A = ['fietshelm', 'bicycle helmet'];
const BIN: A = ['asblik', 'rubbish bin'];
const STOPSIGN: A = ['stopteken', 'stop sign'];
const RECSYM: A = ['herwinningsimbool', 'recycling symbol'];
const ROBOT: A = ['robot', 'traffic light'];
// safe actions
const STOP: A = ['stilstaan', 'stop and stand still'];
const LOOK: A = ['links en regs kyk', 'look left and right'];
const BELT: A = ["'n veiligheidsgordel dra", 'put on a seatbelt'];
const HELM: A = ["'n helm dra", 'put on a helmet'];
const PAVE: A = ['op die sypaadjie loop', 'walk on the pavement'];
const HAND: A = ["'n grootmens se hand vashou", "hold a grown-up's hand"];
const CALM: A = ['rustig uitstap', 'walk out calmly'];
const DROP: A = ['staan, val en rol', 'stop, drop and roll'];
const WATCH: A = ["'n grootmens wat kyk", 'a grown-up who is watching'];
// dangers
const MATCHES: A = ['vuurhoutjies', 'matches'];
const STOVE: A = ['warm stoof', 'hot stove'];
const CLEANER: A = ['skoonmaakmiddel', 'cleaning liquid'];
const KNIFE: A = ['skerp mes', 'sharp knife'];
const SOCKET: A = ['kontakpunt', 'plug socket'];
const MEDICINE: A = ['medisyne', 'medicine'];
// helpers
const NURSE: A = ['verpleegster', 'nurse'];
const FIRE: A = ['brandweerlid', 'firefighter'];
const POLICE: A = ['polisiebeampte', 'police officer'];
const TEACHER: A = ['onderwyser', 'teacher'];
const DENTIST: A = ['tandarts', 'dentist'];
const FARMER: A = ['boer', 'farmer'];
const SHOPKEEPER: A = ['winkelier', 'shopkeeper'];
const LIFEGUARD: A = ['lewensredder', 'lifeguard'];
// kind things to do
const SORRY: A = ['jammer sê', 'say sorry'];
const THANKS: A = ['dankie sê', 'say thank you'];
const PLEASE: A = ['asseblief sê', 'say please'];
const SHARE: A = ['deel', 'share'];
const HELP: A = ['help', 'help'];
const LISTEN: A = ['luister', 'listen'];
const TURN: A = ['jou beurt afwag', 'wait for your turn'];
const TELL: A = ["'n grootmens vertel wat jy vertrou", 'tell a trusted grown-up'];
// feelings
const HAPPY: A = ['bly', 'happy'];
const SAD: A = ['hartseer', 'sad'];
const ANGRY: A = ['kwaad', 'angry'];
const SCARED: A = ['bang', 'scared'];
const TIRED: A = ['moeg', 'tired'];
const SURPRISED: A = ['verras', 'surprised'];
// places
const CROSSING: A = ['sebraoorgang', 'zebra crossing'];
const PAVEMENT: A = ['sypaadjie', 'pavement'];
const PLAYGROUND: A = ['speelgrond', 'playground'];
const SCHOOL: A = ['skool', 'school'];
const LIBRARY: A = ['biblioteek', 'library'];
const FIRESTATION: A = ['brandweerstasie', 'fire station'];
const POLICESTATION: A = ['polisiestasie', 'police station'];
const CLINIC: A = ['kliniek', 'clinic'];
// vehicles
const AMBULANCE: A = ['ambulans', 'ambulance'];
const FIREENGINE: A = ['brandweerwa', 'fire engine'];
const POLICECAR: A = ['polisiemotor', 'police car'];
const BICYCLE: A = ['fiets', 'bicycle'];
const TRAIN: A = ['trein', 'train'];
const TRACTOR: A = ['trekker', 'tractor'];
const PLANE: A = ['vliegtuig', 'aeroplane'];
// clothes
const SUNHAT: A = ['sonhoed', 'sun hat'];
const GUMBOOTS: A = ['reënstewels', 'gumboots'];
const JACKET: A = ['warm jas', 'warm jacket'];
const SCARF: A = ['serp', 'scarf'];
const COSTUME: A = ['swempak', 'swimming costume'];
const SUNGLASSES: A = ['sonbrille', 'sunglasses'];
const RAINCOAT: A = ['reënjas', 'raincoat'];
// weather and seasons
const SUMMER: A = ['somer', 'summer'];
const AUTUMN: A = ['herfs', 'autumn'];
const WINTER: A = ['winter', 'winter'];
const SPRING: A = ['lente', 'spring'];
const SUNNY: A = ['sonnig', 'sunny'];
const RAINY: A = ['reënerig', 'rainy'];
const WINDY: A = ['winderig', 'windy'];
const CLOUDY: A = ['bewolk', 'cloudy'];
const SNOWY: A = ['sneeuerig', 'snowy'];
const FOGGY: A = ['mistig', 'foggy'];
// caring for the world
const RECYCLE: A = ['herwin', 'recycle'];
const REUSE: A = ['hergebruik', 'reuse'];
const REDUCE: A = ['verminder', 'reduce'];
const INBIN: A = ['dit in die asblik gooi', 'put it in the bin'];
const TAP: A = ['die kraan toedraai', 'close the tap'];
const LIGHT: A = ['die lig afskakel', 'switch off the light'];
const TREE: A = ["'n boom plant", 'plant a tree'];
// reasons
const GERMS: A = ['om kieme weg te was', 'to wash away germs'];
const CARSAFE: A = ['om in die motor veilig te wees', 'to stay safe in the car'];
const TEETH: A = ['om ons tande gesond te hou', 'to keep our teeth healthy'];
const SKIN: A = ['om ons vel teen die son te beskerm', 'to protect our skin from the sun'];
const SAVEWATER: A = ['om water te bespaar', 'to save water'];
const NEWTHINGS: A = ['om nuwe goed van ou goed te maak', 'to make new things from old things'];
const STRONG: A = ['om ons hart en spiere sterk te maak', 'to make our heart and muscles strong'];
const REST: A = ['om te rus en te groei', 'to rest and grow'];
const VITAMINS: A = ['om vitamiene te kry', 'to get vitamins'];
const CARE: A = ['om te wys dat ons omgee', 'to show that we care'];
const HEADS: A = ['om ons koppe veilig te hou', 'to keep our heads safe'];
// family
const GRAN: A = ['ouma', 'grandmother'];
const GRANDAD: A = ['oupa', 'grandfather'];
const AUNT: A = ['tannie', 'aunt'];
const UNCLE: A = ['oom', 'uncle'];
const COUSIN: A = ['neef of niggie', 'cousin'];
const SISTER: A = ['suster', 'sister'];
const BROTHER: A = ['broer', 'brother'];

export const LIFE: Topic = {
  id: 'life',
  tap: 'knowTap',
  what: 'knowWhat',
  things: [
    T('toothbrush', 'toothbrush', 'tandeborsel', 'toothbrush'),
    T('soap', 'soap', 'seep', 'soap'),
    T('apple', 'red-apple', 'appel', 'apple'),
    T('carrot', 'carrot', 'wortel', 'carrot'),
    T('broccoli', 'broccoli', 'broccoli', 'broccoli'),
    T('bread', 'bread', 'brood', 'bread'),
    T('milk', 'glass-of-milk', 'melk', 'milk'),
    T('egg', 'egg', 'eier', 'egg'),
    T('banana', 'banana', 'piesang', 'banana'),
    T('traffic-light', 'vertical-traffic-light', 'robot', 'traffic light'),
    T('stop-sign', 'stop-sign', 'stopteken', 'stop sign'),
    T('bicycle', 'bicycle', 'fiets', 'bicycle'),
    T('fire-extinguisher', 'fire-extinguisher', 'brandblusser', 'fire extinguisher'),
    T('recycling', 'recycling-symbol', 'herwinningsimbool', 'recycling symbol'),
    T('bin', 'wastebasket', 'asblik', 'rubbish bin'),
    T('light-bulb', 'light-bulb', 'gloeilamp', 'light bulb'),
    T('seedling', 'seedling', 'saailing', 'seedling'),
    T('droplet', 'droplet', 'waterdruppel', 'drop of water'),
    T('bath', 'bathtub', 'bad', 'bath'),
    T('bed', 'bed', 'bed', 'bed'),
    T('ambulance', 'ambulance', 'ambulans', 'ambulance'),
    T('fire-engine', 'fire-engine', 'brandweerwa', 'fire engine'),
    T('police-car', 'police-car', 'polisiemotor', 'police car'),
    T('firefighter', 'firefighter', 'brandweerlid', 'firefighter'),
    T('police-officer', 'police-officer', 'polisiebeampte', 'police officer'),
    T('teacher', 'teacher', 'onderwyser', 'teacher'),
    T('school', 'school', 'skool', 'school'),
    T('house', 'house', 'huis', 'house'),
    T('family', 'family', 'gesin', 'family'),
    T('sun', 'sun', 'son', 'sun'),
    T('umbrella', 'umbrella', 'sambreel', 'umbrella'),
    T('rainbow', 'rainbow', 'reënboog', 'rainbow'),
    T('snowflake', 'snowflake', 'sneeuvlokkie', 'snowflake'),
    T('thermometer', 'thermometer', 'termometer', 'thermometer'),
    T('coat', 'coat', 'jas', 'coat'),
    T('scarf', 'scarf', 'serp', 'scarf'),
    T('gloves', 'gloves', 'handskoene', 'gloves'),
    T('sunglasses', 'sunglasses', 'sonbrille', 'sunglasses'),
    T('hug', 'hugging-face', 'drukkie', 'hug'),
  ],
  facts: [
    // emergency numbers and counting things
    f('number', 'Watter nommer bel ons vir die polisie?', 'Which number do we phone for the police?', N111),
    f('number', 'Watter nommer bel ons vir \'n ambulans?', 'Which number do we phone for an ambulance?', N177),
    f('number', 'Watter nommer kan ons op \'n selfoon bel vir enige noodgeval?', 'Which number can we phone on a cell phone for any emergency?', N112, true),
    f('number', 'Hoeveel kleure het \'n robot?', 'How many colours does a traffic light have?', N3),
    f('number', 'Hoeveel seisoene is daar in \'n jaar?', 'How many seasons are there in a year?', N4),
    f('number', 'Vir hoeveel sekondes was ons ons hande met seep?', 'For how many seconds do we wash our hands with soap?', N20, true),
    f('number', 'Vir hoeveel minute borsel ons ons tande?', 'For how many minutes do we brush our teeth?', N2, true),
    f('number', 'Hoeveel keer per dag borsel ons ons tande?', 'How many times a day do we brush our teeth?', N2),

    // colours of things that keep us safe and healthy
    f('colour', 'Watter kleur is die stoplig van \'n robot?', 'What colour is the stop light of a traffic light?', RED),
    f('colour', 'Watter kleur is die gaan-lig van \'n robot?', 'What colour is the go light of a traffic light?', GREEN),
    f('colour', 'Watter kleur is die lig in die middel van \'n robot?', 'What colour is the light in the middle of a traffic light?', ORANGE),
    f('colour', 'Watter kleur is \'n brandblusser?', 'What colour is a fire extinguisher?', RED),
    f('colour', 'Watter kleur is die lug op \'n sonnige dag?', 'What colour is the sky on a sunny day?', BLUE),
    f('colour', 'Watter kleur is \'n ryp piesang?', 'What colour is a ripe banana?', YELLOW),
    f('colour', 'Watter kleur is melk?', 'What colour is milk?', WHITE),
    f('colour', 'Watter kleur is \'n gewone wortel?', 'What colour is a normal carrot?', ORANGE),

    // food groups
    f('foodgroup', 'Tot watter kosgroep behoort \'n appel?', 'Which food group does an apple belong to?', FRUIT),
    f('foodgroup', 'Tot watter kosgroep behoort \'n wortel?', 'Which food group does a carrot belong to?', VEG),
    f('foodgroup', 'Tot watter kosgroep behoort kaas?', 'Which food group does cheese belong to?', DAIRY, true),
    f('foodgroup', 'Tot watter kosgroep behoort brood?', 'Which food group does bread belong to?', STARCH),
    f('foodgroup', 'Tot watter kosgroep behoort pap?', 'Which food group does pap belong to?', STARCH, true),
    f('foodgroup', 'Tot watter kosgroep behoort \'n eier?', 'Which food group does an egg belong to?', PROTEIN, true),
    f('foodgroup', 'Tot watter kosgroep behoort \'n suigstokkie?', 'Which food group does a lollipop belong to?', SWEET),
    f('foodgroup', 'Watter kosse eet ons net so nou en dan, nie elke dag nie?', 'Which foods do we eat only now and then, not every day?', SWEET, true),
    f('foodgroup', 'Watter kosgroep gee ons kalsium vir sterk bene en tande?', 'Which food group gives us calcium for strong bones and teeth?', DAIRY, true),
    f('foodgroup', 'Watter kosgroep gee ons energie om te hardloop en te speel?', 'Which food group gives us energy to run and play?', STARCH, true),

    // foods and drinks
    f('fooditem', 'Watter drankie kom van \'n koei?', 'Which drink comes from a cow?', MILK),
    f('fooditem', 'Watter kos kom van \'n hen?', 'Which food comes from a hen?', EGG),
    f('fooditem', 'Watter soet kos maak bye?', 'Which sweet food do bees make?', HONEY),
    f('fooditem', 'Watter kos bak ons uit meel?', 'Which food do we bake from flour?', BREAD),
    f('fooditem', 'Watter oranje wortel eet hase graag?', 'Which orange root do rabbits like to eat?', CARROT),
    f('fooditem', 'Watter vrug groei aan \'n boom en kan rooi of groen wees?', 'Which fruit grows on a tree and can be red or green?', APPLE),
    f('fooditem', 'Watter vrug het \'n geel skil en is sag binne-in?', 'Which fruit has a yellow peel and is soft inside?', BANANA),
    f('fooditem', 'Watter drankie het ons elke dag die meeste nodig?', 'Which drink do we need most every day?', WATER),
    f('fooditem', 'Watter drankie het borrels en baie suiker?', 'Which drink has bubbles and lots of sugar?', COOLDRINK, true),

    // healthy habits
    f('habit', 'Wat moet ons doen voordat ons eet?', 'What must we do before we eat?', WASH),
    f('habit', 'Wat doen ons met \'n tandeborsel?', 'What do we do with a toothbrush?', BRUSH),
    f('habit', 'Wat doen ons om heeltemal skoon te word?', 'What do we do to get clean all over?', BATH),
    f('habit', 'Wat doen ons snags in ons bed?', 'What do we do at night in our bed?', SLEEP),
    f('habit', 'Wat laat ons liggaam rus en groei?', 'What lets our body rest and grow?', SLEEP),
    f('habit', 'Wat maak ons hart en spiere sterk?', 'What makes our heart and muscles strong?', EXERCISE),
    f('habit', 'Wat doen ons as ons hardloop, spring en speletjies speel?', 'What do we do when we run, jump and play games?', EXERCISE),
    f('habit', 'Wat gee ons liggaam energie om te groei?', 'What gives our body energy to grow?', EATWELL),
    f('habit', 'Wat doen ons as ons dors is?', 'What do we do when we are thirsty?', DRINK),
    f('habit', 'Wat help om kieme van ons kos en mond af weg te hou?', 'What helps to keep germs away from our food and mouth?', WASH, true),

    // things we use
    f('object', 'Waarmee borsel ons ons tande?', 'What do we brush our teeth with?', TBRUSH),
    f('object', 'Wat druk ons op die tandeborsel?', 'What do we squeeze onto the toothbrush?', TPASTE),
    f('object', 'Waarmee was ons ons hande saam met water?', 'What do we wash our hands with, together with water?', SOAP),
    f('object', 'Waarmee droog ons ons af na \'n bad?', 'What do we dry ourselves with after a bath?', TOWEL),
    f('object', 'Waarin nies ons sodat kieme nie versprei nie?', 'What do we sneeze into so that germs do not spread?', TISSUE, true),
    f('object', 'Watter rooi ding blus \'n klein vuurtjie?', 'Which red thing puts out a small fire?', EXTING, true),
    f('object', 'Wat hou ons bokant ons kop om droog te bly in die reën?', 'What do we hold above our heads to stay dry in the rain?', UMB),
    f('object', 'Wat smeer ons op ons vel voor ons in die son speel?', 'What do we put on our skin before we play in the sun?', SUNSCREEN, true),
    f('object', 'Wat dra ons op ons kop as ons fiets ry?', 'What do we wear on our heads when we ride a bicycle?', HELMET),
    f('object', 'Waar gooi ons ons rommel in?', 'Where do we throw our rubbish?', BIN),
    f('object', 'Watter rooi teken sê vir bestuurders om te stop?', 'Which red sign tells drivers to stop?', STOPSIGN, true),
    f('object', 'Watter teken met pyle wys ons moet herwin?', 'Which sign with arrows tells us to recycle?', RECSYM, true),
    f('object', 'Watter ding by \'n straathoek het \'n rooi, oranje en groen lig?', 'Which thing at a street corner has a red, orange and green light?', ROBOT, true),

    // staying safe
    f('safe', 'Wat doen ons as die robot rooi is?', 'What do we do when the traffic light is red?', STOP),
    f('safe', 'Wat doen ons voordat ons oor die pad loop?', 'What do we do before we cross the road?', LOOK),
    f('safe', 'Wat doen ons as ons in \'n motor klim?', 'What do we do when we get into a car?', BELT),
    f('safe', 'Wat moet ons doen voordat ons op \'n fiets ry?', 'What must we do before we ride a bicycle?', HELM),
    f('safe', 'Hoe bly ons weg van motors as ons loop?', 'How do we stay away from cars when we walk?', PAVE),
    f('safe', 'Wat doen ons by \'n groot pad?', 'What do we do at a big road?', HAND),
    f('safe', 'Wat moet ons by die swembad hê as ons swem?', 'What must we have when we swim?', WATCH),
    f('safe', 'Wat doen ons as die brandalarm by die skool lui?', 'What do we do when the fire alarm rings at school?', CALM, true),
    f('safe', 'Wat doen ons as ons klere aan die brand slaan?', 'What do we do if our clothes catch fire?', DROP, true),

    // things that are not toys
    f('danger', 'Watter klein dingetjie kan vuur maak en is nie \'n speelgoed nie?', 'Which small thing can make a fire and is not a toy?', MATCHES),
    f('danger', 'Watter ding in die kombuis kan ons brand omdat dit warm is?', 'Which thing in the kitchen can burn us because it is hot?', STOVE),
    f('danger', 'Watter bottel onder die wasbak mag ons nooit drink nie?', 'Which bottle under the sink must we never drink?', CLEANER, true),
    f('danger', 'Watter skerp ding gebruik ons net saam met \'n grootmens?', 'Which sharp thing do we only use with a grown-up?', KNIFE, true),
    f('danger', 'Waarin mag ons nooit ons vingers steek nie?', 'What must we never poke our fingers into?', SOCKET, true),
    f('danger', 'Wat lyk soos lekkers, maar is nie lekkers nie?', 'What can look like sweets but is not sweets?', MEDICINE, true),

    // helpers in the community
    f('person', 'Wie blus brande?', 'Who puts out fires?', FIRE),
    f('person', 'Wie help kinders om te leer lees en skryf?', 'Who helps children to learn to read and write?', TEACHER),
    f('person', 'Wie help om ons strate veilig te hou?', 'Who helps to keep our streets safe?', POLICE),
    f('person', 'Wie kyk na ons tande?', 'Who looks after our teeth?', DENTIST, true),
    f('person', 'Wie versorg siek mense by die kliniek?', 'Who looks after sick people at the clinic?', NURSE),
    f('person', 'Wie kweek mielies en groente op \'n plaas?', 'Who grows maize and vegetables on a farm?', FARMER, true),
    f('person', 'Wie verkoop vir ons brood en melk in \'n winkel?', 'Who sells us bread and milk in a shop?', SHOPKEEPER, true),
    f('person', 'Wie pas swemmers op by die see?', 'Who watches over swimmers at the sea?', LIFEGUARD, true),

    // kind things to say and do
    f('kind', 'Jy het per ongeluk vir \'n maat seergemaak. Wat doen jy?', 'You hurt a friend by mistake. What do you do?', SORRY),
    f('kind', 'Iemand gee vir jou \'n present. Wat doen jy?', 'Someone gives you a present. What do you do?', THANKS),
    f('kind', 'Watter towerwoord sê ons as ons om iets vra?', 'Which magic word do we say when we ask for something?', PLEASE),
    f('kind', 'Jy het \'n peuselhappie en jou maat het niks. Wat kan jy doen?', 'You have a snack and your friend has none. What can you do?', SHARE),
    f('kind', 'Jou maat se boeke val. Watter vriendelike ding kan jy doen?', 'A friend drops their books. What kind thing can you do?', HELP),
    f('kind', 'Jou maat praat met jou. Wat doen goeie vriende?', 'A friend is talking to you. What do good friends do?', LISTEN),
    f('kind', 'Almal wil op die glybaan speel. Wat doen jy?', 'Everyone wants to play on the slide. What do you do?', TURN),
    f('kind', 'Iemand is aanhoudend onvriendelik teenoor jou. Wat doen jy?', 'Someone is unkind to you again and again. What do you do?', TELL),
    f('kind', 'Iemand wat jy nie ken nie vra jou om saam te gaan. Wat doen jy?', 'A person you do not know asks you to go with them. What do you do?', TELL),
    f('kind', 'Jy vind vreemde pille op die vloer. Wat doen jy?', 'You find strange pills on the floor. What do you do?', TELL),
    f('kind', 'Jy ruik rook by die huis. Wat doen jy?', 'You smell smoke at home. What do you do?', TELL),
    f('kind', 'Jy voel hartseer of bekommerd. Wat kan jy doen?', 'You feel sad or worried. What can you do?', TELL),
    f('kind', 'Wat doen jy as iemand jou boelie?', 'What do you do if someone bullies you?', TELL, true),

    // feelings
    f('feeling', 'Jy lag en speel by \'n partytjie. Hoe voel jy?', 'You laugh and play at a party. How do you feel?', HAPPY),
    f('feeling', 'Jou roomys val op die grond en jy huil. Hoe voel jy?', 'Your ice cream falls on the ground and you cry. How do you feel?', SAD),
    f('feeling', 'Iemand breek jou speelgoed en jy stamp met jou voete. Hoe voel jy?', 'Someone breaks your toy and you stamp your feet. How do you feel?', ANGRY),
    f('feeling', 'Jy hoor \'n harde geluid in die donker. Hoe kan jy voel?', 'You hear a loud noise in the dark. How might you feel?', SCARED),
    f('feeling', 'Jy gaap na \'n lang dag. Hoe voel jy?', 'You yawn after a long day. How do you feel?', TIRED),
    f('feeling', 'Iets spring uit \'n verrassingsboks. Hoe voel jy?', 'Something jumps out of a surprise box. How do you feel?', SURPRISED),

    // places
    f('place', 'Waar steek ons die pad veilig oor?', 'Where do we cross the road safely?', CROSSING),
    f('place', 'Waar loop ons langs die pad?', 'Where do we walk next to the road?', PAVEMENT),
    f('place', 'Waar speel kinders op swaais en glybane?', 'Where do children play on swings and slides?', PLAYGROUND),
    f('place', 'Waar leer ons lees en skryf?', 'Where do we learn to read and write?', SCHOOL),
    f('place', 'Waar leen ons boeke?', 'Where do we borrow books?', LIBRARY, true),
    f('place', 'Waar wag brandweerlede en brandweerwaens?', 'Where do firefighters and fire engines wait?', FIRESTATION, true),
    f('place', 'Waar werk polisiebeamptes?', 'Where do police officers work?', POLICESTATION, true),
    f('place', 'Waar kry ons inspuitings van die verpleegster?', 'Where do we get injections from the nurse?', CLINIC, true),

    // vehicles
    f('vehicle', 'Watter voertuig neem seergemaakte mense hospitaal toe?', 'Which vehicle takes hurt people to the hospital?', AMBULANCE, true),
    f('vehicle', 'Watter voertuig dra brandweerlede en \'n waterpyp?', 'Which vehicle carries firefighters and a water hose?', FIREENGINE),
    f('vehicle', 'Watter motor bestuur \'n polisiebeampte?', 'Which car does a police officer drive?', POLICECAR),
    f('vehicle', 'Watter voertuig het twee wiele en trapstene?', 'Which vehicle has two wheels and pedals?', BICYCLE),
    f('vehicle', 'Watter voertuig bestuur \'n boer in die land?', 'Which vehicle does a farmer drive in the field?', TRACTOR),
    f('vehicle', 'Watter voertuig vlieg in die lug?', 'Which vehicle flies in the sky?', PLANE),
    f('vehicle', 'Watter lang voertuig ry op spore?', 'Which long vehicle runs on rails?', TRAIN),

    // clothes for the weather
    f('clothes', 'Wat dra ons op ons kop op \'n warm, sonnige dag?', 'What do we wear on our heads on a hot, sunny day?', SUNHAT),
    f('clothes', 'Wat dra ons aan ons voete om in plasse te spring?', 'What do we wear on our feet to jump in puddles?', GUMBOOTS),
    f('clothes', 'Wat dra ons om ons nek as dit koud is?', 'What do we wear around our necks when it is cold?', SCARF),
    f('clothes', 'Wat dra ons om te swem?', 'What do we wear to swim?', COSTUME),
    f('clothes', 'Wat beskerm ons oë teen die helder son?', 'What protects our eyes from the bright sun?', SUNGLASSES),
    f('clothes', 'Wat trek ons oor ons hemp aan as dit koud is?', 'What do we put on over our shirt when it is cold?', JACKET),
    f('clothes', 'Wat dra ons op \'n reënerige dag om droog te bly?', 'What do we wear on a rainy day to stay dry?', RAINCOAT),

    // weather and seasons
    f('weather', 'Water val uit die wolke. Hoe is die weer?', 'Water falls from the clouds. What is the weather?', RAINY),
    f('weather', 'Die son skyn in \'n blou lug. Hoe is die weer?', 'The sun shines in a blue sky. What is the weather?', SUNNY),
    f('weather', 'Hoe is die weer as vlieërs hoog vlieg?', 'What is the weather when kites fly high?', WINDY),
    f('weather', 'Die lug is grys, maar dit reën nie. Hoe is die weer?', 'The sky is grey, but it is not raining. What is the weather?', CLOUDY),
    f('weather', 'Wit vlokkies val uit die lug en dit is baie koud. Hoe is die weer?', 'White flakes fall from the sky and it is very cold. What is the weather?', SNOWY, true),
    f('weather', 'Ons kan nie ver sien nie weens dik mis. Hoe is die weer?', 'We cannot see far because of thick mist. What is the weather?', FOGGY, true),
    f('weather', 'Watter seisoen is die warmste in Suid-Afrika?', 'Which season is the warmest in South Africa?', SUMMER),
    f('weather', 'Watter seisoen is die koudste in Suid-Afrika?', 'Which season is the coldest in South Africa?', WINTER),
    f('weather', 'In watter seisoen val baie blare van die bome af?', 'In which season do many leaves fall from the trees?', AUTUMN),
    f('weather', 'In watter seisoen blom baie blomme en word dierebabas gebore?', 'In which season do many flowers bloom and baby animals are born?', SPRING),
    f('weather', 'In watter seisoen is dit in Desember in Suid-Afrika?', 'Which season is December in South Africa?', SUMMER, true),
    f('weather', 'Watter seisoen begin in September in Suid-Afrika?', 'Which season begins in September in South Africa?', SPRING, true),
    f('weather', 'In watter seisoen het ons die meeste daglig?', 'In which season do we have the most daylight?', SUMMER, true),

    // caring for our world
    f('green', 'Wat doen ons met ou papier en bottels sodat dit nuwe goed kan word?', 'What do we do with old paper and bottles so they can become new things?', RECYCLE),
    f('green', 'Waar sit ons rommel?', 'Where do we put our litter?', INBIN),
    f('green', 'Wat doen ons met die kraan as ons klaar gewas het?', 'What do we do with the tap when we have finished washing?', TAP),
    f('green', 'Wat doen ons met die lig as ons uit \'n kamer loop?', 'What do we do with the light when we leave a room?', LIGHT),
    f('green', 'Wat kan ons plant om skaduwee en vars lug te gee?', 'What can we plant to give shade and fresh air?', TREE),
    f('green', 'Wat doen ons as ons \'n jarkie weer gebruik in plaas daarvan om dit weg te gooi?', 'What do we do when we use a jar again instead of throwing it away?', REUSE, true),
    f('green', 'In verminder, hergebruik en herwin: watter woord beteken om minder te gebruik?', 'In reduce, reuse and recycle, which word means to use less?', REDUCE, true),

    // why we do things
    f('why', 'Hoekom was ons ons hande met seep?', 'Why do we wash our hands with soap?', GERMS),
    f('why', 'Hoekom dra ons \'n veiligheidsgordel in \'n motor?', 'Why do we wear a seatbelt in a car?', CARSAFE, true),
    f('why', 'Hoekom borsel ons ons tande?', 'Why do we brush our teeth?', TEETH),
    f('why', 'Hoekom dra ons \'n sonhoed en smeer sonroom aan?', 'Why do we wear a sun hat and put on sunscreen?', SKIN, true),
    f('why', 'Hoekom draai ons die kraan toe?', 'Why do we close the tap?', SAVEWATER),
    f('why', 'Hoekom herwin ons papier en bottels?', 'Why do we recycle paper and bottles?', NEWTHINGS, true),
    f('why', 'Hoekom moet ons oefen?', 'Why must we exercise?', STRONG, true),
    f('why', 'Hoekom slaap ons?', 'Why do we sleep?', REST),
    f('why', 'Hoekom eet ons vrugte en groente?', 'Why do we eat fruit and vegetables?', VITAMINS, true),
    f('why', 'Hoekom sê ons jammer?', 'Why do we say sorry?', CARE),
    f('why', 'Hoekom dra ons \'n helm as ons fiets ry?', 'Why do we wear a helmet when we ride a bicycle?', HEADS),

    // family
    f('family', 'Jou ma se ma is jou...', 'Your mother\'s mother is your...', GRAN),
    f('family', 'Jou pa se pa is jou...', 'Your father\'s father is your...', GRANDAD),
    f('family', 'Jou ma se suster is jou...', 'Your mother\'s sister is your...', AUNT),
    f('family', 'Jou pa se broer is jou...', 'Your father\'s brother is your...', UNCLE),
    f('family', '\'n Meisie met dieselfde ouers as jy is jou...', 'A girl with the same parents as you is your...', SISTER),
    f('family', '\'n Seun met dieselfde ouers as jy is jou...', 'A boy with the same parents as you is your...', BROTHER),
    f('family', 'Jou tannie se kind is jou...', 'Your aunt\'s child is your...', COUSIN, true),
  ],
};
