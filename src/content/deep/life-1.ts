// Life skills (Lewensvaardighede) for ages 6–8, Grades 1–3: units 1–10 of the Foundation Phase outline.
// Texts are written 'af|en' in one string to keep the file short; T/A/P split them into the bilingual fields.
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';

const T = (s: string): Both => {
  const [af, en] = s.split('|');
  return B(af, en);
};
const A = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  q: T(q),
  a: T(a),
  wrong: [T(w[0]), T(w[1]), T(w[2])],
  why: T(why),
  hard,
  ...(pic ? { pic } : {}),
});
const P = (title: string, text: string, pic?: string, fun?: string, diagram?: Diagram): Page => ({
  title: T(title),
  text: T(text),
  ...(pic ? { pic } : {}),
  ...(fun ? { fun: T(fun) } : {}),
  ...(diagram ? { diagram } : {}),
});

// ---------- diagrams ----------
const BODY_SVG = `<rect width="400" height="300" fill="#eef7fb"/>
<rect x="120" y="92" width="34" height="95" rx="16" fill="#ffe0c2" stroke="#333" stroke-width="2" transform="rotate(8 137 92)"/>
<rect x="246" y="92" width="34" height="95" rx="16" fill="#ffe0c2" stroke="#333" stroke-width="2" transform="rotate(-8 263 92)"/>
<rect x="158" y="190" width="38" height="98" rx="16" fill="#9fc5e8" stroke="#333" stroke-width="2"/>
<rect x="204" y="190" width="38" height="98" rx="16" fill="#9fc5e8" stroke="#333" stroke-width="2"/>
<rect x="184" y="70" width="32" height="24" fill="#ffe0c2" stroke="#333" stroke-width="2"/>
<rect x="150" y="84" width="100" height="118" rx="24" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="48" r="32" fill="#ffe0c2" stroke="#333" stroke-width="2"/>
<ellipse cx="200" cy="38" rx="19" ry="13" fill="#f6b5c8" stroke="#333" stroke-width="1.5"/>
<path d="M190 38q5 -6 10 0q5 6 10 0" fill="none" stroke="#c0728b" stroke-width="1.5"/>
<circle cx="190" cy="56" r="3" fill="#333"/><circle cx="210" cy="56" r="3" fill="#333"/>
<path d="M192 66q8 6 16 0" fill="none" stroke="#333" stroke-width="2"/>
<ellipse cx="180" cy="122" rx="17" ry="26" fill="#f7c6c6" stroke="#333" stroke-width="2"/>
<ellipse cx="220" cy="122" rx="17" ry="26" fill="#f7c6c6" stroke="#333" stroke-width="2"/>
<path d="M208 132c-14 -14 -8 -26 2 -22c10 -4 16 8 -2 22z" fill="#e0525e" stroke="#333" stroke-width="2"/>
<path d="M176 168c0 -12 40 -16 46 -2c4 14 -20 24 -36 18c-8 -3 -10 -8 -10 -16z" fill="#ffd9a0" stroke="#333" stroke-width="2"/>
<circle cx="177" cy="236" r="9" fill="#fff" stroke="#333" stroke-width="2"/>`;
const BODY: Diagram = {
  svg: BODY_SVG,
  parts: [
    { id: 'brain', x: 200, y: 38, name: B('Brein', 'Brain'), info: B('Die brein laat my dink en onthou.', 'The brain helps me think and remember.') },
    { id: 'lungs', x: 178, y: 122, name: B('Longe', 'Lungs'), info: B('Die longe haal asem.', 'The lungs help me breathe.') },
    { id: 'heart', x: 208, y: 125, name: B('Hart', 'Heart'), info: B('Die hart pomp bloed deur my liggaam.', 'The heart pumps blood round my body.') },
    { id: 'stomach', x: 200, y: 168, name: B('Maag', 'Stomach'), info: B('Die maag maak kos sag.', 'The stomach mixes and softens food.') },
    { id: 'knee', x: 177, y: 236, name: B('Knie', 'Knee'), info: B('Die knie is ’n gewrig. Dit buig my been.', 'The knee is a joint. It bends my leg.') },
  ],
};
const MAP: Diagram = {
  svg: `<rect width="400" height="300" fill="#d9f0c8"/>
<rect x="178" y="0" width="44" height="300" fill="#8ec9ee" stroke="#333" stroke-width="2"/>
<path d="M160 150h80" stroke="#333" stroke-width="2"/>
<rect x="166" y="136" width="68" height="30" rx="4" fill="#c99a63" stroke="#333" stroke-width="2"/>
<path d="M174 136v30M186 136v30M198 136v30M210 136v30M222 136v30" stroke="#8a6238" stroke-width="2"/>
<path d="M60 151h100M240 151h100" stroke="#e6c88f" stroke-width="12" stroke-linecap="round"/>
<rect x="50" y="50" width="86" height="60" fill="#fde9a9" stroke="#333" stroke-width="2"/>
<path d="M42 50l51 -32l51 32z" fill="#e0525e" stroke="#333" stroke-width="2"/>
<rect x="84" y="78" width="20" height="32" fill="#8a6238" stroke="#333" stroke-width="2"/>
<rect x="60" y="62" width="16" height="16" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="272" y="56" width="70" height="52" fill="#f6c9d8" stroke="#333" stroke-width="2"/>
<path d="M264 56l43 -30l43 30z" fill="#7d8ca3" stroke="#333" stroke-width="2"/>
<rect x="298" y="80" width="18" height="28" fill="#8a6238" stroke="#333" stroke-width="2"/>
<rect x="85" y="205" width="16" height="40" fill="#8a6238" stroke="#333" stroke-width="2"/>
<circle cx="93" cy="195" r="34" fill="#5fbf63" stroke="#333" stroke-width="2"/>
<rect x="270" y="205" width="70" height="46" fill="#cdbcf2" stroke="#333" stroke-width="2"/>
<rect x="296" y="222" width="18" height="29" fill="#8a6238" stroke="#333" stroke-width="2"/>`,
  parts: [
    { id: 'school', x: 93, y: 84, name: B('Skool', 'School'), info: B('Die skool is links van die rivier.', 'The school is on the left of the river.') },
    { id: 'house', x: 307, y: 90, name: B('Huis', 'House'), info: B('Die huis is regs van die rivier.', 'The house is on the right of the river.') },
    { id: 'bridge', x: 200, y: 151, name: B('Brug', 'Bridge'), info: B('Die pad gaan oor die brug.', 'The road goes over the bridge.') },
    { id: 'river', x: 200, y: 245, name: B('Rivier', 'River'), info: B('Die water vloei onder die brug.', 'The water flows under the bridge.') },
    { id: 'tree', x: 93, y: 195, name: B('Boom', 'Tree'), info: B('Die boom is onder die skool.', 'The tree is below the school.') },
  ],
};

// ---------- 1 ----------
const U1: Unit = {
  id: 'life-g-me-unique',
  title: B('Ek is uniek', 'I am unique'),
  blurb: B('Daar is net een van jou!', 'There is only one of you!'),
  pic: 'fingerprint',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: Me (personal information, unique, same and different)' }],
  pages: [
    P('Ek is uniek|I am unique', 'Daar is net een van jou! Jy is uniek. Jou vingerafdruk is anders as almal s’n en bly jou hele lewe lank dieselfde.|There is only one of you! You are unique. Your fingerprint is different from everyone’s and stays the same your whole life.', 'fingerprint', 'Selfs tweelinge het verskillende vingerafdrukke.|Even twins have different fingerprints.'),
    P('My besonderhede|My details', 'My naam, my ouderdom, my adres en my foonnommer is my persoonlike inligting. My adres sê waar ek bly. Ek deel dit net met mense wat my gesin vertrou.|My name, my age, my address and my phone number are my personal details. My address tells where I live. I share it only with people my family trusts.', 'identification-card'),
    P('Dieselfde en anders|The same and different', 'Ek en my vriend is op sommige maniere dieselfde. Ons is ook anders. Een hou van sokker, een van teken.|My friend and I are the same in some ways. We are also different. One likes soccer, one likes drawing.', 'people-holding-hands'),
    P('Wat ek kan doen|What I can do', 'Ek kan dinge doen. ’n Stokperdjie is iets wat ek graag doen. Ek praat ook my eie taal.|I can do things. A hobby is something I love to do. I also speak my own language.', 'artist-palette'),
  ],
  asks: [
    A(1, 'Wat beteken “uniek”?|What does “unique” mean?', 'Daar is net een van my|There is only one of me', ['Ek is baie sterk|I am very strong', 'Ek lyk soos my maat|I look like my friend', 'Ek is die oudste|I am the oldest'], 'Uniek beteken daar is net een.|Unique means there is only one.'),
    A(1, 'Wat is by elke mens anders?|What is different for every single person?', 'Die vingerafdruk|The fingerprint', ['Die oogkleur|The eye colour', 'Die ouderdom|The age', 'Die skoennommer|The shoe size'], 'Baie mense het bruin oë, maar niemand het jou vingerafdruk nie.|Many people have brown eyes, but nobody has your fingerprint.'),
    A(1, 'Wat sê vir mense waar jy bly?|What tells people where you live?', 'My adres|My address', ['My ouderdom|My age', 'My van|My surname', 'My foonnommer|My phone number'], 'Jou adres is jou straat en huisnommer.|Your address is your street and house number.', 'house-with-garden'),
    A(1, 'Wat is ’n stokperdjie?|What is a hobby?', 'Iets wat ek graag doen|Something I love to do', ['Iets wat ek moet doen|Something I must do', 'Iets wat ek wil koop|Something I want to buy', 'Iets wat ek vergeet het|Something I forgot'], '’n Stokperdjie doen jy vir die pret.|You do a hobby for fun.'),
    A(2, 'Lindiwe sing elke dag vir die pret. Wat is sing vir haar?|Lindiwe sings every day for fun. What is singing to her?', '’n Stokperdjie|A hobby', ['’n Taal|A language', '’n Reël|A rule', '’n Werk|A job'], 'Sy doen dit graag, vir die pret.|She loves doing it, for fun.'),
    A(2, 'Thabo is sewe. Watter inligting is dit?|Thabo is seven. Which detail is that?', 'Sy ouderdom|His age', ['Sy adres|His address', 'Sy foonnommer|His phone number', 'Sy van|His surname'], 'Hoe oud jy is, is jou ouderdom.|How old you are is your age.'),
    A(2, '“Mimosastraat 12.” Watter inligting is dit?|“12 Mimosa Street.” Which detail is that?', '’n Adres|An address', ['’n Ouderdom|An age', '’n Foonnommer|A phone number', '’n Van|A surname'], '’n Straat en ’n huisnommer is ’n adres.|A street and a house number make an address.'),
    A(2, 'Tweelinge bly saam in een huis. Wat is tog anders?|Twins live together in one home. What is still different?', 'Hul vingerafdrukke|Their fingerprints', ['Hul verjaarsdag|Their birthday', 'Hul van|Their surname', 'Hul adres|Their address'], 'Selfs tweelinge het verskillende vingerafdrukke.|Even twins have different fingerprints.'),
    A(2, 'Jou maat wil met jou praat, maar sy is ver. Wat het sy nodig?|Your friend is far away and wants to talk to you. What does she need?', 'My foonnommer|My phone number', ['My ouderdom|My age', 'My verjaarsdag|My birthday', 'My van|My surname'], 'Met jou foonnommer kan sy jou bel.|With your phone number she can call you.'),
    A(3, 'Sam en Lee swem albei graag. Wat weet ons is dieselfde?|Sam and Lee both love swimming. What do we know is the same?', 'Hul stokperdjie|Their hobby', ['Hul vingerafdrukke|Their fingerprints', 'Hul ouderdom|Their age', 'Hul adres|Their address'], 'Albei doen dieselfde ding graag.|Both love to do the same thing.', 'person-swimming'),
    A(3, '’n Vreemdeling vra waar jy bly. Wat doen jy?|A stranger asks where you live. What do you do?', 'Ek sê dit nie|I do not say', ['Ek sê net die straat|I say only the street', 'Ek wys my huis|I point to my home', 'Ek skryf dit neer|I write it down'], 'Jy deel jou adres net met mense wat jou gesin vertrou.|You share your address only with people your family trusts.'),
    A(3, 'Wat bly jou hele lewe lank dieselfde?|What stays the same your whole life?', 'My vingerafdruk|My fingerprint', ['My ouderdom|My age', 'My skoennommer|My shoe size', 'My lengte|My height'], 'Jy word ouer en groter, maar jou vingerafdruk bly dieselfde.|You get older and bigger, but your fingerprint stays the same.'),
    A(3, 'Jy trek na ’n ander dorp. Watter inligting verander?|You move to another town. Which detail changes?', 'My adres|My address', ['My naam|My name', 'My ouderdom|My age', 'My verjaarsdag|My birthday'], 'Jy bly nou op ’n ander plek.|You now live in a different place.'),
    A(3, 'Zinzi praat isiZulu en Pieter Afrikaans. Hoe kan hulle maats word?|Zinzi speaks isiZulu and Pieter Afrikaans. How can they become friends?', 'Hulle leer mekaar woorde|They teach each other words', ['Hulle praat nie met mekaar nie|They do not talk', 'Elkeen speel alleen|Each one plays alone', 'Een vergeet sy taal|One forgets his language'], 'Maats kan verskil en by mekaar leer.|Friends can be different and learn from each other.'),
    A(4, 'Twee meisies heet Anna Smit. Wat wys wie is wie?|Two girls are both called Anna Smit. What shows who is who?', 'Hul vingerafdrukke|Their fingerprints', ['Hul name|Their names', 'Hul vanne|Their surnames', 'Hul taal|Their language'], 'Hul name is dieselfde, maar elke vingerafdruk is anders.|Their names are the same, but every fingerprint is different.'),
    A(4, 'Sipho skryf sy naam, ouderdom en adres. Jy wil hom bel. Wat kort nog?|Sipho writes his name, age and address. You want to phone him. What is missing?', 'Sy foonnommer|His phone number', ['Sy straat|His street', 'Sy huisnommer|His house number', 'Hoe oud hy is|How old he is'], 'Straat en huisnommer is al in sy adres.|The street and house number are already in his address.'),
    A(4, 'Jy verjaar. Wat gebeur met jou ouderdom en jou vingerafdruk?|It is your birthday. What happens to your age and your fingerprint?', 'Net my ouderdom verander|Only my age changes', ['Net my vingerafdruk verander|Only my fingerprint changes', 'Albei verander|Both change', 'Albei bly dieselfde|Both stay the same'], 'Jy word ’n jaar ouer. Jou vingerafdruk bly dieselfde.|You turn a year older. Your fingerprint stays the same.'),
    A(5, 'Die hele klas hou van sokker. Is elke kind nog uniek?|The whole class loves soccer. Is each child still unique?', 'Ja, niemand is ’n kopie nie|Yes, nobody is a copy', ['Nee, almal is nou dieselfde|No, all are now the same', 'Net die beste speler|Only the best player', 'Net wie nie speel nie|Only those who do not play'], 'Ons kan van dieselfde ding hou en steeds uniek wees.|We can like the same thing and still be unique.', 'soccer-ball'),
  ],
};

