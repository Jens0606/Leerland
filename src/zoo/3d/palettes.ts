// The natural colours of the animals with anatomy-based models: the data's two colours are only a starting point, a shark is slate
// grey above and white below, a clownfish orange with white bands. Materials: 0 body (carries the pattern), 1 alt (belly, pale parts),
// 2 accent (fins, crest, beard ...), 3 dark (mouth, markings), 4 eye, 5 bone (teeth, claws, tusks), 6 flesh (tongue, gums, soft
// pink), 7 body 2 (a second tone).
import type { MatDef } from './model';

type Cols = Partial<Record<'body' | 'alt' | 'accent' | 'dark' | 'bone' | 'flesh' | 'body2', string>>;
const IDX = { body: 0, alt: 1, accent: 2, dark: 3, bone: 5, flesh: 6, body2: 7 } as const;

/** Looks of the surface by family: [bump, gloss, fuzz] and whether it is smooth, scaly ... (surface kinds: 0 smooth 1 fur 2 skin 3 scales 4 feathers 5 soft) */
const PAL: Record<string, Cols> = {
  // sharks
  'great-white-shark': { body: '#7a8896', alt: '#f3f1ea', accent: '#6d7a88', dark: '#20262d', bone: '#f6f3e8' },
  'hammerhead-shark': { body: '#8c9088', alt: '#ece9e0', accent: '#7d8179', dark: '#2a2d2b', bone: '#f1eedd' },
  'whale-shark': { body: '#58799a', alt: '#e8eeea', accent: '#4b6b8b', dark: '#1f2d3d' },
  'ragged-tooth-shark': { body: '#a39580', alt: '#efe9dc', accent: '#94866f', dark: '#3a3228', bone: '#f6f0dc' },
  // whales and dolphins
  'bottlenose-dolphin': { body: '#788c9d', alt: '#e9e7e0', accent: '#6e8192', dark: '#2c3640' },
  'orca': { body: '#14161b', alt: '#f8f8f6', accent: '#14161b', dark: '#0b0c0e', body2: '#a9aeb7' },
  'beluga': { body: '#f1efe9', alt: '#f6f4ee', accent: '#e6e2da', dark: '#7e8790' },
  'southern-right-whale': { body: '#30343a', alt: '#c9cac5', accent: '#272b31', dark: '#14161a', bone: '#eadfc4' },
  // fish
  'clownfish': { body: '#f26a1b', alt: '#fbf7ee', accent: '#f4761f', dark: '#17110f' },
  'blue-tang': { body: '#2f6aef', alt: '#4a82f6', accent: '#f7d23a', dark: '#04050d' },
  // seals
  'harbour-seal': { body: '#8d8a84', alt: '#d9d4c8', accent: '#8d8a84', dark: '#26231f' },
  'cape-fur-seal': { body: '#5d4b3d', alt: '#8a7560', accent: '#4a3b2f', dark: '#1f1814' },
  'california-sea-lion': { body: '#8a6240', alt: '#a98259', accent: '#7a5636', dark: '#2a1c12' },
  'walrus': { body: '#a67c64', alt: '#c49e86', accent: '#8f664f', dark: '#3b2c26', bone: '#f3ead2' },
  'leopard-seal': { body: '#6f7378', alt: '#d6d4cc', accent: '#62666b', dark: '#2e3034' },
  'manatee': { body: '#7c7d78', alt: '#8f8e86', accent: '#6d6e69', dark: '#2f302d', bone: '#d9d3c0' },
  // rays
  'southern-stingray': { body: '#8d7e69', alt: '#efe8d9', accent: '#7e705c', dark: '#3a3228', bone: '#e0d8c4' },
  'manta-ray': { body: '#2b3946', alt: '#f1f2ee', accent: '#2b3946', dark: '#10151b' },
  // swimming reptiles
  'ichthyosaurus': { body: '#4c6173', alt: '#cdd6d4', accent: '#3f5262', dark: '#1d2832' },
  'plesiosaurus': { body: '#5f7d65', alt: '#cdd3b6', accent: '#4e6a54', dark: '#26362a' },
  'mosasaurus': { body: '#57694f', alt: '#cbcaa9', accent: '#3d4a38', dark: '#222b1f' },
  // soft sea animals
  'moon-jellyfish': { body: '#c7e0ee', alt: '#d9ebf4', accent: '#dcecf5', dark: '#8fb4cc', flesh: '#e29cc0', bone: '#f1f7fb' },
  'common-octopus': { body: '#d5522c', alt: '#f0c3a0', accent: '#b8421f', dark: '#2a1410' },
  'seahorse': { body: '#e0a83a', alt: '#f2d386', accent: '#f4e3b0', dark: '#6b4818' },
  'sea-star': { body: '#e2642a', alt: '#f4d9a8', accent: '#f0a766', dark: '#8a3a18' },
  // lizards
  'bearded-dragon': { body: '#c9a165', alt: '#e4d2a2', accent: '#a37a46', dark: '#4e3a22', bone: '#efe4c8', flesh: '#e8a8a0' },
  'cape-dwarf-chameleon': { body: '#7ea34b', alt: '#bccb7a', accent: '#c88a3a', dark: '#38461f', bone: '#e8dca8', flesh: '#e8a8a0' },
  'chimpanzee': { body: '#3b2e26', alt: '#caa58b', accent: '#2c221c', dark: '#1a1411', bone: '#efe6d6', flesh: '#d58f80' },
  'western-gorilla': { body: '#38363a', alt: '#2a2628', accent: '#6c6a70', dark: '#161416', bone: '#efe6d6', flesh: '#b86f68' },
  'bornean-orangutan': { body: '#b4542a', alt: '#7b5a48', accent: '#8d3e1e', dark: '#2b1a14', bone: '#efe6d6', flesh: '#d58f80' },
  'white-handed-gibbon': { body: '#2e2824', alt: '#4a3f38', accent: '#1d1815', dark: '#121010', bone: '#f1eadc', flesh: '#d58f80' },
  'golden-eagle': { body: '#5a3d24', alt: '#7a5632', accent: '#c29a5a', dark: '#1e1610', bone: '#4a4036', flesh: '#e6c04a' },
  'bald-eagle': { body: '#4a3524', alt: '#f4f2ec', accent: '#3a281a', dark: '#18110d', bone: '#e8c24a', flesh: '#e8c24a' },
  'african-fish-eagle': { body: '#3c2c20', alt: '#f4f2ec', accent: '#8a4a26', dark: '#18110d', bone: '#3a3a3a', flesh: '#e8d878' },
  'harpy-eagle': { body: '#43474c', alt: '#eceae6', accent: '#2c2e32', dark: '#16171a', bone: '#4a4a48', flesh: '#e6c04a' },
  'bearded-vulture': { body: '#4a3a2c', alt: '#d8884a', accent: '#2e2a26', dark: '#16130f', bone: '#5a5a56', flesh: '#c8c0b0' },
  'eurasian-eagle-owl': { body: '#6e4b2c', alt: '#d9a458', accent: '#4a3220', dark: '#1d140e', bone: '#222222', flesh: '#c8a070' },
  'verreauxs-eagle-owl': { body: '#8a8478', alt: '#d9d2c4', accent: '#5e5a52', dark: '#1d1a16', bone: '#222222', flesh: '#e8a8a4' },
  'snowy-owl': { body: '#f1efe9', alt: '#fbfaf6', accent: '#6a665e', dark: '#1d1a16', bone: '#222222', flesh: '#ece8de' },
  'pteranodon': { body: '#8a7a68', alt: '#d9c9ad', accent: '#b8896a', dark: '#4a3c30', bone: '#e8dcc0', flesh: '#d98a80' },
  'quetzalcoatlus': { body: '#8c8a8c', alt: '#d6d0c8', accent: '#a98e78', dark: '#3a3434', bone: '#e8e0cc', flesh: '#d98a80' },
  'green-iguana': { body: '#68a049', alt: '#a2c577', accent: '#4a7636', dark: '#2c4420', bone: '#efe6c6', flesh: '#e8a8a0' },
  'komodo-dragon': { body: '#7c6c59', alt: '#aa9b82', accent: '#5f5142', dark: '#2d2620', bone: '#eadfc0', flesh: '#d86a7a' },
  // snakes
  'puff-adder': { body: '#a8945c', alt: '#eadfb8', accent: '#8d7a47', dark: '#3a2e1c', bone: '#f1e8c8', flesh: '#e8a8a0' },
  'southern-african-python': { body: '#a28a5a', alt: '#e6d9b0', accent: '#8a7448', dark: '#3d2f1b', bone: '#f1e8c8', flesh: '#d98a90' },
  'black-mamba': { body: '#7a7569', alt: '#d9d5c6', accent: '#5f5b52', dark: '#1d1d1d', bone: '#f1e8c8', flesh: '#4a3a3a' },
  'reticulated-python': { body: '#b79a5c', alt: '#eee2bc', accent: '#9a7f48', dark: '#3a2c1a', bone: '#f1e8c8', flesh: '#d98a90' },
  'green-anaconda': { body: '#5d6e3b', alt: '#cfcf9e', accent: '#4a5a30', dark: '#222d16', bone: '#f1e8c8', flesh: '#d98a90' },
  'king-cobra': { body: '#8a7a42', alt: '#e5dcaa', accent: '#6b5d30', dark: '#2b2514', bone: '#f1e8c8', flesh: '#d98a90' },
  // crocodiles
  'nile-crocodile': { body: '#6c7a4b', alt: '#dad6a4', accent: '#566337', dark: '#2e3320', bone: '#f3eed8', flesh: '#d98a8a' },
  'american-alligator': { body: '#454f40', alt: '#c9c8a0', accent: '#363f33', dark: '#1f261d', bone: '#f3eed8', flesh: '#d98a8a' },
  'gharial': { body: '#6e7d5a', alt: '#d8d6aa', accent: '#5a6847', dark: '#2e3626', bone: '#f3eed8', flesh: '#d98a8a' },
  // turtles
  'green-sea-turtle': { body: '#7f7b3b', alt: '#ebe0a3', accent: '#8f8a52', dark: '#3a3818', bone: '#e8dca8', body2: '#6a6630' },
  'loggerhead-turtle': { body: '#9b6232', alt: '#ecdca4', accent: '#c29652', dark: '#3a2616', bone: '#e8dca8', body2: '#7e4c26' },
  'leopard-tortoise': { body: '#d6b85c', alt: '#e8d9a0', accent: '#bfa24a', dark: '#2b2418', bone: '#e8dca8', body2: '#b99a40' },
  'galapagos-tortoise': { body: '#706654', alt: '#968b76', accent: '#625a49', dark: '#2a251d', bone: '#d9d0b8', body2: '#5a523f' },
  // frogs and salamanders
  'red-eyed-tree-frog': { body: '#52b03d', alt: '#f4efd4', accent: '#3b6fd0', dark: '#1a2a14', flesh: '#e0562a', body2: '#e2c93a' },
  'poison-dart-frog': { body: '#2a56d8', alt: '#4a74e8', accent: '#1f45b8', dark: '#0d0f1a', flesh: '#5b84ee' },
  'axolotl': { body: '#f0b4ba', alt: '#f8d8d8', accent: '#dd6a82', dark: '#2a2224', flesh: '#e88aa0' },
  'chinese-giant-salamander': { body: '#6e5c46', alt: '#9a8a70', accent: '#5a4a38', dark: '#2e2418', flesh: '#c47a6a' },
};

