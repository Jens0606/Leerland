// TEMPORARY SAMPLE COURSE: three short units on the body, written only to test the engine (src/deep/).
// Delete this file when the real content is in. (It belongs to the course 'body' through DEEP_COURSE.)
import { B, type Ask, type Unit } from './kit';

export const DEEP_COURSE = 'body';

type W = [string, string];
/** A(hard, [q af, q en], [right af, right en], three wrong [af, en], [why af, why en]) */
const A = (hard: Ask['hard'], q: W, a: W, w1: W, w2: W, w3: W, why: W, pic?: string): Ask => ({
  q: B(...q), a: B(...a), wrong: [B(...w1), B(...w2), B(...w3)], why: B(...why), hard, ...(pic ? { pic } : {}),
});

const FILL = '#fdf0d5';

export const UNITS_SAMPLE: Unit[] = [
  {
    id: 'sample-cells',
    title: B('Selle: die boustene van die lewe', 'Cells: the building blocks of life'),
    blurb: B('Wat sit binne-in jou? Gaan kyk deur die mikroskoop!', 'What is inside you? Look through the microscope!'),
    pic: 'microscope',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('Alles wat leef, bestaan uit selle', 'Everything alive is made of cells'),
        text: B(
          'Jou liggaam is gebou uit klein boustene wat selle genoem word. Selle is so klein dat jy ’n mikroskoop nodig het om die meeste daarvan te sien.\n\nSoos ’n muur uit bakstene gebou word, is jy uit ontelbaar baie selle gebou. Diere, plante en bakterieë bestaan almal uit selle.',
          'Your body is built from tiny building blocks called cells. Cells are so small that you need a microscope to see most of them.\n\nJust as a wall is built from bricks, you are built from countless cells. Animals, plants and bacteria are all made of cells.',
        ),
        pic: 'microscope',
        fun: B('Jou beenmurg maak elke sekonde meer as twee miljoen nuwe rooibloedselle!', 'Your bone marrow makes more than two million new red blood cells every second!'),
      },
      {
        title: B('Die dele van ’n sel', 'The parts of a cell'),
        text: B(
          'Elke deel van ’n sel het ’n taak. Die selmembraan is die dun buitenste laag wat beheer wat in en uit gaan. Die kern is die beheersentrum: dit bevat die DNS, die inligting wat sê hoe die sel moet werk.\n\nDie sitoplasma is die jellie-agtige vloeistof waarin die dele lê. Die mitochondria is die kragsentrales: hulle maak energie uit kos vry.',
          'Every part of a cell has a job. The cell membrane is the thin outer layer that controls what goes in and out. The nucleus is the control centre: it holds the DNA, the information that says how the cell must work.\n\nThe cytoplasm is the jelly-like fluid in which the parts lie. The mitochondria are the power stations: they release energy from food.',
        ),
        diagram: {
          svg: `<ellipse cx="200" cy="152" rx="168" ry="122" fill="#fde3ea" stroke="#333" stroke-width="5"/>
<ellipse cx="200" cy="152" rx="160" ry="114" fill="#fff1f4" stroke="#e58aa0" stroke-width="2"/>
<g transform="rotate(-25 118 112)"><ellipse cx="118" cy="112" rx="34" ry="17" fill="#ffd49a" stroke="#333" stroke-width="2"/><path d="M92 112 q8 -9 14 0 t14 0 t14 0 t12 0" fill="none" stroke="#c9822b" stroke-width="2"/></g>
<g transform="rotate(20 300 222)"><ellipse cx="300" cy="222" rx="34" ry="17" fill="#ffd49a" stroke="#333" stroke-width="2"/><path d="M274 222 q8 -9 14 0 t14 0 t14 0 t12 0" fill="none" stroke="#c9822b" stroke-width="2"/></g>
<circle cx="215" cy="150" r="52" fill="#d6c4f3" stroke="#333" stroke-width="2"/>
<circle cx="228" cy="142" r="16" fill="#9b7bd8" stroke="#333" stroke-width="2"/>
<g fill="#e58aa0"><circle cx="110" cy="190" r="3"/><circle cx="135" cy="215" r="3"/><circle cx="95" cy="160" r="3"/><circle cx="160" cy="225" r="3"/><circle cx="290" cy="110" r="3"/><circle cx="330" cy="150" r="3"/><circle cx="270" cy="75" r="3"/></g>`,
          parts: [
            { id: 'membrane', x: 46, y: 152, name: B('Selmembraan', 'Cell membrane'), info: B('Die dun buitenste laag. Dit laat net sekere stowwe in en uit die sel.', 'The thin outer layer. It lets only certain substances into and out of the cell.') },
            { id: 'nucleus', x: 196, y: 150, name: B('Kern', 'Nucleus'), info: B('Die beheersentrum. Dit bevat die DNS met die inligting vir die hele sel.', 'The control centre. It holds the DNA with the information for the whole cell.') },
            { id: 'cytoplasm', x: 130, y: 232, name: B('Sitoplasma', 'Cytoplasm'), info: B('Die jellie-agtige vloeistof waarin al die dele van die sel lê.', 'The jelly-like fluid in which all the parts of the cell lie.') },
            { id: 'mito', x: 118, y: 112, name: B('Mitochondrium', 'Mitochondrion'), info: B('Die kragsentrale: dit maak energie uit kos vry.', 'The power station: it releases energy from food.') },
          ],
        },
      },
      {
        title: B('Verskillende selle, verskillende take', 'Different cells, different jobs'),
        text: B(
          'Selle lyk nie almal eenders nie. Selle met dieselfde taak lê saam en vorm ’n weefsel, soos spierweefsel. Verskillende weefsels wat saamwerk, vorm ’n orgaan, soos die hart.\n\nRooibloedselle dra suurstof en het geen kern nie, sodat daar meer plek vir suurstof is. Senuweeselle is lank en dun, sodat hulle boodskappe vinnig oor ’n afstand kan dra.',
          'Cells do not all look the same. Cells with the same job lie together and form a tissue, such as muscle tissue. Different tissues working together form an organ, such as the heart.\n\nRed blood cells carry oxygen and have no nucleus, so there is more room for oxygen. Nerve cells are long and thin, so they can carry messages quickly over a distance.',
        ),
        pic: 'dna',
        fun: B('’n Senuweesel van jou rugmurg na jou voet kan ’n meter lank wees.', 'A nerve cell from your spinal cord to your foot can be a metre long.'),
      },
    ],
    asks: [
      A(1, ['Wat is die klein boustene van alle lewende dinge?', 'What are the tiny building blocks of all living things?'], ['Selle', 'Cells'], ['Organe', 'Organs'], ['Weefsels', 'Tissues'], ['Skelette', 'Skeletons'], ['Alle lewende dinge is uit selle gebou.', 'All living things are built from cells.']),
      A(1, ['Watter deel van die sel is die beheersentrum met die DNS?', 'Which part of the cell is the control centre with the DNA?'], ['Die kern', 'The nucleus'], ['Die selmembraan', 'The cell membrane'], ['Die sitoplasma', 'The cytoplasm'], ['Die mitochondrium', 'The mitochondrion'], ['Die kern bevat die DNS wat sê hoe die sel werk.', 'The nucleus holds the DNA that says how the cell works.']),
      A(1, ['Watter deel maak energie uit kos vry?', 'Which part releases energy from food?'], ['Die mitochondria', 'The mitochondria'], ['Die kern', 'The nucleus'], ['Die selmembraan', 'The cell membrane'], ['Die sitoplasma', 'The cytoplasm'], ['Die mitochondria is die kragsentrales van die sel.', 'The mitochondria are the power stations of the cell.']),
      A(1, ['Waarmee kyk ons na die meeste selle?', 'What do we use to look at most cells?'], ['’n Mikroskoop', 'A microscope'], ['’n Termometer', 'A thermometer'], ['’n Weegskaal', 'A set of scales'], ['’n Kompas', 'A compass'], ['Selle is so klein dat ’n mikroskoop nodig is.', 'Cells are so small that a microscope is needed.']),
      A(2, ['Wat doen die selmembraan?', 'What does the cell membrane do?'], ['Dit beheer wat in en uit die sel gaan.', 'It controls what goes into and out of the cell.'], ['Dit maak energie uit kos vry.', 'It releases energy from food.'], ['Dit bevat die DNS.', 'It holds the DNA.'], ['Dit is die vloeistof binne die sel.', 'It is the fluid inside the cell.'], ['Die membraan is die dun “hek” om die sel.', 'The membrane is the thin “gate” around the cell.']),
      A(2, ['Wat is die sitoplasma?', 'What is the cytoplasm?'], ['Die jellie-agtige vloeistof waarin die dele lê', 'The jelly-like fluid in which the parts lie'], ['Die beheersentrum van die sel', 'The control centre of the cell'], ['Die dun buitenste laag van die sel', 'The thin outer layer of the cell'], ['’n Groep selle met dieselfde taak', 'A group of cells with the same job'], ['Al die dele van die sel lê in die sitoplasma.', 'All the parts of the cell lie in the cytoplasm.']),
      A(2, ['Selle met dieselfde taak lê saam en vorm ’n …', 'Cells with the same job lie together and form a …'], ['weefsel', 'tissue'], ['orgaan', 'organ'], ['membraan', 'membrane'], ['kern', 'nucleus'], ['Selle wat dieselfde werk doen, vorm ’n weefsel.', 'Cells that do the same work form a tissue.']),
      A(2, ['Verskillende weefsels wat saamwerk, vorm ’n …', 'Different tissues working together form an …'], ['orgaan', 'organ'], ['sel', 'cell'], ['kern', 'nucleus'], ['bakterie', 'bacterium'], ['Die hart is ’n orgaan wat uit verskillende weefsels bestaan.', 'The heart is an organ made of different tissues.'], 'anatomical-heart'),
      A(3, ['Hoekom is ’n senuweesel lank en dun?', 'Why is a nerve cell long and thin?'], ['Om boodskappe vinnig oor ’n afstand te dra', 'To carry messages quickly over a distance'], ['Om suurstof te stoor', 'To store oxygen'], ['Om kos te verteer', 'To digest food'], ['Om die liggaam hard te maak', 'To make the body hard'], ['Die vorm van ’n sel pas by sy taak.', 'The shape of a cell suits its job.']),
      A(3, ['Rooibloedselle het geen kern. Wat is die voordeel daarvan?', 'Red blood cells have no nucleus. What is the advantage?'], ['Daar is meer plek vir suurstof.', 'There is more room for oxygen.'], ['Hulle is swaarder.', 'They are heavier.'], ['Hulle word groter as spierselle.', 'They grow bigger than muscle cells.'], ['Hulle hoef nie in die bloed te bly nie.', 'They do not have to stay in the blood.'], ['Sonder ’n kern is daar meer ruimte om suurstof te dra.', 'Without a nucleus there is more space to carry oxygen.']),
      A(3, ['Die kern is soos die … van ’n fabriek.', 'The nucleus is like the … of a factory.'], ['kantoor met al die planne', 'office with all the plans'], ['kragsentrale', 'power station'], ['buitemuur', 'outer wall'], ['vloer', 'floor'], ['Die kern bevat die inligting (die “planne”) vir die sel.', 'The nucleus holds the information (the “plans”) for the cell.']),
      A(4, ['Spierselle in ’n atleet het baie mitochondria. Hoekom?', 'Muscle cells in an athlete have many mitochondria. Why?'], ['Spiere gebruik baie energie.', 'Muscles use a lot of energy.'], ['Spiere het geen kern nodig nie.', 'Muscles do not need a nucleus.'], ['Mitochondria maak spiere groter.', 'Mitochondria make muscles bigger.'], ['Vetweefsel bestaan nie uit selle nie.', 'Fatty tissue is not made of cells.'], ['Meer mitochondria beteken meer energie vir harde werk.', 'More mitochondria mean more energy for hard work.']),
      A(4, ['Watter volgorde gaan van klein na groot?', 'Which order goes from small to big?'], ['sel, weefsel, orgaan', 'cell, tissue, organ'], ['weefsel, sel, orgaan', 'tissue, cell, organ'], ['orgaan, weefsel, sel', 'organ, tissue, cell'], ['sel, orgaan, weefsel', 'cell, organ, tissue'], ['Selle vorm weefsels, en weefsels vorm organe.', 'Cells form tissues, and tissues form organs.']),
      A(5, ['’n Maagsel en ’n breinsel lyk verskillend. Wat verduidelik dit die beste?', 'A stomach cell and a brain cell look different. What explains this best?'], ['Hulle het verskillende take.', 'They have different jobs.'], ['Een van hulle is nie ’n lewende sel nie.', 'One of them is not a living cell.'], ['Net breinselle het ’n kern.', 'Only brain cells have a nucleus.'], ['Selle verander elke dag in ’n ander weefsel.', 'Cells turn into another tissue every day.'], ['Die vorm en bou van ’n sel pas by die taak wat dit doen.', 'The shape and build of a cell suit the job it does.']),
    ],
  },
  {
    id: 'sample-skeleton',
    title: B('Die skelet: jou binnekant-raamwerk', 'The skeleton: your inner framework'),
    blurb: B('206 bene, en elkeen het ’n werk.', '206 bones, and each one has a job.'),
    pic: 'skull',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('Waarvoor dien ’n skelet?', 'What is a skeleton for?'),
        text: B(
          'Jou skelet het drie groot werke. Dit gee jou liggaam vorm en steun, sodat jy regop kan staan. Dit beskerm sagte dele binne-in jou. En saam met spiere laat dit jou beweeg.\n\n’n Volwassene het 206 bene. ’n Baba is met ongeveer 300 gebore, maar party groei later aanmekaar.',
          'Your skeleton has three big jobs. It gives your body shape and support, so you can stand upright. It protects soft parts inside you. And together with muscles it lets you move.\n\nAn adult has 206 bones. A baby is born with about 300, but some grow together later.',
        ),
        pic: 'skull',
        fun: B('Die kleinste been in jou liggaam sit in jou oor en is nie groter as ’n rysgraan nie.', 'The smallest bone in your body sits in your ear and is no bigger than a grain of rice.'),
      },
      {
        title: B('Belangrike bene', 'Important bones'),
        text: B(
          'Die skedel beskerm die brein. Die ribbes vorm ’n hok om die hart en longe. Die ruggraat bestaan uit baie klein beentjies (werwels) en beskerm die rugmurg, wat boodskappe na die brein dra.\n\nDie heupbeen dra die gewig van jou bolyf. Die dybeen is die langste been in die liggaam.',
          'The skull protects the brain. The ribs form a cage around the heart and lungs. The backbone is made of many small bones (vertebrae) and protects the spinal cord, which carries messages to the brain.\n\nThe pelvis carries the weight of your upper body. The thigh bone is the longest bone in the body.',
        ),
        diagram: {
          svg: `<g stroke="#333" stroke-linecap="round" stroke-linejoin="round">
<path d="M200 84 L160 90" stroke-width="11"/><path d="M200 84 L160 90" stroke="${FILL}" stroke-width="7"/><path d="M200 84 L240 90" stroke-width="11"/><path d="M200 84 L240 90" stroke="${FILL}" stroke-width="7"/>
<path d="M160 90 L132 150" stroke-width="14"/><path d="M160 90 L132 150" stroke="${FILL}" stroke-width="10"/>
<path d="M132 150 L116 208" stroke-width="12"/><path d="M132 150 L116 208" stroke="${FILL}" stroke-width="8"/>
<path d="M240 90 L268 150" stroke-width="14"/><path d="M240 90 L268 150" stroke="${FILL}" stroke-width="10"/>
<path d="M268 150 L284 208" stroke-width="12"/><path d="M268 150 L284 208" stroke="${FILL}" stroke-width="8"/>
<path d="M186 206 L180 256" stroke-width="16"/><path d="M186 206 L180 256" stroke="${FILL}" stroke-width="12"/>
<path d="M180 256 L176 294" stroke-width="13"/><path d="M180 256 L176 294" stroke="${FILL}" stroke-width="9"/>
<path d="M214 206 L220 256" stroke-width="16"/><path d="M214 206 L220 256" stroke="${FILL}" stroke-width="12"/>
<path d="M220 256 L224 294" stroke-width="13"/><path d="M220 256 L224 294" stroke="${FILL}" stroke-width="9"/>
<g fill="none" stroke-width="6"><path d="M200 96 Q148 96 150 112"/><path d="M200 96 Q252 96 250 112"/><path d="M200 112 Q142 112 144 130"/><path d="M200 112 Q258 112 256 130"/><path d="M200 128 Q146 128 150 146"/><path d="M200 128 Q254 128 250 146"/><path d="M200 144 Q158 144 162 160"/><path d="M200 144 Q242 144 238 160"/></g>
<g fill="none" stroke="${FILL}" stroke-width="3"><path d="M200 96 Q148 96 150 112"/><path d="M200 96 Q252 96 250 112"/><path d="M200 112 Q142 112 144 130"/><path d="M200 112 Q258 112 256 130"/><path d="M200 128 Q146 128 150 146"/><path d="M200 128 Q254 128 250 146"/><path d="M200 144 Q158 144 162 160"/><path d="M200 144 Q242 144 238 160"/></g>
<rect x="194" y="74" width="12" height="112" rx="6" fill="${FILL}" stroke-width="2.5"/>
<path d="M158 180 Q200 212 242 180 L238 200 Q200 228 162 200 Z" fill="${FILL}" stroke-width="2.5"/>
<ellipse cx="200" cy="40" rx="29" ry="30" fill="${FILL}" stroke-width="2.5"/><path d="M182 58 Q200 76 218 58 L215 68 Q200 76 185 68 Z" fill="${FILL}" stroke-width="2"/>
<g fill="#333" stroke="none"><ellipse cx="189" cy="42" rx="5" ry="6"/><ellipse cx="211" cy="42" rx="5" ry="6"/><path d="M200 50 l-3 7 h6 z"/></g></g>`,
          parts: [
            { id: 'skull', x: 200, y: 22, name: B('Skedel', 'Skull'), info: B('Beskerm die brein.', 'Protects the brain.') },
            { id: 'ribs', x: 172, y: 130, name: B('Ribbes', 'Ribs'), info: B('Vorm ’n hok om die hart en longe.', 'Form a cage around the heart and lungs.') },
            { id: 'spine', x: 200, y: 168, name: B('Ruggraat', 'Backbone'), info: B('Bestaan uit werwels en beskerm die rugmurg.', 'Made of vertebrae and protects the spinal cord.') },
            { id: 'pelvis', x: 200, y: 196, name: B('Heupbeen', 'Pelvis'), info: B('Dra die gewig van die bolyf.', 'Carries the weight of the upper body.') },
            { id: 'humerus', x: 146, y: 120, name: B('Armbeen', 'Upper arm bone'), info: B('Die lang been van die skouer na die elmboog.', 'The long bone from the shoulder to the elbow.') },
            { id: 'femur', x: 183, y: 232, name: B('Dybeen', 'Thigh bone'), info: B('Die langste en sterkste been in die liggaam.', 'The longest and strongest bone in the body.') },
          ],
        },
      },
      {
        title: B('Gewrigte en spiere', 'Joints and muscles'),
        text: B(
          'Waar twee bene ontmoet, is daar ’n gewrig, soos jou knie of elmboog. Bande hou die bene bymekaar.\n\nSpiere is met sene aan bene vas. ’n Spier kan net trek, nie stoot nie. Daarom werk spiere in pare: as die spier voor in jou arm trek, buig die arm; as die spier agter trek, strek dit weer.',
          'Where two bones meet there is a joint, such as your knee or elbow. Ligaments hold the bones together.\n\nMuscles are attached to bones by tendons. A muscle can only pull, never push. That is why muscles work in pairs: when the muscle at the front of your arm pulls, the arm bends; when the one at the back pulls, it straightens again.',
        ),
        pic: 'flexed-biceps',
        fun: B('Jou liggaam het meer as 600 spiere.', 'Your body has more than 600 muscles.'),
      },
    ],
    asks: [
      A(1, ['Watter been beskerm die brein?', 'Which bone protects the brain?'], ['Die skedel', 'The skull'], ['Die ribbes', 'The ribs'], ['Die dybeen', 'The thigh bone'], ['Die heupbeen', 'The pelvis'], ['Die skedel is ’n harde dop om die brein.', 'The skull is a hard shell around the brain.'], 'brain'),
      A(1, ['Hoeveel bene het ’n volwassene?', 'How many bones does an adult have?'], ['206', '206'], ['60', '60'], ['120', '120'], ['500', '500'], ['’n Volwassene het 206 bene.', 'An adult has 206 bones.']),
      A(1, ['Wat vorm ’n hok om die hart en longe?', 'What forms a cage around the heart and lungs?'], ['Die ribbes', 'The ribs'], ['Die skedel', 'The skull'], ['Die ruggraat', 'The backbone'], ['Die dybeen', 'The thigh bone'], ['Die ribbes beskerm die hart en longe.', 'The ribs protect the heart and lungs.']),
      A(2, ['Wat is die langste been in die liggaam?', 'Which is the longest bone in the body?'], ['Die dybeen', 'The thigh bone'], ['Die armbeen', 'The upper arm bone'], ['Die ruggraat', 'The backbone'], ['Die skedel', 'The skull'], ['Die dybeen dra jou gewig en is die langste.', 'The thigh bone carries your weight and is the longest.']),
      A(2, ['Wat beskerm die ruggraat?', 'What does the backbone protect?'], ['Die rugmurg', 'The spinal cord'], ['Die longe', 'The lungs'], ['Die maag', 'The stomach'], ['Die hart', 'The heart'], ['Die rugmurg dra boodskappe na die brein.', 'The spinal cord carries messages to the brain.']),
      A(2, ['Wat hou bene by ’n gewrig bymekaar?', 'What holds the bones together at a joint?'], ['Bande', 'Ligaments'], ['Sene', 'Tendons'], ['Bloedvate', 'Blood vessels'], ['Selle', 'Cells'], ['Bande verbind been met been; sene verbind spier met been.', 'Ligaments join bone to bone; tendons join muscle to bone.']),
      A(2, ['Wat is ’n gewrig?', 'What is a joint?'], ['Waar twee bene ontmoet', 'Where two bones meet'], ['’n Soort spier', 'A kind of muscle'], ['’n Beenselle-groep', 'A group of bone cells'], ['’n Harde laag om die brein', 'A hard layer around the brain'], ['Jou knie en elmboog is gewrigte.', 'Your knee and elbow are joints.']),
      A(3, ['Hoekom werk spiere in pare?', 'Why do muscles work in pairs?'], ['’n Spier kan net trek, nie stoot nie.', 'A muscle can only pull, not push.'], ['Een spier is te swak.', 'One muscle is too weak.'], ['Spiere is aan mekaar vas.', 'Muscles are fixed to each other.'], ['Spiere hou nie van alleen wees nie.', 'Muscles do not like being alone.'], ['Een spier trek die been een kant toe, sy maat trek terug.', 'One muscle pulls the bone one way, its partner pulls it back.']),
      A(3, ['Die spier voor in jou arm trek saam. Wat gebeur?', 'The muscle at the front of your arm contracts. What happens?'], ['Die arm buig.', 'The arm bends.'], ['Die arm strek reguit.', 'The arm straightens.'], ['Die arm draai om.', 'The arm turns over.'], ['Niks, want spiere stoot.', 'Nothing, because muscles push.'], ['Die voorste spier buig die arm; die agterste strek dit.', 'The front muscle bends the arm; the back one straightens it.']),
      A(3, ['Hoekom is ’n baba se 300 bene meer as ’n volwassene se 206?', 'Why does a baby have 300 bones but an adult only 206?'], ['Party bene groei later aanmekaar.', 'Some bones grow together later.'], ['Bene verdwyn as jy groot word.', 'Bones disappear as you grow up.'], ['Babas se bene is kleiner en tel anders.', 'Babies’ bones are smaller and count differently.'], ['Volwassenes verloor bene deur te loop.', 'Adults lose bones by walking.'], ['Bene soos in die skedel en onderruggraat groei saam.', 'Bones such as those in the skull and lower spine fuse together.']),
      A(4, ['Die ruggraat bestaan uit baie klein werwels en nie een lang been nie. Wat is die voordeel?', 'The backbone is made of many small vertebrae and not one long bone. What is the advantage?'], ['Dit kan buig en draai.', 'It can bend and twist.'], ['Dit is sterker as een been.', 'It is stronger than one bone.'], ['Dit hoef nie die rugmurg te beskerm nie.', 'It does not have to protect the spinal cord.'], ['Dit maak mens langer.', 'It makes a person taller.'], ['Baie klein beentjies met skarniere laat die rug buig terwyl dit steeds die rugmurg beskerm.', 'Many small bones with joints let the back bend while still protecting the spinal cord.']),
      A(5, ['’n Skedel het geen gewrigte (behalwe by die kakebeen). Wat kan ons daaruit aflei?', 'A skull has no joints (except at the jaw). What can we conclude?'], ['Die brein is veiliger in een stewige dop as dit nie hoef te buig nie.', 'The brain is safer in one solid shell that does not need to bend.'], ['Die skedel is nie ’n been nie.', 'The skull is not a bone.'], ['Die brein beweeg die skedel met spiere.', 'The brain moves the skull with muscles.'], ['Die skedel groei nooit.', 'The skull never grows.'], ['Die skedel se taak is om te beskerm, nie om te beweeg nie, so dit is stewig en styf.', 'The skull’s job is to protect, not to move, so it is solid and rigid.']),
    ],
  },
  {
    id: 'sample-heart',
    title: B('Die hart: ’n pomp wat nooit rus nie', 'The heart: a pump that never rests'),
    blurb: B('Hoe stuur jou hart bloed deur jou hele liggaam?', 'How does your heart send blood round your whole body?'),
    pic: 'anatomical-heart',
    ages: ['9-11'],
    pages: [
      {
        title: B('’n Pomp van spier', 'A pump made of muscle'),
        text: B(
          'Jou hart is ’n spier ongeveer so groot soos jou vuis. Dit pomp bloed deur jou liggaam. Die bloed dra suurstof en kos na elke sel en neem afvalstowwe weg.\n\nDie hart klop in rus ongeveer 70 keer per minuut. Dit gaan aan, dag en nag, jou hele lewe lank.',
          'Your heart is a muscle about the size of your fist. It pumps blood through your body. The blood carries oxygen and food to every cell and takes waste away.\n\nAt rest the heart beats about 70 times a minute. It carries on day and night, your whole life.',
        ),
        pic: 'anatomical-heart',
        fun: B('Jou hart klop ongeveer 100 000 keer per dag.', 'Your heart beats about 100 000 times a day.'),
      },
      {
        title: B('Vier kamers', 'Four chambers'),
        text: B(
          'Die hart het vier kamers. Bo is die twee harteure, onder die twee hartkamers. Die harteure ontvang bloed; die hartkamers pomp dit uit.\n\nDie regterkant pomp bloed na die longe om suurstof te kry. Die linkerkant pomp die suurstofryke bloed deur die groot slagaar, die aorta, na die res van die liggaam. Die linkerhartkamer is die sterkste, want dit pomp die verste.',
          'The heart has four chambers. At the top are the two atria, at the bottom the two ventricles. The atria receive blood; the ventricles pump it out.\n\nThe right side pumps blood to the lungs to pick up oxygen. The left side pumps the oxygen-rich blood through the big artery, the aorta, to the rest of the body. The left ventricle is the strongest because it pumps the furthest.',
        ),
        diagram: {
          svg: `<defs><clipPath id="hc"><path d="M200 284 C86 216 66 112 128 98 C166 88 190 108 200 122 C210 108 238 88 274 98 C336 112 314 216 200 284 Z"/></clipPath></defs>
<g stroke="#333" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M138 116 L138 26" stroke-width="30"/><path d="M138 116 L138 26" stroke="#8fb4e6" stroke-width="25"/>
<path d="M222 122 C222 38 302 30 306 112" fill="none" stroke-width="28"/><path d="M222 122 C222 38 302 30 306 112" fill="none" stroke="#ec8d8d" stroke-width="23"/>
<g clip-path="url(#hc)" stroke="none"><rect x="0" y="0" width="200" height="172" fill="#8fb4e6"/><rect x="200" y="0" width="200" height="172" fill="#f0a0a0"/><rect x="0" y="172" width="200" height="130" fill="#6f9ad8"/><rect x="200" y="172" width="200" height="130" fill="#e06f6f"/></g>
<path d="M200 284 C86 216 66 112 128 98 C166 88 190 108 200 122 C210 108 238 88 274 98 C336 112 314 216 200 284 Z" fill="none" stroke-width="3.5"/>
<g clip-path="url(#hc)"><path d="M200 122 L200 284" fill="none"/><path d="M60 172 Q140 182 200 172 Q260 182 340 172" fill="none"/></g></g>`,
          parts: [
            { id: 'ra', x: 148, y: 138, name: B('Regterharteur', 'Right atrium'), info: B('Ontvang bloed sonder suurstof van die liggaam.', 'Receives blood without oxygen from the body.') },
            { id: 'la', x: 256, y: 138, name: B('Linkerharteur', 'Left atrium'), info: B('Ontvang suurstofryke bloed van die longe.', 'Receives oxygen-rich blood from the lungs.') },
            { id: 'rv', x: 152, y: 214, name: B('Regterhartkamer', 'Right ventricle'), info: B('Pomp bloed na die longe.', 'Pumps blood to the lungs.') },
            { id: 'lv', x: 248, y: 214, name: B('Linkerhartkamer', 'Left ventricle'), info: B('Die sterkste kamer: pomp bloed na die hele liggaam.', 'The strongest chamber: pumps blood to the whole body.') },
            { id: 'aorta', x: 262, y: 55, name: B('Aorta', 'Aorta'), info: B('Die groot slagaar wat suurstofryke bloed na die liggaam neem.', 'The big artery that takes oxygen-rich blood to the body.') },
            { id: 'vc', x: 138, y: 56, name: B('Holaar', 'Vena cava'), info: B('Die groot aar wat bloed van die liggaam na die hart bring.', 'The big vein that brings blood from the body to the heart.') },
          ],
        },
      },
      {
        title: B('Slagare, are en klepe', 'Arteries, veins and valves'),
        text: B(
          'Bloed vloei in buise wat bloedvate heet. Slagare dra bloed weg van die hart af. Are dra bloed terug na die hart toe. Die kleinste vate, die haarvate, is so dun dat suurstof daardeur na die selle kan gaan.\n\nKlepe in die hart maak soos eenrigting-deure oop en toe, sodat die bloed net een kant toe vloei. Die “klop-klop” wat jy hoor, is die klepe wat toemaak.',
          'Blood flows in tubes called blood vessels. Arteries carry blood away from the heart. Veins carry blood back to the heart. The smallest vessels, the capillaries, are so thin that oxygen can pass through them to the cells.\n\nValves in the heart open and close like one-way doors, so that blood flows only one way. The “lub-dub” you hear is the valves closing.',
        ),
        pic: 'drop-of-blood',
      },
    ],
    asks: [
      A(1, ['Waarvan is die hart gemaak?', 'What is the heart made of?'], ['Spier', 'Muscle'], ['Been', 'Bone'], ['Vet', 'Fat'], ['Senuwee', 'Nerve'], ['Die hart is ’n sterk spier wat pomp.', 'The heart is a strong muscle that pumps.']),
      A(1, ['Hoeveel kamers het die hart?', 'How many chambers does the heart have?'], ['Vier', 'Four'], ['Twee', 'Two'], ['Ses', 'Six'], ['Drie', 'Three'], ['Twee harteure en twee hartkamers.', 'Two atria and two ventricles.']),
      A(1, ['Wat dra bloed na al die selle van jou liggaam?', 'What does blood carry to all the cells of your body?'], ['Suurstof en kos', 'Oxygen and food'], ['Net water', 'Only water'], ['Net beenselle', 'Only bone cells'], ['Lug en lig', 'Air and light'], ['Selle kry suurstof en kos uit die bloed.', 'Cells get oxygen and food from the blood.']),
      A(2, ['Watter kamers pomp bloed uit die hart?', 'Which chambers pump blood out of the heart?'], ['Die hartkamers', 'The ventricles'], ['Die harteure', 'The atria'], ['Die klepe', 'The valves'], ['Die haarvate', 'The capillaries'], ['Harteure ontvang, hartkamers pomp uit.', 'Atria receive, ventricles pump out.']),
      A(2, ['Wat doen slagare?', 'What do arteries do?'], ['Dra bloed weg van die hart af', 'Carry blood away from the heart'], ['Dra bloed terug na die hart', 'Carry blood back to the heart'], ['Maak die hart toe', 'Close the heart'], ['Stoor bloed vir later', 'Store blood for later'], ['Slagare dra weg; are dra terug.', 'Arteries carry away; veins carry back.']),
      A(2, ['Waarheen pomp die regterkant van die hart bloed?', 'Where does the right side of the heart pump blood?'], ['Na die longe', 'To the lungs'], ['Na die brein', 'To the brain'], ['Na die maag', 'To the stomach'], ['Na die voete', 'To the feet'], ['In die longe kry die bloed suurstof.', 'In the lungs the blood picks up oxygen.'], 'lungs'),
      A(3, ['Hoekom is die linkerhartkamer die sterkste?', 'Why is the left ventricle the strongest?'], ['Dit pomp bloed na die hele liggaam, die verste.', 'It pumps blood to the whole body, the furthest.'], ['Dit pomp net na die longe.', 'It only pumps to the lungs.'], ['Dit is die grootste kamer van almal.', 'It is the biggest chamber of all.'], ['Dit ontvang die meeste bloed.', 'It receives the most blood.'], ['Hoe verder die bloed moet gaan, hoe sterker die spier.', 'The further the blood must go, the stronger the muscle.']),
      A(3, ['Waarvoor dien die klepe in die hart?', 'What are the valves in the heart for?'], ['Hulle laat bloed net een kant toe vloei.', 'They let blood flow only one way.'], ['Hulle maak bloed skoon.', 'They clean the blood.'], ['Hulle pomp die bloed.', 'They pump the blood.'], ['Hulle maak suurstof.', 'They make oxygen.'], ['Klepe is soos eenrigting-deure.', 'Valves are like one-way doors.']),
      A(3, ['Hoekom is haarvate so dun?', 'Why are capillaries so thin?'], ['Sodat suurstof deur hul wande na die selle kan gaan', 'So oxygen can pass through their walls to the cells'], ['Sodat die bloed vinniger vloei', 'So the blood flows faster'], ['Sodat hulle nie sigbaar is nie', 'So they cannot be seen'], ['Sodat die hart hulle kan inskluk', 'So the heart can swallow them'], ['Dun wande laat suurstof en kos deurgaan.', 'Thin walls let oxygen and food through.']),
      A(4, ['Na ’n harde draaf klop jou hart vinniger. Hoekom?', 'After a hard run your heart beats faster. Why?'], ['Die spiere het meer suurstof nodig.', 'The muscles need more oxygen.'], ['Die hart raak moeg en struikel.', 'The heart gets tired and stumbles.'], ['Die bloed raak dikker.', 'The blood gets thicker.'], ['Die klepe is stukkend.', 'The valves are broken.'], ['Vinniger klop bring meer suurstof na werkende spiere.', 'A faster beat brings more oxygen to working muscles.'], 'person-running'),
      A(4, ['Die bloed in die aorta is ryk aan suurstof. Uit watter deel kom dit?', 'The blood in the aorta is rich in oxygen. Which part does it come from?'], ['Die linkerhartkamer', 'The left ventricle'], ['Die regterhartkamer', 'The right ventricle'], ['Die regterharteur', 'The right atrium'], ['Die holaar', 'The vena cava'], ['Die linkerhartkamer pomp suurstofryke bloed in die aorta.', 'The left ventricle pumps oxygen-rich blood into the aorta.']),
      A(5, ['’n Dokter hoor by ’n pasiënt dat een klep nie heeltemal toemaak nie. Wat gebeur met die bloed?', 'A doctor finds that one valve of a patient does not close properly. What happens to the blood?'], ['Party bloed vloei die verkeerde kant terug.', 'Some blood flows backwards.'], ['Die bloed stop heeltemal.', 'The blood stops completely.'], ['Die bloed kry meer suurstof.', 'The blood gets more oxygen.'], ['Die bloed vloei vinniger vorentoe.', 'The blood flows faster forwards.'], ['Klepe keer terugvloei; as hulle lek, vloei party bloed terug.', 'Valves stop backflow; if they leak, some blood flows back.']),
    ],
  },
];