// ---------- 2 ----------
const U2: Unit = {
  id: 'life-g-school-manners',
  title: B('Skool en maniere', 'School and manners'),
  blurb: B('Reëls, groet en vriendelik wees.', 'Rules, greeting and being kind.'),
  pic: 'school',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: At school' }, { grade: 1, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Manners and responsibilities' }],
  pages: [
    P('My skool|My school', 'By die skool is daar ’n onderwyser en ’n hoof. Die hoof lei die skool. Die onderwyser leer ons.|At school there is a teacher and a principal. The principal leads the school. The teacher teaches us.', 'school'),
    P('Klasreëls|Class rules', 'Ons het klasreëls. Luister mooi. Steek jou hand op as jy iets wil sê. Wag jou beurt en deel met ander. So kan almal leer.|We have class rules. Listen well. Put up your hand when you want to speak. Wait your turn and share. Then everyone can learn.', 'raised-hand', 'Reëls help ons om veilig te bly.|Rules help us stay safe.'),
    P('Goeie maniere|Good manners', 'Groet mense mooi, ook ’n besoeker. Sê asseblief en dankie. Vra voor jy iets leen. Om eerlik te wees, is om die waarheid te praat, ook as jy bang is.|Greet people nicely, visitors too. Say please and thank you. Ask before you borrow. Being honest is telling the truth, even when you are scared.', 'waving-hand'),
    P('Waar is wat?|Where is what?', 'Die skool het ’n kantoor, toilette en ’n speelgrond. Besoekers gaan eers na die kantoor. Ek kom te voet, per taxi of met die bus skool toe.|The school has an office, toilets and a playground. Visitors go to the office first. I come to school on foot, by taxi or by bus.', 'bus-stop'),
  ],
  asks: [
    A(1, 'Wie lei die hele skool?|Who leads the whole school?', 'Die hoof|The principal', ['Die onderwyser|The teacher', 'Die sekretaresse|The secretary', 'Die oudste leerder|The oldest learner'], '’n Onderwyser leer ’n klas. Die hoof lei die skool.|A teacher teaches a class. The principal leads the school.'),
    A(1, 'Jy wil iets in die klas sê. Wat doen jy eerste?|You want to say something in class. What do you do first?', 'Ek steek my hand op|I put up my hand', ['Ek roep hard|I call out loudly', 'Ek loop na die bord|I walk to the board', 'Ek fluister vir my maat|I whisper to my friend'], 'So kry elkeen ’n beurt om te praat.|That way everyone gets a turn to talk.'),
    A(1, 'Waarheen gaan ’n besoeker eerste by die skool?|Where does a visitor go first at school?', 'Na die kantoor|To the office', ['Na my klas|To my classroom', 'Na die speelgrond|To the playground', 'Na die toilette|To the toilets'], 'Die kantoor weet dan wie in die skool is.|Then the office knows who is in the school.'),
    A(1, 'Wat beteken eerlik wees?|What does being honest mean?', 'Om die waarheid te praat|Telling the truth', ['Om stil te sit|Sitting still', 'Om eerste klaar te wees|Finishing first', 'Om jou beurt te wag|Waiting your turn'], '’n Eerlike kind sê wat regtig gebeur het.|An honest child says what really happened.'),
    A(2, 'Watter een is ’n klasreël?|Which one is a class rule?', 'Luister as iemand praat|Listen when someone speaks', ['Praat terwyl ander praat|Talk while others talk', 'Wees altyd eerste|Always be first', 'Hou al die kryte|Keep all the crayons'], 'As ons luister, kan almal leer.|When we listen, everyone can learn.'),
    A(2, 'Jy wil Mia se kryte gebruik. Wat sê jy?|You want to use Mia’s crayons. What do you say?', 'Mag ek dit leen, asseblief?|May I borrow them, please?', ['Ek vat dit net gou|I am just taking them', 'Gee dit nou vir my|Give them to me now', 'Jy het te veel kryte|You have too many crayons'], 'Ons vra eers, want dit is Mia se goed.|We ask first, because they belong to Mia.', 'crayon'),
    A(2, '’n Besoeker kom in jou klas. Wat is goeie maniere?|A visitor comes into your class. What is good manners?', 'Ek groet haar|I greet her', ['Ek kyk weg|I look away', 'Ek vra hoe oud sy is|I ask how old she is', 'Ek gesels met my maat|I chat to my friend'], 'Ons groet mense, ook as ons hulle nie ken nie.|We greet people, even when we do not know them.'),
    A(2, 'Jy tel iemand se potlood op. Wat is eerlik?|You pick up someone’s pencil. What is honest?', 'Ek soek wie s’n dit is|I find out whose it is', ['Ek hou dit tot iemand vra|I keep it until someone asks', 'Ek gee dit vir my maat|I give it to my friend', 'Ek sit dit in my tas|I put it in my bag'], 'Die potlood is nie joune nie. Gee dit terug.|The pencil is not yours. Give it back.'),
    A(2, 'Jy verstaan nie jou skoolwerk nie. Wie vra jy eerste?|You do not understand your schoolwork. Who do you ask first?', 'My onderwyser|My teacher', ['Die hoof|The principal', '’n Besoeker|A visitor', 'Die busbestuurder|The bus driver'], 'Die onderwyser leer jou klas en kan verduidelik.|The teacher teaches your class and can explain.'),
    A(3, 'Hoekom het ’n klas reëls?|Why does a class have rules?', 'Sodat almal kan leer|So everyone can learn', ['Sodat niemand mag speel nie|So nobody may play', 'Sodat die onderwyser kan rus|So the teacher can rest', 'Sodat net een kind praat|So only one child talks'], 'Reëls help almal om te leer en veilig te bly.|Rules help everyone to learn and stay safe.'),
    A(3, 'Watter een is NIE goeie maniere nie?|Which one is NOT good manners?', 'Praat terwyl iemand praat|Talking while someone talks', ['Vra voor ek iets leen|Asking before I borrow', '’n Vreemde besoeker groet|Greeting a new visitor', 'Agter in die ry staan|Joining the line at the back'], 'Ons luister tot die ander een klaar is.|We listen until the other person has finished.'),
    A(3, 'Jy breek jou maat se potlood per ongeluk. Wat is eerlik?|You break a friend’s pencil by accident. What is honest?', 'Ek vertel haar dit|I tell her about it', ['Ek sit dit stil terug|I quietly put it back', 'Ek wag tot sy dit sien|I wait until she sees it', 'Ek sê dit was al stukkend|I say it was already broken'], 'Vertel die waarheid en sê jammer.|Tell the truth and say sorry.', 'pencil'),
    A(3, 'Daar is een bal en vyf kinders. Hoe deel hulle?|There is one ball and five children. How do they share?', 'Almal speel saam|Everyone plays together', ['Die eienaar speel alleen|The owner plays alone', 'Die vinnigste kind hou dit|The fastest child keeps it', 'Net die oudste twee speel|Only the oldest two play'], 'Deel beteken almal kry ’n kans.|Sharing means everyone gets a chance.', 'soccer-ball'),
    A(3, 'Jy voel siek in die klas. Wat doen jy eerste?|You feel sick in class. What do you do first?', 'Ek sê vir die onderwyser|I tell the teacher', ['Ek loop alleen huis toe|I walk home alone', 'Ek wag tot na skool|I wait until after school', 'Ek kruip weg in die toilet|I hide in the toilet'], 'Die onderwyser kan die kantoor vra om jou huis te bel.|The teacher can ask the office to phone your home.'),
    A(4, 'Jy swaai nou en Ben wag. Wat is regverdig?|You are on the swing and Ben is waiting. What is fair?', 'Ek swaai kort, dan Ben|I swing briefly, then Ben', ['Ek swaai tot die klok lui|I swing until the bell', 'Ek gee dit vir my maat|I give it to my friend', 'Ek sê hy moet weggaan|I tell him to go away'], 'Ben het gewag. Nou is dit gou sy beurt.|Ben has waited. Soon it is his turn.'),
    A(4, 'Lwazi kry R10 by die skool en gee dit vir die juffrou. Wat wys hy?|Lwazi finds R10 at school and gives it to the teacher. What does he show?', 'Eerlikheid|Honesty', ['Geduld|Patience', 'Netheid|Tidiness', 'Dankbaarheid|Thankfulness'], 'Hy hou nie iets wat nie syne is nie.|He does not keep something that is not his.'),
    A(4, 'Al die kinders praat op een slag. Wat gebeur?|All the children talk at once. What happens?', 'Niemand kan mooi hoor nie|Nobody can hear well', ['Almal leer vinniger|Everyone learns faster', 'Elkeen kry ’n beurt|Everyone gets a turn', 'Die les is gouer klaar|The lesson ends sooner'], 'Daarom steek ons ’n hand op en wag.|That is why we put up a hand and wait.'),
    A(5, 'Ben breek ’n venster. Hy is bang, maar vertel dit. Hoekom is dit goed?|Ben breaks a window. He is scared, but tells. Why is that good?', 'Mense kan hom vertrou|People can trust him', ['Die venster is nou heel|The window is now fixed', 'Niemand sal kwaad wees nie|Nobody will be cross', 'Iemand anders kry die skuld|Someone else gets the blame'], 'Dit is soms moeilik om eerlik te wees, maar dan kan mense jou glo.|Being honest is sometimes hard, but then people can believe you.'),
  ],
};

