// The deep courses. This file is light: the table of courses (meta.ts) and the lazy loader (lazy.ts).
// The units themselves are in the files <course>-<n>.ts and are loaded only when the learning island opens.
// To add content, add a file src/content/deep/<course>-<n>.ts (see kit.ts and meta.ts).
export * from './meta';
export * from './lazy';
export * from './bands';