/** species whose skin is not the family's: wrinkled hide, scales ... */
const SKINS: Record<string, Partial<MatDef>> = {
  'walrus': { surf: 2, bump: 0.07, fuzz: 0.1, gloss: 0.2 },
  'manatee': { surf: 2, bump: 0.05, fuzz: 0.1, gloss: 0.2 },
  'whale-shark': { surf: 0, bump: 0.04 },
  'clownfish': { surf: 3, bump: 0.03, gloss: 0.6 },
  'blue-tang': { surf: 3, bump: 0.03, gloss: 0.6 },
};

/** Overrides the materials of the species that have a palette of their own; returns whether it had one. */
export function applyPalette(id: string, mats: MatDef[]): boolean {
  const c = PAL[id];
  if (!c) return false;
  for (const k of Object.keys(c) as Array<keyof Cols>) {
    const i = IDX[k];
    mats[i] = { ...mats[i], col: c[k] as string };
  }
  if (!c.body2) mats[7] = { ...mats[7], col: c.body ?? mats[7].col };
  // fins, crests and the like have the skin of the body, not fur
  mats[2] = { ...mats[2], surf: mats[0].surf, bump: mats[0].bump, gloss: mats[0].gloss, fuzz: mats[0].fuzz };
  mats[1] = { ...mats[1], surf: mats[0].surf, bump: mats[0].bump, gloss: mats[0].gloss, fuzz: mats[0].fuzz };
  const sk = SKINS[id];
  if (sk) for (const i of [0, 1, 2, 7]) mats[i] = { ...mats[i], ...sk };
  return true;
}