// ---------- 3 ----------
const U3: Unit = {
  id: 'life-g-my-family',
  title: B('My gesin', 'My family'),
  blurb: B('Ouma, oom, niggie en jy.', 'Gran, uncle, cousin and you.'),
  pic: 'family-man-woman-girl-boy',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: My family' }],
  pages: [
    P('Wat is ’n gesin?|What is a family?', '’n Gesin is mense wat saam bly en vir mekaar omgee. Gesinne is nie almal dieselfde nie.|A family is people who live together and care for each other. Families are not all the same.', 'family-man-woman-girl-boy'),
    P('My naby gesin|My close family', 'Ma, pa, boetie en sussie is my naby gesin. My ma en pa is my ouers. Sommige kinders het een ouer, of iemand anders wat vir hulle sorg.|Mum, dad, brother and sister are my close family. My mum and dad are my parents. Some children have one parent, or someone else who cares for them.', 'family-adult-adult-child-child'),
    P('My uitgebreide gesin|My extended family', 'Ouma en oupa is my ouers se ouers. Ek is hul kleinkind. Oom en tante is my ouers se broer en suster. Hul kinders is my niggies en neefs.|Gran and grandpa are my parents’ parents. I am their grandchild. Uncle and aunt are my parents’ brother and sister. Their children are my cousins.', 'old-woman', 'Sommige kinders bly by hul ouma.|Some children live with their gran.'),
    P('Ons gee om|We care', 'By die huis help ons mekaar, sonder om te kla. Ons deel, ons help en ons sê dankie.|At home we help each other, without complaining. We share, we help and we say thank you.', 'red-heart'),
  ],
  asks: [
    A(1, 'Wie is jou ma se ma?|Who is your mother’s mother?', 'My ouma|My gran', ['My tante|My aunt', 'My niggie|My cousin', 'My suster|My sister'], 'Ma se ma is ouma.|Mum’s mum is gran.'),
    A(1, 'Wie is jou pa se broer?|Who is your father’s brother?', 'My oom|My uncle', ['My oupa|My grandfather', 'My neef|My cousin', 'My boetie|My brother'], 'Pa se broer is ’n oom.|Dad’s brother is an uncle.'),
    A(1, 'Wie is jou ma se suster?|Who is your mother’s sister?', 'My tante|My aunt', ['My ouma|My grandmother', 'My niggie|My cousin', 'My sussie|My sister'], 'Ma se suster is ’n tante.|Mum’s sister is an aunt.'),
    A(1, 'Wat is ’n gesin?|What is a family?', 'Mense wat vir mekaar omgee|People who care for each other', ['Mense wat eenders lyk|People who look the same', 'Mense in dieselfde straat|People in the same street', 'Mense wat ewe oud is|People of the same age'], 'Gesinne verskil, maar in elke gesin gee mense om.|Families differ, but in every family people care.'),
    A(2, 'Jou oom se kind is jou ___.|Your uncle’s child is your ___.', 'niggie of neef|cousin', ['suster of broer|sister or brother', 'tante of oom|aunt or uncle', 'ouma of oupa|gran or grandpa'], '’n Meisie is ’n niggie en ’n seun is ’n neef.|A boy or a girl, both are called cousins.'),
    A(2, 'Wie is jou pa se pa?|Who is your father’s father?', 'My oupa|My grandfather', ['My oom|My uncle', 'My neef|My cousin', 'My boetie|My brother'], 'Pa se pa is oupa.|Dad’s dad is grandpa.'),
    A(2, 'Wie is almal uitgebreide familie?|Who are all extended family?', 'Ouma, oom en niggie|Gran, uncle and cousin', ['Ma, pa en boetie|Mum, dad and brother', 'Juffrou, hoof en leerder|Teacher, principal and learner', 'Buurman, maat en bakker|Neighbour, friend and baker'], 'Ma, pa en boetie is naby gesin.|Mum, dad and brother are close family.'),
    A(2, 'Hoe wys jy tuis dat jy omgee?|How do you show at home that you care?', 'Ek help sonder om te kla|I help without complaining', ['Ek help net vir geld|I help only for money', 'Ek sê my sussie moet help|I tell my sister to help', 'Ek wag tot Ma alles doen|I wait until Mum does everything'], 'Omgee is om te help en te deel.|Caring is helping and sharing.'),
    A(2, 'Jou ouers se ouers is jou ___.|Your parents’ parents are your ___.', 'ouma en oupa|gran and grandpa', ['oom en tante|uncle and aunt', 'niggie en neef|cousins', 'boetie en sussie|brother and sister'], 'Ouma en oupa was eers jou ma of pa se ouers.|Gran and grandpa were your mum’s or dad’s parents first.'),
    A(3, 'Thandi bly net by haar ouma. Is hulle ’n gesin?|Thandi lives with just her gran. Are they a family?', 'Ja, hulle gee om|Yes, they care for each other', ['Nee, twee is te min|No, two are too few', 'Nee, daar moet kinders kom|No, there must be more children', 'Net as ’n tante intrek|Only if an aunt moves in'], 'Gesinne kan groot of klein wees.|Families can be big or small.'),
    A(3, 'My tante se dogter is my ___.|My aunt’s daughter is my ___.', 'niggie|cousin', ['suster|sister', 'tante|aunt', 'ouma|gran'], '’n Tante se kind is ’n niggie of neef.|An aunt’s child is a cousin.'),
    A(3, 'Jou ma se broer is ook jou ouma se seun. Wie is hy?|Your mum’s brother is also your gran’s son. Who is he?', 'My oom|My uncle', ['My oupa|My grandfather', 'My neef|My cousin', 'My broer|My brother'], 'Ma se broer is altyd jou oom.|Mum’s brother is always your uncle.'),
    A(3, 'Ma is moeg en die skottelgoed is vuil. Wat wys omgee?|Mum is tired and the dishes are dirty. What shows caring?', 'Ek was en droog dit af|I wash and dry them', ['Ek sit my bord ook daar|I add my plate too', 'Ek vra wat ons môre eet|I ask about supper tomorrow', 'Ek gaan speel buite|I go out to play'], 'Jy sien wat nodig is en help.|You see what is needed and you help.'),
    A(3, 'Jou neef kom kuier. Wie se kind kan hy wees?|Your cousin comes to visit. Whose child can he be?', 'My oom s’n|My uncle’s', ['My ouma s’n|My gran’s', 'My sussie s’n|My sister’s', 'My ma s’n|My mum’s'], 'Ma se kind is jou broer. Oom se kind is jou neef.|Mum’s child is your brother. Uncle’s child is your cousin.'),
    A(4, 'Jou ma is die dogter van jou ___.|Your mum is the daughter of your ___.', 'ouma|gran', ['tante|aunt', 'niggie|cousin', 'suster|sister'], 'Ouma is ma se ma, dus is ma haar dogter.|Gran is mum’s mum, so mum is her daughter.'),
    A(4, 'Ma se suster het ’n seun. Hy is my ___.|Mum’s sister has a son. He is my ___.', 'neef|cousin', ['broer|brother', 'oom|uncle', 'oupa|grandpa'], 'Ma se suster is my tante. Haar seun is my neef.|Mum’s sister is my aunt. Her son is my cousin.'),
    A(4, 'Ouma is jou pa se ma. Wat is jy vir haar?|Gran is your dad’s mum. What are you to her?', 'Haar kleinkind|Her grandchild', ['Haar kind|Her child', 'Haar niggie of neef|Her cousin', 'Haar suster of broer|Her sister or brother'], 'Haar kind se kind is haar kleinkind.|Her child’s child is her grandchild.'),
    A(5, 'Ma en oom Ben het dieselfde ma. Wie is sy vir jou?|Mum and Uncle Ben have the same mum. Who is she to you?', 'My ouma|My gran', ['My tante|My aunt', 'My niggie|My cousin', 'My suster|My sister'], 'Sy is jou ma se ma, dus is sy jou ouma.|She is your mum’s mum, so she is your gran.'),
  ],
};

