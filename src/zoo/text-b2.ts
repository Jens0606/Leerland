// Words of the flip button, the meerkat's wardrobe and the weather. All of them are shown, none is spoken (so there are no new voice clips).
type Pair = { af: string; en: string };
const P = (af: string, en: string): Pair => ({ af, en });

export const B2_UI = {
  // flip view
  zooFlip: P('Spieël', 'Flip'),
  zooFlipHelp: P('Draai die dieretuin se beeld links en regs om.', 'Mirror the zoo view left to right.'),
  zooFlipOn: P('Die beeld is omgedraai.', 'The view is flipped.'),
  zooFlipOff: P('Die beeld is weer soos dit was.', 'The view is back to normal.'),
  // turn view (four quarter turns): silent, like the flip
  zooTurnLeft: P('Draai die dieretuin na links', 'Turn the zoo to the left'),
  zooTurnRight: P('Draai die dieretuin na regs', 'Turn the zoo to the right'),
  zooTurnView0: P('Voorkant', 'Front view'),
  zooTurnView1: P('Regterkant', 'Right side'),
  zooTurnView2: P('Agterkant', 'Back view'),
  zooTurnView3: P('Linkerkant', 'Left side'),
  // the wardrobe
  wrWardrobe: P('Klerekas', 'Wardrobe'),
  wrOpen: P('Trek die meerkat aan', 'Dress the meerkat'),
  wrHelp: P('Trek die meerkat aan! Wen trofeë, of koop iets met dollars.', 'Dress the meerkat! Win trophies, or buy something with dollars.'),
  wrHat: P('Hoede', 'Hats'),
  wrGlasses: P('Brille', 'Glasses'),
  wrScarf: P('Serpe', 'Scarves'),
  wrCharm: P('Ekstras', 'Extras'),
  wrNone: P('Niks', 'None'),
  wrWorn: P('Aan', 'On'),
  wrBuy: P('Koop vir {n}', 'Buy for {n}'),
  wrBought: P('Gekoop!', 'Bought!'),
  wrPoor: P('Nie genoeg dollars nie.', 'Not enough dollars.'),
  wrTrophy: P('Wen die trofee: {name}', 'Win the trophy: {name}'),
  wrGoals: P('Wen {n} doelwit-trofeë', 'Win {n} goal trophies'),
  wrCount: P('{n} van {all} klere', '{n} of {all} garments'),
} satisfies Record<string, Pair>;
