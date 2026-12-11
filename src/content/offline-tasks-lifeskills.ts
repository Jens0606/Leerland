// Offline tasks for Life Skills (Physical Education, Personal and Social Wellbeing, grades 1 to 3), from
// docs/coverage/foundation-life-skills-offline-tasks.md (the tasks L9, L10, L12, L13 and L14). Left out:
// "Grow a bean" (the first library has one) and "Ask Gran and Grandpa" (the same as the first history task).
// The water and clean-up tasks are only with a grown-up.
import { ot, type OfflineTask } from './offline-tasks-kit';

const S = 'lifeskills';

export const LIFESKILLS_TASKS: OfflineTask[] = [
  ot(S, 'l9', '1-3', 0, 'person-running', 'Life Skills, Physical Education: movement, balance and games',
    ['Beweeg en speel', 'Move and play'],
    ['Beweeg op vyf maniere, gooi en vang \'n bal, balanseer op een been en speel \'n tradisionele speletjie soos toutjie-spring of hinkelbaan.', 'Move in five ways, throw and catch a ball, balance on one leg and play a traditional game like skipping rope or hopscotch.'],
    [['Beweeg op vyf maniere (loop, hop, spring, galop, kruip) as jy gevra word', 'Moves in five ways (walk, hop, skip, gallop, crawl) on request'], ['Gooi en vang \'n bal tien keer agtereenvolgens (Graad 1: \'n groter bal)', 'Throws and catches a ball ten times in a row (Grade 1: a bigger ball)'], ['Balanseer tien sekondes op een been', 'Balances on one leg for ten seconds'], ['Speel \'n tradisionele speletjie en volg die reëls', 'Plays a traditional game and follows the rules']]),
  ot(S, 'l10', '2-3', 0, 'person-swimming', 'Life Skills, Physical Education: swimming and water safety',
    ['Leer dryf en veilig swem', 'Learn to float and swim safely'],
    ['Net met \'n grootmens in die water of by die kant. Blaas borrels, dryf op jou rug, skop \'n entjie en sê drie veiligheidsreëls.', 'Only with a grown-up in the water or at the edge. Blow bubbles, float on your back, kick a short way and say three water safety rules.'],
    [['Blaas borrels met die gesig in die water', 'Blows bubbles with the face in the water'], ['Dryf vyf sekondes op die rug, met of sonder hulp', 'Floats on the back for five seconds, with or without help'], ['Skop \'n kort entjie terwyl hy of sy die kant of \'n dryfplank vashou', 'Kicks a short distance holding the edge or a float'], ['Noem drie waterveiligheidsreëls (nooit alleen, moenie hardloop nie, sê vir \'n grootmens)', 'Says three water safety rules (never alone, no running, tell a grown-up)']]),
  ot(S, 'l12', '3', 0, 'recycling-symbol', 'Life Skills, Personal and Social Wellbeing: caring for the environment',
    ['Maak ons omgewing skoon', 'Clean up our place'],
    ['Met \'n grootmens en handskoene: tel tien minute lank rommel op in \'n klein gebied, sorteer dit en begin \'n herwinningsblik by die huis.', 'With a grown-up and gloves: pick up litter in a small area for ten minutes, sort it and start a recycling bin at home.'],
    [['Tel tien minute lank rommel op, met handskoene', 'Picks up litter in a small area for ten minutes, with gloves'], ['Sorteer in papier, plastiek, glas, blikkies en ander', 'Sorts into paper, plastic, glass, tins and other'], ['Sê watter soort besoedeling die rommel veroorsaak', 'Says which kind of pollution the litter causes'], ['Begin \'n herwinnings- of komposhouer en sê wat daarin gaan', 'Starts a recycling or compost bin and says what goes in it']]),
  ot(S, 'l13', '2', 0, 'envelope', 'Life Skills, Beginning Knowledge: ways we communicate, letters',
    ['Skryf \'n brief en pos dit', 'Write a letter and post it'],
    ['Skryf \'n brief aan iemand met \'n groet, \'n boodskap en \'n afskeid. Skryf die adres op die koevert, plak \'n seël en pos dit.', 'Write a letter to someone with a greeting, a message and a goodbye. Write the address on the envelope, stick on a stamp and post it.'],
    [['Die brief het \'n groet, \'n boodskap en \'n afskeid', 'The letter has a greeting, a message and a goodbye'], ['Skryf \'n duidelike adres op die koevert', 'Writes a clear address on the envelope'], ['Plak \'n seël en pos dit, of gee dit vir iemand om te bring', 'Sticks on a stamp and posts it, or gives it to someone to deliver'], ['Teken \'n kaartjie vir \'n verjaardag of spesiale dag', 'Draws a card for a birthday or a special day']]),
  ot(S, 'l14', '1-2', 0, 'telephone-receiver', 'Life Skills, Personal and Social Wellbeing: safety and people who help us',
    ['Maak \'n noodkaartjie', 'Make an emergency card'],
    ['Maak saam met \'n grootmens \'n kaartjie met jou naam en adres, die nommers 10111, 10177 en 112 en twee grootmense wat jy sal vertel. Oefen wat om oor die foon te sê.', 'With a grown-up, make a card with your name and address, the numbers 10111, 10177 and 112 and two grown-ups you would tell. Practise what to say on the phone.'],
    [['Skryf eie naam en adres op die kaartjie, saam met \'n grootmens', 'Writes own name and address on the card with a grown-up'], ['Skryf 10111, 10177 en 112 reg', 'Writes 10111, 10177 and 112 correctly'], ['Noem twee grootmense wat hy of sy sal vertel as iets verkeerd is', 'Names two grown-ups to tell if something is wrong'], ['Oefen wat om te sê (naam, plek, wat gebeur het)', 'Practises what to say on the phone (name, place, what happened)']]),
];