// ---------- 4 ----------
const U4: Unit = {
  id: 'life-g-homes-maps',
  title: B('Huise en prentekaarte', 'Homes and picture maps'),
  blurb: B('Waar bly mense, en hoe vind ek my pad?', 'Where do people live, and how do I find my way?'),
  pic: 'house-with-garden',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: Homes' }, { grade: 1, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: Picture maps' }],
  pages: [
    P('Verskillende huise|Different homes', 'Mense bly in huise, woonstelle, hutte en sinkhuise. ’n Woonstel is een huis in ’n groot gebou. ’n Hut het dikwels ’n grasdak. Elke huis gee skuiling teen reën en son.|People live in houses, flats, huts and zinc homes. A flat is one home in a big building. A hut often has a grass roof. Every home gives shelter from rain and sun.', 'houses', 'Sommige huise is van modder gemaak.|Some homes are made of mud.'),
    P('Waarvan is huise gemaak?|What are homes made of?', 'Bakstene word van klei gemaak. Hulle is sterk, ook in harde wind. Hout kom van bome. Dik moddermure bly koel. Sink hou reën uit, maar word warm in die son.|Bricks are made from clay. They are strong, even in strong wind. Wood comes from trees. Thick mud walls stay cool. Zinc keeps rain out, but gets hot in the sun.', 'brick'),
    P('’n Prentekaart|A picture map', '’n Prentekaart wys waar dinge is. Kyk: die skool is links van die rivier. Die huis is regs.|A picture map shows where things are. Look: the school is left of the river. The house is on the right.', 'world-map', undefined, MAP),
    P('Pad-woorde|Route words', 'Ons sê langs, bo, onder, op en af. Die pad gaan oor die brug. Die water vloei onder die brug.|We say next to, over, under, up and down. The road goes over the bridge. The water flows under the bridge.', 'bridge-at-night'),
  ],
  asks: [
    A(1, 'Waarvan word bakstene gemaak?|What are bricks made from?', 'Klei|Clay', ['Hout|Wood', 'Sink|Zinc', 'Gras|Grass'], 'Klei word gevorm en gebak tot dit hard is.|Clay is shaped and baked until it is hard.', 'brick'),
    A(1, 'Wat is ’n woonstel?|What is a flat?', 'Een huis in ’n groot gebou|One home in a big building', ['’n Ronde huis met grasdak|A round home with grass roof', '’n Huis van sinkplate|A home of zinc sheets', '’n Huis op wiele|A home on wheels'], 'Baie gesinne bly in een groot gebou.|Many families live in one big building.'),
    A(1, 'Wat wys ’n prentekaart?|What does a picture map show?', 'Waar dinge is|Where things are', ['Hoe laat dit is|What time it is', 'Hoe die weer is|What the weather is', 'Wie in ’n huis bly|Who lives in a home'], '’n Kaart help ons om plekke te vind.|A map helps us to find places.', 'world-map'),
    A(1, 'Waarvan is ’n hut se dak dikwels gemaak?|What is a hut’s roof often made of?', 'Gras|Grass', ['Bakstene|Bricks', 'Plastiek|Plastic', 'Klippe|Stones'], '’n Dik grasdak hou reën en son uit.|A thick grass roof keeps out rain and sun.'),
    A(2, 'Watter mure bly koel in die somer?|Which walls stay cool in summer?', 'Dik moddermure|Thick mud walls', ['Dun sinkmure|Thin zinc walls', 'Plastiekmure|Plastic walls', 'Kartonmure|Cardboard walls'], 'Dik modder hou die hitte buite.|Thick mud keeps the heat out.'),
    A(2, '’n Pad gaan oor ’n brug. Waar vloei die water?|A road goes over a bridge. Where does the water flow?', 'Onder die brug|Under the bridge', ['Bo-oor die brug|Over the bridge', 'Langs die pad|Next to the road', 'Agter die brug om|Around the back'], 'Die brug hou die pad bo die water.|The bridge holds the road above the water.'),
    A(2, 'Op die kaart is die skool links van die rivier. Waar is die huis?|On the map the school is left of the river. Where is the house?', 'Regs van die rivier|Right of the river', ['Links van die rivier|Left of the river', 'Onder die brug|Under the bridge', 'Langs die skool|Next to the school'], 'Die rivier lê tussen die skool en die huis.|The river lies between the school and the house.'),
    A(2, 'Teen wat beskerm elke huis ons?|What does every home protect us from?', 'Reën en son|Rain and sun', ['Honger en dors|Hunger and thirst', 'Hoes en nies|Coughs and sneezes', 'Skoolwerk en take|Schoolwork and chores'], 'Dit noem ons skuiling.|We call this shelter.'),
    A(2, 'Watter boumateriaal kom van bome?|Which building material comes from trees?', 'Hout|Wood', ['Bakstene|Bricks', 'Sink|Zinc', 'Modder|Mud'], 'Hout word uit boomstamme gesaag.|Wood is sawn from tree trunks.'),
    A(3, 'Hoekom is ’n sinkhuis warm in die somer?|Why is a zinc home hot in summer?', 'Die son bak op dun sink|Sun beats on the thin zinc', ['Sink laat reën in|Zinc lets rain in', 'Sink is baie dik|Zinc is very thick', 'Sink is van klei|Zinc is made of clay'], 'Sink is dun en word gou warm in die son.|Zinc is thin and heats up fast in the sun.'),
    A(3, 'Die winkel is tussen die skool en die huis. Wat is langs die skool?|The shop is between the school and the house. What is next to the school?', 'Die winkel|The shop', ['Die huis|The house', 'Die brug|The bridge', 'Die rivier|The river'], 'Die volgorde is: skool, winkel, huis.|The order is: school, shop, house.'),
    A(3, 'Op ’n kaart is die boom onder die skool. Waar is die skool?|On a map the tree is below the school. Where is the school?', 'Bo die boom|Above the tree', ['Onder die boom|Below the tree', 'Regs van die boom|Right of the tree', 'Agter die boom|Behind the tree'], 'As die boom onder is, is die skool bo.|If the tree is below, the school is above.'),
    A(3, 'Jy teken ’n kaart van jou straat. Wat moet daarop wees?|You draw a map of your street. What must be on it?', 'Die huise en die pad|The homes and the road', ['Die datum en die tyd|The date and the time', 'Almal se name|Everyone’s names', 'Die son en die wolke|The sun and the clouds'], '’n Kaart wys waar plekke is.|A map shows where places are.'),
    A(3, 'Hoekom sit mense sinkplate op ’n dak?|Why do people put zinc sheets on a roof?', 'Dit hou reën uit|It keeps rain out', ['Dit bly koel in die son|It stays cool in the sun', 'Dit is sagter as hout|It is softer than wood', 'Dit kom van bome|It comes from trees'], 'Water loop van die sink af.|Water runs off the zinc.'),
    A(4, 'Jy stap: huis, winkel, brug, skool. Wat kry jy eerste op pad terug?|You walk: home, shop, bridge, school. What comes first on the way back?', 'Die brug|The bridge', ['Die winkel|The shop', 'Die huis|The home', 'Weer die skool|The school again'], 'Terug is die volgorde omgekeer.|Going back, the order is turned around.'),
    A(4, 'Waar die wind sterk waai, watter huis is die beste?|Where the wind is strong, which home is best?', '’n Baksteenhuis|A brick home', ['’n Tent|A tent', '’n Plastiekhuis|A plastic home', '’n Grasskerm|A grass shelter'], 'Bakstene is swaar en sterk.|Bricks are heavy and strong.'),
    A(4, 'Jy is links van die rivier. Die huis is regs. Hoe loop jy?|You are left of the river. The house is right. Which way?', 'Oor die brug|Over the bridge', ['Om die skool|Around the school', 'Langs die rivier af|Down along the river', 'Terug na links|Back to the left'], 'Jy moet by die ander kant van die rivier uitkom.|You must get to the other side of the river.'),
    A(5, 'Dit is baie warm en reën selde. Watter huis bly die koelste?|It is very hot and seldom rains. Which home stays coolest?', 'Dik moddermure, grasdak|Mud walls, grass roof', ['Sinkmure, sinkdak|Zinc walls, zinc roof', 'Plastiekmure, sinkdak|Plastic walls, zinc roof', 'Sinkmure, plastiekdak|Zinc walls, plastic roof'], 'Dik modder en gras hou die hitte uit. Sink word warm.|Thick mud and grass keep heat out. Zinc gets hot.'),
  ],
};

// ---------- 5 ----------
const U5: Unit = {
  id: 'life-g-healthy-habits',
  title: B('Gesonde gewoontes', 'Healthy habits'),
  blurb: B('Slaap, was, eet en speel.', 'Sleep, wash, eat and play.'),
  pic: 'toothbrush',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: Healthy habits' }],
  pages: [
    P('Slaap|Sleep', 'Ons slaap elke nag. Slaap gee ons energie. Ons groei terwyl ons slaap. Kinders het omtrent tien uur slaap nodig. TV laat in die aand hou ons wakker.|We sleep every night. Sleep gives us energy. We grow while we sleep. Children need about ten hours of sleep. TV late at night keeps us awake.', 'sleeping-face', 'Kinders het ongeveer tien uur slaap nodig.|Children need about ten hours of sleep.'),
    P('Skoon bly|Staying clean', 'Was jou hande met seep en water, na die toilet en voor jy eet. Borsel jou tande soggens en saans. Hou jou hare en naels skoon. Vuil sit onder lang naels.|Wash your hands with soap and water, after the toilet and before you eat. Brush your teeth morning and night. Keep your hair and nails clean. Dirt hides under long nails.', 'soap'),
    P('Gesonde kos|Healthy food', 'Eet vrugte, groente, brood en pap. Drink water. Hierdie kos help jou groei. Lekkers, sjokolade en koeldrank is net bederfies. Die suiker laat tande vrot.|Eat fruit, vegetables, bread and pap. Drink water. This food helps you grow. Sweets, chocolate and fizzy drinks are only treats. The sugar makes teeth rot.', 'red-apple'),
    P('Speel en rus|Play and rest', 'Hardloop, spring en speel buite. Dit maak jou hart en spiere sterk. Moenie te lank TV kyk nie, want dan is daar min tyd vir speel en slaap.|Run, jump and play outside. It makes your heart and muscles strong. Do not watch TV for too long, because then there is little time for play and sleep.', 'person-running'),
  ],
  asks: [
    A(1, 'Hoe lank moet ’n kind elke nag slaap?|How long should a child sleep each night?', 'Omtrent tien uur|About ten hours', ['Omtrent vier uur|About four hours', 'Omtrent ses uur|About six hours', 'Omtrent twee uur|About two hours'], 'Kinders groei terwyl hulle slaap.|Children grow while they sleep.', 'sleeping-face'),
    A(1, 'Wanneer borsel jy jou tande?|When do you brush your teeth?', 'Soggens en saans|Morning and night', ['Net soggens|Only in the morning', 'Net na lekkers|Only after sweets', 'Een keer per week|Once a week'], 'Twee keer per dag hou jou tande sterk.|Twice a day keeps your teeth strong.'),
    A(1, 'Wat gee slaap vir jou?|What does sleep give you?', 'Energie|Energy', ['Vitamiene|Vitamins', 'Sterk tande|Strong teeth', 'Skoon hande|Clean hands'], 'Na ’n goeie nag kan jy speel en leer.|After a good night you can play and learn.'),
    A(1, 'Wat laat tande vrot?|What makes teeth rot?', 'Suiker|Sugar', ['Water|Water', 'Groente|Vegetables', 'Tandepasta|Toothpaste'], 'Lekkers en koeldrank is vol suiker.|Sweets and fizzy drinks are full of sugar.', 'tooth'),
    A(2, 'Wanneer moet jy altyd jou hande was?|When must you always wash your hands?', 'Na die toilet|After the toilet', ['Voor ek TV kyk|Before I watch TV', 'Voor ek gaan speel|Before I go and play', 'Na ek geteken het|After I have drawn'], 'So bly kieme nie op jou hande nie.|Then germs do not stay on your hands.'),
    A(2, 'Wat maak jou hande die skoonste?|What gets your hands cleanest?', 'Seep en water|Soap and water', ['Net water|Only water', '’n Nat lap|A wet cloth', '’n Droë handdoek|A dry towel'], 'Seep haal vuil en kieme af.|Soap takes off dirt and germs.'),
    A(2, 'Jy is dors. Watter drankie is die gesondste?|You are thirsty. Which drink is healthiest?', 'Water|Water', ['Koeldrank|Fizzy drink', 'Soet tee|Sweet tea', 'Vrugtesap|Fruit juice'], 'Die ander drankies het baie suiker.|The other drinks have a lot of sugar.'),
    A(2, 'Hoekom hou ons ons naels kort en skoon?|Why do we keep our nails short and clean?', 'Vuil sit onder lang naels|Dirt hides under long nails', ['Lang naels laat ons vaak word|Long nails make us sleepy', 'Lang naels laat tande vrot|Long nails rot our teeth', 'Kort naels groei nooit weer nie|Short nails never grow back'], 'In die vuil is kieme wat jou siek maak.|The dirt has germs that make you sick.'),
    A(2, 'Wat maak jou spiere sterk?|What makes your muscles strong?', 'Hardloop en spring|Running and jumping', ['’n Lang, warm bad|A long, warm bath', 'Sit en TV kyk|Sitting and watching TV', 'Lekkers eet|Eating sweets'], 'As jy beweeg, werk jou spiere.|When you move, your muscles work.'),
    A(3, 'Hoekom is TV laat in die aand ’n slegte idee?|Why is TV late at night a bad idea?', 'Dan slaap ek te min|Then I sleep too little', ['Dan vrot my tande|Then my teeth rot', 'Dan word my hande vuil|Then my hands get dirty', 'Dan groei my naels|Then my nails grow'], 'TV hou jou wakker. Dan is jy môre moeg.|TV keeps you awake. Then you are tired tomorrow.', 'television'),
    A(3, 'Ben is elke dag moeg in die klas. Wat kan help?|Ben is tired in class every day. What can help?', 'Vroeër gaan slaap|Going to bed earlier', ['Meer lekkers eet|Eating more sweets', 'Minder water drink|Drinking less water', 'Saans meer TV kyk|Watching more TV at night'], 'Slaap gee ’n mens energie.|Sleep gives us energy.'),
    A(3, 'Watter kos is net ’n bederfie?|Which food is only a treat?', 'Sjokolade|Chocolate', ['Pap|Pap', 'Brood|Bread', 'Wortels|Carrots'], 'Sjokolade het baie suiker. Eet dit net soms.|Chocolate has a lot of sugar. Eat it only sometimes.'),
    A(3, 'Jy speel met die hond. Nou gaan jy eet. Wat doen jy eers?|You play with the dog. Now you will eat. What do you do first?', 'My hande was|Wash my hands', ['My tande borsel|Brush my teeth', 'My hare kam|Comb my hair', '’n Bietjie rus|Rest a little'], 'Kieme van die hond se pels kan op jou kos kom.|Germs from the dog’s fur can get on your food.', 'dog-face'),
    A(3, 'Watter speletjie gee jou lyf oefening?|Which game gives your body exercise?', 'Tou spring|Skipping with a rope', ['’n Legkaart bou|Building a puzzle', '’n Prent inkleur|Colouring a picture', 'Raaisels vra|Asking riddles'], 'Jou hart en spiere werk as jy spring.|Your heart and muscles work when you jump.'),
    A(4, 'Anna eet elke dag lekkers en borsel selde. Wat kan gebeur?|Anna eats sweets every day and seldom brushes. What can happen?', 'Haar tande kan vrot|Her teeth can rot', ['Haar tande groei vinniger|Her teeth grow faster', 'Haar hare val uit|Her hair falls out', 'Sy slaap beter|She sleeps better'], 'Suiker bly op haar tande sit.|Sugar stays on her teeth.'),
    A(4, 'Jy gaan toilet toe. Wat is die regte volgorde?|You go to the toilet. What is the right order?', 'Afvee, spoel, hande was|Wipe, flush, wash hands', ['Hande was, afvee, spoel|Wash hands, wipe, flush', 'Spoel, hande was, afvee|Flush, wash hands, wipe', 'Afvee, hande was, spoel|Wipe, wash hands, flush'], 'Hande was kom laaste, want die knop het kieme.|Washing comes last, because the handle has germs.'),
    A(4, 'Piet slaap goed en speel buite, maar eet net lekkers. Wat kort hy?|Piet sleeps well and plays outside, but eats only sweets. What is missing?', 'Gesonde kos|Healthy food', ['Genoeg slaap|Enough sleep', 'Oefening|Exercise', 'Vars lug|Fresh air'], 'Hy slaap en speel al. Lekkers help hom nie groei nie.|He already sleeps and plays. Sweets do not help him grow.'),
    A(5, 'Sipho kyk TV van na skool tot laat. Waarvan kry hy te min?|Sipho watches TV from after school until late. What does he get too little of?', 'Speel en slaap|Play and sleep', ['Suiker en slaap|Sugar and sleep', 'Speel en lekkers|Play and sweets', 'Rus en suiker|Rest and sugar'], 'TV vat die tyd vir speel, en dit hou hom wakker.|TV takes his play time, and it keeps him awake.', 'television'),
  ],
};

