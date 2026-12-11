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
    P('Ek is uniek|I am unique', 'Daar is net een van jou! Jy is uniek. Jou vingerafdruk is anders as almal s’n.|There is only one of you! You are unique. Your fingerprint is different from everyone’s.', 'fingerprint', 'Selfs tweelinge het verskillende vingerafdrukke.|Even twins have different fingerprints.'),
    P('My besonderhede|My details', 'My naam, my ouderdom, my adres en my foonnommer is my persoonlike inligting.|My name, my age, my address and my phone number are my personal details.', 'identification-card'),
    P('Dieselfde en anders|The same and different', 'Ek en my vriend is op sommige maniere dieselfde. Ons is ook anders. Een hou van sokker, een van teken.|My friend and I are the same in some ways. We are also different. One likes soccer, one likes drawing.', 'people-holding-hands'),
    P('Wat ek kan doen|What I can do', 'Ek kan dinge doen. ’n Stokperdjie is iets wat ek graag doen. Ek praat ook my eie taal.|I can do things. A hobby is something I love to do. I also speak my own language.', 'artist-palette'),
  ],
  asks: [
    A(1, 'Watter een is persoonlike inligting?|Which one is a personal detail?', 'My naam|My name', ['Die weer|The weather', 'Die son|The sun', '’n Wolk|A cloud'], 'Jou naam is joune.|Your name is yours.'),
    A(1, 'Hoeveel van jou is daar?|How many of you are there?', 'Net een|Only one', ['Net twee|Only two', 'Net tien|Only ten', 'Net honderd|Only a hundred'], 'Jy is uniek.|You are unique.'),
    A(1, 'Watter een is net joune?|Which one is only yours?', 'My vingerafdruk|My fingerprint', ['Die son in die lug|The sun in the sky', 'Die maan in die nag|The moon at night', 'Die see by die strand|The sea at the beach'], 'Niemand het jou vingerafdruk nie.|Nobody has your fingerprint.', 'fingerprint'),
    A(1, 'My ___ is die nommer waarmee mense my bel.|My ___ is the number people call me on.', 'foonnommer|phone number', ['stokperdjie|favourite hobby', 'verjaarsdag|birthday party', 'huisadres|street address'], 'Mens bel ’n foonnommer.|You call a phone number.', 'mobile-phone'),
    A(2, 'Watter inligting sê hoe oud jy is?|Which detail tells how old you are?', 'My ouderdom|My age', ['My naam|My name', 'My adres|My address', 'My taal|My language'], 'Ouderdom is hoeveel jaar oud jy is.|Age is how many years old you are.'),
    A(2, 'Watter inligting sê waar jy bly?|Which detail tells where you live?', 'My adres|My address', ['My ouderdom|My age', 'My naam|My name', 'My stokperdjie|My hobby'], 'Jou adres wys waar jy bly.|Your address shows where you live.', 'house-with-garden'),
    A(2, 'Lindiwe sing graag. Sing is haar ___.|Lindiwe loves to sing. Singing is her ___.', 'stokperdjie|hobby', ['adres|address', 'ouderdom|age', 'vingerafdruk|fingerprint'], 'Ons doen ’n stokperdjie vir die pret.|We do a hobby for fun.'),
    A(2, 'Thabo hou van sokker. Anna hou van teken. Hulle is ___.|Thabo likes soccer. Anna likes drawing. They are ___.', 'anders|different', ['dieselfde|the same', 'tweelinge|twins', 'vreemdelinge|strangers'], 'Vriende kan verskil.|Friends can be different.', 'soccer-ball'),
    A(2, 'Afrikaans, isiZulu en Engels is ___.|Afrikaans, isiZulu and English are ___.', 'tale|languages', ['stokperdjies|hobbies', 'name|names', 'nommers|numbers'], 'Dit is tale.|These are languages.'),
    A(3, 'Sam en Lee hou albei van swem. Wat is dieselfde?|Sam and Lee both love swimming. What is the same?', 'Hul stokperdjie|Their hobby', ['Hul vingerafdruk|Their fingerprint', 'Hul stem|Their voice', 'Hul naam|Their name'], 'Hulle hou albei van swem.|They both like swimming.'),
    A(3, 'Watter een is NIE persoonlike inligting nie?|Which one is NOT a personal detail?', 'Die lug se kleur|The sky’s colour', ['My naam en van|My name and surname', 'My ouderdom in jare|My age in years', 'My straatadres|My street address'], 'Die lug is nie net joune nie.|The sky is not only yours.'),
    A(3, 'Ons is almal anders. Dit maak ons ___.|We are all different. That makes us ___.', 'spesiaal|special', ['verkeerd|wrong', 'sleg|bad', 'dieselfde|the same'], 'Elkeen is spesiaal.|Everyone is special.'),
    A(3, 'Wat skryf jy by “adres”?|What do you write next to “address”?', 'Waar ek bly|Where I live', ['Wat ek eet|What I eat', 'Hoe oud ek is|How old I am', 'My beste vriend|My best friend'], 'Adres is waar jy bly.|Address is where you live.'),
    A(3, '’n Vreemdeling vra jou adres. Wat doen jy?|A stranger asks your address. What do you do?', 'Sê vir ’n grootmens|Tell a grown-up', ['Vertel hom jou straat|Tell him your street', 'Skryf dit vir hom neer|Write it down for him', 'Sê dit hardop vir hom|Say it out loud to him'], 'Deel nie jou inligting met vreemdelinge nie.|Do not share your details with strangers.'),
    A(4, 'Tweelinge lyk dieselfde. Wat is tog anders?|Twins look the same. What is still different?', 'Hul vingerafdrukke|Their fingerprints', ['Hul ma|Their mother', 'Hul verjaarsdag|Their birthday', 'Hul huis|Their home'], 'Elke vingerafdruk is uniek.|Every fingerprint is unique.'),
    A(4, 'Zinzi en Pieter praat verskillende tale. Kan hulle vriende wees?|Zinzi and Pieter speak different languages. Can they be friends?', 'Ja, hulle kan|Yes, they can', ['Nee, nooit|No, never', 'Net as hulle tweelinge is|Only if they are twins', 'Net as hulle dieselfde lyk|Only if they look the same'], 'Vriende kan verskil.|Friends can be different.'),
    A(4, 'Sipho skryf: “Sipho, 7, Mimosastraat 12”. Wat is sy adres?|Sipho writes: “Sipho, 7, 12 Mimosa Street”. What is his address?', 'Mimosastraat 12|12 Mimosa Street', ['Sipho, 7 jaar oud|Sipho, 7 years old', 'Net die nommer 7|Just the number 7', 'Sipho se naam|Sipho’s name'], 'Die adres sê waar hy bly.|The address says where he lives.'),
    A(5, 'Tien kinders het elk ’n ander vingerafdruk. Hoeveel is dieselfde?|Ten children each have a different fingerprint. How many are the same?', 'Geen een nie|None', ['Twee van hulle|Two of them', 'Vyf van hulle|Five of them', 'Tien van hulle|Ten of them'], 'Elkeen is anders.|Each one is different.', 'fingerprint'),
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
    P('Klasreëls|Class rules', 'Ons het klasreëls. Luister mooi. Wag jou beurt. Deel met ander.|We have class rules. Listen well. Wait your turn. Share with others.', 'raised-hand', 'Reëls help ons om veilig te bly.|Rules help us stay safe.'),
    P('Goeie maniere|Good manners', 'Groet mense mooi. Sê asseblief en dankie. Wees eerlik en vriendelik. Pas ander se goed op.|Greet people nicely. Say please and thank you. Be honest and kind. Look after other people’s things.', 'waving-hand'),
    P('Waar is wat?|Where is what?', 'Die skool het ’n kantoor, toilette en ’n speelgrond. Ek kom te voet, per taxi of met die bus skool toe.|The school has an office, toilets and a playground. I come to school on foot, by taxi or by bus.', 'bus-stop'),
  ],
  asks: [
    A(1, 'Wie lei die skool?|Who leads the school?', 'Die hoof|The principal', ['Die bestuurder|The bus driver', 'Die leerder|The learner', 'Die dokter|The doctor'], 'Die hoof lei die skool.|The principal leads the school.'),
    A(1, 'Wie leer ons in die klas?|Who teaches us in class?', 'Die onderwyser|The teacher', ['Die bakker|The baker', 'Die bestuurder|The bus driver', 'Die dokter|The doctor'], 'Die onderwyser leer ons.|The teacher teaches us.'),
    A(1, 'Wat sê jy as jy iets mooi vra?|What do you say when you ask nicely?', 'Asseblief|Please', ['Gee my dit|Give me that', 'Maak gou|Hurry up', 'Hei, jy daar|Hey, you there'], 'Asseblief is goeie maniere.|Please is good manners.'),
    A(1, 'Iemand gee jou ’n geskenk. Wat sê jy?|Someone gives you a gift. What do you say?', 'Dankie|Thank you', ['Gaan weg|Go away', 'Niks|Nothing', 'Gee meer|Give more'], 'Ons sê dankie.|We say thank you.'),
    A(2, 'Watter een is ’n klasreël?|Which one is a class rule?', 'Luister na die onderwyser|Listen to the teacher', ['Skree oor die hele klas|Shout across the whole class', 'Hardloop rond in die klas|Run around in the class', 'Vat ander se goed sonder vra|Take things without asking'], 'Ons luister mooi.|We listen well.'),
    A(2, 'Waar speel ons by die skool?|Where do we play at school?', 'Op die speelgrond|On the playground', ['In die kantoor|In the office', 'In die toilet|In the toilet', 'Op die dak|On the roof'], 'Die speelgrond is om te speel.|The playground is for playing.'),
    A(2, '’n Besoeker kom. Wat sê jy?|A visitor comes. What do you say?', 'Goeiedag|Good day', ['Gaan weg|Go away', 'Niks|Nothing', 'Hei jy|Hey you'], 'Ons groet mooi.|We greet nicely.'),
    A(2, 'Wat doen ons in ’n ry?|What do we do in a line?', 'Wag ons beurt|Wait our turn', ['Stoot vorentoe|Push to the front', 'Skree|Shout', 'Hardloop verby almal|Run past everyone'], 'Ons wag ons beurt.|We wait our turn.'),
    A(2, 'Jy vind iets wat nie joune is nie. Wat is eerlik?|You find something that is not yours. What is honest?', 'Gee dit terug|Give it back', ['Hou dit|Keep it', 'Steek dit weg|Hide it', 'Gooi dit weg|Throw it away'], 'Eerlik is om dit terug te gee.|Giving it back is honest.'),
    A(3, 'Sipho deel sy kryte. Hy is ___.|Sipho shares his crayons. He is ___.', 'vriendelik|kind', ['selfsugtig|selfish', 'lui|lazy', 'ongeduldig|impatient'], 'Deel is vriendelik.|Sharing is kind.', 'crayon'),
    A(3, 'Watter een is NIE goeie maniere nie?|Which one is NOT good manners?', 'Vat sonder om te vra|Taking without asking', ['Dankie sê vir ’n geskenk|Saying thank you for a gift', 'Jou beurt in die ry wag|Waiting your turn in line', '’n Besoeker mooi groet|Greeting a visitor nicely'], 'Vra eers.|Ask first.'),
    A(3, 'Hoekom het ons klasreëls?|Why do we have class rules?', 'Om ons te help leer|To help us learn', ['Om bang te maak|To scare us', 'Om raas te maak|To make noise', 'Om nooit te speel nie|To stop all play'], 'Reëls help ons leer en veilig bly.|Rules help us learn and stay safe.'),
    A(3, 'As die onderwyser praat, ___ jy.|When the teacher talks, you ___.', 'luister|listen', ['skree|shout', 'hardloop|run', 'slaap|sleep'], 'Luister mooi.|Listen well.', 'ear'),
    A(3, 'Jy breek jou vriend se potlood. Wat is eerlik?|You break a friend’s pencil. What is honest?', 'Sê jammer en vertel haar|Say sorry and tell her', ['Steek dit weg en sê niks|Hide it and say nothing', 'Sê dit was al stukkend|Say it was already broken', 'Blameer jou boetie daarvoor|Blame your little brother'], 'Eerlike kinders sê die waarheid.|Honest children tell the truth.', 'pencil'),
    A(4, 'Jy wil die swaai hê, maar Mia is daarop. Wat is goeie maniere?|You want the swing, but Mia is on it. What is good manners?', 'Wag vir jou beurt|Wait for your turn', ['Stoot haar af|Push her off', 'Skree|Shout', 'Vat dit as sy wegkyk|Take it when she looks away'], 'Ons wag ons beurt.|We wait our turn.'),
    A(4, 'Watter twee woorde wys goeie maniere?|Which two words show good manners?', 'Asseblief en dankie|Please and thank you', ['Gee my en maak gou|Give me and hurry up', 'Nou en dadelik|Right now and at once', 'Hei jy en kom hier|Hey you and come here'], 'Asseblief en dankie is vriendelike woorde.|Please and thank you are kind words.'),
    A(4, 'Lwazi vind R10 by die skool. Hy gee dit vir die onderwyser. Hy is ___.|Lwazi finds R10 at school. He gives it to the teacher. He is ___.', 'eerlik|honest', ['gierig|greedy', 'stout|naughty', 'laat|late'], 'Hy doen die regte ding.|He does the right thing.'),
    A(5, 'Een kind deel, een stoot, een wag, een skree. Wie het goeie maniere?|One child shares, one pushes, one waits, one shouts. Who has good manners?', 'Die een wat deel en die een wat wag|The one who shares and the one who waits', ['Die een wat stoot en die een wat skree|The one who pushes and the one who shouts', 'Die een wat deel en die een wat stoot|The one who shares and the one who pushes', 'Die een wat wag en die een wat skree|The one who waits and the one who shouts'], 'Deel en wag is goeie maniere.|Sharing and waiting are good manners.'),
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
    P('My naby gesin|My close family', 'Ma, pa, boetie en sussie is my naby gesin. My ma en pa is my ouers.|Mum, dad, brother and sister are my close family. My mum and dad are my parents.', 'family-adult-adult-child-child'),
    P('My uitgebreide gesin|My extended family', 'Ouma en oupa is my ouers se ouers. Oom en tante is my ouers se broer en suster. Hul kinders is my niggies en neefs.|Gran and grandpa are my parents’ parents. Uncle and aunt are my parents’ brother and sister. Their children are my cousins.', 'old-woman', 'Sommige kinders bly by hul ouma.|Some children live with their gran.'),
    P('Ons gee om|We care', 'By die huis help ons mekaar. Ons deel, ons help en ons sê dankie.|At home we help each other. We share, we help and we say thank you.', 'red-heart'),
  ],
  asks: [
    A(1, 'Wie is jou ma se ma?|Who is your mother’s mother?', 'My ouma|My gran', ['My tante|My aunt', 'My niggie|My cousin', 'My suster|My sister'], 'Ma se ma is ouma.|Mum’s mum is gran.', 'old-woman'),
    A(1, 'Wie is jou pa se broer?|Who is your father’s brother?', 'My oom|My uncle', ['My oupa|My grandfather', 'My neef|My cousin', 'My boetie|My brother'], 'Pa se broer is ’n oom.|Dad’s brother is an uncle.'),
    A(1, 'Wie is jou ma se suster?|Who is your mother’s sister?', 'My tante|My aunt', ['My ouma|My grandmother', 'My niggie|My cousin', 'My dogter|My daughter'], 'Ma se suster is ’n tante.|Mum’s sister is an aunt.'),
    A(1, 'Jou oom se kind is jou ___.|Your uncle’s child is your ___.', 'niggie of neef|cousin', ['ouma of oupa|grandmother or grandfather', 'tante of oom|aunt or uncle', 'ma|mother'], 'Oom se kind is ’n niggie of neef.|An uncle’s child is a cousin.'),
    A(2, 'Wie is jou ouers?|Who are your parents?', 'Ma en pa|Mum and dad', ['Oom en tante|Uncle and aunt', 'Ouma en oupa|Gran and grandpa', 'Boetie en sussie|Brother and sister'], 'Ouers is ma en pa.|Parents are mum and dad.', 'family-man-woman-girl-boy'),
    A(2, 'Wie is jou pa se pa?|Who is your father’s father?', 'My oupa|My grandfather', ['My oom|My uncle', 'My neef|My cousin', 'My boetie|My brother'], 'Pa se pa is oupa.|Dad’s dad is grandpa.', 'old-man'),
    A(2, 'Watter prentjie wys omgee?|Which picture shows caring?', 'Ma help haar kind|Mum helps her child', ['Kind skop sy boetie|A child kicks his brother', 'Niemand praat nie|Nobody speaks', 'Kind gooi kos weg|A child throws food away'], 'Om te help wys omgee.|Helping shows caring.', 'red-heart'),
    A(2, 'Ouma, oupa, oom en tante is my ___ gesin.|Gran, grandpa, uncle and aunt are my ___ family.', 'uitgebreide|extended', ['kleiner|smaller', 'naby|close', 'enigste|only'], 'Dit is die uitgebreide gesin.|This is the extended family.'),
    A(2, 'Almal se gesin is ___.|Every family is ___.', 'nie dieselfde nie|not the same', ['presies dieselfde|exactly the same', 'selde reg|hardly ever right', 'altyd baie groot|always very big'], 'Gesinne verskil.|Families differ.'),
    A(3, 'Thandi bly by haar ouma. Is dit ’n gesin?|Thandi lives with her gran. Is that a family?', 'Ja|Yes', ['Nee|No', 'Net met ’n pa|Only with a dad', 'Net met ’n hond|Only with a dog'], 'Mense wat omgee is ’n gesin.|People who care are a family.'),
    A(3, 'My tante se dogter is my ___.|My aunt’s daughter is my ___.', 'niggie|cousin', ['suster|sister', 'ouma|grandmother', 'ma|mother'], 'Tante se kind is ’n niggie of neef.|An aunt’s child is a cousin.'),
    A(3, 'Wie is jou ouma se seun (jou ma se broer)?|Who is your gran’s son (your mum’s brother)?', 'My oom|My uncle', ['My oupa|My grandfather', 'My neef|My cousin', 'My tante|My aunt'], 'Ouma se seun is ’n oom.|Gran’s son is an uncle.'),
    A(3, 'Watter een help by die huis?|Which one helps at home?', 'Die tafel afdek|Clearing the table', ['Speelgoed oral los|Leaving toys everywhere', 'Skree|Shouting', 'Kos weggooi|Throwing food away'], 'Ons help mekaar.|We help each other.'),
    A(3, 'Hoeveel ouers het jy gewoonlik in ’n naby gesin?|How many parents are in a close family, usually?', 'Twee|Two', ['Vyf|Five', 'Tien|Ten', 'Een-en-twintig|Twenty-one'], 'Ma en pa is twee ouers.|Mum and dad are two parents.'),
    A(4, 'Anele se pa se ma is sy ___.|Anele’s father’s mother is his ___.', 'ouma|gran', ['tante|aunt', 'ma|mother', 'niggie|cousin'], 'Pa se ma is ouma.|Dad’s mum is gran.'),
    A(4, 'Ma het ’n suster. Haar seun is my ___.|Mum has a sister. Her son is my ___.', 'neef|cousin', ['broer|brother', 'oom|uncle', 'oupa|grandfather'], 'Tante se seun is my neef.|An aunt’s son is my cousin.'),
    A(4, 'Wat wys ’n gesin wat omgee?|What shows a family that cares?', 'Hulle help mekaar|They help each other', ['Hulle skree altyd|They always shout', 'Hulle deel nie|They never share', 'Hulle gaan weg|They stay away'], 'Omgee is help en deel.|Caring is helping and sharing.'),
    A(5, 'My ouma het twee kinders: my ma en my oom. My oom se dogter is my ___.|My gran has two children: my mum and my uncle. My uncle’s daughter is my ___.', 'niggie|cousin', ['suster|sister', 'tante|aunt', 'ouma|grandmother'], 'Kinders van ouma se kinders is niggies of neefs.|The children of gran’s children are cousins.'),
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
    P('Verskillende huise|Different homes', 'Mense bly in huise, woonstelle, hutte en blikhuise. Elke huis gee skuiling teen reën en son.|People live in houses, flats, huts and tin homes. Every home gives shelter from rain and sun.', 'houses', 'Sommige huise is van modder gemaak.|Some homes are made of mud.'),
    P('Waarvan is huise gemaak?|What are homes made of?', 'Ons bou met bakstene, hout, sink, modder en plastiek. Die weer help ons kies.|We build with bricks, wood, zinc sheets, mud and plastic. The weather helps us choose.', 'brick'),
    P('’n Prentekaart|A picture map', '’n Prentekaart wys waar dinge is. Kyk: die skool is links van die rivier. Die huis is regs.|A picture map shows where things are. Look: the school is left of the river. The house is on the right.', 'world-map', undefined, MAP),
    P('Pad-woorde|Route words', 'Ons sê langs, bo, onder, op en af. Die pad gaan oor die brug. Die water vloei onder die brug.|We say next to, over, under, up and down. The road goes over the bridge. The water flows under the bridge.', 'bridge-at-night'),
  ],
  asks: [
    A(1, 'Waarvan word bakstene gemaak?|What are bricks made from?', 'Klei|Clay', ['Water|Water', 'Gras|Grass', 'Lug|Air'], 'Bakstene word van klei gemaak.|Bricks are made from clay.', 'brick'),
    A(1, 'Wat gee ’n huis vir ons?|What does a home give us?', 'Skuiling|Shelter', ['Sneeu|Falling snow', 'Harde wind|Strong wind', 'Donder|Thunder'], '’n Huis beskerm ons.|A home protects us.'),
    A(1, 'Wat is ’n woonstel?|What is a flat?', 'Een huis in ’n groot gebou|One home in a big building', ['’n Huis in ’n boom|A home in a tree', '’n Huis op ’n boot|A home on a boat', '’n Huis onder die grond|A home underground'], '’n Woonstel is een huis in ’n groot gebou.|A flat is one home in a big building.', 'cityscape'),
    A(1, '’n Prentekaart wys ___.|A picture map shows ___.', 'waar dinge is|where things are', ['hoe laat dit is|what time it is', 'hoe oud jy is|how old you are', 'wat jy eet|what you eat'], '’n Kaart wys plekke.|A map shows places.', 'world-map'),
    A(2, 'Watter een is ’n boumateriaal?|Which one is a building material?', 'Hout|Wood', ['Melk|Milk', 'Wolk|Cloud', 'Skaduwee|Shadow'], 'Hout is om mee te bou.|Wood is for building.', 'wood'),
    A(2, 'Die rivier loop ___ die brug.|The river flows ___ the bridge.', 'onder|under', ['bo-oor|over', 'op|on top of', 'langs|next to'], 'Die water is onder die brug.|The water is under the bridge.', 'bridge-at-night'),
    A(2, 'Die pad gaan ___ die brug.|The road goes ___ the bridge.', 'oor|over', ['onder|under', 'in|into', 'af|down'], 'Ons ry oor die brug.|We drive over the bridge.'),
    A(2, 'Op die kaart: die skool is links. Waar is die huis?|On the map: the school is on the left. Where is the house?', 'Regs|On the right', ['Links|On the left', 'In die rivier|In the river', 'Onder die brug|Under the bridge'], 'Die huis is regs van die rivier.|The house is on the right of the river.'),
    A(2, 'Blikhuise word met ___ bedek.|Tin homes are covered with ___.', 'sinkplate|zinc sheets', ['glasruite|glass windows', 'dik sneeu|thick snow', 'sjokolade|chocolate'], 'Blikhuise gebruik sinkplate.|Tin homes use zinc sheets.'),
    A(3, 'Waarom bou mense sterk huise?|Why do people build strong homes?', 'Vir skuiling teen reën|For shelter from rain', ['Om in te hardloop en te speel|To run and play inside', 'Om in te swem en te duik|To swim and dive inside', 'Om dit donker te maak|To make everything dark'], 'Ons het ’n veilige plek nodig.|We need a safe place.'),
    A(3, 'Die skool is langs die winkel. Wat is langs die skool?|The school is next to the shop. What is next to the school?', 'Die winkel|The shop', ['Die brug|The bridge', 'Die boom|The tree', 'Die rivier|The river'], 'Langs beteken langsaan.|Next to means beside.'),
    A(3, '’n Hut word dikwels gebou van ___.|A traditional hut is often built from ___.', 'modder en gras|mud and grass', ['ys en sneeu|ice and snow', 'glas en staal|glass and steel', 'plastiek-speelgoed|toy plastic'], 'Modder en gras kom uit die omgewing.|Mud and grass come from nearby.', 'hut'),
    A(3, 'Die boom is onder die skool. Waar op die kaart is dit?|The tree is below the school. Where is it on the map?', 'Laer af|Lower down', ['Hoër op|Higher up', 'Op die dak|On the roof', 'In die rivier|In the river'], 'Onder is af.|Below is down.', 'deciduous-tree'),
    A(3, 'Waarvoor gebruik ons ’n prentekaart?|What do we use a picture map for?', 'Om plekke te vind|To find places', ['Om aandete te eet|To eat our dinner', 'Om vroeg te slaap|To sleep very early', 'Om te sing|To sing'], 'Kaarte help ons om ons pad te vind.|Maps help us find our way.'),
    A(4, 'Dit reën baie. Watter dak hou ons droog?|It rains a lot. Which roof keeps us dry?', '’n Sinkdak|A zinc roof', ['’n Dak met gate|A roof with holes', 'Geen dak nie|No roof', '’n Papierdak|A paper roof'], '’n Sinkdak hou reën uit.|A zinc roof keeps rain out.'),
    A(4, 'Jy loop van die skool oor die brug. Waar kom jy uit?|You walk from the school over the bridge. Where do you arrive?', 'By die huis|At the house', ['In die rivier|In the river', 'Terug by die skool|Back at the school', 'Onder die boom|Under the tree'], 'Oor die brug is die ander kant.|Over the bridge is the other side.', 'bridge-at-night'),
    A(4, 'Watter huis is die sterkste teen wind?|Which home is strongest against wind?', 'Een van bakstene|One of bricks', ['Een van papier|One of paper', 'Een van gras sonder paal|One of loose grass', 'Een van karton|One of cardboard'], 'Bakstene is sterk.|Bricks are strong.', 'house-with-garden'),
    A(5, 'Die skool is links van die rivier. Die huis is regs. Jy gaan van die huis na die skool. Waarna gaan jy?|The school is left of the river. The house is on the right. You go from the house to the school. What do you cross?', 'Die brug|The bridge', ['Die boom|The tree', 'Die winkel|The shop', 'Die dak|The roof'], 'Jy moet oor die rivier.|You must cross the river.'),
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
    P('Slaap|Sleep', 'Ons slaap elke nag. Slaap gee ons energie. Ons groei terwyl ons slaap.|We sleep every night. Sleep gives us energy. We grow while we sleep.', 'sleeping-face', 'Kinders het ongeveer tien uur slaap nodig.|Children need about ten hours of sleep.'),
    P('Skoon bly|Staying clean', 'Was jou hande met seep en water. Was na die toilet en voor jy eet. Borsel jou tande en bad gereeld.|Wash your hands with soap and water. Wash after the toilet and before you eat. Brush your teeth and bath often.', 'soap'),
    P('Gesonde kos|Healthy food', 'Eet vrugte, groente, brood en pap. Drink water. Daar is kos vir groei en kos net vir pret.|Eat fruit, vegetables, bread and pap. Drink water. Some food helps us grow and some is only a treat.', 'red-apple'),
    P('Speel en rus|Play and rest', 'Hardloop, spring en speel buite. Moenie te lank TV kyk nie.|Run, jump and play outside. Do not watch TV for too long.', 'person-running'),
  ],
  asks: [
    A(1, 'Wanneer was jy jou hande?|When do you wash your hands?', 'Voor ek eet|Before I eat', ['Net op Sondae|Only on Sundays', 'Nooit|Never', 'Net as ek wil|Only if I feel like it'], 'Was voor jy eet.|Wash before you eat.', 'soap'),
    A(1, 'Wat gebruik ons om tande skoon te maak?|What do we use to clean teeth?', '’n Tandeborsel|A toothbrush', ['’n Skoen|A shoe', '’n Potlood|A pencil', '’n Hamer|A hammer'], 'Ons borsel ons tande.|We brush our teeth.', 'toothbrush'),
    A(1, 'Waarvoor het ons slaap nodig?|Why do we need sleep?', 'Vir energie|For energy', ['Om siek te word|To get sick', 'Om kleiner te word|To get smaller', 'Om moeër te word|To get more tired'], 'Slaap gee energie.|Sleep gives energy.', 'sleeping-face'),
    A(1, 'Watter een is gesonde kos?|Which one is healthy food?', '’n Appel|An apple', ['Lekkers|Sweets', '’n Tou|A rope', '’n Steen|A stone'], 'Vrugte is gesond.|Fruit is healthy.', 'red-apple'),
    A(2, 'Wat drink ons die meeste?|What should we drink most?', 'Water|Water', ['Koeldrank|Fizzy drink', 'Soetstroop|Sugary syrup', 'Niks nie|Nothing'], 'Water hou ons gesond.|Water keeps us healthy.', 'droplet'),
    A(2, 'Was ons ons hande ná die toilet?|Do we wash our hands after the toilet?', 'Ja, altyd|Yes, always', ['Nee, nooit|No, never', 'Net soms|Only sometimes', 'Net op Maandae|Only on Mondays'], 'Dit hou kieme weg.|It keeps germs away.'),
    A(2, 'Watter een is ’n gesonde gewoonte?|Which one is a healthy habit?', 'Elke dag speel|Playing every day', ['Hele dag TV kyk|Watching TV all day', 'Nooit bad nie|Never bathing', 'Nie slaap nie|Not sleeping'], 'Speel hou ons fiks.|Play keeps us fit.'),
    A(2, 'Hoe maak ons ons hande skoon?|How do we clean our hands?', 'Met seep en water|With soap and water', ['Met modder en gras|With mud and some grass', 'Met sand en klippies|With sand and small stones', 'Met koeldrank|With fizzy drink'], 'Seep en water maak skoon.|Soap and water clean.'),
    A(2, 'Wanneer borsel ons tande?|When do we brush our teeth?', 'Soggens en saans|Morning and night', ['Net op spesiale dae|Only on special days', 'Net as dit seer is|Only when it hurts', 'Net een keer per maand|Only once every month'], 'Borsel twee keer per dag.|Brush twice a day.'),
    A(3, 'Wat gebeur met jou tande as jy baie lekkers eet?|What can happen to teeth if you eat lots of sweets?', 'Hulle kan vrot|They can rot', ['Hulle groei meer|They grow bigger', 'Hulle word blou|They turn blue', 'Niks nie|Nothing'], 'Suiker maak tande sleg.|Sugar harms teeth.', 'tooth'),
    A(3, 'Waarom moenie ons te lank TV kyk nie?|Why should we not watch TV too long?', 'Ons moet ook speel en rus|We must play and rest too', ['TV laat ons vinniger groei|TV makes us grow much faster', 'TV maak ons liggaam baie skoon|TV makes our bodies very clean', 'TV is gesonde kos vir ons oë|TV is healthy food for our eyes'], 'Ons moet beweeg.|We need to move.', 'television'),
    A(3, 'Watter dag is gesond?|Which day is a healthy one?', 'Eet, speel, was, slaap|Eat, play, wash, sleep', ['TV, TV, TV, TV|TV, TV, TV, TV', 'Lekkers, lekkers, lekkers|Sweets, sweets, sweets', 'Nie eet nie, nie slaap nie|No eating, no sleeping'], 'Gesonde dag het kos, speel, skoon bly en slaap.|A healthy day has food, play, washing and sleep.'),
    A(3, 'Hoe lank slaap ’n kind ongeveer?|About how long does a child sleep?', 'Tien uur|Ten hours', ['Een uur|One hour', 'Twee uur|Two hours', 'Twintig uur|Twenty hours'], 'Kinders het baie slaap nodig.|Children need lots of sleep.'),
    A(3, 'Watter een is vir groei?|Which one helps us grow?', 'Groente|Vegetables', ['Koeldrank|Fizzy drink', 'Lekkers|Sweets', 'Skyfies|Crisps'], 'Groente gee ons vitamiene.|Vegetables give us vitamins.', 'carrot'),
    A(4, 'Thabo se hande is vuil en hy gaan eet. Wat doen hy?|Thabo’s hands are dirty and he is going to eat. What should he do?', 'Eers sy hande was|Wash his hands first', ['Dadelik eet|Eat right away', 'Sy hande afvee aan sy hemp|Wipe them on his shirt', 'Niks doen nie|Do nothing'], 'Vuil hande dra kieme.|Dirty hands carry germs.'),
    A(4, 'Wie het die gesondste dag? Anna speel, eet vrugte, slaap. Piet kyk TV, eet lekkers.|Who has the healthiest day? Anna plays, eats fruit, sleeps. Piet watches TV, eats sweets.', 'Anna|Anna', ['Piet|Piet', 'Albei|Both', 'Nie een nie|Neither'], 'Anna het gesonde gewoontes.|Anna has healthy habits.'),
    A(4, 'Waarom bad ons gereeld?|Why do we bath often?', 'Om vuil af te was|To wash off dirt', ['Om vinniger te slaap|To fall asleep faster', 'Om baie honger te kry|To get hungry for dinner', 'Om honger te kry|To get hungry'], 'Skoon bly is gesond.|Being clean is healthy.', 'shower'),
    A(5, 'Sipho slaap laat, eet net lekkers en kyk TV. Watter EEN verandering help die meeste?|Sipho sleeps late, eats only sweets and watches TV. Which ONE change helps most?', 'Gesonde kos eet|Eat healthy food', ['Nog TV kyk|Watch more TV', 'Nog lekkers eet|Eat more sweets', 'Later slaap|Sleep later'], 'Gesonde kos help baie, en dis die beste begin.|Healthy food helps a lot and is the best start.'),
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
    P('Vyf sintuie|Five senses', 'Ek sien met my oë. Ek hoor met my ore. Ek ruik met my neus. Ek proe met my tong. Ek voel met my vel.|I see with my eyes. I hear with my ears. I smell with my nose. I taste with my tongue. I feel with my skin.', 'eye'),
    P('Bene|Bones', 'My geraamte is al my bene. Dit hou my regop. My bene beskerm my organe.|My skeleton is all my bones. It holds me up. My bones protect my organs.', 'bone'),
  ],
  asks: [
    A(1, 'Watter organ pomp bloed?|Which organ pumps blood?', 'Die hart|The heart', ['Die brein|The brain', 'Die maag|The stomach', 'Die long|The lung'], 'Die hart pomp bloed.|The heart pumps blood.', 'anatomical-heart'),
    A(1, 'Met watter deel proe ons?|Which part do we taste with?', 'Die tong|The tongue', ['Die oor|The ear', 'Die neus|The nose', 'Die oog|The eye'], 'Die tong proe.|The tongue tastes.', 'tongue'),
    A(1, 'Met watter deel sien ons?|Which part do we see with?', 'Die oë|The eyes', ['Die ore|The ears', 'Die hande|The hands', 'Die tande|The teeth'], 'Ons sien met ons oë.|We see with our eyes.', 'eye'),
    A(1, 'Met watter deel hoor ons?|Which part do we hear with?', 'Die ore|The ears', ['Die oë|The eyes', 'Die neus|The nose', 'Die knie|The knee'], 'Ons hoor met ons ore.|We hear with our ears.', 'ear'),
    A(2, 'Watter organ laat ons dink?|Which organ helps us think?', 'Die brein|The brain', ['Die maag|The stomach', 'Die hart|The heart', 'Die long|The lung'], 'Die brein dink.|The brain thinks.', 'brain'),
    A(2, 'Watter deel haal asem?|Which part helps us breathe?', 'Die longe|The lungs', ['Die maag|The stomach', 'Die brein|The brain', 'Die bene|The bones'], 'Die longe haal asem.|The lungs help us breathe.', 'lungs'),
    A(2, 'Watter sintuig ruik ons mee?|Which sense do we smell with?', 'Die neus|The nose', ['Die tong|The tongue', 'Die oog|The eye', 'Die oor|The ear'], 'Ons ruik met ons neus.|We smell with our nose.', 'nose'),
    A(2, 'Wat is ’n knie?|What is a knee?', '’n Gewrig|A joint', ['’n Organ|An organ', '’n Sintuig|A sense', '’n Rib|A rib'], 'Gewrigte laat ons buig.|Joints let us bend.'),
    A(2, 'Wat is al my bene saam?|What are all my bones together?', 'My geraamte|My skeleton', ['My maag|My stomach', 'My vel|My skin', 'My hart|My heart'], 'Die geraamte hou jou regop.|The skeleton holds you up.', 'bone'),
    A(3, 'Waarmee voel ons warm en koud?|What do we feel hot and cold with?', 'Ons vel|Our skin', ['Ons tande|Our teeth', 'Ons hare|Our hair', 'Ons naels|Our nails'], 'Jou vel voel aan.|Your skin feels touch.'),
    A(3, 'Hoeveel sintuie het ons?|How many senses do we have?', 'Vyf|Five', ['Twee|Two', 'Tien|Ten', 'Een|One'], 'Sien, hoor, ruik, proe en voel.|See, hear, smell, taste and feel.'),
    A(3, 'Watter organ maak kos sag?|Which organ softens food?', 'Die maag|The stomach', ['Die twee longe|The two lungs', 'Die kloppende hart|The beating heart', 'Die twee oë|The two eyes'], 'Kos gaan na die maag.|Food goes to the stomach.'),
    A(3, 'Jy ruik vars brood. Watter sintuig gebruik jy?|You smell fresh bread. Which sense do you use?', 'Ruik|Smell', ['Sien|Sight', 'Hoor|Hearing', 'Proe|Taste'], 'Jy ruik met jou neus.|You smell with your nose.', 'bread'),
    A(3, 'Wat beskerm my organe?|What protects my organs?', 'My bene|My bones', ['My skoene|My shoes', 'My hare|My hair', 'My naels|My nails'], 'Ribbes beskerm die hart en longe.|Ribs protect the heart and lungs.'),
    A(4, 'Watter een is ’n gewrig?|Which one is a joint?', 'My elmboog|My elbow', ['My neus|My nose', 'My oor|My ear', 'My maag|My stomach'], 'Ons buig by die elmboog.|We bend at the elbow.'),
    A(4, 'Jy hoor ’n hond blaf. Watter deel gebruik jy?|You hear a dog bark. Which part do you use?', 'My ore|My ears', ['My neus|My nose', 'My oë|My eyes', 'My tong|My tongue'], 'Ons hoor met ons ore.|We hear with our ears.', 'dog-face'),
    A(4, 'Wat gebeur as jou hart ophou pomp?|What happens if your heart stops pumping?', 'Bloed hou op beweeg|Blood stops moving', ['Jy kry baie honger|You get very hungry', 'Jy sien baie beter|You see much better', 'Jou bene groei vinniger|Your bones grow faster'], 'Die hart laat bloed vloei.|The heart keeps blood moving.'),
    A(5, 'Jy maak jou oë en ore toe en eet ’n skyfie suurlemoen. Watter twee sintuie help jou?|You close your eyes, cover your ears and eat a slice of lemon. Which two senses help you?', 'Proe en ruik|Taste and smell', ['Sien en hoor|Sight and hearing', 'Net sien|Sight only', 'Net hoor|Hearing only'], 'Die tong proe, die neus ruik.|The tongue tastes and the nose smells.', 'lemon'),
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
    P('Nies en hoes|Sneezing and coughing', 'Kieme is baie klein. Hulle versprei as ons nies of hoes. Nies in jou elmboog of ’n sakdoek.|Germs are very small. They spread when we sneeze or cough. Sneeze into your elbow or a tissue.', 'sneezing-face'),
    P('Skoon kos en water|Clean food and water', 'Was vrugte en groente. Kook water as dit nie skoon is nie. Hou kos toe teen vlieë en hou melk koud.|Wash fruit and vegetables. Boil water if it is not clean. Cover food against flies and keep milk cold.', 'fly'),
    P('Bloed|Blood', 'Raak nie ander se bloed aan nie. Roep ’n grootmens.|Do not touch another person’s blood. Call a grown-up.', 'drop-of-blood'),
    P('Wat skaad my?|What harms me?', 'Rook, drank en dwelms kan jou liggaam seermaak. Sê nee. Sê vir ’n grootmens.|Smoking, alcohol and drugs can hurt your body. Say no. Tell a grown-up.', 'prohibited'),
  ],
  asks: [
    A(1, 'Waar nies jy in?|What do you sneeze into?', 'My elmboog|My elbow', ['My twee hande|My two hands', 'My bord kos|My dinner plate', 'Die lug om my|The air around me'], '’n Elmboog keer kieme.|An elbow stops germs.', 'sneezing-face'),
    A(1, 'Watter een is baie klein en maak siek?|Which one is very small and can make us sick?', 'Kieme|Germs', ['Klippe|Stones', 'Bome|Trees', 'Wolke|Clouds'], 'Kieme maak siek.|Germs make us sick.', 'microbe'),
    A(1, 'Wat doen ons met vrugte voor ons eet?|What do we do with fruit before we eat it?', 'Was dit|Wash it', ['Gooi dit weg|Throw it away', 'Trap daarop|Step on it', 'Steek dit weg|Hide it'], 'Vrugte kan vuil wees.|Fruit can be dirty.', 'red-apple'),
    A(1, 'Wat hou melk vars?|What keeps milk fresh?', 'Koud hou|Keeping it cold', ['Warm hou|Keeping it hot', 'In die son los|Leaving it in the sun', 'Oopmaak|Leaving it open'], 'Koue hou kos vars.|Cold keeps food fresh.', 'glass-of-milk'),
    A(2, 'Jy sien ’n vlieg op kos. Wat dra vlieë?|A fly lands on food. What do flies carry?', 'Kieme|Germs', ['Water|Water', 'Seep|Soap', 'Sjokolade|Chocolate'], 'Vlieë dra kieme.|Flies carry germs.', 'fly'),
    A(2, 'Wat moet jy met kos doen teen vlieë?|What should you do with food to keep flies off?', 'Dit toemaak|Cover it', ['Dit op die grond los|Leave it on the ground', 'Dit oopmaak|Open it wide', 'Dit nat maak|Make it wet'], 'Toe kos bly skoon.|Covered food stays clean.'),
    A(2, 'Hoe maak ons onskoon water veilig?|How do we make unclean water safe?', 'Ons kook dit|We boil it', ['Ons roer dit|We stir it', 'Ons kleur dit|We colour it', 'Ons gooi sand in|We add sand'], 'Kook maak kieme dood.|Boiling kills germs.'),
    A(2, 'Wat doen jy as jy ander se bloed sien?|What do you do if you see another person’s blood?', 'Raak nie aan nie, roep ’n grootmens|Do not touch, call a grown-up', ['Raak dit aan|Touch it', 'Vee dit met jou hande|Wipe it with your hands', 'Hardloop weg sonder om te sê|Run off without saying'], 'Bloed kan kieme dra.|Blood can carry germs.'),
    A(2, 'Watter een kan jou liggaam seermaak?|Which one can hurt your body?', 'Rook|Smoking', ['Water drink|Drinking water', 'Brood eet|Eating bread', 'Slaap|Sleeping'], 'Rook is sleg vir jou longe.|Smoke is bad for your lungs.', 'cigarette'),
    A(3, 'Hoekom nies ons in ons elmboog?|Why do we sneeze into our elbow?', 'Dit keer kieme|It stops germs', ['Dit maak ons harder lag|It makes us laugh a lot', 'Dit maak ons vinniger groei|It makes us grow faster', 'Dit maak jou arm seer|It hurts your arm'], 'Kieme bly in jou mou.|The germs stay in your sleeve.'),
    A(3, 'Hoekom hou ons kos in die yskas?|Why do we keep food in the fridge?', 'Dit bly vars|It stays fresh', ['Dit word warm|It gets warm', 'Dit word groen|It turns green', 'Dit word klein|It gets small'], 'Koue stadig kieme.|Cold slows germs.'),
    A(3, 'Watter een help jou om gesond te bly?|Which one helps you stay healthy?', 'Hande was|Washing hands', ['Vingers in jou mond steek|Putting fingers in your mouth', 'Kos van die grond eet|Eating food from the floor', 'Uit ’n vuil poel drink|Drinking from a dirty puddle'], 'Skoon hande hou kieme weg.|Clean hands keep germs away.'),
    A(3, 'Jy moet nies. Jy het geen sakdoek nie. Waarin nies jy?|You must sneeze. You have no tissue. What do you sneeze into?', 'My elmboog|My elbow', ['My hande|My hands', 'My vriend se gesig|My friend’s face', 'Die kos|The food'], 'Die elmboog is die beste.|The elbow is best.'),
    A(3, 'Wat sê jy as iemand jou ’n sigaret aanbied?|What do you say if someone offers you a cigarette?', 'Nee|No', ['Ja|Yes', 'Miskien|Maybe', 'Later|Later'], 'Sê nee en vertel ’n grootmens.|Say no and tell a grown-up.'),
    A(4, 'Jy het net vuil rivierwater. Watter een is veilig om te drink?|You only have dirty river water. Which is safe to drink?', 'Water wat gekook is|Water that was boiled', ['Die rivierwater self|The river water itself', 'Water met sand|Water with sand', 'Water met ’n bietjie sap|Water with a little juice'], 'Kook maak water veilig.|Boiling makes water safe.'),
    A(4, 'Waarom is dit nie goed om iemand se bloed aan te raak nie?|Why is it not good to touch someone’s blood?', 'Dit kan kieme hê|It can carry germs', ['Dit is te koud|It is too cold', 'Dit is te lig|It is too light', 'Dit is te soet|It is too sweet'], 'Bloed kan siektes oordra.|Blood can pass on illness.'),
    A(4, 'Ma laat die melk ’n dag op die tafel staan. Wat kan gebeur?|Mum leaves milk on the table all day. What can happen?', 'Dit word sleg|It goes bad', ['Dit word gesonder|It gets healthier', 'Dit word koud|It gets colder', 'Dit word vars|It stays fresh'], 'Warm melk bederf.|Warm milk spoils.'),
    A(5, 'Zola nies in sy hande en raak dan sy maat se bal. Wat kan gebeur?|Zola sneezes into his hands and then touches his friend’s ball. What can happen?', 'Kieme kan na sy maat gaan|Germs can reach his friend', ['Die bal word groter|The ball gets bigger', 'Daar gebeur niks|Nothing can happen', 'Die bal word koud|The ball gets cold'], 'Kieme bly aan hande en versprei.|Germs stay on hands and spread.'),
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
    P('Eerstehulp|First aid', 'Eerstehulp is die eerste hulp as iemand seerkry. Roep altyd ’n grootmens.|First aid is the first help when someone is hurt. Always call a grown-up.', 'adhesive-bandage'),
    P('Wond of snit|A cut', 'Was ’n klein sny met skoon water. Plak ’n pleister op. Raak nie ander se bloed aan nie.|Wash a small cut with clean water. Put a plaster on. Do not touch another person’s blood.', 'drop-of-blood'),
    P('Neusbloei, brand en steek|Nosebleed, burn and sting', 'Neusbloei: sit regop en kneep die neus. Brand: hou onder koue water. Insekbyt: sê vir ’n grootmens.|Nosebleed: sit up and pinch the nose. Burn: hold under cold water. Insect bite: tell a grown-up.', 'honeybee'),
    P('Eerstehulpkis|First-aid kit', 'In ’n eerstehulpkis is pleisters, watte en ’n verband. Dit bly op ’n veilige plek.|A first-aid kit has plasters, cotton wool and a bandage. It stays in a safe place.', 'adhesive-bandage'),
  ],
  asks: [
    A(1, 'Wie roep jy as iemand seerkry?|Who do you call when someone is hurt?', '’n Grootmens|A grown-up', ['’n Jonger kind|A younger child', '’n Straathond|A street dog', 'Niemand nie, glad nie|Nobody at all'], '’n Grootmens kan help.|A grown-up can help.'),
    A(1, 'Watter een is in ’n eerstehulpkis?|Which one is in a first-aid kit?', '’n Pleister|A plaster', ['’n Bal|A ball', '’n Skoen|A shoe', '’n Boek|A book'], '’n Pleister bedek ’n sny.|A plaster covers a cut.', 'adhesive-bandage'),
    A(1, 'Waarmee was jy ’n klein sny?|What do you wash a small cut with?', 'Skoon water|Clean water', ['Modderwater|Muddy water', 'Koeldrank|Fizzy drink', 'Sand en stof|Sand and dust'], 'Skoon water spoel vuil weg.|Clean water rinses dirt away.', 'droplet'),
    A(1, 'Wat is die eerste hulp as iemand seerkry?|What is the first help when someone is hurt?', 'Eerstehulp|First aid', ['Laaste hulp|Last help', 'Nie hulp nie|No help', 'Speelgoed|Toys'], 'Eerstehulp is die eerste hulp.|First aid is the first help.'),
    A(2, 'Wat plak jy op ’n klein sny?|What do you stick on a small cut?', '’n Pleister|A plaster', ['’n Ou droë blaar|A dry old leaf', '’n Klont modder|A lump of mud', 'Kleefplastiek|Plastic wrap'], '’n Pleister hou dit skoon.|A plaster keeps it clean.'),
    A(2, 'Wat doen jy met ’n brand?|What do you do for a burn?', 'Hou dit in koue water|Hold it in cold water', ['Sit botter en room daarop|Put butter and cream on it', 'Wrywe dit met growwe sout|Rub it with coarse salt', 'Los dit en wag dat dit gaan|Leave it and wait for it to pass'], 'Koue water koel die brand.|Cold water cools the burn.'),
    A(2, 'Jou neus bloei. Hoe sit jy?|Your nose bleeds. How do you sit?', 'Regop|Upright', ['Plat op jou rug|Flat on your back', 'Op jou kop|On your head', 'Hardloop|Running'], 'Sit regop en kneep.|Sit up and pinch.'),
    A(2, 'Iets steek jou. Wat doen jy?|An insect stings you. What do you do?', 'Sê vir ’n grootmens|Tell a grown-up', ['Prik dit weer en weer|Poke it again and again', 'Sê vir niemand iets nie|Tell nobody anything', 'Trap hard daarop|Stamp hard on it'], '’n Grootmens help.|A grown-up helps.', 'honeybee'),
    A(2, 'Waar hou ons die eerstehulpkis?|Where do we keep the first-aid kit?', 'Op ’n veilige plek|In a safe place', ['In die tuin|In the garden', 'In die rivier|In the river', 'Op die pad|On the road'], 'Dit moet gereed wees.|It must be ready.'),
    A(3, 'Jou maat het ’n sny wat bloei. Wat doen jy EERS?|Your friend has a bleeding cut. What do you do FIRST?', 'Roep ’n grootmens|Call a grown-up', ['Vee die bloed met jou hand|Wipe it with your hand', 'Weghardloop|Run away', 'Lag|Laugh'], 'Moenie bloed aanraak nie.|Do not touch blood.'),
    A(3, 'Hoekom raak ons nie ander se bloed aan nie?|Why do we not touch other people’s blood?', 'Dit kan kieme dra|It can carry germs', ['Dit is te dik|It is too thick', 'Dit is te blou|It is too blue', 'Dit is te lig|It is too light'], 'Bloed kan siektes oordra.|Blood can pass on illness.'),
    A(3, 'Watter een is nie in ’n eerstehulpkis nie?|Which one is not in a first-aid kit?', '’n Sokkerbal|A football', ['Watte|Cotton wool', '’n Verband|A bandage', 'Pleisters|Plasters'], '’n Bal is nie eerstehulp nie.|A ball is not first aid.', 'soccer-ball'),
    A(3, 'Pleisters in ’n eerstehulpkis bedek ___.|Plasters in a first-aid kit cover ___.', 'klein snye|small cuts', ['koue neuse|cold noses', 'nuwe skoene|new shoes', 'blou oë|blue eyes'], 'Pleisters hou snye skoon.|Plasters keep cuts clean.'),
    A(3, 'Jy sien ’n bytjie op jou arm. Wat is veilig?|A bee is on your arm. What is safe?', 'Sê vir ’n grootmens|Tell a grown-up', ['Slaan dit met jou hand|Hit it with your hand', 'Skree en hardloop weg|Scream and run away', 'Vang dit met jou hand|Catch it with your hand'], 'Bly kalm.|Stay calm.'),
    A(4, '’n Kind brand haar hand aan ’n warm pot. Wat help die meeste?|A child burns her hand on a hot pot. What helps most?', 'Koue water en hulp|Cold water and help', ['Boter op die brand|Butter on the burn', 'Seep daarop wrywe|Rub the burn with soap', 'Net wag en kyk|Just wait and watch'], 'Koel die brand af en roep hulp.|Cool the burn and call for help.'),
    A(4, 'Neusbloei: wat help om dit te stop?|Nosebleed: what helps stop it?', 'Regop sit en kneep|Sit up and pinch', ['Agteroor lê en wag|Lie flat back and wait', 'Die neus hard blaas|Blow your nose hard', 'Rondhardloop en spring|Run around and jump'], 'Kneep die sagte deel van die neus.|Pinch the soft part of the nose.'),
    A(4, 'Wanneer gebruik jy ’n pleister?|When do you use a plaster?', 'Op ’n klein sny|On a small cut', ['Op ’n groot brand|On a very big burn', 'Op ’n koue neus|On a cold runny nose', 'Op ’n nat haarkop|On a wet head of hair'], 'Eers skoonmaak, dan plak.|Clean first, then cover.'),
    A(5, 'Pieter het ’n klein sny. Wat is die regte volgorde?|Pieter has a small cut. What is the right order?', 'Roep ’n grootmens, was, pleister|Call a grown-up, wash, plaster', ['Pleister, was, roep ’n grootmens|Plaster, wash, call a grown-up', 'Pleister, roep ’n grootmens, was|Plaster, call a grown-up, wash', 'Was, pleister, roep ’n grootmens|Wash, plaster, call a grown-up'], 'Grootmens eers, dan skoonmaak, dan pleister.|Grown-up first, then clean, then plaster.'),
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
    P('My liggaam is myne|My body is mine', 'My liggaam is myne. Niemand mag my seermaak nie. Ek mag nee sê.|My body is mine. Nobody may hurt me. I may say no.', 'raised-hand'),
    P('My gevoel sê|My feelings tell me', 'Ek het ja-gevoelens en nee-gevoelens. As iets nie reg voel nie, vertrou ek my gevoel.|I have yes feelings and no feelings. When something does not feel right, I trust my feeling.', 'red-heart'),
    P('Veilig en onveilig|Safe and unsafe', 'Nie alle plekke is veilig nie, soos alleen wag by ’n halte of alleen in ’n winkelsentrum. Bly by ’n grootmens.|Not every place is safe, like waiting alone at a stop or alone in a shopping mall. Stay with a grown-up.', 'bus-stop'),
    P('Vertel ’n grootmens|Tell a grown-up', 'Ek mag nie geheime hou wat my sleg laat voel nie. Ek vertel my ma, pa, onderwyser of polisie. Ek vertel tot iemand luister.|I may not keep secrets that make me feel bad. I tell my mum, dad, teacher or the police. I keep telling until someone listens.', 'police-officer', 'Jy kan ook ’n kindertelefoon bel.|You can also phone a child helpline.'),
  ],
  asks: [
    A(1, 'Wie se liggaam is myne?|Whose body is my body?', 'Myne|Mine', ['Jou vriend s’n|My friend’s', 'Almal s’n|Everyone’s', 'Niemand s’n nie|Nobody’s'], 'My liggaam is myne.|My body is mine.'),
    A(1, 'Mag jy nee sê?|May you say no?', 'Ja|Yes', ['Nee|No', 'Nooit|Never', 'Net op Sondag|Only on Sundays'], 'Jy mag nee sê.|You may say no.', 'raised-hand'),
    A(1, 'Wie kan jy vertel as iets nie reg voel nie?|Who can you tell when something does not feel right?', 'Iemand wat jy vertrou|Someone you trust', ['Niemand, hou net stil|Nobody, just keep quiet', '’n Vreemdeling by die straat|A stranger on the street', 'Net jou eie skoen|Only your own shoe'], 'Vertel iemand wat jy vertrou.|Tell someone you trust.'),
    A(1, 'Watter gevoel sê iets is nie reg nie?|Which feeling tells you something is not right?', '’n Nee-gevoel|A no feeling', ['’n Slaap-gevoel|A sleep feeling', '’n Honger-gevoel|A hunger feeling', '’n Lag-gevoel|A giggle feeling'], 'Vertrou jou gevoel.|Trust your feeling.'),
    A(2, 'Wie kan jy vertrou?|Which person can you trust?', 'My ma, pa of onderwyser|My mum, dad or teacher', ['Elke vreemdeling wat groet|Every stranger who says hello', 'Niemand in die hele wêreld|Nobody in the whole world', 'Net my hond en my kat|Only my dog and my cat'], 'Kies mense wat jou veilig laat voel.|Choose people who make you feel safe.'),
    A(2, 'Iemand vra ’n geheim wat jou sleg laat voel. Wat doen jy?|Someone asks for a secret that makes you feel bad. What do you do?', 'Vertel ’n grootmens|Tell a grown-up', ['Hou dit stil|Keep it quiet', 'Sê vir niemand nie|Tell no one', 'Lag|Laugh'], 'Sulke geheime vertel ons.|We tell such secrets.'),
    A(2, 'Wat doen jy as een grootmens nie luister nie?|One grown-up does not listen. What do you do?', 'Vertel ’n ander grootmens|Tell another grown-up', ['Gee net op en los dit|Just give up and leave it', 'Hou dit stil en wag|Keep it quiet and wait', 'Wag tot jy groot is|Wait until you are grown'], 'Vertel tot iemand luister.|Keep telling until someone listens.'),
    A(2, 'Waar is dit veiliger om te wag?|Where is it safer to wait?', 'By ’n grootmens|With a grown-up', ['Alleen|Alone', 'By ’n vreemdeling|With a stranger', 'In ’n donker plek|In a dark place'], 'Bly by ’n grootmens.|Stay with a grown-up.'),
    A(2, 'Wie kan jy by die skool vertel?|Who can you tell at school?', 'My onderwyser|My teacher', ['Die vreemdeling by die hek|The stranger at the gate', 'Niemand nie|Nobody', 'Die kind wat my seermaak|The child who hurts me'], 'Onderwysers help ons.|Teachers help us.'),
    A(3, '’n Vriend vra jou om ’n geheim te hou wat seermaak. Doen jy dit?|A friend asks you to keep a secret that hurts. Do you?', 'Nee, ek vertel ’n grootmens|No, I tell a grown-up', ['Ja, altyd|Yes, always', 'Net as hy huil|Only if he cries', 'Net vir ’n week|Only for a week'], 'Seer-geheime moet ons vertel.|We tell secrets that hurt.'),
    A(3, 'Jy is alleen in ’n winkelsentrum en verloor jou ma. Wat doen jy?|You are alone in a shopping mall and lose your mum. What do you do?', 'Vra ’n winkelwerker|Ask a shop worker', ['Loop saam met ’n vreemdeling|Go with a stranger', 'Loop alleen buite uit|Walk outside by yourself', 'Gaan sit en slaap|Sit down and go to sleep'], 'Vra hulp by veilige mense.|Ask safe people for help.', 'shopping-bags'),
    A(3, 'Wat beteken ’n nee-gevoel?|What does a no feeling mean?', 'Iets is dalk nie veilig nie|Something may not be safe', ['Iets is lekker|Something is fun', 'Dis tyd vir ete|It is dinner time', 'Dis tyd om te slaap|It is bedtime'], 'Luister na jou gevoel.|Listen to your feeling.'),
    A(3, 'Wie mag my liggaam seermaak?|Who may hurt my body?', 'Niemand nie|Nobody', ['Almal|Everybody', 'Net ’n oom|Only an uncle', 'Net ’n vriend|Only a friend'], 'Niemand mag jou seermaak nie.|Nobody may hurt you.'),
    A(3, 'Waar kan jy hulp kry?|Where can you get help?', 'By die polisie|From the police', ['By ’n verbyvarende wolk|From a passing cloud', 'By ’n baksteenmuur|From a brick wall', 'By niemand nie, glad nie|From nobody at all'], 'Daar is mense wat help.|There are people who help.', 'police-officer'),
    A(4, 'Thabo sê nee en die ander kind hou nie op nie. Wat doen Thabo?|Thabo says no and the other child does not stop. What does Thabo do?', 'Loop weg, sê vir ’n grootmens|Walk off, tell a grown-up', ['Bly net daar staan en wag|Stay there and just wait', 'Sê vir niemand en bly stil|Say nothing and stay quiet', 'Sê ja sodat hy ophou|Say yes to make him stop'], 'Hy mag nee sê en hulp soek.|He may say no and find help.'),
    A(4, 'Watter twee is veilige mense?|Which two are safe people?', 'Onderwyser en polisieman|Teacher and police officer', ['’n Vreemdeling en ’n hond|A stranger and a dog', 'Iemand wat my bang maak en ’n vreemdeling|Someone who scares me and a stranger', 'Iemand wat my seermaak en ’n vreemdeling|Someone who hurts me and a stranger'], 'Hulle help kinders.|They help children.'),
    A(4, 'Sindi voel bang, maar haar vriend sê dis ’n spel. Wat doen sy?|Sindi feels scared but a friend says it is a game. What does she do?', 'Sy vertel ’n grootmens|She tells a grown-up', ['Sy bly stil en speel saam|She stays quiet and plays on', 'Sy gaan voort met die spel|She carries on with the game', 'Sy gee op en loop huis toe|She gives up and walks home'], 'Vertrou jou gevoel.|Trust your feeling.'),
    A(5, 'Vier kinders: een sê nee, een wag by ’n halte alleen, een vertel ’n onderwyser, een hou ’n sleg-geheim. Wie doen reg?|Four children: one says no, one waits alone at a stop, one tells a teacher, one keeps a bad secret. Who does right?', 'Die een wat nee sê en die een wat vertel|The one who says no and the one who tells', ['Die een wat alleen wag en die een wat die geheim hou|The one who waits alone and the one who keeps the secret', 'Die een wat nee sê en die een wat die geheim hou|The one who says no and the one who keeps the secret', 'Die een wat vertel en die een wat alleen wag|The one who tells and the one who waits alone'], 'Nee sê en vertel is veilig.|Saying no and telling is safe.'),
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
    P('In die kombuis|In the kitchen', 'Vuur, warm potte en skerp messe is gevaarlik. Raak dit net aan met ’n grootmens.|Fire, hot pots and sharp knives are dangerous. Only touch them with a grown-up.', 'cooking'),
    P('Medisyne en gif|Medicine and poison', 'Net ’n grootmens gee medisyne. Gif het ’n waarskuwingsteken, soos ’n doodskop. Proe of drink dit nooit.|Only a grown-up gives medicine. Poison has a warning sign, like a skull. Never taste or drink it.', 'skull-and-crossbones'),
    P('Weerlig en elektrisiteit|Lightning and electricity', 'Moenie in ’n storm buite staan nie. Steek niks in ’n kragpunt nie. Bly weg van drade.|Do not stand outside in a storm. Do not poke anything into a plug socket. Stay away from wires.', 'high-voltage'),
    P('Rook en nood|Smoke and emergencies', 'Ruik jy rook, sê dadelik vir ’n grootmens en gaan uit. Ken jou noodnommers: ’n grootmens skryf dit op ’n kaartjie.|If you smell smoke, tell a grown-up and go outside. Know your emergency numbers: a grown-up writes them on a card.', 'telephone', 'Die noodnommer vir die polisie is 10111.|The emergency number for the police is 10111.'),
  ],
  asks: [
    A(1, 'Wie gee medisyne?|Who gives medicine?', '’n Grootmens|A grown-up', ['’n Vriend|A friend', '’n Kind|A child', 'Niemand nie|Nobody'], 'Net ’n grootmens gee medisyne.|Only a grown-up gives medicine.', 'pill'),
    A(1, 'Watter teken beteken gif?|Which sign means poison?', '’n Doodskop|A skull', ['’n Rooi hart|A red heart', '’n Gele blom|A yellow flower', '’n Groot ster|A big star'], 'Die doodskop waarsku.|The skull warns us.', 'skull-and-crossbones'),
    A(1, 'Wat is gevaarlik in die kombuis?|What is dangerous in the kitchen?', '’n Warm pot|A hot pot', ['’n Lepel|A spoon', '’n Mat|A mat', '’n Servet|A napkin'], 'Warm potte brand.|Hot pots burn.', 'cooking'),
    A(1, 'Wat doen jy as jy rook ruik?|What do you do if you smell smoke?', 'Sê vir ’n grootmens, gaan uit|Tell a grown-up, go out', ['Gaan slaap in jou kamer|Go to sleep in your room', 'Kruip onder die bed weg|Hide under the bed for a while', 'Gaan speel in jou kamer|Go and play in your room'], 'Rook beteken moontlike vuur.|Smoke can mean fire.', 'fire'),
    A(2, 'Mag jy sonder ’n grootmens met ’n mes werk?|May you use a knife without a grown-up?', 'Nee|No', ['Ja|Yes', 'Altyd|Always', 'In die donker|In the dark'], 'Messe is skerp.|Knives are sharp.', 'kitchen-knife'),
    A(2, 'Wat is gevaarlik?|What is dangerous?', '’n Spyker in ’n plug|A nail in a plug', ['’n Kombers op die bed|A blanket on the bed', '’n Boek op die rak|A book on the shelf', '’n Koppie op die tafel|A cup on the table'], 'Krag kan jou skok.|Electricity can shock you.', 'electric-plug'),
    A(2, 'Waar bly jy in ’n storm?|Where do you stay in a storm?', 'Binne|Inside', ['Onder ’n hoë boom|Under a tall tree', 'Op ’n heuwel|On a hilltop', 'In ’n oop veld|In an open field'], 'Binne is veilig.|Inside is safe.', 'house-with-garden'),
    A(2, 'Wat is ’n noodnommer vir?|What is an emergency number for?', 'Om hulp te kry|To get help', ['Om lekkers te bestel|To order some sweets', 'Om musiek te speel|To play some music', 'Om in die bed te slaap|To sleep in the bed'], 'Bel as daar gevaar is.|Call when there is danger.', 'telephone'),
    A(2, 'Wie mag gif aanraak?|Who may touch poison?', 'Net ’n grootmens|Only a grown-up', ['Elke kind wat wil|Every child who wants to', '’n Baba as hy wil|A baby if he wants to', 'My hond|My dog'], 'Bly weg van gif.|Stay away from poison.'),
    A(3, 'Jy sien medisyne op die tafel. Wat doen jy?|You see medicine on the table. What do you do?', 'Los dit, sê vir ’n grootmens|Leave it, tell a grown-up', ['Proe net ’n bietjie daarvan|Taste just a little bit of it', 'Deel dit met jou boetie|Share it with your brother', 'Speel daarmee|Play with it'], 'Medisyne is nie speelgoed nie.|Medicine is not a toy.'),
    A(3, 'Waarom het ons ’n kaartjie met noodnommers?|Why do we have a card with emergency numbers?', 'Sodat ons vinnig kan bel|So we can call fast', ['Sodat ons daarop kan teken|So we can draw pictures on it', 'Sodat ons dit saam kan eet|So we can eat it for lunch', 'Sodat ons dit gou kan weggooi|So we can throw it away soon'], 'Dit spaar tyd.|It saves time.'),
    A(3, 'Jy is alleen tuis en iemand klop. Wat doen jy?|You are home alone and someone knocks. What do you do?', 'Moenie oopmaak nie|Do not open the door', ['Maak dadelik oop vir hom|Open the door at once', 'Gaan uit by die agterdeur|Go out the back door', 'Kruip onder die bed in|Hide under the bed and wait'], 'Maak nie vir vreemdelinge oop nie.|Do not open for strangers.'),
    A(3, 'Wat doen ons met ’n warm pot op die stoof?|What do we do about a hot pot on the stove?', 'Bly weg|Stay away', ['Raak dit aan|Touch it', 'Pluk die handvatsel|Pull the handle', 'Gooi dit om|Tip it over'], 'Dit kan brand.|It can burn.'),
    A(3, 'Is die kombuis veilig sonder ’n grootmens?|Is the kitchen safe without a grown-up?', 'Nee|No', ['Ja|Yes', 'Net in die nag|Only at night', 'Net as jy honger is|Only when hungry'], 'Warm en skerp goed is daar.|There are hot and sharp things there.'),
    A(4, 'Jy ruik rook uit die kombuis. Wat is die regte volgorde?|You smell smoke from the kitchen. What is the right order?', 'Sê vir ’n grootmens, gaan uit|Tell a grown-up, go out', ['Gaan kyk en blus dit self|Go and put it out yourself', 'Gaan terug vir al jou speelgoed|Go back for all your toys', 'Maak eers al die vensters toe|First close all the windows'], 'Kom veilig uit.|Get out safely.'),
    A(4, 'Ma gee jou medisyne. Hoe weet jy dis veilig?|Mum gives you medicine. How do you know it is safe?', 'Ma het dit gegee|A grown-up gave it to me', ['Dit het ’n mooi kleur|It has a nice colour', 'Dit is soet|It is sweet', 'My vriend het dit gekies|My friend chose it'], 'Net ’n grootmens gee medisyne.|Only a grown-up gives medicine.'),
    A(4, 'Weerlig flits. Wat is die veiligste?|Lightning flashes. What is the safest?', 'In die huis bly|Stay in the house', ['Onder ’n boom skuil|Shelter under a tree', 'In die oop veld hardloop|Run in an open field', 'Swem|Swim'], 'Binne is veilig.|Inside is safe.'),
    A(5, 'Vier kinders: een raak ’n warm pot, een bly weg, een proe gif, een steek ’n spyker in ’n kragpunt. Wie is veilig?|Four children: one touches a hot pot, one stays away, one tastes poison, one pokes a nail into a socket. Who is safe?', 'Die een wat wegbly|The one who stays away', ['Die een wat die pot raak|The one who touches the pot', 'Die een wat gif proe|The one who tastes poison', 'Die een wat ’n spyker insteek|The one who pokes in a nail'], 'Wegbly is veilig.|Staying away is safe.'),
  ],
};

export const UNITS_LIFE1: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8, U9, U10];