// ---------- 6 ----------
const U6: Unit = {
  id: 'life-g-body-senses',
  title: B('My liggaam en my sintuie', 'My body and my senses'),
  blurb: B('Wat is binne my, en hoe voel ek die wêreld?', 'What is inside me, and how do I sense the world?'),
  pic: 'brain',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: My body (parts, organs, senses)' }],
  pages: [
    P('My liggaam|My body', 'Ek het ’n kop, ’n lyf, arms en bene. Gewrigte laat my buig: my elmboog, my knie en my vingers.|I have a head, a body, arms and legs. Joints let me bend: my elbow, my knee and my fingers.', 'footprints'),
    P('Binne my|Inside me', 'Ek kan nie my organe sien nie. Die brein dink. Die hart pomp bloed. Die longe haal asem. Die maag maak kos sag. Raak aan die kolle!|I cannot see my organs. The brain thinks. The heart pumps blood. The lungs breathe. The stomach softens food. Tap the dots!', 'brain', 'Jou hart klop meer as honderd duisend keer per dag.|Your heart beats more than a hundred thousand times a day.', BODY),
    P('Vyf sintuie|Five senses', 'Ek sien met my oë. Ek hoor met my ore. Ek ruik met my neus. Ek proe met my tong, en my neus help. Ek voel warm en koud met my vel.|I see with my eyes. I hear with my ears. I smell with my nose. I taste with my tongue, and my nose helps. I feel hot and cold with my skin.', 'eye'),
    P('Bene|Bones', 'My geraamte is al my bene saam. Dit hou my regop. My skedel beskerm my brein. My ribbes beskerm my hart en longe.|My skeleton is all my bones together. It holds me up. My skull protects my brain. My ribs protect my heart and lungs.', 'bone'),
  ],
  asks: [
    A(1, 'Watter orgaan pomp bloed?|Which organ pumps blood?', 'Die hart|The heart', ['Die brein|The brain', 'Die maag|The stomach', 'Die longe|The lungs'], 'Die hart pomp bloed deur jou hele lyf.|The heart pumps blood through your whole body.'),
    A(1, 'Watter orgaan laat jou dink?|Which organ helps you think?', 'Die brein|The brain', ['Die hart|The heart', 'Die maag|The stomach', 'Die longe|The lungs'], 'Die brein dink en onthou.|The brain thinks and remembers.'),
    A(1, 'Met watter deel proe jy?|Which part do you taste with?', 'Die tong|The tongue', ['Die tande|The teeth', 'Die vel|The skin', 'Die maag|The stomach'], 'Die tande kou, maar die tong proe.|The teeth chew, but the tongue tastes.'),
    A(1, 'Wat noem ons al ons bene saam?|What do we call all our bones together?', 'Die geraamte|The skeleton', ['Die spiere|The muscles', 'Die gewrigte|The joints', 'Die organe|The organs'], 'Die geraamte hou jou regop.|The skeleton holds you up.'),
    A(2, 'Met watter orgaan haal jy asem?|Which organ do you breathe with?', 'Die longe|The lungs', ['Die maag|The stomach', 'Die hart|The heart', 'Die brein|The brain'], 'Die longe vul met lug.|The lungs fill with air.'),
    A(2, 'Wat is ’n knie?|What is a knee?', '’n Gewrig|A joint', ['’n Orgaan|An organ', '’n Sintuig|A sense', '’n Rib|A rib'], '’n Gewrig laat jou buig.|A joint lets you bend.'),
    A(2, 'Hoe weet jy die badwater is te warm?|How do you know the bath water is too hot?', 'My vel voel dit|My skin feels it', ['My oë sien dit|My eyes see it', 'My ore hoor dit|My ears hear it', 'My tong proe dit|My tongue tastes it'], 'Jou vel voel warm en koud.|Your skin feels hot and cold.'),
    A(2, 'Wat beskerm jou brein?|What protects your brain?', 'My skedel|My skull', ['My ribbes|My ribs', 'My nek|My neck', 'My tande|My teeth'], 'Die skedel is hard, soos ’n helm.|The skull is hard, like a helmet.'),
    A(2, 'Watter een is ’n gewrig?|Which one is a joint?', 'My elmboog|My elbow', ['My maag|My stomach', 'My brein|My brain', 'My neus|My nose'], 'Jou arm buig by die elmboog.|Your arm bends at the elbow.'),
    A(3, 'Jou oë is toe. Jy weet Ma braai uie. Watter sintuig help?|Your eyes are closed. You know Mum is frying onions. Which sense helps?', 'Ruik|Smell', ['Sien|Sight', 'Proe|Taste', 'Voel|Touch'], 'Die reuk kom deur jou neus.|The smell comes in through your nose.', 'onion'),
    A(3, 'Jy sluk jou kos. Waarheen gaan dit?|You swallow your food. Where does it go?', 'Na my maag|To my stomach', ['Na my longe|To my lungs', 'Na my hart|To my heart', 'Na my brein|To my brain'], 'Die maag maak die kos sag.|The stomach makes the food soft.'),
    A(3, 'Jy hardloop vinnig. Watter orgaan klop nou vinniger?|You run fast. Which organ now beats faster?', 'My hart|My heart', ['My maag|My stomach', 'My brein|My brain', 'My tong|My tongue'], 'Jou spiere het meer bloed nodig as jy hardloop.|Your muscles need more blood when you run.'),
    A(3, 'Wat kan jy nie sonder gewrigte doen nie?|What can you not do without joints?', 'My arm buig|Bend my arm', ['Klanke hoor|Hear sounds', 'Blomme ruik|Smell flowers', 'Lug inasem|Breathe in air'], 'Gewrigte is die plekke waar jou bene buig.|Joints are the places where your bones bend.'),
    A(3, 'Wat sou jy sonder ’n geraamte nie kon doen nie?|What could you not do without a skeleton?', 'Regop staan|Stand up straight', ['Kos proe|Taste food', 'Musiek hoor|Hear music', 'Kleure sien|See colours'], 'Die geraamte hou jou lyf regop.|The skeleton holds your body up.'),
    A(4, 'Dit is stikdonker. Watter sintuig help jou die minste?|It is completely dark. Which sense helps you least?', 'Sien|Sight', ['Hoor|Hearing', 'Voel|Touch', 'Ruik|Smell'], 'Sonder lig kan jou oë nie sien nie.|Without light your eyes cannot see.'),
    A(4, 'Jou neus is toe. Hoekom proe jy jou kos minder?|Your nose is blocked. Why do you taste your food less?', 'Die neus help proe|The nose helps with taste', ['Die tong slaap|The tongue is asleep', 'Die maag is vol|The stomach is full', 'Die kos is te koud|The food is too cold'], 'Jou neus en tong werk saam.|Your nose and tongue work together.'),
    A(4, 'Die bal tref jou bors. Wat hou jou hart en longe veilig?|A ball hits your chest. What keeps your heart and lungs safe?', 'My ribbes|My ribs', ['My skedel|My skull', 'My maag|My stomach', 'My gewrigte|My joints'], 'Die ribbes is soos ’n hok om jou hart en longe.|The ribs are like a cage around your heart and lungs.'),
    A(5, 'Jy sien ’n bal kom en vang dit. Wat gebeur eerste?|You see a ball coming and catch it. What happens first?', 'My oë sien die bal|My eyes see the ball', ['My brein sê: vang!|My brain says: catch!', 'My arms gaan op|My arms go up', 'My vingers vou toe|My fingers close'], 'Eers sien jy, dan dink die brein, dan beweeg jou lyf.|First you see, then the brain thinks, then your body moves.'),
  ],
};

// ---------- 7 ----------
const U7: Unit = {
  id: 'life-g-stay-healthy',
  title: B('Gesond bly en wat ons skaad', 'Staying healthy and what can harm us'),
  blurb: B('Kieme, skoon water en veilige kos.', 'Germs, clean water and safe food.'),
  pic: 'face-with-medical-mask',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: Healthy lifestyle' }, { grade: 1, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Keeping my body safe (protect against illness)' }],
  pages: [
    P('Nies en hoes|Sneezing and coughing', 'Kieme is baie klein. Hulle versprei as ons nies of hoes. Nies in jou elmboog of ’n sakdoek, nie in jou hande nie. Hande raak aan alles. Was hulle met seep.|Germs are very small. They spread when we sneeze or cough. Sneeze into your elbow or a tissue, not your hands. Hands touch everything. Wash them with soap.', 'sneezing-face'),
    P('Skoon kos en water|Clean food and water', 'Was vrugte en groente met skoon water. Kook rivierwater: dit maak kieme dood. Maak kos toe, want vlieë dra kieme. Hou melk koud, want kieme groei stadiger in die yskas.|Wash fruit and vegetables in clean water. Boil river water: it kills germs. Cover food, because flies carry germs. Keep milk cold, because germs grow more slowly in the fridge.', 'fly'),
    P('Bloed|Blood', 'Bloed kan kieme dra. Moenie aan iemand anders se bloed raak nie. Roep dadelik ’n grootmens.|Blood can carry germs. Do not touch another person’s blood. Call a grown-up at once.', 'drop-of-blood'),
    P('Wat skaad my?|What harms me?', 'Rook maak jou longe siek. Alkohol, soos bier, en dwelms kan jou liggaam skade doen. Sê nee, ook vir ’n maat. Vertel ’n grootmens.|Smoking makes your lungs sick. Alcohol, like beer, and drugs can harm your body. Say no, even to a friend. Tell a grown-up.', 'prohibited'),
  ],
  asks: [
    A(1, 'Jy moet nies en het nie ’n sakdoek nie. Waarin nies jy?|You must sneeze and have no tissue. What do you sneeze into?', 'My elmboog|My elbow', ['My hande|My hands', 'My skoot|My lap', 'Die lug|The air'], 'Jou elmboog raak nie aan ander goed nie.|Your elbow does not touch other things.', 'sneezing-face'),
    A(1, 'Wat doen kook met vuil water?|What does boiling do to dirty water?', 'Dit maak kieme dood|It kills the germs', ['Dit maak dit soet|It makes it sweet', 'Dit haal die sand uit|It takes out the sand', 'Dit maak die water meer|It makes more water'], 'Laat gekookte water eers afkoel voor jy drink.|Let boiled water cool before you drink.'),
    A(1, 'Wat kan vlieë op ons kos los?|What can flies leave on our food?', 'Kieme|Germs', ['Sout|Salt', 'Suiker|Sugar', 'Vitamiene|Vitamins'], 'Vlieë sit eers op vuil goed en dan op kos.|Flies sit on dirty things first and then on food.', 'fly'),
    A(1, 'Watter deel van jou lyf maak rook siek?|Which part of your body does smoke make sick?', 'Die longe|The lungs', ['Die ore|The ears', 'Die knieë|The knees', 'Die naels|The nails'], 'Jy asem die rook in, reguit na jou longe.|You breathe the smoke in, straight to your lungs.'),
    A(2, 'Jy koop ’n appel. Wat doen jy voor jy dit eet?|You buy an apple. What do you do before you eat it?', 'Ek was dit|I wash it', ['Ek vryf dit blink|I rub it shiny', 'Ek ruik daaraan|I smell it', 'Ek sit dit in die son|I put it in the sun'], 'Baie hande het aan die appel geraak.|Many hands have touched the apple.', 'red-apple'),
    A(2, 'Waar bly melk die langste vars?|Where does milk stay fresh the longest?', 'In die yskas|In the fridge', ['In die kas|In the cupboard', 'Op die tafel|On the table', 'By die venster|At the window'], 'Kieme groei stadig as dit koud is.|Germs grow slowly when it is cold.'),
    A(2, 'Hoe hou jy vlieë van kos af weg?|How do you keep flies away from food?', 'Ek maak dit toe|I cover it', ['Ek maak dit warm|I warm it up', 'Ek sit dit buite|I put it outside', 'Ek roer dit|I stir it'], '’n Deksel of net hou vlieë uit.|A lid or a net keeps flies out.'),
    A(2, 'Jou maat se knie bloei. Wat doen jy?|Your friend’s knee is bleeding. What do you do?', 'Ek roep ’n grootmens|I call a grown-up', ['Ek vee die bloed af|I wipe the blood off', 'Ek plak self ’n pleister op|I put on a plaster myself', 'Ek sê vir niemand nie|I tell nobody'], 'Moenie aan iemand anders se bloed raak nie.|Do not touch another person’s blood.'),
    A(2, 'Watter drankie kan ’n kind se liggaam skade doen?|Which drink can harm a child’s body?', 'Bier|Beer', ['Melk|Milk', 'Water|Water', 'Rooibostee|Rooibos tea'], 'In bier is daar alkohol. Dit is nie vir kinders nie.|There is alcohol in beer. It is not for children.'),
    A(3, 'Hoekom nies ons nie in ons hande nie?|Why do we not sneeze into our hands?', 'Hande raak aan alles|Hands touch everything', ['Hande kry te koud|Hands get too cold', 'Kieme sterf op hande|Germs die on hands', 'Hande nies ook|Hands sneeze too'], 'So kom die kieme op deure, speelgoed en maats.|That is how germs get on doors, toys and friends.'),
    A(3, 'Hoekom hou ’n yskas kos langer vars?|Why does a fridge keep food fresh for longer?', 'Kieme groei stadiger|Germs grow more slowly', ['Alle kieme gaan dood|All the germs die', 'Die yskas was die kos|The fridge washes the food', 'Die kos word nuut|The food becomes new'], 'Koue maak kieme stadig, maar nie dood nie.|Cold slows germs down, but does not kill them.'),
    A(3, 'Jy het in jou hande genies. Wat doen jy nou?|You sneezed into your hands. What do you do now?', 'Ek was hulle met seep|I wash them with soap', ['Ek vee hulle af|I wipe them off', 'Ek waai hulle droog|I wave them dry', 'Ek steek hulle weg|I hide them away'], 'Net seep en water haal die kieme goed af.|Only soap and water take the germs off well.'),
    A(3, '’n Maat bied jou ’n sigaret aan. Wat doen jy?|A friend offers you a cigarette. What do you do?', 'Sê nee, vertel ’n grootmens|Say no, tell a grown-up', ['Probeer dit net een keer|Try it just once', 'Sê nee, hou dit geheim|Say no, keep it secret', 'Vat dit vir later|Take it for later'], 'Nee sê is dapper, en ’n grootmens kan help.|Saying no is brave, and a grown-up can help.'),
    A(3, 'Die rivierwater lyk helder. Is dit veilig om te drink?|The river water looks clear. Is it safe to drink?', 'Eers as dit gekook is|Only once it is boiled', ['Ja, want dit is helder|Yes, because it is clear', 'Ja, want dit vloei vinnig|Yes, because it flows fast', 'Ja, want dit is koud|Yes, because it is cold'], 'Kieme is te klein om te sien.|Germs are too small to see.', 'droplet'),
    A(4, 'Die krag is die hele dag af. Watter kos word eerste sleg?|The power is off all day. Which food goes bad first?', 'Melk|Milk', ['Rys|Rice', 'Meel|Flour', 'Blikkiesboontjies|Tinned beans'], 'Melk moet koud bly. Die ander kos nie.|Milk must stay cold. The other foods need not.'),
    A(4, 'Zola hoes oor die kos. Môre is drie maats siek. Hoekom?|Zola coughs over the food. Tomorrow three friends are sick. Why?', 'Die kieme het versprei|The germs spread', ['Die kos was te koud|The food was too cold', 'Hulle het te min geëet|They ate too little', 'Die kos was sonder sout|The food had no salt'], 'Kieme vlieg uit as ’n mens hoes.|Germs fly out when a person coughs.'),
    A(4, 'Jy het net rivierwater. Watter volgorde is reg?|You have only river water. Which order is right?', 'Kook, afkoel, drink|Boil, cool, drink', ['Afkoel, drink, kook|Cool, drink, boil', 'Drink, kook, afkoel|Drink, boil, cool', 'Kook, drink, afkoel|Boil, drink, cool'], 'Kook maak kieme dood. Afkoel keer dat jy brand.|Boiling kills germs. Cooling keeps you from burning.'),
    A(5, 'Iemand was slaai met vuil rivierwater. Wat is verkeerd?|Someone washes salad in dirty river water. What is wrong?', 'Kieme kom op die slaai|Germs get on the salad', ['Slaai word nooit gewas nie|Salad is never washed', 'Die slaai word soet|The salad turns sweet', 'Slaai moet eers vries|Salad must freeze first'], 'Kos was help net as die water self skoon is.|Washing food helps only if the water itself is clean.'),
  ],
};

// ---------- 8 ----------
const U8: Unit = {
  id: 'life-g-first-aid',
  title: B('Eerstehulp', 'First aid'),
  blurb: B('Wat doen jy as iemand seerkry?', 'What do you do when someone gets hurt?'),
  pic: 'adhesive-bandage',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: Health education (first aid)' }],
  pages: [
    P('Eerstehulp|First aid', 'Eerstehulp is die eerste hulp voor die dokter kom. Roep altyd ’n grootmens. Word iemand nie wakker nie? Bel 10177 vir ’n ambulans. Sê waar jy is en wat gebeur het.|First aid is the first help before the doctor comes. Always call a grown-up. Will someone not wake up? Call 10177 for an ambulance. Say where you are and what happened.', 'adhesive-bandage'),
    P('Wond of snit|A cut', 'Was ’n klein sny met skoon water, druk dit droog en plak ’n pleister op. Bloei dit baie? Druk ’n skoon lap op jou sny. Moenie aan iemand anders se bloed raak nie.|Wash a small cut with clean water, pat it dry and put a plaster on. Does it bleed a lot? Press a clean cloth on your cut. Do not touch another person’s blood.', 'drop-of-blood'),
    P('Neusbloei, brand en steek|Nosebleed, burn and sting', 'Neusbloei: sit regop, leun effens vorentoe en knyp die sagte deel van jou neus. Brand: hou dit twintig minute onder koel water, nooit ys of botter nie. Bysteek: hou iets kouds daarop.|Nosebleed: sit up, lean forward a little and pinch the soft part of your nose. Burn: hold it under cool water for twenty minutes, never ice or butter. Bee sting: hold something cold on it.', 'honeybee'),
    P('Eerstehulpkis|First-aid kit', 'In ’n eerstehulpkis is pleisters, watte, ’n verband en handskoene. Handskoene keer dat bloed aan jou vel raak, want bloed kan kieme dra. Hou die kis op ’n veilige plek.|A first-aid kit has plasters, cotton wool, a bandage and gloves. Gloves stop blood from touching your skin, because blood can carry germs. Keep the kit in a safe place.', 'adhesive-bandage'),
  ],
  asks: [
    A(1, 'Wat is eerstehulp?|What is first aid?', 'Hulp voor die dokter kom|Help before the doctor comes', ['Medisyne van die apteek|Medicine from the pharmacy', '’n Operasie in die hospitaal|An operation in hospital', '’n Besoek aan die tandarts|A visit to the dentist'], 'Eerstehulp is wat ons dadelik doen as iemand seerkry.|First aid is what we do at once when someone is hurt.'),
    A(1, 'Watter nommer bel jy vir ’n ambulans?|Which number do you call for an ambulance?', '10177|10177', ['10111|10111', '10717|10717', '11077|11077'], '10111 is die polisie. 10177 is die ambulans.|10111 is the police. 10177 is the ambulance.'),
    A(1, 'Jy brand jou vinger. Wat doen jy eerste?|You burn your finger. What do you do first?', 'Hou dit onder koel water|Hold it under cool water', ['Smeer botter daarop|Spread butter on it', 'Sit ys daarop|Put ice on it', 'Plak ’n pleister daarop|Put a plaster on it'], 'Koel water haal die hitte uit. Ys en botter maak dit erger.|Cool water takes the heat out. Ice and butter make it worse.'),
    A(1, 'Hoe sit jy as jou neus bloei?|How do you sit when your nose bleeds?', 'Regop, effens vorentoe|Upright, leaning forward a little', ['Met my kop agteroor|With my head tipped back', 'Plat op my rug|Flat on my back', 'Met my kop op die tafel|With my head on the table'], 'So loop die bloed nie in jou keel af nie.|Then the blood does not run down your throat.'),
    A(2, 'Hoekom dra helpers handskoene by bloed?|Why do helpers wear gloves near blood?', 'Bloed kan kieme dra|Blood can carry germs', ['Handskoene stop die bloed|Gloves stop the bleeding', 'Bloed is baie warm|Blood is very hot', 'Handskoene maak dit seerder|Gloves make it hurt more'], 'Handskoene keer dat die bloed aan jou vel raak.|Gloves stop the blood from touching your skin.', 'gloves'),
    A(2, 'Waar knyp jy as jou neus bloei?|Where do you pinch when your nose bleeds?', 'Die sagte deel van my neus|The soft part of my nose', ['Die harde been tussen my oë|The hard bone between my eyes', 'My bolip|My top lip', 'My oorlel|My ear lobe'], 'Knyp die sagte deel tien minute lank.|Pinch the soft part for ten minutes.'),
    A(2, 'Hoe lank hou jy ’n brandwond onder koel water?|How long do you hold a burn under cool water?', 'Twintig minute|Twenty minutes', ['Twee sekondes|Two seconds', 'Een minuut|One minute', 'Die hele nag|The whole night'], '’n Brandwond bly lank warm onder die vel.|A burn stays hot under the skin for a long time.'),
    A(2, 'Watter een hoort in ’n eerstehulpkis?|Which one belongs in a first-aid kit?', '’n Verband|A bandage', ['Tandepasta|Toothpaste', 'Botter|Butter', '’n Naelborsel|A nail brush'], 'Moenie botter of tandepasta op ’n wond smeer nie.|Never put butter or toothpaste on a wound.'),
    A(2, 'Wat doen jy met ’n sny voor jy ’n pleister opplak?|What do you do to a cut before you put on a plaster?', 'Was dit met skoon water|Wash it with clean water', ['Blaas daarop|Blow on it', 'Vryf dit met ’n lap|Rub it with a cloth', 'Smeer botter aan|Put butter on it'], 'Water spoel die vuil en kieme uit.|Water rinses out the dirt and germs.'),
    A(3, '’n By steek Thabo. Wat help teen die swelsel?|A bee stings Thabo. What helps with the swelling?', 'Iets kouds daarop hou|Holding something cold on it', ['Iets warms daarop hou|Holding something hot on it', 'Dit hard vryf|Rubbing it hard', 'Dit styf toebind|Tying it up tightly'], 'Koue laat die vel minder swel. ’n Grootmens haal die angel uit.|Cold makes the skin swell less. A grown-up takes out the sting.', 'honeybee'),
    A(3, 'Hoekom leun jy nie agteroor as jou neus bloei nie?|Why do you not lean back when your nose bleeds?', 'Bloed loop in my keel af|Blood runs down my throat', ['My neus word te koud|My nose gets too cold', 'Bloed loop in my ore|Blood runs into my ears', 'My nek kan breek|My neck can break'], 'Sluk jy bloed, kan jy naar word. Leun effens vorentoe.|If you swallow blood, you may feel sick. Lean forward a little.'),
    A(3, 'Lindi brand haar hand. Haar broer gryp botter. Wat sê jy?|Lindi burns her hand. Her brother grabs butter. What do you say?', '“Nee, gebruik koel water”|“No, use cool water”', ['“Nee, gebruik eerder ys”|“No, rather use ice”', '“Ja, smeer dit dik aan”|“Yes, spread it thickly”', '“Ja, maar net ’n bietjie”|“Yes, but only a little”'], 'Botter hou die hitte in en ys kan die vel seermaak.|Butter keeps the heat in and ice can hurt the skin.'),
    A(3, 'Jou maat se been bloei. Daar is nie handskoene nie. Wat is veilig?|Your friend’s leg is bleeding. There are no gloves. What is safe?', 'Hy druk self ’n lap daarop|He presses a cloth on it himself', ['Ek druk met my kaal hand|I press with my bare hand', 'Ek vee die bloed af|I wipe the blood off', 'Ons wag tot dit droog word|We wait until it dries'], 'Druk help die bloeding stop, en jy raak nie aan die bloed nie.|Pressing helps to stop the bleeding, and you do not touch the blood.'),
    A(3, 'Watter kind het ’n ambulans nodig?|Which child needs an ambulance?', 'Een wat nie wakker word nie|One who will not wake up', ['Een met ’n geskaafde knie|One with a grazed knee', 'Een met ’n muskietbyt|One with a mosquito bite', 'Een met ’n splinter|One with a splinter'], 'Dit is ernstig. Bel dadelik 10177.|This is serious. Call 10177 at once.', 'ambulance'),
    A(4, 'Pieter het ’n klein sny. Watter volgorde is reg?|Pieter has a small cut. Which order is right?', 'Was, droogdruk, pleister|Wash, pat dry, plaster', ['Pleister, was, droogdruk|Plaster, wash, pat dry', 'Droogdruk, pleister, was|Pat dry, plaster, wash', 'Was, pleister, droogdruk|Wash, plaster, pat dry'], '’n Pleister kleef net op ’n skoon, droë vel.|A plaster sticks only to clean, dry skin.'),
    A(4, 'Jy bel 10177. Wat moet hulle eerste weet?|You call 10177. What must they know first?', 'Waar ek is en wat gebeur het|Where I am and what happened', ['Wie se skuld dit is|Whose fault it is', 'Wat my graad en skool is|What my grade and school are', 'Hoe laat ek geëet het|What time I ate'], 'Sonder die plek kan die ambulans jou nie vind nie.|Without the place, the ambulance cannot find you.', 'telephone'),
    A(4, 'Een kind skaaf sy knie. Een brand haar hele arm. Wie help julle eerste?|One child grazes a knee. One burns her whole arm. Who do you help first?', 'Die kind met die brandwond|The child with the burn', ['Die kind met die knie|The child with the knee', 'Die kind wat die hardste huil|The child who cries loudest', 'Die jongste kind|The youngest child'], 'Die ergste besering kom eerste. ’n Groot brandwond is ernstig.|The worst injury comes first. A big burn is serious.'),
    A(5, 'Hoekom moet ’n vuil sny gewas word voor die pleister?|Why must a dirty cut be washed before the plaster?', 'Anders sit kieme onder die pleister|Otherwise germs sit under the plaster', ['Water maak die sny dadelik heel|Water heals the cut at once', 'Pleisters werk net op nat vel|Plasters work only on wet skin', 'Water stop altyd die bloeding|Water always stops the bleeding'], 'Die pleister hou nuwe vuil uit, maar ook ou vuil in.|The plaster keeps new dirt out, but also keeps old dirt in.'),
  ],
};

// ---------- 9 ----------
const U9: Unit = {
  id: 'life-g-keep-body-safe',
  title: B('Hou my liggaam veilig', 'Keeping my body safe'),
  blurb: B('My liggaam is myne. Ek mag nee sê.', 'My body is mine. I may say no.'),
  pic: 'raised-hand',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Keeping my body safe' }, { grade: 3, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: Keeping my body safe' }],
  pages: [
    P('My liggaam is myne|My body is mine', 'My liggaam is myne. Niemand mag my seermaak nie. Ek mag nee sê, ook vir iemand wat ek ken. As iemand my seermaak, is dit nooit my skuld nie.|My body is mine. Nobody may hurt me. I may say no, even to someone I know. If someone hurts me, it is never my fault.', 'raised-hand'),
    P('My gevoel sê|My feelings tell me', '’n Ja-gevoel is rustig en bly. ’n Nee-gevoel kan soos ’n knop in my maag voel. Dan sê ek nee, gaan weg en vertel ’n grootmens.|A yes feeling is calm and happy. A no feeling can be like a knot in my tummy. Then I say no, get away and tell a grown-up.', 'red-heart'),
    P('Veilig en onveilig|Safe and unsafe', 'Dit is nie veilig om alleen by ’n halte of in ’n winkelsentrum te wees nie. Ek bly by ’n grootmens wat ek ken. Raak ek weg, vra ek iemand wat in ’n winkel werk.|It is not safe to be alone at a stop or in a shopping mall. I stay with a grown-up I know. If I get lost, I ask someone who works in a shop.', 'bus-stop'),
    P('Vertel ’n grootmens|Tell a grown-up', '’n Verrassing is ’n goeie geheim. ’n Geheim wat my bang maak, vertel ek. Ek vertel my ma, pa, onderwyser of die polisie. Ek vertel tot iemand luister.|A surprise is a good secret. I tell about a secret that scares me. I tell my mum, dad, teacher or the police. I keep telling until someone listens.', 'police-officer', 'Jy kan Childline gratis bel by 116.|You can phone Childline free on 116.'),
  ],
  asks: [
    A(1, 'Vir wie mag jy nee sê?|Who may you say no to?', 'Enigiemand wat my seermaak|Anyone who hurts me', ['Net vir vreemdelinge|Only to strangers', 'Net vir ander kinders|Only to other children', 'Vir niemand nie|To nobody'], 'Jy mag nee sê, ook vir iemand wat jy ken.|You may say no, even to someone you know.', 'raised-hand'),
    A(1, 'Hoe kan ’n nee-gevoel in jou lyf voel?|How can a no feeling feel in your body?', 'Soos ’n knop in my maag|Like a knot in my tummy', ['Warm en rustig in my lyf|Warm and calm inside', 'Bly en lig|Happy and light', 'Lekker vaak|Nice and sleepy'], 'Jou lyf waarsku jou. Luister daarna.|Your body is warning you. Listen to it.'),
    A(1, 'Watter geheim moet jy vertel?|Which secret must you tell?', 'Een wat my bang maak|One that scares me', ['Ma se verjaarsdaggeskenk|Mum’s birthday present', '’n Verrassingspartytjie|A surprise party', 'My wegkruipplek in ’n spel|My hiding place in a game'], '’n Verrassing is goed. ’n Geheim wat sleg voel, vertel ons.|A surprise is fine. We tell a secret that feels bad.'),
    A(1, '’n Grootmens luister nie na jou nie. Wat doen jy?|A grown-up does not listen to you. What do you do?', 'Ek vertel ’n ander een|I tell another one', ['Ek hou dit geheim|I keep it secret', 'Ek hou op vertel|I stop telling', 'Ek sê dis my skuld|I say it is my fault'], 'Vertel tot iemand luister.|Keep telling until someone listens.'),
    A(2, 'Jou neef kielie jou te hard. Wat sê jy?|Your cousin tickles you too hard. What do you say?', '“Stop, ek wil nie meer nie”|“Stop, I do not want this”', ['Niks, want hy is familie|Nothing, because he is family', '“Jammer, dis my skuld”|“Sorry, it is my fault”', '“Nog net ’n bietjie”|“Just a little more”'], 'Jou liggaam is joune, ook by familie.|Your body is yours, with family too.'),
    A(2, 'Waar is dit NIE veilig om alleen te wees nie?|Where is it NOT safe to be alone?', 'By ’n stil taxihalte|At a quiet taxi stop', ['In my bed by die huis|In my bed at home', 'By my tafel in die klas|At my desk in class', 'Op ouma se bank|On gran’s couch'], 'Wag vir vervoer saam met ’n grootmens wat jy ken.|Wait for transport with a grown-up you know.', 'bus-stop'),
    A(2, 'Watter een is ’n ja-gevoel?|Which one is a yes feeling?', 'Veilig by my ouma|Safe with my gran', ['Bang vir iemand|Scared of someone', 'Skaam oor ’n geheim|Ashamed of a secret', 'Naar van bekommernis|Sick with worry'], '’n Ja-gevoel is rustig en bly.|A yes feeling is calm and happy.'),
    A(2, 'Watter gratis nommer is Childline, wat kinders help?|Which free number is Childline, which helps children?', '116|116', ['911|911', '100|100', '999|999'], 'Jy kan 116 gratis bel as jy bang of hartseer is.|You can call 116 free when you are scared or sad.', 'telephone'),
    A(2, '’n Man sê: “Jou ma het my gestuur.” Wat doen jy?|A man says: “Your mum sent me.” What do you do?', 'Ek vra eers my juffrou|I ask my teacher first', ['Ek gaan saam met hom|I go with him', 'Ek vra sy naam en gaan|I ask his name and go', 'Ek wag alleen by hom|I wait alone with him'], '’n Grootmens wat jy vertrou, kan jou ma bel.|A grown-up you trust can phone your mum.'),
    A(3, '’n Geheim voel sleg. Jou maat sê: “Moenie vertel nie.” Wat doen jy?|A secret feels bad. Your friend says: “Do not tell.” What do you do?', 'Ek vertel tog ’n grootmens|I still tell a grown-up', ['Ek hou my belofte|I keep my promise', 'Ek vertel net my maats|I tell only my friends', 'Ek probeer dit vergeet|I try to forget it'], 'Om veilig te wees is belangriker as ’n geheim.|Being safe matters more than a secret.'),
    A(3, 'Jy raak weg in ’n winkelsentrum. Wie vra jy om hulp?|You get lost in a shopping mall. Who do you ask for help?', 'Iemand wat by die kasregister werk|Someone who works at the till', ['Iemand wat buite by ’n kar staan|Someone standing outside at a car', 'Enigeen wat vriendelik lyk|Anyone who looks friendly', 'Niemand, ek loop huis toe|Nobody, I walk home'], '’n Winkelwerker bly in die winkel en kan jou ma roep.|A shop worker stays in the shop and can call your mum.', 'shopping-bags'),
    A(3, 'Kan iemand wat jy ken jou ’n nee-gevoel gee?|Can someone you know give you a no feeling?', 'Ja, en dan vertel ek|Yes, and then I tell', ['Ja, maar ek bly stil|Yes, but I keep quiet', 'Nee, net vreemdelinge kan|No, only strangers can', 'Nee, familie is altyd reg|No, family is always right'], 'Vertrou jou gevoel, wie dit ook al is.|Trust your feeling, whoever it is.'),
    A(3, 'Iemand maak jou seer. Wie se skuld is dit?|Someone hurts you. Whose fault is it?', 'Die ander mens se skuld|The other person’s fault', ['My eie skuld|My own fault', 'Ons albei se skuld|The fault of us both', 'Niemand se skuld nie|Nobody’s fault'], 'Dit is nooit jou skuld nie.|It is never your fault.'),
    A(3, '’n Vreemdeling in ’n kar bied jou lekkers aan. Wat doen jy?|A stranger in a car offers you sweets. What do you do?', 'Sê nee en loop weg|Say no and walk away', ['Vat net die lekkers|Take only the sweets', 'Gaan staan nader|Go and stand closer', 'Vra watter lekkers|Ask which sweets'], 'Bly weg van die kar en vertel ’n grootmens.|Stay away from the car and tell a grown-up.'),
    A(4, 'Sindi kry ’n nee-gevoel. Watter volgorde is reg?|Sindi gets a no feeling. Which order is right?', 'Sê nee, gaan weg, vertel|Say no, get away, tell', ['Bly daar, wag, vergeet|Stay there, wait, forget', 'Sê nee, bly daar, swyg|Say no, stay, keep quiet', 'Gaan weg, swyg, vergeet|Get away, keep quiet, forget'], 'Die laaste stap is belangrik: vertel ’n grootmens.|The last step matters: tell a grown-up.'),
    A(4, 'Jy wag vir ’n taxi. Wat maak dit die veiligste?|You wait for a taxi. What makes it safest?', '’n Grootmens wat ek ken|A grown-up I know', ['’n Vreemdeling wat gesels|A stranger who chats', '’n Stil plek agter ’n muur|A quiet spot behind a wall', '’n Foon met speletjies|A phone with games'], 'Vriendelik wees maak nie ’n vreemdeling veilig nie.|Being friendly does not make a stranger safe.'),
    A(4, 'Een geheim is ’n verrassing. Een maak jou bang. Wat doen jy?|One secret is a surprise. One scares you. What do you do?', 'Vertel net die tweede een|Tell only the second one', ['Vertel net die eerste een|Tell only the first one', 'Hou albei stil|Keep both quiet', 'Vergeet albei|Forget both'], '’n Verrassing maak later almal bly. ’n Bang geheim het hulp nodig.|A surprise makes everyone happy later. A scary secret needs help.'),
    A(5, 'Thabo vertel sy juffrou, maar sy is besig. Wat is reg, en hoekom?|Thabo tells his teacher, but she is busy. What is right, and why?', 'Vertel weer, hy verdien hulp|Tell again, he deserves help', ['Bly stil, sy is besig|Keep quiet, she is busy', 'Wag, dit gaan vanself oor|Wait, it passes by itself', 'Hou op, dis sy skuld|Stop, it is his fault'], 'Dit is nie sy skuld nie. Hy vertel tot iemand luister.|It is not his fault. He keeps telling until someone listens.'),
  ],
};

// ---------- 10 ----------
const U10: Unit = {
  id: 'life-g-safe-at-home',
  title: B('Veilig by die huis', 'Safe at home'),
  blurb: B('Warm potte, medisyne en noodnommers.', 'Hot pots, medicine and emergency numbers.'),
  pic: 'police-car-light',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Safety at home' }],
  pages: [
    P('Kombuis en badkamer|Kitchen and bathroom', 'Vuur, warm potte en skerp messe is gevaarlik. Draai die pot se handvatsel weg van die rand. In die bad kom koue water eerste, dan warm water.|Fire, hot pots and sharp knives are dangerous. Turn the pot’s handle away from the edge. In the bath, cold water goes in first, then hot water.', 'cooking'),
    P('Medisyne en gif|Medicine and poison', 'Net ’n grootmens wat my versorg, gee medisyne. Pille lyk soos lekkers, maar kan my siek maak. Bleikmiddel en paraffien is gif. Die teken vir gif is ’n doodskop. Moet dit nooit proe nie.|Only a grown-up who looks after me gives medicine. Pills look like sweets but can make me sick. Bleach and paraffin are poison. The sign for poison is a skull. Never taste it.', 'skull-and-crossbones'),
    P('Weerlig en elektrisiteit|Lightning and electricity', 'Bly binne as jy donderweer hoor. Steek niks in ’n kragpunt nie. Raak nooit met nat hande aan ’n prop nie, want water en elektrisiteit kan jou skok.|Stay inside when you hear thunder. Do not poke anything into a wall socket. Never touch a plug with wet hands, because water and electricity can shock you.', 'high-voltage'),
    P('Rook en nood|Smoke and emergencies', 'Ruik jy rook, vertel dadelik ’n grootmens. Gaan uit en bly uit. Is jy alleen tuis, hou die deur toe vir iemand wat klop. Hou ’n kaart met noodnommers by die foon.|If you smell smoke, tell a grown-up at once. Get out and stay out. If you are home alone, keep the door shut when someone knocks. Keep a card with emergency numbers by the phone.', 'telephone', 'Polisie: 10111. Ambulans: 10177. Van ’n selfoon af: 112.|Police: 10111. Ambulance: 10177. From a cell phone: 112.'),
  ],
  asks: [
    A(1, 'Watter teken beteken gif?|Which sign means poison?', '’n Doodskop|A skull', ['’n Weerligstraal|A lightning bolt', '’n Vlam|A flame', '’n Rooi kruis|A red cross'], 'Die doodskop sê: moenie proe of drink nie.|The skull says: do not taste or drink.'),
    A(1, 'Watter nommer bel jy vir die polisie?|Which number do you call for the police?', '10111|10111', ['10177|10177', '911|911', '116|116'], '10177 is vir ’n ambulans. 911 is nie ons nommer nie.|10177 is for an ambulance. 911 is not our number.', 'police-car-light'),
    A(1, 'Wie mag vir jou medisyne gee?|Who may give you medicine?', '’n Grootmens wat my versorg|A grown-up who looks after me', ['My maat by die skool|My friend at school', 'Ekself, as ek siek is|I myself, when I am sick', 'Enigeen met pille|Anyone who has pills'], 'Te veel medisyne kan jou baie siek maak.|Too much medicine can make you very sick.', 'pill'),
    A(1, 'Waarheen draai ons ’n pot se handvatsel?|Which way do we turn a pot’s handle?', 'Weg van die rand|Away from the edge', ['Oor die rand|Over the edge', 'Na die vloer|Towards the floor', 'Na die vlam|Towards the flame'], 'So stamp niemand die warm pot af nie.|Then nobody knocks the hot pot off.', 'cooking'),
    A(2, 'Hoekom is pille gevaarlik vir klein kinders?|Why are pills dangerous for small children?', 'Dit lyk soos lekkers|They look like sweets', ['Dit is te groot|They are too big', 'Dit rol onder die bed in|They roll under the bed', 'Dit proe sleg|They taste bad'], '’n Klein kind kan dink dis lekkers en dit eet.|A small child may think they are sweets and eat them.'),
    A(2, 'Jy hoor donderweer. Waar is dit die veiligste?|You hear thunder. Where is it safest?', 'Binne die huis|Inside the house', ['Onder ’n hoë boom|Under a tall tree', 'In die swembad|In the swimming pool', 'Op die oop stoep|On the open porch'], 'Weerlig kan bome en water tref.|Lightning can hit trees and water.'),
    A(2, 'Watter water tap jy eerste in die bad?|Which water do you run into the bath first?', 'Koue water|Cold water', ['Warm water|Hot water', 'Kookwater|Boiling water', 'Seepwater|Soapy water'], 'As die koue eerste in is, brand niemand nie.|If the cold goes in first, nobody gets burnt.', 'bathtub'),
    A(2, 'Jy ruik rook in die huis. Wat doen jy eerste?|You smell smoke at home. What do you do first?', 'Vertel dadelik ’n grootmens|Tell a grown-up at once', ['Soek self die vuur|Look for the fire myself', 'Kruip onder die bed|Hide under the bed', 'Haal my speelgoed|Fetch my toys'], 'Dan gaan almal dadelik uit.|Then everyone goes outside at once.'),
    A(2, 'Watter een is gif?|Which one is poison?', 'Bleikmiddel|Bleach', ['Kookolie|Cooking oil', 'Asyn|Vinegar', 'Rooibostee|Rooibos tea'], 'Bleikmiddel is vir skoonmaak, nooit om te drink nie.|Bleach is for cleaning, never for drinking.'),
    A(3, 'Hoekom raak ons nie met nat hande aan ’n prop nie?|Why do we not touch a plug with wet hands?', 'Ek kan ’n skok kry|I can get a shock', ['My hande word koud|My hands get cold', 'Die prop word vuil|The plug gets dirty', 'Die water raak op|The water runs out'], 'Water en elektrisiteit saam is baie gevaarlik.|Water and electricity together are very dangerous.', 'electric-plug'),
    A(3, 'Jy is alleen tuis. Iemand klop en sê hy ken Pa. Wat doen jy?|You are home alone. Someone knocks and says he knows Dad. What do you do?', 'Ek hou die deur toe|I keep the door shut', ['Ek maak dit net effens oop|I open it just a little', 'Ek laat hom binne wag|I let him wait inside', 'Ek sê ek is alleen|I say I am alone'], 'Jy kan nie weet of dit waar is nie. Bel ’n grootmens.|You cannot know if it is true. Phone a grown-up.'),
    A(3, 'Jy kry ’n bottel sonder ’n etiket. Wat doen jy?|You find a bottle with no label. What do you do?', 'Ek los dit en vertel|I leave it and tell', ['Ek ruik daaraan|I smell it', 'Ek proe ’n druppel|I taste one drop', 'Ek gooi dit uit|I pour it out'], 'Dit kan gif wees, al lyk dit soos water.|It may be poison, even if it looks like water.'),
    A(3, 'Hoekom hou ons ’n kaart met noodnommers by die foon?|Why do we keep a card with emergency numbers by the phone?', 'Om vinnig hulp te kry|To get help fast', ['Om maats te bel|To phone friends', 'Om te leer tel|To learn to count', 'Om geld te spaar|To save money'], 'In gevaar is dit moeilik om ’n nommer te onthou.|In danger it is hard to remember a number.', 'telephone'),
    A(3, 'Paraffien is in ’n koeldrankbottel. Hoekom is dit gevaarlik?|Paraffin is in a cool-drink bottle. Why is that dangerous?', 'Iemand kan dit insluk|Someone may swallow it', ['Die paraffien word soet|The paraffin turns sweet', 'Dit brand dan nie meer nie|Then it no longer burns', 'Die bottel word koud|The bottle gets cold'], 'Paraffien lyk soos water, maar dit is gif.|Paraffin looks like water, but it is poison.'),
    A(4, 'Jou boetie het pille gesluk. Hy lyk gesond. Wat doen jy?|Your little brother swallowed pills. He looks fine. What do you do?', 'Ek kry dadelik hulp|I get help at once', ['Ek kyk of hy siek word|I see if he gets sick', 'Ek laat hom eers slaap|I let him sleep first', 'Ek gee hom lekkers|I give him sweets'], 'Pille kan eers later siek maak. Moenie wag nie.|Pills can make you sick later. Do not wait.'),
    A(4, 'Daar is brand. Jy het uitgekom, maar jou speelding is binne. Wat nou?|There is a fire. You got out, but your toy is inside. What now?', 'Ek bly buite|I stay outside', ['Ek haal dit gou|I fetch it quickly', 'Ek stuur my broer|I send my brother', 'Ek gaan kyk by die deur|I look in at the door'], '’n Speelding kan ons weer kry. Jou lewe nie.|We can get another toy. Not another life.', 'fire'),
    A(4, 'Ma kook en die baba kruip rond. Wat is die gevaarlikste?|Mum is cooking and the baby is crawling. What is most dangerous?', '’n Ketelkoord wat afhang|A kettle cord hanging down', ['’n Houtlepel op die vloer|A wooden spoon on the floor', '’n Yskas wat toe is|A fridge that is shut', '’n Leë plastiekbak|An empty plastic bowl'], 'Die baba kan die kookwater aftrek.|The baby can pull the boiling water down.'),
    A(5, 'Jy is alleen tuis en sien vlamme. Watter volgorde is reg?|You are home alone and see flames. Which order is right?', 'Uitgaan, hulp kry, buite bly|Get out, get help, stay out', ['Hulp kry, teruggaan, oppak|Get help, go back, pack', 'Water gooi, wag, uitgaan|Throw water, wait, get out', 'Deur toemaak, wegkruip, wag|Shut the door, hide, wait'], 'Eers word jy veilig. Dan bel jy hulp en gaan nie weer in nie.|First you get safe. Then you call for help and do not go back in.'),
  ],
};

export const UNITS_LIFE1: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8, U9, U10];
